package io.atlasrisk.cockpit;

import android.app.Activity;
import android.content.Intent;
import android.graphics.*;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.os.Bundle;
import android.view.*;
import android.widget.*;

/** Renders the live native AtlasWidget RemoteViews over a crisp Obsidian cosmos backdrop for clean preview & desktop pinning. */
public class WidgetPreviewActivity extends Activity {
    private FrameLayout host;

    private int dp(int n) {
        return Math.round(n * getResources().getDisplayMetrics().density);
    }

    private Drawable obsidianCosmosBg() {
        return new Drawable() {
            private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override
            public void draw(Canvas c) {
                Rect b = getBounds();
                int w = b.width(), h = b.height();
                p.setShader(new LinearGradient(0, 0, w, h,
                    new int[]{Color.rgb(6, 10, 19), Color.rgb(9, 15, 28), Color.rgb(5, 8, 15)},
                    new float[]{0f, 0.52f, 1f}, Shader.TileMode.CLAMP));
                c.drawRect(b, p);
                // Subtle emerald aurora orb top-left
                p.setShader(new RadialGradient(w * 0.22f, h * 0.16f, w * 0.85f,
                    Color.argb(64, 108, 224, 194), Color.TRANSPARENT, Shader.TileMode.CLAMP));
                c.drawRect(b, p);
                // Subtle sapphire aurora orb bottom-right
                p.setShader(new RadialGradient(w * 0.82f, h * 0.82f, w * 0.85f,
                    Color.argb(56, 126, 200, 242), Color.TRANSPARENT, Shader.TileMode.CLAMP));
                c.drawRect(b, p);
                // Subtle gold accent orb center-right
                p.setShader(new RadialGradient(w * 0.78f, h * 0.30f, w * 0.55f,
                    Color.argb(28, 230, 201, 137), Color.TRANSPARENT, Shader.TileMode.CLAMP));
                c.drawRect(b, p);
                p.setShader(null);
            }
            @Override public void setAlpha(int alpha) {}
            @Override public void setColorFilter(ColorFilter colorFilter) {}
            @Override public int getOpacity() { return PixelFormat.OPAQUE; }
        };
    }

    private void renderWidget() {
        if (host == null) return;
        host.removeAllViews();
        float widthDp = getResources().getDisplayMetrics().widthPixels / getResources().getDisplayMetrics().density - 28f;
        RemoteViews rv = AtlasWidget.buildRemoteViews(this, widthDp, 640, false);
        View inflated = rv.apply(this, host);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.gravity = Gravity.CENTER;
        host.addView(inflated, lp);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Intent in = getIntent();
        if (in != null) {
            String lang = in.getStringExtra("lang");
            if (lang != null && !lang.isEmpty()) Lang.set(this, lang);
            String url = in.getStringExtra("url");
            if (url != null && !url.isEmpty()) Store.setBaseUrl(this, url);
        }

        Window win = getWindow();
        win.setStatusBarColor(Color.rgb(6, 10, 19));
        win.setNavigationBarColor(Color.rgb(5, 8, 15));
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

        FrameLayout root = new FrameLayout(this);
        root.setBackground(obsidianCosmosBg());
        root.setPadding(dp(14), dp(40), dp(14), dp(36));

        host = new FrameLayout(this);
        FrameLayout.LayoutParams hlp = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        root.addView(host, hlp);
        setContentView(root);

        renderWidget();
        RefreshJob.fetchAsync(this, () -> runOnUiThread(this::renderWidget));
    }
}
