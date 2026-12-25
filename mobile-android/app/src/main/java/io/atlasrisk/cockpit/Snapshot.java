package io.atlasrisk.cockpit;

import org.json.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.*;

/** Read-only display projection for Atlas Risk Cockpit (supports both Live Demo & Self-Hosted servers). */
final class Snapshot {
    static long at(String v) {
        if (v == null) return 0;
        String s = v.trim();
        if (s.isEmpty() || "null".equalsIgnoreCase(s)) return 0;
        try { return OffsetDateTime.parse(s).toEpochSecond(); } catch (Exception ignored) {}
        try {
            String norm = s.replace(' ', 'T');
            if (norm.length() == 16) norm += ":00";
            return LocalDateTime.parse(norm).toEpochSecond(ZoneOffset.UTC);
        } catch (Exception ignored) {}
        return 0;
    }

    static JSONObject obj(JSONObject j, String k) {
        JSONObject o = j == null ? null : j.optJSONObject(k);
        return o == null ? new JSONObject() : o;
    }

    static JSONArray arr(JSONObject j, String k) {
        JSONArray a = j == null ? null : j.optJSONArray(k);
        return a == null ? new JSONArray() : a;
    }

    static boolean fresh(long now, long stamp, long max) {
        return stamp > 0 && now >= stamp && now - stamp <= max;
    }

    static String normPair(String pair, String symbol) {
        String p = pair == null ? "" : pair.trim();
        if (!p.isEmpty() && !"null".equalsIgnoreCase(p)) return p;
        String sym = symbol == null ? "" : symbol.trim().toUpperCase(Locale.US);
        if (sym.isEmpty() || "NULL".equals(sym)) return "";
        if (sym.contains("/")) return sym;
        if (sym.endsWith("USDT") && sym.length() > 4) return sym.substring(0, sym.length() - 4) + "/USDT:USDT";
        return sym + "/USDT:USDT";
    }

    static long latestStamp(JSONObject o, String... keys) {
        long best = 0;
        if (o == null) return 0;
        for (String k : keys) {
            long t = at(o.optString(k));
            if (t > best) best = t;
        }
        return best;
    }

    static List<JSONObject> list(JSONArray a) {
        List<JSONObject> out = new ArrayList<>();
        if (a == null) return out;
        for (int i = 0; i < a.length(); i++) {
            if (a.optJSONObject(i) != null) out.add(a.optJSONObject(i));
        }
        return out;
    }

    static JSONObject merge(JSONObject s, JSONObject old, long now, boolean demoHint) throws JSONException {
        String schema = s.optString("schema", "");
        boolean isDemo = demoHint || "DEMO".equalsIgnoreCase(s.optString("mode")) || s.optBoolean("display_only");
        long stamp = at(s.optString("captured_at"));
        if (!"atlas_next_console_v1".equals(schema) && !"atlas_console_v1".equals(schema)) {
            throw new JSONException("接口协议不匹配");
        }
        if (s.has("error") && !s.isNull("error")) {
            throw new JSONException("服务端返回错误");
        }
        if (!isDemo && !fresh(now, stamp, 150)) {
            throw new JSONException("快照过期或不可用");
        }
        long effNow = isDemo ? (stamp > 0 ? stamp : now) : now;
        JSONObject v = new JSONObject();
        v.put("stamp", stamp > 0 ? stamp : now);
        v.put("is_demo", isDemo);
        v.put("eff_now", effNow);
        RuntimeProjection.merge(v, s, isDemo);

        // Host CPU / Memory / Loop
        JSONObject service = obj(s, "service");
        double cpu = service.optDouble("cpu_percent", Double.NaN);
        double cores = service.optDouble("cpu_logical_count", 0);
        long cpuStamp = at(service.optString("cpu_observed_at"));
        double cpuVal = (isDemo || fresh(effNow, cpuStamp, 90)) && Double.isFinite(cpu) && cpu >= 0 && cores > 0 ? cpu / cores : -1;
        JSONObject hm = obj(s, "host_metrics");
        if (hm.has("cpu_total_pct") && Double.isFinite(hm.optDouble("cpu_total_pct", Double.NaN))) {
            cpuVal = hm.optDouble("cpu_total_pct", cpuVal);
            if (Double.isFinite(hm.optDouble("mem_used_pct", Double.NaN))) v.put("host_mem_pct", hm.optDouble("mem_used_pct"));
            if (Double.isFinite(hm.optDouble("mem_used_gb", Double.NaN))) v.put("host_mem_gb", hm.optDouble("mem_used_gb"));
            if (Double.isFinite(hm.optDouble("mem_total_gb", Double.NaN))) v.put("host_mem_total_gb", hm.optDouble("mem_total_gb"));
            if (Double.isFinite(hm.optDouble("owner_cpu_pct", Double.NaN))) v.put("host_owner_cpu", hm.optDouble("owner_cpu_pct"));
        }
        v.put("cpu", cpuVal);
        JSONObject ct = obj(s, "collection_timing");
        if (ct.has("total_ms") && Double.isFinite(ct.optDouble("total_ms", Double.NaN))) {
            v.put("loop_ms", ct.optDouble("total_ms", -1));
        }
        JSONObject rel = obj(s, "release");
        String relTag = rel.optString("release_tag", rel.optString("release", ""));
        if (!relTag.isEmpty() && !"unknown".equalsIgnoreCase(relTag)) v.put("release_tag", relTag);

        // Active Catalyst VETO symbols + details
        JSONObject cvAct = obj(obj(s, "catalyst_veto"), "active");
        Set<String> vetoSet = new LinkedHashSet<>();
        JSONArray vetoDetails = new JSONArray();
        Iterator<String> cvKeys = cvAct.keys();
        while (cvKeys.hasNext()) {
            String k = cvKeys.next();
            JSONObject row = cvAct.optJSONObject(k);
            if (row == null) continue;
            long until = at(row.optString("until"));
            if (!isDemo && until > 0 && until <= effNow) continue;
            String sym = k.toUpperCase(Locale.US).split("/")[0].split(":")[0]
                .replaceAll("USDT$", "").replaceAll("\\.(O|N|OQ|NY|US|HK|KS|SS|SZ)$", "");
            if (!sym.isEmpty() && vetoSet.add(sym)) {
                String dir = row.optString("blocked_direction", row.optString("direction", row.optString("side", "")));
                String verdict = row.optString("verdict", "").toUpperCase(Locale.US);
                if (dir.isEmpty()) {
                    if (verdict.contains("BULL")) dir = "SHORT";
                    else if (verdict.contains("BEAR")) dir = "LONG";
                }
                String reason = row.optString("summary_zh",
                    row.optString("reason",
                        row.optString("headline", row.optString("summary", ""))));
                String reasonEn = row.optString("summary_en",
                    row.optString("headline", reason));
                vetoDetails.put(new JSONObject()
                    .put("sym", sym).put("dir", dir).put("reason", reason).put("reason_en", reasonEn).put("until", until));
            }
        }
        v.put("veto_syms", new JSONArray(vetoSet));
        v.put("veto_details", vetoDetails);

        // AI 15m Anomaly Attributions
        JSONArray anomOut = new JSONArray();
        List<JSONObject> anomItems = list(arr(obj(s, "anomaly_explainer"), "items"));
        for (int i = 0; i < Math.min(8, anomItems.size()); i++) {
            JSONObject it = anomItems.get(i);
            String rz = it.optString("reason_zh", it.optString("reason", "")).trim();
            String re = it.optString("reason_en", "").trim();
            if (rz.isEmpty() && re.isEmpty()) continue;
            anomOut.put(new JSONObject()
                .put("sym", it.optString("sym", it.optString("pair", "").split("/")[0]))
                .put("sent", it.optString("sentiment", ""))
                .put("cat", it.optString("category", ""))
                .put("cat_en", it.optString("category_en", ""))
                .put("m4", Double.isFinite(it.optDouble("move_4h_pct", 0)) ? it.optDouble("move_4h_pct", 0) : 0)
                .put("m24", Double.isFinite(it.optDouble("move_24h_pct", 0)) ? it.optDouble("move_24h_pct", 0) : 0)
                .put("reason", rz.isEmpty() ? re : rz)
                .put("reason_en", re.isEmpty() ? rz : re)
                .put("at", it.optString("updated_at", "")));
        }
        v.put("anomalies", anomOut);

        Board.merge(v, s, effNow, isDemo);
        if (old != null) {
            if (old.has("perf") && !v.has("perf")) v.put("perf", old.optJSONObject("perf"));
        }

        v.put("service", "active".equalsIgnoreCase(service.optString("ActiveState")) ? "运行中" : "待核实");

        // Account balance & positions (clean-room DEMO masking + self-hosted 180s freshness + multi-position support)
        JSONObject op = obj(s, "operator_summary");
        JSONObject b = obj(op, "account_balance");
        JSONObject p = obj(op, "position_exposure");
        long balanceStamp = latestStamp(b, "completed_at", "source_completed_at", "started_at");
        long positionStamp = latestStamp(p, "positions_completed_at", "source_completed_at", "completed_at", "positions_started_at");
        if (balanceStamp == 0 && (isDemo || b.has("assets"))) balanceStamp = stamp;
        if (positionStamp == 0 && (isDemo || p.has("rows") || p.has("position_count"))) positionStamp = stamp;
        v.put("balance_stamp", balanceStamp);
        v.put("position_stamp", positionStamp);

        if (isDemo) {
            v.put("balance", "DEMO");
        } else {
            v.put("balance", "待核实");
            boolean strictSchema = b.has("schema_version");
            boolean balValid = strictSchema
                ? ("atlas_account_balance_v1".equals(b.optString("schema_version"))
                    && b.optBoolean("read_only", true)
                    && "COMPLETE".equalsIgnoreCase(b.optString("status"))
                    && b.optBoolean("current_complete", true)
                    && fresh(effNow, balanceStamp, 180))
                : fresh(effNow, balanceStamp, 180);
            if (balValid) {
                for (JSONObject asset : list(arr(b, "assets"))) {
                    if ("USDT".equalsIgnoreCase(asset.optString("asset"))) {
                        try {
                            v.put("balance", new BigDecimal(asset.getString("walletBalance")).setScale(2, RoundingMode.HALF_UP).toPlainString());
                        } catch (Exception ignored) {}
                        break;
                    }
                }
            }
        }

        String pStatus = p.optString("status", "").trim().toUpperCase(Locale.US);
        Set<String> held = new LinkedHashSet<>();
        JSONArray heldDetails = new JSONArray();
        int openRowCount = 0;
        for (JSONObject r : list(arr(p, "rows"))) {
            double sq = Double.NaN;
            String sqStr = r.optString("signed_quantity", "").trim();
            if (!sqStr.isEmpty() && !"null".equalsIgnoreCase(sqStr)) {
                try { sq = Double.parseDouble(sqStr); } catch (Exception ignored) {}
            }
            if (Double.isFinite(sq) && sq == 0.0) continue;
            String pair = normPair(r.optString("pair", ""), r.optString("symbol", ""));
            if (pair.isEmpty()) continue;
            openRowCount++;
            held.add(pair);
            String sym = pair.split("/")[0];
            String dir = r.optString("direction", "").trim().toUpperCase(Locale.US);
            if (dir.isEmpty() && Double.isFinite(sq)) dir = sq < 0 ? "SHORT" : "LONG";
            heldDetails.put(new JSONObject()
                .put("pair", pair).put("sym", sym).put("dir", dir)
                .put("qty", sqStr).put("mark", r.optString("mark_price", ""))
                .put("stop", r.optString("exchange_stop_price", "")));
        }
        boolean pUnpriced = p.optInt("unpriced_position_count", 0) > 0;
        boolean pComplete = isDemo || p.optBoolean("complete") || "COMPLETE".equals(pStatus)
            || p.optBoolean("current_complete") || p.optBoolean("account_complete")
            || (openRowCount > 0 && !pUnpriced);
        boolean positionFresh = pComplete && (isDemo || fresh(effNow, positionStamp, 180));
        if (positionFresh) {
            int reported = p.optInt("position_count", openRowCount);
            int finalCount = openRowCount > 0 ? Math.max(openRowCount, reported) : Math.max(0, reported);
            v.put("positions", String.valueOf(finalCount));
            v.put("positions_partial", !isDemo && !(p.optBoolean("complete") || "COMPLETE".equals(pStatus)));
            v.put("held", new JSONArray(held));
            v.put("held_details", heldDetails);
        } else {
            v.put("positions", "待核实");
            v.put("positions_partial", false);
            v.put("held", new JSONArray());
            v.put("held_details", new JSONArray());
            JSONArray engHeld = new JSONArray();
            for (JSONObject t : list(arr(obj(s, "engine"), "open_trades"))) {
                double cnt = t.optDouble("count", 0);
                if (!Double.isFinite(cnt) || cnt <= 0) continue;
                String ep = normPair(t.optString("pair", ""), t.optString("symbol", ""));
                if (!ep.isEmpty()) engHeld.put(ep);
            }
            if (engHeld.length() > 0) {
                v.put("engine_open_count", engHeld.length());
                v.put("engine_held", engHeld);
            }
        }
        return v;
    }
}
