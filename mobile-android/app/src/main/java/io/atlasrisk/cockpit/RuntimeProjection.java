package io.atlasrisk.cockpit;

import org.json.*;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.*;

/** Read-only runtime health, calendar & alert projection (Demo & Self-Hosted compatible). */
final class RuntimeProjection {
    static String time(String v) {
        long t = Snapshot.at(v);
        return t == 0 ? "未留存" : Instant.ofEpochSecond(t).atZone(ZoneId.of("Asia/Shanghai")).format(DateTimeFormatter.ofPattern("MM-dd HH:mm:ss"));
    }

    static String shortTime(String v) {
        long t = Snapshot.at(v);
        return t == 0 ? "—" : Instant.ofEpochSecond(t).atZone(ZoneId.of("Asia/Shanghai")).format(DateTimeFormatter.ofPattern("HH:mm:ss"));
    }

    static void merge(JSONObject out, JSONObject s, boolean isDemo) throws JSONException {
        JSONObject rt = new JSONObject();
        rt.put("is_demo", isDemo);
        for (String k : new String[]{"captured_at", "service", "health_alerts"}) {
            if (s.has(k)) rt.put(k, s.get(k));
        }
        JSONObject eng = Snapshot.obj(s, "engine");
        rt.put("unresolved_count", eng.optInt("stored_unresolved_submission_count", 0));
        rt.put("open_orders_count", Snapshot.arr(eng, "open_orders").length());
        JSONArray calendar = new JSONArray();
        Set<String> keys = new HashSet<>();
        for (JSONObject m : Snapshot.list(Snapshot.arr(Snapshot.obj(s, "market_series"), "rows"))) {
            for (JSONObject e : Snapshot.list(Snapshot.arr(m, "earnings_events"))) {
                String id = e.optString("issuer_event_id");
                if (id.isEmpty() || !keys.add(id)) continue;
                calendar.put(new JSONObject()
                    .put("title", e.optString("issuer") + " · 财报日程")
                    .put("at", e.optString("scheduled_at", e.optString("event_date")))
                    .put("date", e.optString("event_date"))
                    .put("source", e.optString("official_url")));
            }
        }
        rt.put("calendar", calendar);
        out.put("runtime", rt);
    }

    static void mergeNewsCalendar(JSONObject view, JSONObject news) throws JSONException {
        if (view == null || news == null) return;
        JSONObject rt = Snapshot.obj(view, "runtime");
        JSONArray existing = Snapshot.arr(rt, "calendar");
        JSONArray merged = new JSONArray();
        Set<String> seen = new HashSet<>();
        for (JSONObject e : Snapshot.list(existing)) {
            String k = e.optString("title") + "|" + e.optString("date");
            if (seen.add(k)) merged.put(e);
        }
        DateTimeFormatter bjFmt = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");
        ZoneId bjZone = ZoneId.of("Asia/Shanghai");
        for (JSONObject c : Snapshot.list(Snapshot.arr(news, "calendar"))) {
            String sym = c.optString("symbol", "").trim();
            if (!sym.isEmpty() && !"null".equalsIgnoreCase(sym)) {
                String evType = c.optString("event_type", "");
                if (!evType.toLowerCase(Locale.US).contains("earnings") || evType.contains("actual")) continue;
                String cleanSym = sym.split("\\.")[0].replaceAll("(?i)USDT$", "").toUpperCase(Locale.US);
                String atStr = c.optString("scheduled_at", "");
                String dateStr = c.optString("event_date", c.optString("start_date", ""));
                if ("null".equalsIgnoreCase(atStr)) atStr = "";
                if ("null".equalsIgnoreCase(dateStr)) dateStr = "";
                if (atStr.isEmpty() && dateStr.isEmpty()) continue;
                String k = "E|" + cleanSym + "|" + (dateStr.isEmpty() ? atStr : dateStr);
                if (!seen.add(k)) continue;
                merged.put(new JSONObject()
                    .put("title", cleanSym + " · 财报日程")
                    .put("at", atStr).put("date", dateStr)
                    .put("source", c.optString("url", "")));
            } else {
                String title = c.optString("title", "").trim();
                String pub = c.optString("pub_time", "").trim();
                if (title.isEmpty() || "null".equalsIgnoreCase(title)) continue;
                String cleanTitle = title.replaceFirst("^【[^】]*】", "").trim();
                String isoAt = "";
                if (!pub.isEmpty() && !"null".equalsIgnoreCase(pub)) {
                    try {
                        LocalDateTime ldt = LocalDateTime.parse(pub.length() > 16 ? pub.substring(0, 16) : pub, bjFmt);
                        isoAt = ldt.atZone(bjZone).toOffsetDateTime().toString();
                    } catch (Exception ignored) {}
                }
                if (isoAt.isEmpty()) isoAt = c.optString("scheduled_at", "");
                String dateStr = pub.length() >= 10 ? pub.substring(0, 10) : c.optString("event_date", "");
                if (isoAt.isEmpty() && dateStr.isEmpty()) continue;
                String k = "M|" + cleanTitle + "|" + (pub.isEmpty() ? isoAt : pub);
                if (!seen.add(k)) continue;
                int star = c.optInt("star", 0);
                merged.put(new JSONObject()
                    .put("title", (star >= 3 ? "★" + star + " " : "") + cleanTitle)
                    .put("at", isoAt).put("date", dateStr)
                    .put("source", c.optString("url", "宏观日程")));
            }
        }
        rt.put("calendar", merged);
        view.put("runtime", rt);
    }

    static boolean fresh(JSONObject rt, long now) {
        if (rt.optBoolean("is_demo", false)) return true;
        return Snapshot.fresh(now, Snapshot.at(rt.optString("captured_at")), 150);
    }

    static boolean isCheckNormal(JSONObject chk) {
        if (chk == null) return true;
        String st = chk.optString("state", "").trim().toLowerCase(Locale.US);
        String code = chk.optString("code", "").trim().toUpperCase(Locale.US);
        if ("normal".equals(st) || "ok".equals(st) || "healthy".equals(st) || "resolved".equals(st)) return true;
        if (("not_applicable".equals(st) || "n/a".equals(st) || "skipped".equals(st) || "disabled".equals(st))
            && (code.isEmpty() || "HEALTHY".equals(code) || "NO_POSITIONS".equals(code) || "NOT_APPLICABLE".equals(code) || "STOPPED".equals(code) || "CONFIGURED_STOPPED".equals(code))) {
            return true;
        }
        return false;
    }

    static String checkLabel(JSONObject chk) {
        if (chk == null) return "未知健康项";
        String id = chk.optString("id", "").trim();
        String code = chk.optString("code", "").trim().toUpperCase(Locale.US);
        String st = chk.optString("state", "").trim();
        switch (code) {
            case "OWNER_SERVICE_UNAVAILABLE": return "引擎服务未运行";
            case "OWNER_HEARTBEAT_STALE": case "OWNER_HEARTBEAT_UNAVAILABLE": return "引擎进程心跳异常";
            case "ACCOUNT_OBSERVATION_STALE": case "ACCOUNT_READBACK_INCOMPLETE": case "ACCOUNT_OBSERVATION_UNAVAILABLE": return "账户回读滞后/不完整";
            case "POSITION_LEDGER_DIVERGENCE": return "持仓与原账不一致";
            case "POSITION_STATE_UNKNOWN": return "持仓状态待核";
            case "STORED_STOP_MISSING": case "EXCHANGE_PROTECTION_MISSING": return "持仓缺少有效止损保护";
            case "PROTECTION_UNVERIFIED": case "PROTECTION_OBSERVATION_STALE": case "PROTECTION_OBSERVATION_UNKNOWN": return "持仓保护观测待核";
            case "MARKET_DATA_STALE": case "MARKET_DATA_UNAVAILABLE": return "研究行情滞后";
            case "UNRESOLVED_SUBMISSION": return "存在未决提交身份";
            case "CONSOLE_SERVICE_DOWN": return "控制台服务异常";
            default: break;
        }
        if (!code.isEmpty()) return id.isEmpty() ? code : (id + " · " + code);
        return id.isEmpty() ? "未知健康项" : (id + (st.isEmpty() ? "" : (" (" + st + ")")));
    }

    static JSONObject healthSummary(JSONObject rt, long now) {
        return healthSummary(rt, now, false);
    }

    static JSONObject healthSummary(JSONObject rt, long now, boolean isEn) {
        JSONObject out = new JSONObject();
        boolean isDemo = rt.optBoolean("is_demo", false);
        JSONObject h = Snapshot.obj(rt, "health_alerts");
        JSONObject svc = Snapshot.obj(rt, "service");
        String hStatus = h.optString("status", "");
        boolean statusOk = isDemo || "AVAILABLE".equalsIgnoreCase(hStatus) || (hStatus.isEmpty() && (h.has("checks") || h.has("events")));
        boolean ok = fresh(rt, now) && statusOk;
        int unresolved = rt.optInt("unresolved_count", 0);
        int activeEvents = 0, resolvedRecent = 0;
        JSONObject topActive = null, topResolved = null;
        for (JSONObject ev : Snapshot.list(Snapshot.arr(h, "events"))) {
            String st = ev.optString("current_state", ev.optString("state", ""));
            if (!"RESOLVED".equalsIgnoreCase(st)) {
                activeEvents++;
                if (topActive == null) topActive = ev;
            } else {
                long resAt = Snapshot.at(ev.optString("resolved_at", ev.optString("last_seen_at")));
                if (resAt > 0 && now - resAt <= 86400) {
                    resolvedRecent++;
                    if (topResolved == null) topResolved = ev;
                }
            }
        }
        int badChecks = 0;
        JSONObject topBadCheck = null;
        for (JSONObject chk : Snapshot.list(Snapshot.arr(h, "checks"))) {
            if (!isCheckNormal(chk)) {
                badChecks++;
                if (topBadCheck == null) topBadCheck = chk;
            }
        }
        int activeTotal = Math.max(activeEvents, Math.max(badChecks, unresolved > 0 ? 1 : 0));
        boolean svcRunning = isDemo || "active".equalsIgnoreCase(svc.optString("ActiveState", "active"));
        String badge, detail;
        if (!ok) {
            badge = isEn ? "Refresh Needed" : "状态待新快照";
            detail = isEn ? "Waiting for read-only snapshot · tap Refresh" : "等待只读回读 · 请点刷新";
        } else if (!svcRunning) {
            activeTotal = Math.max(1, activeTotal);
            badge = isEn ? "⚠ Engine Stopped" : "⚠ 引擎未运行";
            detail = "ActiveState=" + svc.optString("ActiveState", "unknown");
        } else if (activeTotal > 0) {
            badge = isEn ? ("⚠ " + activeTotal + " Active Alert(s)") : ("⚠ " + activeTotal + " 项异常未修复");
            if (topActive != null) {
                String lbl = topActive.optString("label", topActive.optString("message", topActive.optString("code", "Alert")));
                detail = lbl + " · " + shortTime(topActive.optString("first_seen_at"));
            } else if (topBadCheck != null) {
                detail = checkLabel(topBadCheck);
            } else {
                detail = (isEn ? "Unresolved " : "未决身份 ") + Math.max(0, unresolved);
            }
        } else if (topResolved != null) {
            badge = isEn ? "✓ Self-Healed · 0 Active" : "✓ 异常已自愈 · 0 活跃";
            String lbl = topResolved.optString("label", topResolved.optString("code", ""));
            detail = (isEn ? "Pending " : "未决身份 ") + Math.max(0, unresolved) + (isEn ? " · Healed " : " · 最近自愈 ") + lbl;
        } else {
            badge = isEn
                ? (isDemo ? "✓ Live Demo · 0 Alerts" : "✓ Healthy · 0 Alerts")
                : (isDemo ? "✓ 在线演示 · 0 异常" : "✓ 运行正常 · 0 异常");
            detail = isEn
                ? ("PID " + svc.optString("MainPID", "1042") + " · Restarts " + svc.optString("NRestarts", "0") + " · Pending " + Math.max(0, unresolved))
                : ("PID " + svc.optString("MainPID", "—") + " · 重启 " + svc.optString("NRestarts", "0") + " · 未决 " + Math.max(0, unresolved));
        }
        try {
            out.put("fresh", ok).put("active", activeTotal).put("unresolved", unresolved)
                .put("resolved_24h", resolvedRecent).put("badge", badge).put("detail", detail);
        } catch (Exception ignored) {}
        return out;
    }

    static List<JSONObject> upcoming(JSONObject rt, long now) {
        long ref = rt.optBoolean("is_demo", false) ? Math.max(Snapshot.at(rt.optString("captured_at")), now - 86400L * 30L) : now;
        List<JSONObject> list = new ArrayList<>();
        String day = Instant.ofEpochSecond(ref).atZone(ZoneId.of("Asia/Shanghai")).toLocalDate().toString();
        for (JSONObject e : Snapshot.list(Snapshot.arr(rt, "calendar"))) {
            long t = Snapshot.at(e.optString("at"));
            String date = e.optString("date");
            if (rt.optBoolean("is_demo", false) || t >= now || (t == 0 && date.length() >= 10 && date.substring(0, 10).compareTo(day) >= 0)) {
                list.add(e);
            }
        }
        list.sort(Comparator.comparing(e -> {
            String a = e.optString("at");
            return a.isEmpty() ? e.optString("date") + "T23:59:59+08:00" : a;
        }));
        return list;
    }
}
