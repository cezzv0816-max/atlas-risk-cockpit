package io.atlasrisk.cockpit;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import java.util.Locale;

public class MainActivity extends Activity {

    private static final String PREFS_NAME = "atlas_mobile_prefs_v1";
    private static final String KEY_BASE_URL = "base_url";
    private static final String DEFAULT_DEMO_URL = "https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/";
    private static final String DEFAULT_VERIFY_URL = "https://cezzv0816-max.github.io/atlas-risk-cockpit/verify/";
    private static final int FILE_CHOOSER_REQ = 4201;

    private WebView webView;
    private ProgressBar progressBar;
    private LinearLayout errorOverlay;
    private TextView errorMsgView;
    private ValueCallback<Uri[]> filePathCallback;
    private SharedPreferences prefs;
    private long lastBackPressMs = 0L;
    private boolean isZh;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        isZh = Locale.getDefault().getLanguage().toLowerCase(Locale.US).startsWith("zh");
        prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#08090B"));
        root.setFitsSystemWindows(false);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#08090B"));
        configureWebView(webView);
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progressBar.setMax(100);
        progressBar.setIndeterminate(false);
        progressBar.setVisibility(View.GONE);
        FrameLayout.LayoutParams pbLp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, dp(3), Gravity.TOP
        );
        root.addView(progressBar, pbLp);

        errorOverlay = buildErrorOverlay();
        errorOverlay.setVisibility(View.GONE);
        root.addView(errorOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        TextView menuBtn = buildFloatingMenuButton();
        FrameLayout.LayoutParams fabLp = new FrameLayout.LayoutParams(dp(42), dp(42), Gravity.BOTTOM | Gravity.START);
        fabLp.setMargins(dp(14), 0, 0, dp(20));
        root.addView(menuBtn, fabLp);

        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int top = insets.getSystemWindowInsetTop();
            int bottom = insets.getSystemWindowInsetBottom();
            v.setPadding(0, top, 0, bottom);
            return insets.consumeSystemWindowInsets();
        });

        setContentView(root);
        loadCurrentTarget(null);
    }

    private void configureWebView(WebView wv) {
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
            CookieManager.getInstance().setAcceptThirdPartyCookies(wv, true);
        }

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase(Locale.US);
                if (!scheme.equals("http") && !scheme.equals("https")) {
                    openExternal(uri);
                    return true;
                }
                String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase(Locale.US);
                String activeHost = hostOf(getSavedBaseUrl());
                boolean stayInApp = host.equals("cezzv0816-max.github.io")
                        || host.equals(activeHost)
                        || host.equals("localhost")
                        || host.equals("127.0.0.1")
                        || host.startsWith("192.168.")
                        || host.startsWith("10.")
                        || host.startsWith("100.");
                if (stayInApp) {
                    return false;
                }
                openExternal(uri);
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                progressBar.setVisibility(View.GONE);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    String desc = error != null && error.getDescription() != null
                            ? error.getDescription().toString()
                            : "Network error";
                    showErrorOverlay(desc);
                }
            }
        });

        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress >= 100) {
                    progressBar.setVisibility(View.GONE);
                } else {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                }
            }

            @Override
            public boolean onShowFileChooser(
                    WebView webView,
                    ValueCallback<Uri[]> callback,
                    FileChooserParams fileChooserParams
            ) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                            "image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"
                    });
                    startActivityForResult(
                            Intent.createChooser(intent, isZh ? "选择本地图片或 MP4 视频" : "Select Image or MP4 Video"),
                            FILE_CHOOSER_REQ
                    );
                    return true;
                } catch (Exception ex) {
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this,
                            isZh ? "无法打开文件选择器" : "Unable to open file picker",
                            Toast.LENGTH_SHORT).show();
                    return false;
                }
            }
        });
    }

    private TextView buildFloatingMenuButton() {
        TextView btn = new TextView(this);
        btn.setText("\u2699");
        btn.setTextSize(18f);
        btn.setTextColor(Color.parseColor("#EBD197"));
        btn.setGravity(Gravity.CENTER);
        btn.setAlpha(0.78f);
        GradientDrawable bg = new GradientDrawable();
        bg.setShape(GradientDrawable.OVAL);
        bg.setColor(Color.parseColor("#CC0D131F"));
        bg.setStroke(dp(1), Color.parseColor("#88EBD197"));
        btn.setBackground(bg);
        btn.setElevation(dp(6));
        btn.setContentDescription(isZh ? "服务器与视图菜单" : "Server & View Menu");
        btn.setOnClickListener(v -> showQuickMenu());
        return btn;
    }

    private LinearLayout buildErrorOverlay() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(Color.parseColor("#F508090B"));
        box.setPadding(dp(28), dp(28), dp(28), dp(28));

        TextView title = new TextView(this);
        title.setText(isZh ? "无法连接到 Atlas 服务器" : "Unable to Connect to Atlas Server");
        title.setTextColor(Color.parseColor("#EBD197"));
        title.setTextSize(18f);
        title.setGravity(Gravity.CENTER);
        box.addView(title);

        errorMsgView = new TextView(this);
        errorMsgView.setTextColor(Color.parseColor("#B8C5D6"));
        errorMsgView.setTextSize(13f);
        errorMsgView.setGravity(Gravity.CENTER);
        errorMsgView.setPadding(0, dp(10), 0, dp(18));
        box.addView(errorMsgView);

        Button retryBtn = new Button(this);
        retryBtn.setText(isZh ? "重新连接" : "Retry");
        retryBtn.setOnClickListener(v -> {
            errorOverlay.setVisibility(View.GONE);
            webView.reload();
        });
        box.addView(retryBtn);

        Button cfgBtn = new Button(this);
        cfgBtn.setText(isZh ? "配置服务器地址 / 切回在线 Demo" : "Change Server URL / Switch to Demo");
        cfgBtn.setOnClickListener(v -> showServerUrlDialog());
        box.addView(cfgBtn);

        return box;
    }

    private void showErrorOverlay(String detail) {
        String base = getSavedBaseUrl();
        errorMsgView.setText(base + "\n\n" + detail);
        errorOverlay.setVisibility(View.VISIBLE);
    }

    private void showQuickMenu() {
        String cur = getSavedBaseUrl();
        boolean isDemo = cur.equals(DEFAULT_DEMO_URL);
        String[] items = isZh ? new String[]{
                "连接自有商业服务器 (LAN / VPS 地址)",
                "打开主控制台 (#console)",
                "打开设置与门禁 / 更换壁纸 (#settings)",
                "打开 90 天公开验证账本 (/verify/)",
                "切回免费在线 Demo（实时 31 合约）",
                "刷新当前页面",
                "清理缓存并强刷"
        } : new String[]{
                "Connect Self-Hosted Server (LAN / VPS URL)",
                "Open Main Console (#console)",
                "Open Gate, Vault & Wallpapers (#settings)",
                "Open 90-Day Audit Ledger (/verify/)",
                "Switch to Public Live Demo",
                "Reload Page",
                "Clear Cache & Hard Reload"
        };

        new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                .setTitle((isZh ? "Atlas 移动端 · " : "Atlas Mobile · ") + (isDemo ? "Demo" : hostOf(cur)))
                .setItems(items, (dialog, which) -> {
                    if (which == 0) {
                        showServerUrlDialog();
                    } else if (which == 1) {
                        loadCurrentTarget("#console");
                    } else if (which == 2) {
                        loadCurrentTarget("#settings");
                    } else if (which == 3) {
                        errorOverlay.setVisibility(View.GONE);
                        webView.loadUrl(DEFAULT_VERIFY_URL);
                    } else if (which == 4) {
                        prefs.edit().putString(KEY_BASE_URL, DEFAULT_DEMO_URL).apply();
                        loadCurrentTarget(null);
                    } else if (which == 5) {
                        errorOverlay.setVisibility(View.GONE);
                        webView.reload();
                    } else if (which == 6) {
                        webView.clearCache(true);
                        errorOverlay.setVisibility(View.GONE);
                        loadCurrentTarget(null);
                    }
                })
                .setNegativeButton(isZh ? "关闭" : "Close", null)
                .show();
    }

    private void showServerUrlDialog() {
        EditText input = new EditText(this);
        input.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        input.setHint("http://192.168.1.100:8899/");
        input.setText(getSavedBaseUrl());
        input.setSelection(input.getText().length());

        FrameLayout wrap = new FrameLayout(this);
        wrap.setPadding(dp(20), dp(12), dp(20), dp(4));
        wrap.addView(input);

        new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                .setTitle(isZh ? "设置 Atlas 服务器地址" : "Atlas Server URL")
                .setMessage(isZh
                        ? "输入你本机/局域网/Tailscale/VPS 上的商业控制台地址（如 http://192.168.1.10:8899/），留空则使用官方在线 Demo。"
                        : "Enter your self-hosted Atlas server URL (e.g. http://192.168.1.10:8899/). Leave blank for official Live Demo.")
                .setView(wrap)
                .setPositiveButton(isZh ? "保存并连接" : "Save & Connect", (d, w) -> {
                    String raw = input.getText().toString().trim();
                    if (TextUtils.isEmpty(raw)) {
                        raw = DEFAULT_DEMO_URL;
                    } else if (!raw.startsWith("http://") && !raw.startsWith("https://")) {
                        raw = "http://" + raw;
                    }
                    prefs.edit().putString(KEY_BASE_URL, raw).apply();
                    loadCurrentTarget(null);
                })
                .setNeutralButton(isZh ? "恢复官方 Demo" : "Use Public Demo", (d, w) -> {
                    prefs.edit().putString(KEY_BASE_URL, DEFAULT_DEMO_URL).apply();
                    loadCurrentTarget(null);
                })
                .setNegativeButton(isZh ? "取消" : "Cancel", null)
                .show();
    }

    private String getSavedBaseUrl() {
        String u = prefs.getString(KEY_BASE_URL, DEFAULT_DEMO_URL);
        return TextUtils.isEmpty(u) ? DEFAULT_DEMO_URL : u;
    }

    private void loadCurrentTarget(String hashSuffix) {
        errorOverlay.setVisibility(View.GONE);
        String base = getSavedBaseUrl();
        int hashIdx = base.indexOf('#');
        if (hashIdx >= 0) base = base.substring(0, hashIdx);
        String target = (hashSuffix == null) ? base : (base + hashSuffix);
        webView.loadUrl(target);
    }

    private String hostOf(String url) {
        try {
            Uri u = Uri.parse(url);
            return u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.US);
        } catch (Exception e) {
            return "";
        }
    }

    private void openExternal(Uri uri) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception ignored) {
        }
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQ && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                Uri uri = data.getData();
                if (uri != null) {
                    results = new Uri[]{uri};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (errorOverlay.getVisibility() == View.VISIBLE) {
            errorOverlay.setVisibility(View.GONE);
            return;
        }
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastBackPressMs < 2000L) {
            super.onBackPressed();
        } else {
            lastBackPressMs = now;
            Toast.makeText(this, isZh ? "再按一次返回键退出 Atlas" : "Press back again to exit Atlas", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onPause() {
        if (webView != null) webView.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
