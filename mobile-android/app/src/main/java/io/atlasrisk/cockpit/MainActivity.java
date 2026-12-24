package io.atlasrisk.cockpit;

import android.app.*;
import android.appwidget.AppWidgetManager;
import android.content.*;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.*;
import android.text.InputType;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.style.ForegroundColorSpan;
import android.text.style.StyleSpan;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.util.*;

/** Atlas Risk Cockpit v1.5.3 Obsidian Mobile Hub + Launcher for Fullscreen WebView & Desktop Widget. */
public class MainActivity extends Activity {
    private static final int BG_DARK  = Color.rgb(8, 11, 18);
    private static final int CARD_TOP = Color.rgb(18, 24, 36);
    private static final int CARD_BOT = Color.rgb(12, 16, 25);
    private static final int BORDER   = Color.argb(38, 200, 218, 242);
    private static final int TEXT     = Color.rgb(238, 243, 250);
    private static final int MUTED    = Color.rgb(156, 172, 194);
    private static final int TEAL     = Color.rgb(126, 194, 177);
    private static final int CORAL    = Color.rgb(223, 116, 99);
    private static final int GOLD     = Color.rgb(235, 209, 151);
    private static final int ICE      = Color.rgb(154, 208, 220);

    private TextView headerSub, healthPill, statusLine;
    private TextView kvBal, kvBalSub, kvPos, kvPosSub, kvHost, kvHostSub, kvVeto, kvVetoSub;
    private TextView proxBody, tradesMeta, tradesBody, anomBody;
    private EditText urlInput, userInput, passInput;
    private LinearLayout settingsBox;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable tick = new Runnable() {
        public void run() {
            showData();
            handler.postDelayed(this, 4000);
        }
    };

    private int dp(int n) {
        return Math.round(n * getResources().getDisplayMetrics().density);
    }

    private void showText(TextView target, CharSequence value) {
        if (target == null) return;
        CharSequence cur = target.getText();
        if (!value.toString().equals(cur.toString()) || ((value instanceof Spanned) && !(cur instanceof Spanned))) {
            target.setText(value);
        }
    }

    private static void appendSpan(SpannableStringBuilder sb, String text, int color, boolean bold) {
        int start = sb.length();
        sb.append(text);
        int end = sb.length();
        sb.setSpan(new ForegroundColorSpan(color), start, end, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        if (bold) sb.setSpan(new StyleSpan(Typeface.BOLD), start, end, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
    }

    private GradientDrawable cardBg(int radiusDp, int strokeColor) {
        GradientDrawable gd = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{CARD_TOP, CARD_BOT});
        gd.setCornerRadius(dp(radiusDp));
        gd.setStroke(dp(1), strokeColor);
        return gd;
    }

    private GradientDrawable pillBg(int fillColor, int strokeColor) {
        GradientDrawable gd = new GradientDrawable();
        gd.setCornerRadius(dp(99));
        gd.setColor(fillColor);
        gd.setStroke(dp(1), strokeColor);
        return gd;
    }

    private LinearLayout makeCard(LinearLayout parent, int topMarginDp) {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(14), dp(12), dp(14), dp(12));
        box.setBackground(cardBg(14, BORDER));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(topMarginDp);
        parent.addView(box, lp);
        return box;
    }

    private TextView makeLabel(String text, float sizeSp, int color, boolean bold) {
        TextView tv = new TextView(this);
        tv.setText(text);
        tv.setTextSize(sizeSp);
        tv.setTextColor(color);
        if (bold) tv.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        tv.setFontFeatureSettings("tnum");
        return tv;
    }

    private Button makeActionBtn(String label, int bgColor, int strokeColor, int fgColor, boolean bold, Runnable click) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(13f);
        b.setTextColor(fgColor);
        if (bold) b.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        b.setMinHeight(dp(44));
        b.setPadding(dp(12), dp(10), dp(12), dp(10));
        GradientDrawable gd = new GradientDrawable();
        gd.setCornerRadius(dp(12));
        gd.setColor(bgColor);
        gd.setStroke(dp(1), strokeColor);
        b.setBackground(gd);
        b.setOnClickListener(v -> click.run());
        return b;
    }

    private LinearLayout makeMetricCell(String label, TextView[] outPair) {
        LinearLayout cell = new LinearLayout(this);
        cell.setOrientation(LinearLayout.VERTICAL);
        cell.setPadding(dp(11), dp(9), dp(11), dp(9));
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(11));
        bg.setColor(Color.argb(18, 255, 255, 255));
        bg.setStroke(dp(1), Color.argb(24, 255, 255, 255));
        cell.setBackground(bg);

        cell.addView(makeLabel(label, 10.5f, MUTED, false));
        TextView val = makeLabel("—", 16.5f, TEXT, true);
        val.setPadding(0, dp(3), 0, dp(2));
        val.setSingleLine(true);
        cell.addView(val);
        TextView sub = makeLabel("等待回读", 10f, MUTED, false);
        sub.setSingleLine(true);
        cell.addView(sub);

        outPair[0] = val;
        outPair[1] = sub;
        return cell;
    }

    private void openConsole(String hash) {
        Intent i = new Intent(this, ConsoleActivity.class);
        if (hash != null && !hash.isEmpty()) i.putExtra(ConsoleActivity.EXTRA_HASH, hash);
        startActivity(i);
    }

    private void openUrlInConsole(String url) {
        Intent i = new Intent(this, ConsoleActivity.class);
        i.putExtra(ConsoleActivity.EXTRA_URL, url);
        startActivity(i);
    }

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        Window win = getWindow();
        win.setStatusBarColor(BG_DARK);
        win.setNavigationBarColor(BG_DARK);

        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setBackgroundColor(BG_DARK);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(dp(16), dp(14), dp(16), dp(24));
        scroll.addView(root);
        setContentView(scroll);

        if (Build.VERSION.SDK_INT >= 30) {
            try {
                WindowInsetsController ctrl = win.getInsetsController();
                if (ctrl != null) {
                    ctrl.setSystemBarsAppearance(0,
                        WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS |
                        WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
                }
            } catch (Throwable ignored) {}
        }
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                v.setPadding(dp(16) + bars.left, dp(12) + bars.top, dp(16) + bars.right, dp(22) + bars.bottom);
            } else {
                v.setPadding(dp(16) + insets.getSystemWindowInsetLeft(), dp(12) + insets.getSystemWindowInsetTop(),
                    dp(16) + insets.getSystemWindowInsetRight(), dp(22) + insets.getSystemWindowInsetBottom());
            }
            return insets;
        });

        // 1. Top Brand Header
        LinearLayout top = new LinearLayout(this);
        top.setOrientation(LinearLayout.HORIZONTAL);
        top.setGravity(Gravity.CENTER_VERTICAL);
        ImageView avatar = new ImageView(this);
        avatar.setImageResource(R.mipmap.ic_launcher);
        avatar.setScaleType(ImageView.ScaleType.FIT_CENTER);
        LinearLayout.LayoutParams avLp = new LinearLayout.LayoutParams(dp(44), dp(44));
        avLp.rightMargin = dp(11);
        top.addView(avatar, avLp);

        LinearLayout titleCol = new LinearLayout(this);
        titleCol.setOrientation(LinearLayout.VERTICAL);
        titleCol.addView(makeLabel("ATLAS", 18f, TEXT, true));
        headerSub = makeLabel("风控驾驶舱 · 读取中", 11f, MUTED, false);
        titleCol.addView(headerSub);
        top.addView(titleCol, new LinearLayout.LayoutParams(0, -2, 1f));

        healthPill = makeLabel("● 读取中", 11f, TEAL, true);
        healthPill.setPadding(dp(10), dp(5), dp(10), dp(5));
        healthPill.setBackground(pillBg(Color.argb(34, 126, 194, 177), Color.argb(95, 126, 194, 177)));
        healthPill.setOnClickListener(v -> showHealthDialog());
        top.addView(healthPill);
        root.addView(top);

        // 2. Hero Dual Launch Bar
        LinearLayout heroRow = new LinearLayout(this);
        heroRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams heroLp = new LinearLayout.LayoutParams(-1, -2);
        heroLp.topMargin = dp(14);
        Button btnPortal = makeActionBtn("✦ 引导页星图", Color.rgb(235, 209, 151), Color.rgb(246, 228, 184), Color.rgb(12, 16, 24), true, () -> openConsole(""));
        Button btnDesk = makeActionBtn("⚡ 直达控制页", Color.argb(46, 126, 194, 177), Color.argb(128, 126, 194, 177), TEXT, true, () -> openConsole("#console"));
        LinearLayout.LayoutParams b1 = new LinearLayout.LayoutParams(0, -2, 1f);
        b1.rightMargin = dp(8);
        heroRow.addView(btnPortal, b1);
        heroRow.addView(btnDesk, new LinearLayout.LayoutParams(0, -2, 1f));
        root.addView(heroRow, heroLp);

        // 3. 2x2 Telemetry Card
        LinearLayout kpiCard = makeCard(root, 12);
        LinearLayout kpiHead = new LinearLayout(this);
        kpiHead.setGravity(Gravity.CENTER_VERTICAL);
        kpiHead.addView(makeLabel("账户与风控遥测", 12.5f, GOLD, true), new LinearLayout.LayoutParams(0, -2, 1f));
        statusLine = makeLabel("等待同步", 10.5f, MUTED, false);
        kpiHead.addView(statusLine);
        kpiCard.addView(kpiHead);

        LinearLayout r1 = new LinearLayout(this);
        r1.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams r1Lp = new LinearLayout.LayoutParams(-1, -2);
        r1Lp.topMargin = dp(10);
        TextView[] balPair = new TextView[2], posPair = new TextView[2];
        LinearLayout c1 = makeMetricCell("账户净值 (USDT)", balPair);
        LinearLayout c2 = makeMetricCell("账户持仓 / 5 槽", posPair);
        kvBal = balPair[0]; kvBalSub = balPair[1];
        kvPos = posPair[0]; kvPosSub = posPair[1];
        kvPosSub.setSingleLine(false);
        kvPosSub.setMaxLines(2);
        c2.setOnClickListener(v -> showPositionsDialog());
        LinearLayout.LayoutParams cLeft = new LinearLayout.LayoutParams(0, -2, 1f);
        cLeft.rightMargin = dp(8);
        r1.addView(c1, cLeft);
        r1.addView(c2, new LinearLayout.LayoutParams(0, -2, 1f));
        kpiCard.addView(r1, r1Lp);

        LinearLayout r2 = new LinearLayout(this);
        r2.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams r2Lp = new LinearLayout.LayoutParams(-1, -2);
        r2Lp.topMargin = dp(8);
        TextView[] hostPair = new TextView[2], vetoPair = new TextView[2];
        LinearLayout c3 = makeMetricCell("主机负载 · 循环", hostPair);
        LinearLayout c4 = makeMetricCell("新闻催化门禁", vetoPair);
        kvHost = hostPair[0]; kvHostSub = hostPair[1];
        kvVeto = vetoPair[0]; kvVetoSub = vetoPair[1];
        c4.setOnClickListener(v -> showVetoDialog());
        LinearLayout.LayoutParams cLeft2 = new LinearLayout.LayoutParams(0, -2, 1f);
        cLeft2.rightMargin = dp(8);
        r2.addView(c3, cLeft2);
        r2.addView(c4, new LinearLayout.LayoutParams(0, -2, 1f));
        kpiCard.addView(r2, r2Lp);

        // 4. Near-Trigger Top 3 Card (tappable -> Obsidian 31-Contract Radar Sheet)
        LinearLayout proxCard = makeCard(root, 10);
        proxCard.addView(makeLabel("近触发合约 Top 3（4h 突破距 · 点击看全盘）", 12.5f, ICE, true));
        proxBody = makeLabel("等待回读…", 12.5f, TEXT, false);
        proxBody.setPadding(0, dp(7), 0, 0);
        proxBody.setLineSpacing(dp(4), 1f);
        proxCard.addView(proxBody);
        proxCard.setOnClickListener(v -> showRadarDialog());

        // 5. Recent Closed Trades & Performance Card (tappable -> Obsidian Performance & Trades Sheet)
        LinearLayout tradesCard = makeCard(root, 10);
        LinearLayout trHead = new LinearLayout(this);
        trHead.setGravity(Gravity.CENTER_VERTICAL);
        trHead.addView(makeLabel("近期成交与绩效", 12.5f, TEAL, true), new LinearLayout.LayoutParams(0, -2, 1f));
        tradesMeta = makeLabel("点击查看复盘", 10.5f, MUTED, false);
        trHead.addView(tradesMeta);
        tradesCard.addView(trHead);
        tradesBody = makeLabel("等待回读…", 12.5f, TEXT, false);
        tradesBody.setPadding(0, dp(7), 0, 0);
        tradesBody.setLineSpacing(dp(4), 1f);
        tradesCard.addView(tradesBody);
        tradesCard.setOnClickListener(v -> showTradesDialog());

        // 6. AI 15m Anomaly Attribution Card
        LinearLayout anomCard = makeCard(root, 10);
        anomCard.addView(makeLabel("AI 15m 异动涨跌归因", 12.5f, GOLD, true));
        anomBody = makeLabel("等待回读…", 12f, Color.rgb(218, 228, 240), false);
        anomBody.setPadding(0, dp(7), 0, 0);
        anomBody.setLineSpacing(dp(4), 1f);
        anomCard.addView(anomBody);
        anomCard.setOnClickListener(v -> openConsole("#console"));

        // 7. Quick Tools 2-Column Grid
        LinearLayout toolsCard = makeCard(root, 10);
        toolsCard.addView(makeLabel("快捷工具", 12.5f, MUTED, true));
        addToolRow(toolsCard,
            "刷新只读快照", () -> {
                showText(statusLine, "即时拉取中…");
                RefreshJob.fetchAsync(this, () -> runOnUiThread(this::showData));
            },
            "添加桌面小组件", () -> {
                AppWidgetManager m = AppWidgetManager.getInstance(this);
                if (m.isRequestPinAppWidgetSupported()) {
                    m.requestPinAppWidget(new ComponentName(this, AtlasWidget.class), null, null);
                } else {
                    showText(statusLine, "长按桌面 → 小组件 → Atlas Risk Cockpit");
                }
            });
        addToolRow(toolsCard,
            "财报与宏观日程", () -> {
                JSONObject rt = Snapshot.obj(Store.read(this, "view"), "runtime");
                SheetUI.showCalendar(this, rt, effectiveNow(Store.read(this, "view")));
            },
            "全盘雷达与拥挤", this::showRadarDialog);
        addToolRow(toolsCard,
            "90 天公开验证账本", () -> openUrlInConsole(Store.verifyUrl(this)),
            "外置浏览器打开", () -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(Store.baseUrl(this)))));

        // 8. Collapsible Server & Connection Settings (Demo + Buyer Self-Hosted Server)
        LinearLayout setCard = makeCard(root, 10);
        TextView setHead = makeLabel("服务器与连接设置 · 点击展开 / 收起", 13f, GOLD, true);
        setHead.setPadding(0, dp(2), 0, dp(2));
        setCard.addView(setHead);

        settingsBox = new LinearLayout(this);
        settingsBox.setOrientation(LinearLayout.VERTICAL);
        settingsBox.setVisibility(View.GONE);
        setHead.setOnClickListener(v -> settingsBox.setVisibility(settingsBox.getVisibility() == View.VISIBLE ? View.GONE : View.VISIBLE));

        TextView setNote = makeLabel("默认连接官方 V5.2 在线 Demo（31 合约只读展示）；商业版用户可填写自托管地址（如 http://192.168.1.10:8899/ 或 HTTPS 域名），可选认证凭据经 Android Keystore AES-GCM 硬件加密仅存本机。", 11.5f, MUTED, false);
        setNote.setPadding(0, dp(8), 0, dp(8));
        settingsBox.addView(setNote);

        urlInput = new EditText(this);
        urlInput.setHint("http://192.168.1.100:8899/");
        urlInput.setHintTextColor(MUTED);
        urlInput.setTextColor(TEXT);
        urlInput.setText(Store.baseUrl(this));
        urlInput.setSingleLine(true);
        urlInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        urlInput.setMinHeight(dp(46));
        settingsBox.addView(urlInput);

        userInput = new EditText(this);
        userInput.setHint("HTTP 认证账户（无认证可留空）");
        userInput.setHintTextColor(MUTED);
        userInput.setTextColor(TEXT);
        userInput.setSingleLine(true);
        userInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_NORMAL);
        userInput.setMinHeight(dp(46));
        settingsBox.addView(userInput);

        passInput = new EditText(this);
        passInput.setHint("HTTP 认证密码（无认证可留空）");
        passInput.setHintTextColor(MUTED);
        passInput.setTextColor(TEXT);
        passInput.setSingleLine(true);
        passInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        passInput.setMinHeight(dp(46));
        settingsBox.addView(passInput);

        LinearLayout setBtns = new LinearLayout(this);
        setBtns.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams sbLp = new LinearLayout.LayoutParams(-1, -2);
        sbLp.topMargin = dp(10);
        Button saveBtn = makeActionBtn("保存并连接", Color.argb(54, 126, 194, 177), Color.argb(128, 126, 194, 177), TEXT, true, () -> {
            try {
                String rawUrl = urlInput.getText().toString().trim();
                Store.setBaseUrl(this, rawUrl.isEmpty() ? Store.DEFAULT_DEMO_URL : rawUrl);
                urlInput.setText(Store.baseUrl(this));
                String u = userInput.getText().toString().trim();
                String p = passInput.getText().toString();
                if (!u.isEmpty() || !p.isEmpty()) {
                    Store.saveLogin(this, u, p);
                }
                passInput.setText("");
                showText(statusLine, "已保存，正在同步…");
                settingsBox.setVisibility(View.GONE);
                RefreshJob.schedule(this, false);
                RefreshJob.fetchAsync(this, () -> runOnUiThread(this::showData));
            } catch (Exception e) {
                showText(statusLine, "保存失败，请检查地址与认证格式");
            }
        });
        Button demoBtn = makeActionBtn("切回官方 Demo", Color.argb(38, 235, 209, 151), Color.argb(105, 235, 209, 151), GOLD, false, () -> {
            Store.setBaseUrl(this, Store.DEFAULT_DEMO_URL);
            urlInput.setText(Store.DEFAULT_DEMO_URL);
            deleteFile("login");
            showText(statusLine, "已切回在线 Demo，同步中…");
            settingsBox.setVisibility(View.GONE);
            RefreshJob.fetchAsync(this, () -> runOnUiThread(this::showData));
        });
        LinearLayout.LayoutParams l1 = new LinearLayout.LayoutParams(0, -2, 1f);
        l1.rightMargin = dp(8);
        setBtns.addView(saveBtn, l1);
        setBtns.addView(demoBtn, new LinearLayout.LayoutParams(0, -2, 1f));
        settingsBox.addView(setBtns, sbLp);
        setCard.addView(settingsBox);

        TextView foot = makeLabel("仅作行情观测与风控审计展示，不持交易所下单密钥，不构成任何投资建议。", 10.5f, MUTED, false);
        foot.setPadding(dp(4), dp(10), dp(4), 0);
        root.addView(foot);

        showData();
        JSONObject v0 = Store.read(this, "view");
        long now0 = System.currentTimeMillis() / 1000;
        if (v0.optLong("stamp", 0) == 0 || (now0 - v0.optLong("stamp", 0) > 45)) {
            RefreshJob.fetchAsync(this, () -> runOnUiThread(this::showData));
        }
    }

    private long effectiveNow(JSONObject v) {
        long now = System.currentTimeMillis() / 1000;
        return v.optBoolean("is_demo", false) ? v.optLong("eff_now", v.optLong("stamp", now)) : now;
    }

    private void addToolRow(LinearLayout parent, String l1, Runnable r1, String l2, Runnable r2) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
        rlp.topMargin = dp(8);
        Button b1 = makeActionBtn(l1, Color.argb(20, 255, 255, 255), Color.argb(38, 255, 255, 255), TEXT, false, r1);
        Button b2 = makeActionBtn(l2, Color.argb(20, 255, 255, 255), Color.argb(38, 255, 255, 255), TEXT, false, r2);
        LinearLayout.LayoutParams lp1 = new LinearLayout.LayoutParams(0, -2, 1f);
        lp1.rightMargin = dp(8);
        row.addView(b1, lp1);
        row.addView(b2, new LinearLayout.LayoutParams(0, -2, 1f));
        parent.addView(row, rlp);
    }

    private void showVetoDialog() {
        SheetUI.showVeto(this, Store.read(this, "view"));
    }

    private void showTradesDialog() {
        SheetUI.showTrades(this, Store.read(this, "view"), () -> openConsole("#console"));
    }

    private void showRadarDialog() {
        SheetUI.showRadar(this, Store.read(this, "view"), () -> openConsole("#console"));
    }

    private void showHealthDialog() {
        JSONObject v = Store.read(this, "view");
        SheetUI.showHealth(this, Snapshot.obj(v, "runtime"), effectiveNow(v));
    }

    private void showPositionsDialog() {
        SheetUI.showPositions(this, Store.read(this, "view"), () -> openConsole("#console"));
    }

    private void showData() {
        JSONObject v = Store.read(this, "view");
        JSONObject r = Store.read(this, "result");
        JSONObject rt = Snapshot.obj(v, "runtime");
        long stamp = v.optLong("stamp", 0);
        boolean isDemo = v.optBoolean("is_demo", Store.isDemo(this));
        long effNow = effectiveNow(v);
        JSONObject hs = RuntimeProjection.healthSummary(rt, effNow);
        int active = hs.optInt("active", 0);
        boolean rtFresh = hs.optBoolean("fresh", false);
        int healed24 = hs.optInt("resolved_24h", 0);
        String rel = v.optString("release_tag", "v1.5");

        showText(headerSub, (isDemo ? "在线演示 · " : (Store.hostOf(Store.baseUrl(this)) + " · ")) + rel + " · " + v.optString("mode", "只读"));
        if (stamp == 0) {
            showText(healthPill, "● 连接中");
            healthPill.setTextColor(GOLD);
            healthPill.setBackground(pillBg(Color.argb(34, 235, 209, 151), Color.argb(95, 235, 209, 151)));
        } else if (!rtFresh) {
            showText(healthPill, "● 快照待刷新");
            healthPill.setTextColor(GOLD);
            healthPill.setBackground(pillBg(Color.argb(34, 235, 209, 151), Color.argb(95, 235, 209, 151)));
        } else if (active > 0) {
            showText(healthPill, "● " + active + " 异常待核");
            healthPill.setTextColor(CORAL);
            healthPill.setBackground(pillBg(Color.argb(42, 223, 116, 99), Color.argb(120, 223, 116, 99)));
        } else {
            showText(healthPill, isDemo ? "● 演示 · 0 告警" : (healed24 > 0 ? "● 已自愈 · 0 告警" : "● 正常 · 0 告警"));
            healthPill.setTextColor(TEAL);
            healthPill.setBackground(pillBg(Color.argb(34, 126, 194, 177), Color.argb(95, 126, 194, 177)));
        }
        showText(statusLine, r.optString("message", "等待同步") + (stamp > 0 ? (" · " + AtlasWidget.date(stamp)) : ""));

        // 2x2 KPI values
        String balVal = v.optString("balance", "—");
        showText(kvBal, balVal);
        kvBal.setTextColor("待核实".equals(balVal) ? GOLD : ("DEMO".equals(balVal) ? ICE : TEXT));
        showText(kvBalSub, isDemo ? "脱敏演示账户" : (v.optLong("balance_stamp") > 0 ? ("回读 " + AtlasWidget.format(v.optLong("balance_stamp"), "HH:mm")) : "等待账户回读"));

        String posStr = v.optString("positions", "—");
        boolean isNumericPos = posStr.matches("\\d+");
        if (isNumericPos) {
            int posN = Integer.parseInt(posStr);
            showText(kvPos, posN > 5 ? (posN + " 仓") : (posN + " / 5"));
            kvPos.setTextColor(posN > 0 ? TEAL : TEXT);
        } else {
            showText(kvPos, posStr);
            kvPos.setTextColor("待核实".equals(posStr) ? GOLD : TEXT);
        }
        JSONArray heldArr = Snapshot.arr(v, "held");
        StringBuilder hsb = new StringBuilder();
        for (int i = 0; i < heldArr.length(); i++) {
            if (i > 0) hsb.append(" · ");
            hsb.append(heldArr.optString(i, "").split("/")[0]);
        }
        if ("0".equals(posStr)) {
            showText(kvPosSub, "空仓待命");
        } else if (isNumericPos) {
            boolean partial = v.optBoolean("positions_partial", false);
            String base = hsb.length() > 0 ? ("在仓 " + hsb) : "持仓观察中";
            showText(kvPosSub, partial ? (base + " (部分待补)") : base);
        } else if ("待核实".equals(posStr)) {
            int engOpen = v.optInt("engine_open_count", 0);
            long ps = v.optLong("position_stamp", 0);
            showText(kvPosSub, engOpen > 0 ? ("引擎" + engOpen + "仓 · 交易所待核")
                : (ps > 0 ? ("上次核对 " + AtlasWidget.format(ps, "HH:mm")) : "等待交易所回读"));
        } else {
            showText(kvPosSub, "等待回读");
        }

        double cpu = v.optDouble("cpu", -1);
        double memPct = v.optDouble("host_mem_pct", -1);
        double memGb = v.optDouble("host_mem_gb", -1);
        double memTot = v.optDouble("host_mem_total_gb", -1);
        double loopMs = v.optDouble("loop_ms", -1);
        showText(kvHost, (cpu >= 0 ? String.format(Locale.CHINA, "CPU %.0f%%", cpu) : "CPU —")
            + (memPct >= 0 ? String.format(Locale.CHINA, " · 内存 %.0f%%", memPct) : ""));
        showText(kvHostSub, (memGb >= 0 && memTot > 0 ? String.format(Locale.CHINA, "%.1f/%.1fG", memGb, memTot) : "只读遥测")
            + (loopMs > 0 ? String.format(Locale.CHINA, " · 循环 %.1fs", loopMs / 1000.0) : ""));

        JSONArray vetos = Snapshot.arr(v, "veto_syms");
        if (vetos.length() > 0) {
            showText(kvVeto, vetos.length() + " 标的拦截");
            kvVeto.setTextColor(CORAL);
            StringBuilder vs = new StringBuilder();
            for (int i = 0; i < Math.min(4, vetos.length()); i++) {
                if (i > 0) vs.append(" · ");
                vs.append(vetos.optString(i));
            }
            showText(kvVetoSub, vs.toString());
        } else {
            showText(kvVeto, "PASS");
            kvVeto.setTextColor(TEAL);
            showText(kvVetoSub, "暂无重大催化拦截");
        }

        // Top 3 Near-Trigger
        JSONArray topProx = Snapshot.arr(v, "top_prox");
        if (topProx.length() == 0) {
            showText(proxBody, "暂无近触发合约（点下方刷新或进入控制页查看全盘 31 标的）");
        } else {
            SpannableStringBuilder pb = new SpannableStringBuilder();
            for (int i = 0; i < topProx.length(); i++) {
                JSONObject p = topProx.optJSONObject(i);
                if (p == null) continue;
                if (i > 0) pb.append('\n');
                boolean isL = "l".equals(p.optString("dir"));
                double gap = p.optDouble("gap", 0);
                appendSpan(pb, p.optString("sym", "—"), TEXT, true);
                appendSpan(pb, isL ? "  ↗盯多  " : "  ↘盯空  ", isL ? TEAL : CORAL, true);
                appendSpan(pb, String.format(Locale.CHINA, "距 %.2f%%", gap), gap <= 1.0 ? GOLD : (isL ? TEAL : CORAL), true);
                appendSpan(pb, "   现 " + AtlasWidget.price(p.optDouble("close", 0))
                    + " / 轨 " + AtlasWidget.price(p.optDouble("trig", 0)), MUTED, false);
            }
            showText(proxBody, pb);
        }

        // Recent Closed Trades & Performance Summary
        JSONArray trades = Snapshot.arr(v, "trades");
        JSONObject perf = Snapshot.obj(v, "perf");
        if (perf.length() > 0 && Double.isFinite(perf.optDouble("cum_pct", Double.NaN))) {
            double cum = perf.optDouble("cum_pct", 0);
            double wr = perf.optDouble("win_pct", Double.NaN);
            showText(tradesMeta, String.format(Locale.CHINA, "累计 %+.2f%%", cum)
                + (Double.isFinite(wr) ? String.format(Locale.CHINA, " · 胜率 %.0f%%", wr) : "")
                + " · 点看全部");
            tradesMeta.setTextColor(cum >= 0 ? TEAL : CORAL);
        } else {
            int tc = Math.max(trades.length(), v.optInt("trades_total", 0));
            showText(tradesMeta, tc > 0 ? ("近 " + tc + " 笔 · 点看全部") : "暂无平仓");
            tradesMeta.setTextColor(MUTED);
        }
        if (trades.length() == 0) {
            showText(tradesBody, "暂无已平仓成交记录（点下方刷新拉取复盘数据）");
        } else {
            SpannableStringBuilder tb = new SpannableStringBuilder();
            for (int i = 0; i < Math.min(3, trades.length()); i++) {
                JSONObject t = trades.optJSONObject(i);
                if (t == null) continue;
                if (i > 0) tb.append('\n');
                String side = t.optString("side", "");
                boolean isShort = "SHORT".equalsIgnoreCase(side);
                boolean isLong = "LONG".equalsIgnoreCase(side);
                String net = t.optString("net", "");
                boolean isLoss = net.startsWith("-");
                String netDisp = net.isEmpty() ? "—" : (net.endsWith("%") ? net : (net + "U"));
                long closed = t.optLong("closed", 0);
                appendSpan(tb, t.optString("pair", "—"), TEXT, true);
                if (isLong || isShort) appendSpan(tb, isShort ? " 空" : " 多", isShort ? CORAL : TEAL, true);
                appendSpan(tb, "   " + netDisp + "   ", net.isEmpty() ? MUTED : (isLoss ? CORAL : TEAL), true);
                appendSpan(tb, t.optString("exit", "已平仓") + (closed > 0 ? (" · " + AtlasWidget.date(closed)) : ""), MUTED, false);
            }
            showText(tradesBody, tb);
        }

        // AI 15m Anomaly Attributions
        JSONArray anoms = Snapshot.arr(v, "anomalies");
        if (anoms.length() == 0) {
            showText(anomBody, "近 24h 暂无显著异动归因（4h 滚动监控自动更新）");
        } else {
            StringBuilder ab = new StringBuilder();
            for (int i = 0; i < Math.min(4, anoms.length()); i++) {
                JSONObject a = anoms.optJSONObject(i);
                if (a == null) continue;
                if (i > 0) ab.append("\n\n");
                String sent = a.optString("sent", "");
                String tag = "BEAR".equalsIgnoreCase(sent) ? "【利空】" : ("BULL".equalsIgnoreCase(sent) ? "【利多】" : "【异动】");
                double m4 = a.optDouble("m4", 0);
                ab.append(a.optString("sym", "—")).append(' ').append(tag)
                    .append(String.format(Locale.CHINA, " 4h %+.2f%%", m4))
                    .append('\n')
                    .append(a.optString("reason", ""));
            }
            showText(anomBody, ab.toString());
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        handler.post(tick);
    }

    @Override
    protected void onPause() {
        handler.removeCallbacks(tick);
        super.onPause();
    }
}
