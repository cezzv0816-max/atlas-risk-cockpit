package io.atlasrisk.cockpit;

import org.json.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

/** Display-only projection: 31-contract near-trigger proximity, derivatives crowding radar, bar coverage & closed trades. */
final class Board {
    static final String[] FRAMES = {"5m", "15m", "1h", "4h"};
    static final long[] SECONDS = {300, 900, 3600, 14400};

    static String symbol(String pair) { return pair.split("/")[0]; }

    private static double num(String s) {
        if (s == null || s.isEmpty() || "null".equalsIgnoreCase(s)) return Double.NaN;
        try { return Double.parseDouble(s); } catch (Exception e) { return Double.NaN; }
    }

    private static void putFinite(JSONObject o, String k, double v) throws JSONException {
        if (Double.isFinite(v)) o.put(k, v);
    }

    static void merge(JSONObject v, JSONObject s, long now, boolean isDemo) throws JSONException {
        String mode = s.optString("mode", "");
        v.put("mode", isDemo || "DEMO".equalsIgnoreCase(mode) ? "演示模式"
            : ("LIVE".equalsIgnoreCase(mode) ? "实盘只读"
            : ("PAPER".equalsIgnoreCase(mode) ? "模拟只读" : "只读观测")));

        int watchLong = 0, watchShort = 0, blocked = 0, standby = 0;
        List<JSONObject> proxList = new ArrayList<>();
        JSONObject analysis = Snapshot.obj(s, "analysis");
        for (JSONObject r : Snapshot.list(Snapshot.arr(analysis, "rows"))) {
            String pair = r.optString("pair");
            if (pair.isEmpty()) continue;
            String sym = symbol(pair);
            JSONObject sc = Snapshot.obj(r, "strategy_context");
            JSONObject ar = Snapshot.obj(sc, "active_routes");
            JSONObject d4 = Snapshot.obj(ar, "donchian_4h");
            JSONObject mc = Snapshot.obj(sc, "model_context");
            String stage = d4.optString("stage", ar.optString("primary_stage", ""));
            if ("WATCH_LONG".equals(stage)) watchLong++;
            else if ("WATCH_SHORT".equals(stage)) watchShort++;
            else if ("EMA200_BLOCKED".equals(stage)) blocked++;
            else if ("STANDBY".equals(stage)) standby++;
            if ("WATCH_LONG".equals(stage) || "WATCH_SHORT".equals(stage)) {
                double close = num(mc.optString("close", d4.optString("close_4h", "")));
                boolean isLong = "WATCH_LONG".equals(stage);
                double trig = num(d4.optString(isLong ? "trigger_long" : "trigger_short", ""));
                if (Double.isFinite(close) && close > 0 && Double.isFinite(trig) && trig > 0) {
                    double gap = isLong ? (trig - close) / close * 100.0 : (close - trig) / close * 100.0;
                    double clampedGap = Math.max(0.0, gap);
                    int fill = (int) Math.round(Math.max(8.0, Math.min(100.0, 100.0 - clampedGap * 10.0)));
                    proxList.add(new JSONObject()
                        .put("sym", sym).put("dir", isLong ? "l" : "s")
                        .put("trig", trig).put("close", close)
                        .put("gap", clampedGap).put("fill", fill)
                        .put("bars", d4.optInt("entry_bars", 20)));
                }
            }
        }
        proxList.sort(Comparator.comparingDouble(a -> a.optDouble("gap", 9999.0)));
        JSONArray topProx = new JSONArray();
        for (int i = 0; i < Math.min(3, proxList.size()); i++) topProx.put(proxList.get(i));
        JSONArray allProx = new JSONArray();
        for (int i = 0; i < Math.min(31, proxList.size()); i++) allProx.put(proxList.get(i));
        v.put("top_prox", topProx).put("all_prox", allProx)
            .put("watch_long", watchLong).put("watch_short", watchShort)
            .put("watch_blocked", blocked).put("watch_standby", standby);

        // Derivatives crowding / funding radar summary
        JSONObject radar = Snapshot.obj(s, "derivatives_radar");
        if (radar.length() > 0) {
            JSONArray rOut = new JSONArray();
            for (JSONObject a : Snapshot.list(Snapshot.arr(radar, "anomalies"))) {
                if (rOut.length() >= 12) break;
                String sym = a.optString("symbol", symbol(a.optString("pair", "—")));
                JSONObject it = new JSONObject()
                    .put("sym", sym)
                    .put("lvl", a.optString("anomaly_level", ""))
                    .put("tag", a.optString("anomaly_tag", ""))
                    .put("detail", a.optString("anomaly_detail", ""))
                    .put("gate", a.optBoolean("gate_enforced", false));
                putFinite(it, "fund", a.optDouble("funding_rate_pct", Double.NaN));
                putFinite(it, "oi4h", a.optDouble("oi_change_4h_pct", Double.NaN));
                putFinite(it, "posr", a.optDouble("top_position_ratio", Double.NaN));
                rOut.put(it);
            }
            v.put("deriv_radar", new JSONObject()
                .put("total", radar.optInt("total_pairs", 0))
                .put("block", radar.optInt("block_count", 0))
                .put("warn", radar.optInt("warn_count", 0))
                .put("watch", radar.optInt("watch_count", 0))
                .put("items", rOut));
        }

        // Closed-bar coverage from market_series.rows
        JSONObject coverage = new JSONObject();
        List<JSONObject> msRows = Snapshot.list(Snapshot.arr(Snapshot.obj(s, "market_series"), "rows"));
        for (int i = 0; i < FRAMES.length; i++) {
            int count = 0;
            long expectedBar = now / SECONDS[i] * SECONDS[i];
            for (JSONObject row : msRows) {
                JSONObject f = Snapshot.obj(Snapshot.obj(row, "frames"), FRAMES[i]);
                if (!"AVAILABLE".equalsIgnoreCase(f.optString("status"))) continue;
                if (isDemo) {
                    count++;
                } else {
                    long ca = Snapshot.at(Snapshot.obj(f, "latest_point").optString("close_at"));
                    if (ca >= expectedBar - SECONDS[i] && ca <= now + SECONDS[i]) count++;
                }
            }
            coverage.put(FRAMES[i], new JSONArray().put(count).put(msRows.size()));
        }
        v.put("coverage", coverage);

        // Recent closed trades from engine.trade_result_evidence (PARTIAL gross-fee fallback included)
        List<JSONObject> rows = Snapshot.list(Snapshot.arr(Snapshot.obj(Snapshot.obj(s, "engine"), "trade_result_evidence"), "rows"));
        rows.removeIf(r -> !r.has("is_open") || r.optBoolean("is_open", true));
        rows.sort((a, b) -> Long.compare(b.optLong("trade_id"), a.optLong("trade_id")));
        JSONArray trades = new JSONArray();
        JSONArray tradesAll = new JSONArray();
        BigDecimal total = BigDecimal.ZERO;
        int settled = 0;
        for (int i = 0; i < Math.min(20, rows.size()); i++) {
            JSONObject r = rows.get(i);
            String net = "";
            BigDecimal netVal = null;
            if ("RECONCILED_AS_OF".equals(r.optString("status")) || Snapshot.obj(r, "net_by_currency").has("USDT")) {
                try { netVal = new BigDecimal(Snapshot.obj(r, "net_by_currency").get("USDT").toString()); } catch (Exception ignored) {}
            }
            if (netVal == null && Snapshot.obj(r, "realized_gross_by_currency").has("USDT")) {
                try {
                    BigDecimal gross = new BigDecimal(Snapshot.obj(r, "realized_gross_by_currency").get("USDT").toString());
                    BigDecimal fee = BigDecimal.ZERO;
                    if (Snapshot.obj(r, "commissions_by_currency").has("USDT")) {
                        try { fee = new BigDecimal(Snapshot.obj(r, "commissions_by_currency").get("USDT").toString()).abs(); } catch (Exception ignored) {}
                    }
                    netVal = gross.subtract(fee);
                } catch (Exception ignored) {}
            }
            if (netVal != null) {
                if (i < 3) { total = total.add(netVal); settled++; }
                net = (netVal.signum() >= 0 ? "+" : "") + netVal.setScale(2, RoundingMode.HALF_UP).toPlainString();
            }
            String exit = "manual_external_close".equals(r.optString("exit_origin")) ? "人工平仓"
                : (r.optBoolean("strategy_automatic_exit") ? "策略退出" : (net.isEmpty() ? "结算中" : "原生退出"));
            JSONArray window = Snapshot.arr(Snapshot.obj(r, "coverage"), "income_window_ms");
            long closed = window.length() == 2 ? window.optLong(1) / 1000 : 0;
            if (closed <= 0) closed = Snapshot.latestStamp(r, "closed_at", "settled_at", "as_of", "native_observed_at");
            JSONObject item = new JSONObject()
                .put("id", r.optLong("trade_id", 0))
                .put("pair", symbol(r.optString("pair", "—")))
                .put("net", net).put("exit", exit).put("closed", closed);
            tradesAll.put(item);
            if (i < 3) trades.put(item);
        }
        v.put("trades", trades).put("trades_all", tradesAll).put("trades_settled", settled)
            .put("trades_net", settled > 0 ? (total.signum() >= 0 ? "+" : "") + total.setScale(2, RoundingMode.HALF_UP).toPlainString() : "");
    }

    /** Merge /api/analytics closed_trades + metrics so recent trades never show blank or —. */
    static void mergeAnalytics(JSONObject view, JSONObject analytics) throws JSONException {
        if (view == null || analytics == null) return;
        JSONObject m = Snapshot.obj(analytics, "metrics");
        if (m.length() > 0) {
            JSONObject pf = new JSONObject()
                .put("total", m.optInt("total_closed", 0))
                .put("trend_n", m.optInt("trend_captured_count", 0))
                .put("trial_n", m.optInt("trial_cost_count", 0));
            putFinite(pf, "cum_pct", m.optDouble("cum_return_pct", Double.NaN));
            putFinite(pf, "dd_pct", m.optDouble("max_drawdown_pct", Double.NaN));
            putFinite(pf, "win_pct", m.optDouble("win_rate_pct", Double.NaN));
            putFinite(pf, "rr", m.optDouble("payoff_ratio", Double.NaN));
            putFinite(pf, "pf", m.optDouble("profit_factor", Double.NaN));
            putFinite(pf, "fee_pct", m.optDouble("fee_cost_pct", Double.NaN));
            view.put("perf", pf);
        }
        List<JSONObject> closedRows = Snapshot.list(Snapshot.arr(analytics, "closed_trades"));
        if (closedRows.isEmpty()) return;
        Map<String, JSONObject> merged = new LinkedHashMap<>();
        int anon = 0;
        for (JSONObject e : Snapshot.list(Snapshot.arr(view, "trades_all"))) {
            long id = e.optLong("id", 0);
            String key = id > 0 ? String.valueOf(id) : ("ev_" + (anon++));
            merged.put(key, new JSONObject(e.toString()));
        }
        for (JSONObject h : closedRows) {
            long id = h.optLong("id", 0);
            String key = id > 0 ? String.valueOf(id) : ("an_" + (anon++));
            JSONObject cur = merged.get(key);
            if (cur == null) {
                cur = new JSONObject().put("id", id);
                merged.put(key, cur);
            }
            String sym = h.optString("sym", "").trim();
            if (sym.isEmpty()) sym = symbol(h.optString("pair", "—"));
            if (cur.optString("pair", "").isEmpty() || "—".equals(cur.optString("pair", ""))) cur.put("pair", sym);
            String side = h.optString("side", "").trim().toUpperCase(Locale.US);
            if (!side.isEmpty()) cur.put("side", side);
            double pnlUsdt = h.optDouble("pnl_usdt", Double.NaN);
            double acctPct = h.optDouble("acct_pct", Double.NaN);
            double pricePct = h.optDouble("price_pct", Double.NaN);
            double feeUsdt = h.optDouble("fee_usdt", Double.NaN);
            double holdH = h.optDouble("hold_hours", Double.NaN);
            putFinite(cur, "acct_pct", acctPct);
            putFinite(cur, "price_pct", pricePct);
            putFinite(cur, "fee", feeUsdt);
            putFinite(cur, "hold_h", holdH);
            if (cur.optString("net", "").isEmpty()) {
                if (Double.isFinite(pnlUsdt)) {
                    BigDecimal bd = BigDecimal.valueOf(pnlUsdt).setScale(2, RoundingMode.HALF_UP);
                    cur.put("net", (bd.signum() >= 0 ? "+" : "") + bd.toPlainString());
                } else if (Double.isFinite(acctPct)) {
                    cur.put("net", String.format(Locale.US, "%+.2f%%", acctPct));
                }
            }
            String exitLbl = h.optString("exit_label", "").trim();
            if (!exitLbl.isEmpty() && (cur.optString("exit", "").isEmpty() || "结算中".equals(cur.optString("exit", "")) || "原生退出".equals(cur.optString("exit", "")))) {
                cur.put("exit", exitLbl);
            }
            long closeTs = Snapshot.latestStamp(h, "close_date", "open_date");
            if (closeTs > 0 && cur.optLong("closed", 0) <= 0) cur.put("closed", closeTs);
        }
        List<JSONObject> list = new ArrayList<>(merged.values());
        list.sort((a, b) -> {
            int c = Long.compare(b.optLong("closed", 0), a.optLong("closed", 0));
            return c != 0 ? c : Long.compare(b.optLong("id", 0), a.optLong("id", 0));
        });
        JSONArray outAll = new JSONArray();
        JSONArray outTop = new JSONArray();
        BigDecimal sumUsdt = BigDecimal.ZERO;
        int settledUsdt = 0;
        for (int i = 0; i < Math.min(20, list.size()); i++) {
            JSONObject item = list.get(i);
            outAll.put(item);
            if (i < 3) {
                outTop.put(item);
                String n = item.optString("net", "");
                if (!n.isEmpty() && !n.endsWith("%")) {
                    try { sumUsdt = sumUsdt.add(new BigDecimal(n)); settledUsdt++; } catch (Exception ignored) {}
                }
            }
        }
        view.put("trades", outTop).put("trades_all", outAll).put("trades_total", list.size()).put("trades_settled", settledUsdt);
        if (settledUsdt > 0) {
            view.put("trades_net", (sumUsdt.signum() >= 0 ? "+" : "") + sumUsdt.setScale(2, RoundingMode.HALF_UP).toPlainString());
        }
    }
}
