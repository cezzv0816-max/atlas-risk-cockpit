package io.atlasrisk.cockpit;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.CookieManager;
import android.webkit.HttpAuthHandler;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.util.Locale;

/** Fullscreen hardware-accelerated WebView host with native wallpaper file chooser & optional Keystore Basic Auth. */
public class ConsoleActivity extends Activity {
    static final String EXTRA_HASH = "extra_hash";
    static final String EXTRA_URL = "extra_url";
    private static final int FILE_CHOOSER_REQ = 4201;

    private WebView web;
    private ProgressBar bar;
    private LinearLayout errorBox;
    private TextView errorMsg;
    private ValueCallback<Uri[]> filePathCallback;
    private int authAttempts = 0;
    private String targetUrl;
    private OnBackInvokedCallback backCb;

    private int dp(int n) {
        return Math.round(n * getResources().getDisplayMetrics().density);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window win = getWindow();
        win.setStatusBarColor(Color.rgb(5, 7, 11));
        win.setNavigationBarColor(Color.rgb(5, 7, 11));

        String explicit = getIntent() != null ? getIntent().getStringExtra(EXTRA_URL) : null;
        String hash = getIntent() != null ? getIntent().getStringExtra(EXTRA_HASH) : null;
        if (explicit != null && !explicit.isEmpty()) {
            targetUrl = explicit;
        } else {
            String base = Store.baseUrl(this);
            targetUrl = (hash != null && !hash.isEmpty()) ? (base + hash) : base;
        }

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 7, 11));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            } else {
                v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                    insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            }
            return insets;
        });

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(5, 7, 11));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setSupportZoom(false);
        ws.setBuiltInZoomControls(false);
        ws.setDisplayZoomControls(false);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (bar == null) return;
                if (newProgress >= 100) bar.setVisibility(View.GONE);
                else {
                    bar.setVisibility(View.VISIBLE);
                    bar.setProgress(Math.max(8, newProgress));
                }
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                try {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                        "image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"
                    });
                    startActivityForResult(Intent.createChooser(intent, "选择本地图片或 MP4 视频"), FILE_CHOOSER_REQ);
                    return true;
                } catch (Exception ex) {
                    filePathCallback = null;
                    Toast.makeText(ConsoleActivity.this, "无法打开文件选择器", Toast.LENGTH_SHORT).show();
                    return false;
                }
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (u == null) return false;
                String scheme = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.US);
                if (!"http".equals(scheme) && !"https".equals(scheme)) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                    return true;
                }
                String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.US);
                String activeHost = Store.hostOf(Store.baseUrl(ConsoleActivity.this));
                boolean stayInApp = host.equals(activeHost)
                    || host.equals("cezzv0816-max.github.io")
                    || host.equals("localhost") || host.equals("127.0.0.1")
                    || host.startsWith("192.168.") || host.startsWith("10.") || host.startsWith("100.");
                if (stayInApp) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }

            @Override
            public void onReceivedHttpAuthRequest(WebView view, HttpAuthHandler handler, String host, String realm) {
                String activeHost = Store.hostOf(Store.baseUrl(ConsoleActivity.this));
                if (!activeHost.equalsIgnoreCase(host) || authAttempts >= 2) {
                    handler.cancel();
                    runOnUiThread(() -> showError("服务器需要 HTTP 认证，请返回首页「服务器与连接设置」填写账户密码。"));
                    return;
                }
                authAttempts++;
                try {
                    String[] cred = Store.credentials(ConsoleActivity.this);
                    handler.proceed(cred[0], cred[1]);
                } catch (Exception e) {
                    handler.cancel();
                    runOnUiThread(() -> showError("该服务器开启了密码保护，请返回首页「服务器与连接设置」填写账户密码。"));
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                authAttempts = 0;
                if (errorBox != null) errorBox.setVisibility(View.GONE);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    String desc = error != null && error.getDescription() != null ? error.getDescription().toString() : "网络连接失败";
                    showError("无法连接控制台（" + desc + "）\n\n" + targetUrl);
                }
            }
        });

        root.addView(web, new FrameLayout.LayoutParams(-1, -1));

        bar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(100);
        bar.setProgressTintList(android.content.res.ColorStateList.valueOf(Color.rgb(235, 209, 151)));
        bar.setProgressBackgroundTintList(android.content.res.ColorStateList.valueOf(Color.argb(30, 255, 255, 255)));
        FrameLayout.LayoutParams bp = new FrameLayout.LayoutParams(-1, dp(2));
        bp.gravity = Gravity.TOP;
        root.addView(bar, bp);

        errorBox = new LinearLayout(this);
        errorBox.setOrientation(LinearLayout.VERTICAL);
        errorBox.setGravity(Gravity.CENTER);
        errorBox.setPadding(dp(28), dp(28), dp(28), dp(28));
        errorBox.setBackgroundColor(Color.argb(242, 7, 10, 16));
        errorBox.setVisibility(View.GONE);

        TextView errTitle = new TextView(this);
        errTitle.setText("ATLAS · 控制台连接提示");
        errTitle.setTextColor(Color.rgb(235, 209, 151));
        errTitle.setTextSize(17);
        errTitle.setGravity(Gravity.CENTER);
        errorBox.addView(errTitle);

        errorMsg = new TextView(this);
        errorMsg.setTextColor(Color.rgb(214, 224, 238));
        errorMsg.setTextSize(13.5f);
        errorMsg.setGravity(Gravity.CENTER);
        errorMsg.setPadding(0, dp(12), 0, dp(20));
        errorBox.addView(errorMsg);

        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        btnRow.setGravity(Gravity.CENTER);
        btnRow.addView(pillBtn("重试连接", Color.rgb(126, 194, 177), Color.rgb(9, 15, 20), () -> {
            authAttempts = 0;
            errorBox.setVisibility(View.GONE);
            web.loadUrl(targetUrl);
        }));
        btnRow.addView(new View(this), new LinearLayout.LayoutParams(dp(12), dp(1)));
        btnRow.addView(pillBtn("返回首页", Color.argb(36, 255, 255, 255), Color.rgb(236, 240, 246), this::finish));
        errorBox.addView(btnRow);

        root.addView(errorBox, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);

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

        if (Build.VERSION.SDK_INT >= 33) {
            backCb = this::handleSmartBack;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, backCb);
        }

        web.loadUrl(targetUrl);
    }

    private Button pillBtn(String label, int bgColor, int fgColor, Runnable action) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(13);
        b.setTextColor(fgColor);
        b.setPadding(dp(18), dp(10), dp(18), dp(10));
        GradientDrawable gd = new GradientDrawable();
        gd.setCornerRadius(dp(99));
        gd.setColor(bgColor);
        gd.setStroke(dp(1), Color.argb(60, 255, 255, 255));
        b.setBackground(gd);
        b.setOnClickListener(v -> action.run());
        return b;
    }

    private void showError(String msg) {
        if (errorMsg != null) errorMsg.setText(msg);
        if (errorBox != null) errorBox.setVisibility(View.VISIBLE);
        if (bar != null) bar.setVisibility(View.GONE);
    }

    private void handleSmartBack() {
        if (web == null || (errorBox != null && errorBox.getVisibility() == View.VISIBLE)) {
            finish();
            return;
        }
        String js = "(function(){"
            + "var m=document.getElementById('mc-mask');if(m&&!m.hidden){m.hidden=true;return 'HANDLED';}"
            + "var pv=document.getElementById('view-portal');"
            + "if(pv&&pv.classList.contains('active')&&pv.classList.contains('fan-open')){"
            + "  var cl=document.querySelector('.pfc-close,.pd-close');if(cl){cl.click();return 'HANDLED';}"
            + "}"
            + "var app=document.getElementById('view-app');"
            + "if(app&&app.classList.contains('active')&&window.ATLAS_V4&&window.ATLAS_V4.backToPortal){"
            + "  window.ATLAS_V4.backToPortal();return 'HANDLED';"
            + "}"
            + "return 'EXIT';"
            + "})()";
        web.evaluateJavascript(js, val -> {
            if (val == null || !val.contains("HANDLED")) {
                if (web != null && web.canGoBack()) web.goBack();
                else finish();
            }
        });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQ && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                results = new Uri[]{data.getData()};
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        handleSmartBack();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= 33 && backCb != null) {
            try { getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backCb); } catch (Exception ignored) {}
        }
        if (web != null) {
            web.stopLoading();
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
