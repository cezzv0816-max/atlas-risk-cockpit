package io.atlasrisk.cockpit;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import org.json.*;
import java.text.SimpleDateFormat;
import java.util.*;

/** Home-screen translucent glass HUD widget for Atlas Risk Cockpit (Demo & Self-Hosted). */
public class AtlasWidget extends AppWidgetProvider {
    static final int TEXT = Color.rgb(236, 240, 246), MUTED = Color.rgb(168, 182, 200),
        TEAL = Color.rgb(126, 194, 177), BLUE = Color.rgb(154, 208, 220),
        AMBER = Color.rgb(235, 209, 151), ROSE = Color.rgb(223, 116, 99);

    static String date(long t) { return format(t, "MM-dd HH:mm"); }

    static String format(long t, String pattern) {
        if (t <= 0) return "时间未知";
        SimpleDateFormat f = new SimpleDateFormat(pattern, Locale.CHINA);
        f.setTimeZone(TimeZone.getTimeZone("Asia/Shanghai"));
        return f.format(new Date(t * 1000));
    }

    static String clean(String v) { return v == null || v.isEmpty() || "null".equalsIgnoreCase(v) ? "—" : v; }

    static String price(double d) {
        if (!Double.isFinite(d) || d <= 0) return "—";
        if (d >= 1000) return String.format(Locale.CHINA, "%.1f", d);
        if (d >= 10) return String.format(Locale.CHINA, "%.2f", d);
        return String.format(Locale.CHINA, "%.3f", d);
    }

    static void updateAll(Context c) { updateAll(c, false); }

    static void updateAll(Context c, boolean refreshing) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        for (int id : m.getAppWidgetIds(new ComponentName(c, AtlasWidget.class))) {
            render(c, m, id, refreshing);
        }
    }

    static void tint(RemoteViews r, int id, int color) {
        if (Build.VERSION.SDK_INT >= 31) {
            r.setColorStateList(id, "setProgressTintList", ColorStateList.valueOf(color));
        }
    }

    static final int[] COV = {R.id.cov_5m, R.id.cov_15m, R.id.cov_1h, R.id.cov_4h};
    static final int[] BAR = {R.id.bar_5m, R.id.bar_15m, R.id.bar_1h, R.id.bar_4h};
    static final int[][] PROX = {
        {R.id.prox0, R.id.prox0_sym, R.id.prox0_dir, R.id.prox0_trig, R.id.prox0_gap, R.id.prox0_bar},
        {R.id.prox1, R.id.prox1_sym, R.id.prox1_dir, R.id.prox1_trig, R.id.prox1_gap, R.id.prox1_bar},
        {R.id.prox2, R.id.prox2_sym, R.id.prox2_dir, R.id.prox2_trig, R.id.prox2_gap, R.id.prox2_bar}
    };
    static final int[][] CAL = {
        {R.id.cal0, R.id.cal0_mark, R.id.cal0_title, R.id.cal0_time},
        {R.id.cal1, R.id.cal1_mark, R.id.cal1_title, R.id.cal1_time}
    };
    static final int[][] TRADE = {
        {R.id.trade0, R.id.trade0_mark, R.id.trade0_pair, R.id.trade0_note, R.id.trade0_net},
        {R.id.trade1, R.id.trade1_mark, R.id.trade1_pair, R.id.trade1_note, R.id.trade1_net},
        {R.id.trade2, R.id.trade2_mark, R.id.trade2_pair, R.id.trade2_note, R.id.trade2_net}
    };

    static void render(Context c, AppWidgetManager m, int id, boolean refreshing) {
        JSONObject v = Store.read(c, "view");
        long now = System.currentTimeMillis() / 1000;
        long stamp = v.optLong("stamp");
        boolean isDemo = v.optBoolean("is_demo", false);
        long effNow = isDemo ? (v.optLong("eff_now", stamp > 0 ? stamp : now)) : now;
        boolean live = isDemo || Snapshot.fresh(now, stamp, 180);
        boolean account = isDemo || Snapshot.fresh(now, v.optLong("balance_stamp"), 180);

        RemoteViews r = new RemoteViews(c.getPackageName(), R.layout.widget);
        JSONObject rt = Snapshot.obj(v, "runtime");
        JSONObject hs = RuntimeProjection.healthSummary(rt, effNow);
        int activeAlerts = hs.optInt("active", 0);

        // Header pill
        String modeLabel = stamp == 0 ? "● 未连接"
            : (activeAlerts > 0 ? ("● " + activeAlerts + " 异常待核")
            : ("● " + v.optString("mode", "只读观测") + (live ? "" : " · 历史")));
        r.setTextViewText(R.id.mode, modeLabel);
        r.setTextColor(R.id.mode, activeAlerts > 0 ? ROSE : (live ? TEAL : AMBER));

        // KPI row
        r.setTextViewText(R.id.balance, v.optString("balance", "—"));
        r.setTextViewText(R.id.balance_note, isDemo ? "在线演示账户"
            : (v.optLong("balance_stamp") > 0 ? ((account ? "回读 " : "上次 ") + format(v.optLong("balance_stamp"), "HH:mm")) : "等待账户回读"));

        boolean held = isDemo || Snapshot.fresh(now, v.optLong("position_stamp"), 180);
        String posVal = v.optString("positions", "—");
        r.setTextViewText(R.id.positions, posVal);
        r.setTextColor(R.id.positions, "待核实".equals(posVal) ? AMBER : TEXT);
        JSONArray heldArr = Snapshot.arr(v, "held");
        String posLabel;
        if ("0".equals(posVal)) posLabel = "空仓";
        else if ("待核实".equals(posVal) || "—".equals(posVal)) {
            int engOpen = v.optInt("engine_open_count", 0);
            posLabel = engOpen > 0 ? ("引擎" + engOpen + "仓·待核") : "待新回读";
        } else if (heldArr.length() == 0) posLabel = "持仓中";
        else if (heldArr.length() == 1) posLabel = "持仓 " + heldArr.optString(0, "").split("/")[0];
        else if (heldArr.length() == 2) posLabel = heldArr.optString(0, "").split("/")[0] + "·" + heldArr.optString(1, "").split("/")[0];
        else posLabel = heldArr.optString(0, "").split("/")[0] + "·" + heldArr.optString(1, "").split("/")[0] + " +" + (heldArr.length() - 2);
        r.setTextViewText(R.id.positions_note, v.optLong("position_stamp") == 0 ? "等待账户回读"
            : posLabel + (held ? "" : " · " + format(v.optLong("position_stamp"), "HH:mm")));

        int unresTop = hs.optInt("unresolved", 0);
        r.setTextViewText(R.id.cand_count, hs.optBoolean("fresh") ? String.valueOf(Math.max(0, unresTop)) : "—");
        r.setTextColor(R.id.cand_count, unresTop > 0 ? ROSE : TEXT);
        r.setTextViewText(R.id.cand_note, hs.optBoolean("fresh") ? ("挂单 " + rt.optInt("open_orders_count", 0)) : "待核实");

        // Engine + Health Ring
        double cpu = v.optDouble("cpu", -1);
        double memPct = v.optDouble("host_mem_pct", -1);
        String relTag = v.optString("release_tag", "");
        r.setTextViewText(R.id.service, "引擎" + (relTag.isEmpty() ? "" : (" " + relTag)) + " · " + v.optString("service", "等待快照"));
        r.setTextViewText(R.id.cpu_text, cpu >= 0 ? String.format(Locale.CHINA, "CPU %.0f%%", cpu) : "CPU —");
        r.setProgressBar(R.id.cpu, 100, (int) Math.max(0, Math.min(100, cpu)), false);
        r.setTextViewText(R.id.health_badge, hs.optString("badge", "状态待核实"));
        r.setTextColor(R.id.health_badge, activeAlerts > 0 ? ROSE : (hs.optBoolean("fresh") ? TEAL : AMBER));
        JSONArray vetos = Snapshot.arr(v, "veto_syms");
        String rightProt = hs.optBoolean("fresh")
            ? ((memPct >= 0 ? String.format(Locale.CHINA, "内存%.0f%% · ", memPct) : "")
                + (vetos.length() > 0 ? ("VETO " + vetos.length()) : ("未决 " + Math.max(0, unresTop))))
            : "—";
        r.setTextViewText(R.id.health_prot, rightProt);
        r.setTextViewText(R.id.health_detail, hs.optString("detail", "等待巡检与自愈状态"));
        Bundle options = m.getAppWidgetOptions(id);
        float density = c.getResources().getDisplayMetrics().density;
        float width = Math.max(240, options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 360))) - 44;
        r.setImageViewBitmap(R.id.health_chart, HealthChart.draw(rt, hs, effNow, width, Math.min(3f, density)));

        JSONObject cov = Snapshot.obj(v, "coverage");
        for (int i = 0; i < Board.FRAMES.length; i++) {
            JSONArray a = cov.optJSONArray(Board.FRAMES[i]);
            int n = a == null ? 0 : a.optInt(0), total = a == null ? 0 : a.optInt(1);
            boolean ok = live && total > 0;
            r.setTextViewText(COV[i], Board.FRAMES[i] + "  " + (ok ? (n + "/" + total) : "—"));
            r.setProgressBar(BAR[i], 100, ok ? Math.max(4, n * 100 / total) : 4, false);
            tint(r, BAR[i], ok && n == total ? BLUE : AMBER);
        }

        // Near-Trigger Top 3
        JSONArray topProx = Snapshot.arr(v, "top_prox");
        int wL = v.optInt("watch_long", 0), wS = v.optInt("watch_short", 0);
        r.setTextViewText(R.id.prox_meta, topProx.length() > 0 ? ("盯多 " + wL + " · 盯空 " + wS + (live ? "" : " · 历史")) : "等待快照");
        for (int i = 0; i < 3; i++) {
            int[] ids = PROX[i];
            JSONObject p = topProx.optJSONObject(i);
            if (p == null) {
                r.setViewVisibility(ids[0], i == 0 ? View.VISIBLE : View.GONE);
                if (i == 0) {
                    r.setTextViewText(ids[1], "暂无近触发合约"); r.setTextViewText(ids[2], "");
                    r.setTextViewText(ids[3], "点击刷新获取最新行情"); r.setTextViewText(ids[4], "—");
                    r.setProgressBar(ids[5], 100, 4, false); tint(r, ids[5], MUTED);
                }
                continue;
            }
            r.setViewVisibility(ids[0], View.VISIBLE);
            boolean isLong = "l".equals(p.optString("dir"));
            int color = isLong ? TEAL : ROSE;
            double gap = p.optDouble("gap", 0);
            int fill = p.optInt("fill", 10);
            r.setTextViewText(ids[1], p.optString("sym", "—"));
            r.setTextViewText(ids[2], isLong ? "↗ 多" : "↘ 空");
            r.setTextColor(ids[2], color);
            r.setTextViewText(ids[3], "触发 " + price(p.optDouble("trig", 0)) + " · 现 " + price(p.optDouble("close", 0)));
            r.setTextViewText(ids[4], String.format(Locale.CHINA, "距 %.2f%%", gap));
            r.setTextColor(ids[4], gap <= 1.0 ? color : TEXT);
            r.setProgressBar(ids[5], 100, Math.max(6, Math.min(100, fill)), false);
            tint(r, ids[5], color);
        }

        // Upcoming Calendar
        List<JSONObject> upcoming = RuntimeProjection.upcoming(rt, effNow);
        r.setTextViewText(R.id.cal_meta, upcoming.isEmpty() ? "暂无未来日程" : ("共 " + upcoming.size() + " 项 · 北京"));
        for (int i = 0; i < 2; i++) {
            int[] ids = CAL[i];
            if (i >= upcoming.size()) {
                r.setViewVisibility(ids[0], i == 0 ? View.VISIBLE : View.GONE);
                if (i == 0) {
                    r.setInt(ids[1], "setColorFilter", MUTED);
                    r.setTextViewText(ids[2], "暂无可列出的未来日程");
                    r.setTextViewText(ids[3], "");
                }
                continue;
            }
            JSONObject ev = upcoming.get(i);
            r.setViewVisibility(ids[0], View.VISIBLE);
            String title = ev.optString("title", "日程").replace("公布日程", "").replace(" · 财报日程", " 财报");
            long at = Snapshot.at(ev.optString("at"));
            String dateStr = ev.optString("date", "");
            String when = at > 0 ? format(at, "MM-dd HH:mm") : (dateStr.length() >= 10 ? dateStr.substring(5, 10) : "日期待定");
            long diffSec = at > 0 ? (at - effNow) : -1;
            String cd = "";
            if (diffSec >= 0) {
                if (diffSec < 3600) cd = " · <1h";
                else if (diffSec < 86400) cd = " · " + (diffSec / 3600) + "h";
                else cd = " · " + Math.max(1, (diffSec + 43200) / 86400) + "天";
            }
            boolean isEarnings = ev.optString("title", "").contains("财报");
            int col = (diffSec >= 0 && diffSec < 86400) ? ROSE : (isEarnings ? AMBER : BLUE);
            r.setInt(ids[1], "setColorFilter", col);
            r.setTextViewText(ids[2], title);
            r.setTextViewText(ids[3], when + cd);
            r.setTextColor(ids[3], col);
        }

        // Recent Closed Trades (prioritized visibility + real PnL from analytics)
        JSONArray trades = Snapshot.arr(v, "trades");
        JSONObject perf = Snapshot.obj(v, "perf");
        int totalClosed = Math.max(trades.length(), Math.max(v.optInt("trades_total", 0), perf.optInt("total", 0)));
        String metaTxt;
        if (trades.length() == 0) metaTxt = "暂无已平仓记录";
        else if (!v.optString("trades_net").isEmpty()) metaTxt = "近 " + trades.length() + " 笔  " + v.optString("trades_net") + "U";
        else if (perf.has("cum_pct") && Double.isFinite(perf.optDouble("cum_pct", Double.NaN)))
            metaTxt = "共 " + totalClosed + " 笔 · 累计 " + String.format(Locale.CHINA, "%+.1f%%", perf.optDouble("cum_pct", 0));
        else metaTxt = "近 " + trades.length() + " 笔";
        r.setTextViewText(R.id.trades_meta, metaTxt);
        for (int i = 0; i < 3; i++) {
            JSONObject t = trades.optJSONObject(i);
            int[] ids = TRADE[i];
            if (t == null) {
                r.setViewVisibility(ids[0], i == 0 ? View.VISIBLE : View.GONE);
                if (i == 0) {
                    r.setTextViewText(ids[2], "—"); r.setTextViewText(ids[3], "暂无平仓记录"); r.setTextViewText(ids[4], "");
                    r.setInt(ids[1], "setColorFilter", MUTED);
                }
                continue;
            }
            r.setViewVisibility(ids[0], View.VISIBLE);
            String net = t.optString("net", "");
            int color = net.isEmpty() ? MUTED : (net.startsWith("-") ? ROSE : TEAL);
            r.setInt(ids[1], "setColorFilter", color);
            r.setTextViewText(ids[2], t.optString("pair", "—"));
            String side = t.optString("side", "");
            String sideTag = "SHORT".equalsIgnoreCase(side) ? "空 · " : ("LONG".equalsIgnoreCase(side) ? "多 · " : "");
            long closedTs = t.optLong("closed", 0);
            r.setTextViewText(ids[3], sideTag + t.optString("exit", "已平仓") + (closedTs > 0 ? (" · " + date(closedTs)) : ""));
            r.setTextViewText(ids[4], net.isEmpty() ? "—" : (net.endsWith("%") ? net : (net + "U")));
            r.setTextColor(ids[4], color);
        }

        r.setTextViewText(R.id.stamp, refreshing ? "正在即时刷新…" : (stamp == 0 ? "点击打开连接" : (isDemo ? "Demo · " : "快照 ") + date(stamp)));
        r.setTextViewText(R.id.refresh, refreshing ? "刷新中" : "刷新");

        int height = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 520));
        boolean large = c.getResources().getConfiguration().fontScale > 1.2f;
        r.setViewVisibility(R.id.trades_card, height < 380 || (large && height < 430) ? View.GONE : View.VISIBLE);
        r.setViewVisibility(R.id.cal_card, height < 450 || (large && height < 510) ? View.GONE : View.VISIBLE);
        r.setViewVisibility(R.id.engine_card, View.VISIBLE);
        r.setViewVisibility(R.id.prox_card, View.VISIBLE);

        int flags = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
        r.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(c, 1, new Intent(c, MainActivity.class), flags));
        Intent consoleIntent = new Intent(c, ConsoleActivity.class)
            .putExtra(ConsoleActivity.EXTRA_HASH, "#console")
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        r.setOnClickPendingIntent(R.id.open, PendingIntent.getActivity(c, 2, consoleIntent, flags));
        r.setOnClickPendingIntent(R.id.refresh, PendingIntent.getBroadcast(c, 3, new Intent(c, AtlasWidget.class).setAction("io.atlasrisk.REFRESH"), flags));
        m.updateAppWidget(id, r);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) render(c, m, id, false);
        RefreshJob.schedule(c, false);
        RefreshJob.fetchAsync(c, null);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        render(c, m, id, false);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        super.onReceive(c, i);
        String action = i == null ? null : i.getAction();
        if ("io.atlasrisk.REFRESH".equals(action) || RefreshJob.ACTION_ALARM_REFRESH.equals(action)) {
            if ("io.atlasrisk.REFRESH".equals(action)) updateAll(c, true);
            final PendingResult pr = goAsync();
            Context app = c.getApplicationContext();
            new Thread(() -> {
                try {
                    RefreshJob.fetchSync(app, null);
                    AtlasWidget.updateAll(app, false);
                    RefreshJob.scheduleAlarm(app);
                } finally {
                    pr.finish();
                }
            }, "Atlas-broadcast-fetch").start();
        } else if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            updateAll(c, false);
            RefreshJob.schedule(c, false);
        }
    }

    @Override
    public void onDisabled(Context c) {
        android.app.job.JobScheduler js = c.getSystemService(android.app.job.JobScheduler.class);
        if (js != null) js.cancel(RefreshJob.PERIODIC);
        RefreshJob.cancelAlarm(c);
    }
}
