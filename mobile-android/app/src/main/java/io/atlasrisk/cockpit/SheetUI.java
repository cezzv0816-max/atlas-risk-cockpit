package io.atlasrisk.cockpit;

import android.app.Activity;
import android.app.Dialog;
import android.graphics.*;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.text.TextUtils;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.util.*;

/** Institutional Obsidian dark bottom-sheet renderer for Atlas Risk Cockpit (zero third-party deps, API 26+). */
final class SheetUI {
    static final int SHEET_TOP = Color.rgb(18, 24, 38);
    static final int SHEET_BOT = Color.rgb(9, 13, 22);
    static final int CARD_BG   = Color.argb(230, 21, 29, 44);
    static final int CARD_SUB  = Color.argb(170, 15, 21, 33);
    static final int BORDER    = Color.argb(38, 200, 218, 244);
    static final int TEXT      = Color.rgb(240, 244, 250);
    static final int MUTED     = Color.rgb(154, 170, 194);
    static final int DIM       = Color.rgb(112, 128, 152);
    static final int TEAL      = Color.rgb(126, 194, 177);
    static final int CORAL     = Color.rgb(223, 116, 99);
    static final int GOLD      = Color.rgb(235, 209, 151);
    static final int ICE       = Color.rgb(154, 208, 220);

    private static int dp(Activity act, float n) {
        return Math.round(n * act.getResources().getDisplayMetrics().density);
    }

    private static GradientDrawable rounded(int fill, int stroke, int radiusPx) {
        GradientDrawable gd = new GradientDrawable();
        gd.setCornerRadius(radiusPx);
        gd.setColor(fill);
        if (stroke != 0) gd.setStroke(Math.max(1, radiusPx > 0 ? 2 : 1), stroke);
        return gd;
    }

    private static GradientDrawable sheetBg(Activity act) {
        float r = dp(act, 22);
        GradientDrawable gd = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{SHEET_TOP, SHEET_BOT});
        gd.setCornerRadii(new float[]{r, r, r, r, 0, 0, 0, 0});
        gd.setStroke(dp(act, 1), Color.argb(56, 210, 226, 248));
        return gd;
    }

    private static TextView txt(Activity act, String s, float sp, int color, boolean bold) {
        TextView tv = new TextView(act);
        tv.setText(s);
        tv.setTextSize(sp);
        tv.setTextColor(color);
        tv.setTypeface(Typeface.create(bold ? "sans-serif-medium" : "sans-serif", bold ? Typeface.BOLD : Typeface.NORMAL));
        tv.setFontFeatureSettings("tnum");
        return tv;
    }

    private static TextView pill(Activity act, String label, int fg, int alphaFill) {
        TextView tv = txt(act, label, 10.5f, fg, true);
        tv.setPadding(dp(act, 8), dp(act, 3), dp(act, 8), dp(act, 3));
        tv.setSingleLine(true);
        int bg = Color.argb(alphaFill, Color.red(fg), Color.green(fg), Color.blue(fg));
        int st = Color.argb(Math.min(180, alphaFill * 3), Color.red(fg), Color.green(fg), Color.blue(fg));
        tv.setBackground(rounded(bg, st, dp(act, 99)));
        return tv;
    }

    private static LinearLayout sectionRow(Activity act, String title, String rightMeta, int accent, int topMarginDp) {
        LinearLayout row = new LinearLayout(act);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(act, topMarginDp);
        lp.bottomMargin = dp(act, 7);
        row.setLayoutParams(lp);
        View dot = new View(act);
        dot.setBackground(rounded(accent, 0, dp(act, 99)));
        LinearLayout.LayoutParams dlp = new LinearLayout.LayoutParams(dp(act, 3.5f), dp(act, 13));
        dlp.rightMargin = dp(act, 7);
        row.addView(dot, dlp);
        TextView hdr = txt(act, title, 12.5f, TEXT, true);
        hdr.setLetterSpacing(0.03f);
        row.addView(hdr, new LinearLayout.LayoutParams(0, -2, 1f));
        if (rightMeta != null && !rightMeta.isEmpty()) row.addView(txt(act, rightMeta, 11f, MUTED, false));
        return row;
    }

    private static LinearLayout itemCard(Activity act, int accentBarColor) {
        LinearLayout outer = new LinearLayout(act);
        outer.setOrientation(LinearLayout.HORIZONTAL);
        outer.setBackground(rounded(CARD_BG, BORDER, dp(act, 12)));
        outer.setPadding(dp(act, 11), dp(act, 10), dp(act, 12), dp(act, 10));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.bottomMargin = dp(act, 7);
        outer.setLayoutParams(lp);
        if (accentBarColor != 0) {
            View bar = new View(act);
            bar.setBackground(rounded(accentBarColor, 0, dp(act, 4)));
            LinearLayout.LayoutParams blp = new LinearLayout.LayoutParams(dp(act, 3), -1);
            blp.rightMargin = dp(act, 10);
            outer.addView(bar, blp);
        }
        return outer;
    }

    private static LinearLayout miniStat(Activity act, String label, String value, int valColor) {
        LinearLayout box = new LinearLayout(act);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(dp(act, 6), dp(act, 8), dp(act, 6), dp(act, 8));
        box.setBackground(rounded(CARD_SUB, Color.argb(30, 255, 255, 255), dp(act, 10)));
        TextView v = txt(act, value, 15.5f, valColor, true);
        v.setSingleLine(true);
        box.addView(v);
        TextView l = txt(act, label, 10f, MUTED, false);
        l.setPadding(0, dp(act, 2), 0, 0);
        l.setSingleLine(true);
        box.addView(l);
        return box;
    }

    private static Button sheetBtn(Activity act, String label, int bg, int stroke, int fg, boolean bold, View.OnClickListener onClick) {
        Button b = new Button(act);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(13f);
        b.setTextColor(fg);
        if (bold) b.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        b.setMinHeight(dp(act, 42));
        b.setPadding(dp(act, 14), dp(act, 8), dp(act, 14), dp(act, 8));
        b.setBackground(rounded(bg, stroke, dp(act, 12)));
        b.setOnClickListener(onClick);
        return b;
    }

    private static final class SheetShell {
        final Dialog dialog;
        final LinearLayout body;
        SheetShell(Dialog d, LinearLayout b) { this.dialog = d; this.body = b; }
    }

    private static SheetShell openShell(Activity act, String title, String subtitle, String primaryLabel, Runnable primaryAction) {
        Dialog dlg = new Dialog(act, android.R.style.Theme_Material_NoActionBar);
        Window w = dlg.getWindow();
        if (w != null) {
            w.requestFeature(Window.FEATURE_NO_TITLE);
            w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
            w.addFlags(WindowManager.LayoutParams.FLAG_DIM_BEHIND);
            w.setDimAmount(0.72f);
            w.setGravity(Gravity.BOTTOM);
            w.setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        }

        LinearLayout sheet = new LinearLayout(act);
        sheet.setOrientation(LinearLayout.VERTICAL);
        sheet.setBackground(sheetBg(act));
        sheet.setPadding(dp(act, 16), dp(act, 10), dp(act, 16), dp(act, 14));

        View handle = new View(act);
        handle.setBackground(rounded(Color.argb(80, 200, 218, 244), 0, dp(act, 99)));
        LinearLayout.LayoutParams hlp = new LinearLayout.LayoutParams(dp(act, 42), dp(act, 4));
        hlp.gravity = Gravity.CENTER_HORIZONTAL;
        hlp.bottomMargin = dp(act, 12);
        sheet.addView(handle, hlp);

        LinearLayout head = new LinearLayout(act);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout titles = new LinearLayout(act);
        titles.setOrientation(LinearLayout.VERTICAL);
        titles.addView(txt(act, title, 16.5f, TEXT, true));
        if (subtitle != null && !subtitle.isEmpty()) {
            TextView sub = txt(act, subtitle, 11f, MUTED, false);
            sub.setPadding(0, dp(act, 2), 0, 0);
            titles.addView(sub);
        }
        head.addView(titles, new LinearLayout.LayoutParams(0, -2, 1f));

        TextView closeX = txt(act, "✕", 14f, MUTED, true);
        closeX.setGravity(Gravity.CENTER);
        closeX.setBackground(rounded(Color.argb(28, 255, 255, 255), Color.argb(38, 255, 255, 255), dp(act, 99)));
        closeX.setOnClickListener(v -> dlg.dismiss());
        head.addView(closeX, new LinearLayout.LayoutParams(dp(act, 32), dp(act, 32)));
        sheet.addView(head);

        View div = new View(act);
        div.setBackgroundColor(Color.argb(24, 255, 255, 255));
        LinearLayout.LayoutParams dlp = new LinearLayout.LayoutParams(-1, dp(act, 1));
        dlp.topMargin = dp(act, 11);
        dlp.bottomMargin = dp(act, 8);
        sheet.addView(div, dlp);

        int maxBodyH = Math.round(act.getResources().getDisplayMetrics().heightPixels * 0.68f);
        ScrollView sv = new ScrollView(act) {
            @Override
            protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
                super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(maxBodyH, MeasureSpec.AT_MOST));
            }
        };
        sv.setVerticalScrollBarEnabled(false);
        LinearLayout body = new LinearLayout(act);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setPadding(0, dp(act, 2), 0, dp(act, 8));
        sv.addView(body, new FrameLayout.LayoutParams(-1, -2));
        sheet.addView(sv, new LinearLayout.LayoutParams(-1, -2));

        LinearLayout foot = new LinearLayout(act);
        foot.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams flp = new LinearLayout.LayoutParams(-1, -2);
        flp.topMargin = dp(act, 10);
        if (primaryLabel != null && primaryAction != null) {
            Button pBtn = sheetBtn(act, primaryLabel, Color.argb(52, 126, 194, 177), Color.argb(130, 126, 194, 177), TEXT, true, v -> {
                dlg.dismiss();
                primaryAction.run();
            });
            LinearLayout.LayoutParams plp = new LinearLayout.LayoutParams(0, -2, 1.3f);
            plp.rightMargin = dp(act, 8);
            foot.addView(pBtn, plp);
        }
        Button cBtn = sheetBtn(act, Lang.t(act, "关闭", "Close"), Color.argb(24, 255, 255, 255), Color.argb(45, 255, 255, 255), MUTED, false, v -> dlg.dismiss());
        foot.addView(cBtn, new LinearLayout.LayoutParams(0, -2, 1f));
        sheet.addView(foot, flp);

        sheet.setOnApplyWindowInsetsListener((v, insets) -> {
            int bottom = Build.VERSION.SDK_INT >= 30
                ? insets.getInsets(WindowInsets.Type.navigationBars()).bottom
                : insets.getSystemWindowInsetBottom();
            v.setPadding(dp(act, 16), dp(act, 10), dp(act, 16), dp(act, 14) + bottom);
            return insets;
        });

        dlg.setContentView(sheet);
        dlg.setCanceledOnTouchOutside(true);
        dlg.show();
        if (w != null) {
            w.setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            w.setGravity(Gravity.BOTTOM);
        }
        return new SheetShell(dlg, body);
    }

    static void showRadar(Activity act, JSONObject v, Runnable openConsole) {
        boolean en = Lang.isEn(act);
        int wL = v.optInt("watch_long", 0), wS = v.optInt("watch_short", 0);
        int wB = v.optInt("watch_blocked", 0), wSt = v.optInt("watch_standby", 0);
        JSONArray vetos = Snapshot.arr(v, "veto_syms");
        long stamp = v.optLong("stamp", 0);
        SheetShell sh = openShell(act,
            en ? "31-Contract Regime & Derivatives Radar" : "31 合约态势与衍生品雷达",
            (en ? "4h Trend Filter · Crowding & Breakout Proximity" : "全盘顺势分流 · 大户拥挤与 4h 突破距") + (stamp > 0 ? (" · " + AtlasWidget.format(stamp, "HH:mm")) : ""),
            en ? "⚡ Open Web Console" : "⚡ 进入网页控制页", openConsole);
        LinearLayout body = sh.body;

        LinearLayout strip = new LinearLayout(act);
        strip.setOrientation(LinearLayout.HORIZONTAL);
        String[] labels = en ? new String[]{"Long", "Short", "Blocked", "Standby", "VETO"} : new String[]{"盯多", "盯空", "逆滤", "冷却", "VETO"};
        String[] vals = {String.valueOf(wL), String.valueOf(wS), String.valueOf(wB), String.valueOf(wSt), String.valueOf(vetos.length())};
        int[] cols = {TEAL, CORAL, GOLD, MUTED, vetos.length() > 0 ? CORAL : DIM};
        for (int i = 0; i < 5; i++) {
            LinearLayout cell = miniStat(act, labels[i], vals[i], cols[i]);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1f);
            if (i < 4) lp.rightMargin = dp(act, 6);
            strip.addView(cell, lp);
        }
        body.addView(strip);

        LinearLayout filterRow = new LinearLayout(act);
        filterRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams frLp = new LinearLayout.LayoutParams(-1, -2);
        frLp.topMargin = dp(act, 10);
        body.addView(filterRow, frLp);

        LinearLayout contentHost = new LinearLayout(act);
        contentHost.setOrientation(LinearLayout.VERTICAL);
        body.addView(contentHost, new LinearLayout.LayoutParams(-1, -2));

        String[] tabs = en ? new String[]{"All", "Crowding", "Long Q", "Short Q"} : new String[]{"全部", "拥挤异动", "盯多队列", "盯空队列"};
        TextView[] tabViews = new TextView[tabs.length];
        Runnable[] renderers = new Runnable[1];
        int[] activeTab = {0};

        renderers[0] = () -> {
            for (int i = 0; i < tabViews.length; i++) {
                boolean sel = i == activeTab[0];
                tabViews[i].setTextColor(sel ? Color.rgb(12, 16, 24) : MUTED);
                tabViews[i].setBackground(rounded(
                    sel ? GOLD : Color.argb(20, 255, 255, 255),
                    sel ? GOLD : Color.argb(34, 255, 255, 255),
                    dp(act, 99)));
            }
            contentHost.removeAllViews();
            int mode = activeTab[0];

            if (mode == 0 || mode == 1) {
                JSONObject dr = Snapshot.obj(v, "deriv_radar");
                JSONArray drItems = Snapshot.arr(dr, "items");
                String drMeta = en
                    ? ("Block " + dr.optInt("block", 0) + " · Warn " + dr.optInt("warn", 0) + " · Watch " + dr.optInt("watch", 0))
                    : ("硬拦 " + dr.optInt("block", 0) + " · 预警 " + dr.optInt("warn", 0) + " · 关注 " + dr.optInt("watch", 0));
                contentHost.addView(sectionRow(act, en ? "Whale Crowding & Funding Anomalies" : "衍生品大户拥挤与费率异动", drMeta, GOLD, 12));
                if (drItems.length() == 0) {
                    contentHost.addView(txt(act, en ? "No extreme crowding or funding anomalies right now." : "当前暂无显著衍生品拥挤或费率异动。", 12f, MUTED, false));
                } else {
                    int limit = mode == 1 ? drItems.length() : Math.min(8, drItems.length());
                    for (int i = 0; i < limit; i++) {
                        JSONObject it = drItems.optJSONObject(i);
                        if (it == null) continue;
                        String lvl = it.optString("lvl", "").toUpperCase(Locale.US);
                        String rawTag = it.optString("tag", lvl.isEmpty() ? "异动" : lvl);
                        String tag = Lang.trTag(en, rawTag);
                        boolean isBlock = "BLOCK".equals(lvl) || it.optBoolean("gate", false);
                        boolean isShortCrowded = rawTag.contains("空") || rawTag.toLowerCase(Locale.US).contains("short");
                        int accent = isBlock ? CORAL : (isShortCrowded ? CORAL : ("WARN".equals(lvl) ? GOLD : ICE));

                        LinearLayout card = itemCard(act, accent);
                        LinearLayout col = new LinearLayout(act);
                        col.setOrientation(LinearLayout.VERTICAL);

                        LinearLayout top = new LinearLayout(act);
                        top.setGravity(Gravity.CENTER_VERTICAL);
                        top.addView(txt(act, it.optString("sym", "—"), 14f, TEXT, true));
                        top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 8), 1));
                        top.addView(pill(act, tag, accent, 38));
                        top.addView(new View(act), new LinearLayout.LayoutParams(0, 1, 1f));
                        double pr = it.optDouble("posr", Double.NaN);
                        if (Double.isFinite(pr)) {
                            top.addView(txt(act, String.format(Locale.US, en ? "L/S %.2f" : "多空比 %.2f", pr), 11.5f, pr >= 2.0 ? GOLD : (pr <= 0.6 ? CORAL : ICE), true));
                        }
                        col.addView(top);

                        LinearLayout subRow = new LinearLayout(act);
                        subRow.setOrientation(LinearLayout.HORIZONTAL);
                        LinearLayout.LayoutParams srlp = new LinearLayout.LayoutParams(-1, -2);
                        srlp.topMargin = dp(act, 5);
                        double oi = it.optDouble("oi4h", Double.NaN);
                        double fund = it.optDouble("fund", Double.NaN);
                        if (Double.isFinite(oi)) {
                            TextView tOi = txt(act, String.format(Locale.US, "4h OI %+.1f%%", oi), 11f, oi >= 0 ? TEAL : CORAL, false);
                            LinearLayout.LayoutParams olp = new LinearLayout.LayoutParams(-2, -2);
                            olp.rightMargin = dp(act, 12);
                            subRow.addView(tOi, olp);
                        }
                        if (Double.isFinite(fund)) {
                            int fc = fund < -0.01 ? CORAL : (fund > 0.02 ? GOLD : MUTED);
                            subRow.addView(txt(act, String.format(Locale.US, en ? "8h Fund %+.3f%%" : "8h 费率 %+.3f%%", fund), 11f, fc, false));
                        }
                        if (subRow.getChildCount() > 0) col.addView(subRow, srlp);

                        if (Double.isFinite(pr) && pr > 0) {
                            double longShare = pr / (1.0 + pr);
                            LinearLayout barWrap = new LinearLayout(act);
                            barWrap.setOrientation(LinearLayout.HORIZONTAL);
                            LinearLayout.LayoutParams bwlp = new LinearLayout.LayoutParams(-1, dp(act, 3.5f));
                            bwlp.topMargin = dp(act, 6);
                            View vL = new View(act);
                            vL.setBackground(rounded(TEAL, 0, dp(act, 3)));
                            View vS = new View(act);
                            vS.setBackground(rounded(CORAL, 0, dp(act, 3)));
                            barWrap.addView(vL, new LinearLayout.LayoutParams(0, -1, (float) Math.max(0.06, Math.min(0.94, longShare))));
                            barWrap.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 2), -1));
                            barWrap.addView(vS, new LinearLayout.LayoutParams(0, -1, (float) Math.max(0.06, Math.min(0.94, 1.0 - longShare))));
                            col.addView(barWrap, bwlp);
                        }

                        card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
                        contentHost.addView(card);
                    }
                }
            }

            if (mode == 0 || mode == 2 || mode == 3) {
                JSONArray rawProx = Snapshot.arr(v, "all_prox");
                if (rawProx.length() == 0) rawProx = Snapshot.arr(v, "top_prox");
                List<JSONObject> filtered = new ArrayList<>();
                for (JSONObject p : Snapshot.list(rawProx)) {
                    boolean isL = "l".equals(p.optString("dir"));
                    if (mode == 2 && !isL) continue;
                    if (mode == 3 && isL) continue;
                    filtered.add(p);
                }
                String secTitle = en
                    ? (mode == 2 ? "Long Breakout Queue" : (mode == 3 ? "Short Breakout Queue" : "All Armed Contracts"))
                    : (mode == 2 ? "盯多突破队列" : (mode == 3 ? "盯空突破队列" : "全部待触发队列"));
                contentHost.addView(sectionRow(act, secTitle, en ? (filtered.size() + " Pairs · 4h Distance") : ("共 " + filtered.size() + " 标的 · 4h 突破距"), ICE, 12));
                if (filtered.isEmpty()) {
                    contentHost.addView(txt(act, en ? "No armed contracts in this direction." : "该方向当前暂无待触发标的。", 12f, MUTED, false));
                } else {
                    for (int i = 0; i < filtered.size(); i++) {
                        JSONObject p = filtered.get(i);
                        boolean isL = "l".equals(p.optString("dir"));
                        int colDir = isL ? TEAL : CORAL;
                        double gap = p.optDouble("gap", 0);
                        int fill = Math.max(8, Math.min(100, p.optInt("fill", (int) Math.round(100 - gap * 10))));

                        LinearLayout card = itemCard(act, colDir);
                        LinearLayout col = new LinearLayout(act);
                        col.setOrientation(LinearLayout.VERTICAL);

                        LinearLayout top = new LinearLayout(act);
                        top.setGravity(Gravity.CENTER_VERTICAL);
                        top.addView(txt(act, String.format(Locale.US, "%02d", i + 1), 11f, DIM, true), new LinearLayout.LayoutParams(dp(act, 22), -2));
                        top.addView(txt(act, p.optString("sym", "—"), 14f, TEXT, true));
                        top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 7), 1));
                        top.addView(pill(act, isL ? (en ? "↗ LONG" : "↗ 盯多") : (en ? "↘ SHORT" : "↘ 盯空"), colDir, 36));
                        top.addView(new View(act), new LinearLayout.LayoutParams(0, 1, 1f));
                        top.addView(txt(act, String.format(Locale.US, en ? "%.2f%%" : "距 %.2f%%", gap), 13f, gap <= 1.0 ? GOLD : colDir, true));
                        col.addView(top);

                        LinearLayout track = new LinearLayout(act);
                        track.setBackground(rounded(Color.argb(26, 255, 255, 255), 0, dp(act, 4)));
                        LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-1, dp(act, 4));
                        tlp.topMargin = dp(act, 6);
                        View fillView = new View(act);
                        fillView.setBackground(rounded(colDir, 0, dp(act, 4)));
                        track.addView(fillView, new LinearLayout.LayoutParams(0, -1, fill));
                        if (fill < 100) track.addView(new View(act), new LinearLayout.LayoutParams(0, -1, 100 - fill));
                        col.addView(track, tlp);

                        TextView sub = txt(act,
                            (en ? "Mark " : "现价 ") + AtlasWidget.price(p.optDouble("close", 0))
                            + (en ? "   ·   4h Trigger " : "   ·   4h 触发轨 ") + AtlasWidget.price(p.optDouble("trig", 0)),
                            11f, MUTED, false);
                        sub.setPadding(0, dp(act, 5), 0, 0);
                        col.addView(sub);

                        card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
                        contentHost.addView(card);
                    }
                }
            }
        };

        for (int i = 0; i < tabs.length; i++) {
            final int idx = i;
            TextView tb = txt(act, tabs[i], 11.5f, MUTED, true);
            tb.setGravity(Gravity.CENTER);
            tb.setPadding(dp(act, 10), dp(act, 6), dp(act, 10), dp(act, 6));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1f);
            if (i < tabs.length - 1) lp.rightMargin = dp(act, 6);
            tb.setOnClickListener(view -> { activeTab[0] = idx; renderers[0].run(); });
            tabViews[i] = tb;
            filterRow.addView(tb, lp);
        }
        renderers[0].run();
    }

    static void showTrades(Activity act, JSONObject v, Runnable openConsole) {
        JSONObject perf = Snapshot.obj(v, "perf");
        JSONArray all = Snapshot.arr(v, "trades_all");
        if (all.length() == 0) all = Snapshot.arr(v, "trades");
        int totalClosed = Math.max(all.length(), perf.optInt("total", 0));

        SheetShell sh = openShell(act, "近期成交与复盘",
            "共 " + totalClosed + " 笔已平仓 · 北京时间结算口径",
            "⚡ 去控制页看净值曲线", openConsole);
        LinearLayout body = sh.body;

        if (perf.length() > 0) {
            double cum = perf.optDouble("cum_pct", Double.NaN);
            double dd = perf.optDouble("dd_pct", Double.NaN);
            double wr = perf.optDouble("win_pct", Double.NaN);
            double rr = perf.optDouble("rr", Double.NaN);
            double pf = perf.optDouble("pf", Double.NaN);
            int cap = perf.optInt("trend_n", 0), tri = perf.optInt("trial_n", 0);

            LinearLayout row1 = new LinearLayout(act);
            row1.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams lp1 = new LinearLayout.LayoutParams(0, -2, 1f);
            lp1.rightMargin = dp(act, 6);
            row1.addView(miniStat(act, "累计收益", Double.isFinite(cum) ? String.format(Locale.CHINA, "%+.2f%%", cum) : "—", Double.isFinite(cum) && cum >= 0 ? TEAL : CORAL), lp1);
            LinearLayout.LayoutParams lp2 = new LinearLayout.LayoutParams(0, -2, 1f);
            lp2.rightMargin = dp(act, 6);
            row1.addView(miniStat(act, "胜率", Double.isFinite(wr) ? String.format(Locale.CHINA, "%.1f%%", wr) : "—", Double.isFinite(wr) && wr >= 45 ? TEAL : GOLD), lp2);
            row1.addView(miniStat(act, "最大回撤", Double.isFinite(dd) ? String.format(Locale.CHINA, "%.2f%%", dd) : "—", CORAL), new LinearLayout.LayoutParams(0, -2, 1f));
            body.addView(row1);

            LinearLayout row2 = new LinearLayout(act);
            row2.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams r2lp = new LinearLayout.LayoutParams(-1, -2);
            r2lp.topMargin = dp(act, 6);
            LinearLayout.LayoutParams lpa = new LinearLayout.LayoutParams(0, -2, 1f);
            lpa.rightMargin = dp(act, 6);
            row2.addView(miniStat(act, "盈亏比", Double.isFinite(rr) ? String.format(Locale.CHINA, "%.2f:1", rr) : "—", ICE), lpa);
            LinearLayout.LayoutParams lpb = new LinearLayout.LayoutParams(0, -2, 1f);
            lpb.rightMargin = dp(act, 6);
            row2.addView(miniStat(act, "盈利因子 PF", Double.isFinite(pf) ? String.format(Locale.CHINA, "%.2f", pf) : "—", GOLD), lpb);
            row2.addView(miniStat(act, "捕获 / 试错", cap + " / " + tri, TEXT), new LinearLayout.LayoutParams(0, -2, 1f));
            body.addView(row2, r2lp);
        }

        body.addView(sectionRow(act, "最近平仓流水", "最新 " + all.length() + " 笔", TEAL, 12));
        if (all.length() == 0) {
            body.addView(txt(act, "暂无已平仓成交记录，可点击刷新重新拉取。", 12.5f, MUTED, false));
            return;
        }
        for (int i = 0; i < all.length(); i++) {
            JSONObject t = all.optJSONObject(i);
            if (t == null) continue;
            String net = t.optString("net", "");
            boolean isLoss = net.startsWith("-");
            boolean isWin = !net.isEmpty() && !isLoss;
            int colVal = isWin ? TEAL : (isLoss ? CORAL : MUTED);
            String side = t.optString("side", "");
            boolean isShort = "SHORT".equalsIgnoreCase(side);
            boolean isLong = "LONG".equalsIgnoreCase(side);

            LinearLayout card = itemCard(act, colVal);
            LinearLayout col = new LinearLayout(act);
            col.setOrientation(LinearLayout.VERTICAL);

            LinearLayout top = new LinearLayout(act);
            top.setGravity(Gravity.CENTER_VERTICAL);
            top.addView(txt(act, t.optString("pair", "—"), 14.5f, TEXT, true));
            if (isLong || isShort) {
                top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 7), 1));
                top.addView(pill(act, isShort ? "空" : "多", isShort ? CORAL : TEAL, 38));
            }
            top.addView(new View(act), new LinearLayout.LayoutParams(0, 1, 1f));
            String netDisp = net.isEmpty() ? "—" : (net.endsWith("%") ? net : (net + " U"));
            top.addView(txt(act, netDisp, 14.5f, colVal, true));
            col.addView(top);

            StringBuilder sub = new StringBuilder();
            sub.append(t.optString("exit", "已平仓"));
            long closed = t.optLong("closed", 0);
            if (closed > 0) sub.append(" · ").append(AtlasWidget.date(closed));
            double holdH = t.optDouble("hold_h", Double.NaN);
            if (Double.isFinite(holdH)) sub.append(String.format(Locale.CHINA, " · %.1fh", holdH));
            double acctPct = t.optDouble("acct_pct", Double.NaN);
            if (Double.isFinite(acctPct) && !net.endsWith("%")) sub.append(String.format(Locale.CHINA, " · 账户 %+.2f%%", acctPct));
            TextView tvSub = txt(act, sub.toString(), 11f, MUTED, false);
            tvSub.setPadding(0, dp(act, 4), 0, 0);
            col.addView(tvSub);

            card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
            body.addView(card);
        }
    }

    static void showCalendar(Activity act, JSONObject rt, long now) {
        List<JSONObject> list = RuntimeProjection.upcoming(rt, now);
        SheetShell sh = openShell(act, "财报与宏观日程",
            "共 " + list.size() + " 项日程（北京时间）", null, null);
        LinearLayout body = sh.body;
        if (list.isEmpty()) {
            body.addView(txt(act, "暂无可列出的未来日程。", 12.5f, MUTED, false));
            return;
        }
        for (int i = 0; i < Math.min(30, list.size()); i++) {
            JSONObject ev = list.get(i);
            String title = ev.optString("title", "日程").replace("公布日程", "");
            boolean isEarnings = title.contains("财报");
            long at = Snapshot.at(ev.optString("at"));
            String dateStr = ev.optString("date", "");
            long diff = at > 0 ? (at - now) : -1;
            String cd = "";
            if (diff >= 0) {
                if (diff < 3600) cd = "<1h";
                else if (diff < 86400) cd = (diff / 3600) + "h";
                else cd = Math.max(1, (diff + 43200) / 86400) + "天";
            }
            int accent = (diff >= 0 && diff < 86400) ? CORAL : (isEarnings ? GOLD : ICE);

            LinearLayout card = itemCard(act, accent);
            LinearLayout col = new LinearLayout(act);
            col.setOrientation(LinearLayout.VERTICAL);

            LinearLayout top = new LinearLayout(act);
            top.setGravity(Gravity.CENTER_VERTICAL);
            TextView tvT = txt(act, title, 13f, TEXT, true);
            tvT.setMaxLines(2);
            tvT.setEllipsize(TextUtils.TruncateAt.END);
            top.addView(tvT, new LinearLayout.LayoutParams(0, -2, 1f));
            if (!cd.isEmpty()) {
                top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 8), 1));
                top.addView(pill(act, cd, accent, 38));
            }
            col.addView(top);

            String when = at > 0 ? (AtlasWidget.date(at) + " 北京") : (dateStr + " · 仅日期");
            String src = ev.optString("source", "");
            if (src.startsWith("http")) src = "官方来源";
            TextView tvS = txt(act, when + (src.isEmpty() ? "" : (" · " + src)), 11f, MUTED, false);
            tvS.setPadding(0, dp(act, 4), 0, 0);
            col.addView(tvS);

            card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
            body.addView(card);
        }
    }

    static void showPositions(Activity act, JSONObject v, Runnable openConsole) {
        String posStr = v.optString("positions", "—");
        long ps = v.optLong("position_stamp", 0);
        JSONArray details = Snapshot.arr(v, "held_details");
        SheetShell sh = openShell(act, "账户持仓明细",
            "在仓 " + posStr + (ps > 0 ? (" · 回读 " + AtlasWidget.date(ps)) : " · 等待回读"),
            "⚡ 进入网页控制页", openConsole);
        LinearLayout body = sh.body;

        if (details.length() > 0) {
            for (int i = 0; i < details.length(); i++) {
                JSONObject d = details.optJSONObject(i);
                if (d == null) continue;
                boolean isShort = "SHORT".equalsIgnoreCase(d.optString("dir"));
                int accent = isShort ? CORAL : TEAL;

                LinearLayout card = itemCard(act, accent);
                LinearLayout col = new LinearLayout(act);
                col.setOrientation(LinearLayout.VERTICAL);

                LinearLayout top = new LinearLayout(act);
                top.setGravity(Gravity.CENTER_VERTICAL);
                top.addView(txt(act, d.optString("sym", "—"), 15f, TEXT, true));
                top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 8), 1));
                top.addView(pill(act, isShort ? "空单 SHORT" : "多单 LONG", accent, 38));
                top.addView(new View(act), new LinearLayout.LayoutParams(0, 1, 1f));
                top.addView(txt(act, "数量 " + AtlasWidget.clean(d.optString("qty")), 12.5f, TEXT, true));
                col.addView(top);

                String mk = AtlasWidget.clean(d.optString("mark"));
                String stp = AtlasWidget.clean(d.optString("stop"));
                TextView sub = txt(act, "标记价 " + mk + "   ·   交易所硬止损 " + stp, 11.5f, MUTED, false);
                sub.setPadding(0, dp(act, 5), 0, 0);
                col.addView(sub);

                card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
                body.addView(card);
            }
        } else if ("0".equals(posStr)) {
            LinearLayout card = itemCard(act, TEAL);
            card.addView(txt(act, "当前空仓待命，无风险敞口。", 13f, MUTED, false));
            body.addView(card);
        } else {
            JSONArray engHeld = Snapshot.arr(v, "engine_held");
            LinearLayout card = itemCard(act, GOLD);
            String msg = engHeld.length() > 0
                ? ("持仓快照待核实，本地引擎记录在仓 " + engHeld.length() + " 个标的，请点刷新重拉。")
                : "等待最新持仓回读，可返回首页点击「刷新只读快照」。";
            card.addView(txt(act, msg, 12.5f, MUTED, false));
            body.addView(card);
        }
    }

    static void showVeto(Activity act, JSONObject v) {
        JSONArray details = Snapshot.arr(v, "veto_details");
        SheetShell sh = openShell(act, "新闻催化 VETO 门禁",
            details.length() > 0 ? ("当前 " + details.length() + " 个标的处于事件拦截保护窗口") : "当前无催化拦截 · 全盘正常评估",
            null, null);
        LinearLayout body = sh.body;

        if (details.length() == 0) {
            LinearLayout card = itemCard(act, TEAL);
            card.addView(txt(act, "✓ 当前没有生效的新闻催化 VETO 拦截，允许标的按常规风控链评估。", 13f, TEAL, false));
            body.addView(card);
            return;
        }
        for (int i = 0; i < details.length(); i++) {
            JSONObject d = details.optJSONObject(i);
            if (d == null) continue;
            String dir = d.optString("dir", "");
            String dirZh = "SHORT".equalsIgnoreCase(dir) ? "禁空" : ("LONG".equalsIgnoreCase(dir) ? "禁多" : "门禁拦截");
            long until = d.optLong("until", 0);

            LinearLayout card = itemCard(act, CORAL);
            LinearLayout col = new LinearLayout(act);
            col.setOrientation(LinearLayout.VERTICAL);

            LinearLayout top = new LinearLayout(act);
            top.setGravity(Gravity.CENTER_VERTICAL);
            top.addView(txt(act, d.optString("sym", "—"), 14.5f, TEXT, true));
            top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 8), 1));
            top.addView(pill(act, dirZh, CORAL, 42));
            top.addView(new View(act), new LinearLayout.LayoutParams(0, 1, 1f));
            if (until > 0) top.addView(txt(act, "至 " + AtlasWidget.date(until), 11f, GOLD, false));
            col.addView(top);

            String rz = d.optString("reason", "").trim();
            if (!rz.isEmpty()) {
                TextView tvR = txt(act, rz, 12f, MUTED, false);
                tvR.setPadding(0, dp(act, 5), 0, 0);
                col.addView(tvR);
            }
            card.addView(col, new LinearLayout.LayoutParams(0, -2, 1f));
            body.addView(card);
        }
    }

    static void showHealth(Activity act, JSONObject rt, long now) {
        JSONObject hs = RuntimeProjection.healthSummary(rt, now);
        JSONObject svc = Snapshot.obj(rt, "service");
        JSONObject h = Snapshot.obj(rt, "health_alerts");
        int active = hs.optInt("active", 0);
        int accentHero = active > 0 ? CORAL : (hs.optBoolean("fresh") ? TEAL : GOLD);

        SheetShell sh = openShell(act, "运行状态与风控自愈",
            hs.optString("badge", "状态待核实"), null, null);
        LinearLayout body = sh.body;

        LinearLayout hero = itemCard(act, accentHero);
        LinearLayout hCol = new LinearLayout(act);
        hCol.setOrientation(LinearLayout.VERTICAL);
        hCol.addView(txt(act, hs.optString("badge", "状态待核实"), 14f, accentHero, true));
        TextView hDet = txt(act, hs.optString("detail", ""), 11.5f, MUTED, false);
        hDet.setPadding(0, dp(act, 4), 0, 0);
        hCol.addView(hDet);
        hero.addView(hCol, new LinearLayout.LayoutParams(0, -2, 1f));
        body.addView(hero);

        LinearLayout strip = new LinearLayout(act);
        strip.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams s1 = new LinearLayout.LayoutParams(0, -2, 1f);
        s1.rightMargin = dp(act, 6);
        strip.addView(miniStat(act, "主进程 PID", svc.optString("MainPID", "—"), TEXT), s1);
        LinearLayout.LayoutParams s2 = new LinearLayout.LayoutParams(0, -2, 1f);
        s2.rightMargin = dp(act, 6);
        strip.addView(miniStat(act, "进程重启", svc.optString("NRestarts", "0"), "0".equals(svc.optString("NRestarts", "0")) ? TEAL : GOLD), s2);
        int unres = hs.optInt("unresolved", 0);
        strip.addView(miniStat(act, "未决提交", String.valueOf(Math.max(0, unres)), unres > 0 ? CORAL : TEAL), new LinearLayout.LayoutParams(0, -2, 1f));
        body.addView(strip);

        List<JSONObject> badChecks = new ArrayList<>();
        for (JSONObject chk : Snapshot.list(Snapshot.arr(h, "checks"))) {
            if (!RuntimeProjection.isCheckNormal(chk)) badChecks.add(chk);
        }
        if (!badChecks.isEmpty()) {
            body.addView(sectionRow(act, "异常巡检项", badChecks.size() + " 项", CORAL, 12));
            for (JSONObject chk : badChecks) {
                LinearLayout c = itemCard(act, CORAL);
                LinearLayout cc = new LinearLayout(act);
                cc.setOrientation(LinearLayout.VERTICAL);
                cc.addView(txt(act, RuntimeProjection.checkLabel(chk), 13f, CORAL, true));
                cc.addView(txt(act, chk.optString("id", "") + " · " + chk.optString("state", "") + " · " + RuntimeProjection.time(chk.optString("source_checked_at")), 11f, MUTED, false));
                c.addView(cc, new LinearLayout.LayoutParams(0, -2, 1f));
                body.addView(c);
            }
        }

        List<JSONObject> evs = Snapshot.list(Snapshot.arr(h, "events"));
        body.addView(sectionRow(act, "近期异常与自愈记录", "最新 " + Math.min(6, evs.size()) + " 条", ICE, 12));
        if (evs.isEmpty()) {
            body.addView(txt(act, "近期无异常记录，系统运行平稳。", 12f, MUTED, false));
        } else {
            for (int i = 0; i < Math.min(6, evs.size()); i++) {
                JSONObject ev = evs.get(i);
                String st = ev.optString("current_state", ev.optString("state", ""));
                boolean fixed = "RESOLVED".equalsIgnoreCase(st);
                int cCol = fixed ? TEAL : CORAL;

                LinearLayout c = itemCard(act, cCol);
                LinearLayout cc = new LinearLayout(act);
                cc.setOrientation(LinearLayout.VERTICAL);

                LinearLayout top = new LinearLayout(act);
                top.setGravity(Gravity.CENTER_VERTICAL);
                top.addView(txt(act, ev.optString("label", ev.optString("code", "异常")), 13f, TEXT, true), new LinearLayout.LayoutParams(0, -2, 1f));
                top.addView(new View(act), new LinearLayout.LayoutParams(dp(act, 8), 1));
                top.addView(pill(act, fixed ? "已自愈" : "告警中", cCol, 38));
                cc.addView(top);

                String ts = "触发 " + RuntimeProjection.time(ev.optString("first_seen_at"))
                    + (fixed ? ("  →  恢复 " + RuntimeProjection.time(ev.optString("resolved_at"))) : "  →  持续中");
                TextView tvTs = txt(act, ts, 11f, MUTED, false);
                tvTs.setPadding(0, dp(act, 4), 0, 0);
                cc.addView(tvTs);

                c.addView(cc, new LinearLayout.LayoutParams(0, -2, 1f));
                body.addView(c);
            }
        }
    }
}
