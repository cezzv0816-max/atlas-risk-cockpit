package io.atlasrisk.cockpit;

import android.graphics.*;
import org.json.*;
import java.util.*;

/** Obsidian glass telemetry bitmap: left radial health gauge + right 24h smooth stability sparkline. */
final class HealthChart {
    static final int TEAL = Color.rgb(126, 194, 177), AMBER = Color.rgb(235, 209, 151),
        ROSE = Color.rgb(223, 116, 99), TEXT = Color.rgb(236, 240, 246), MUTED = Color.rgb(184, 196, 212);
    static final float HEIGHT_DP = 74f;

    static Bitmap draw(JSONObject rt, JSONObject hs, long now, float widthDp, float scale) {
        return draw(rt, hs, now, widthDp, scale, false);
    }

    static Bitmap draw(JSONObject rt, JSONObject hs, long now, float widthDp, float scale, boolean isEn) {
        float w = Math.max(240f, Math.min(widthDp, 600f)), h = HEIGHT_DP;
        Bitmap b = Bitmap.createBitmap(Math.round(w * scale), Math.round(h * scale), Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b);
        c.scale(scale, scale);

        JSONObject ha = Snapshot.obj(rt, "health_alerts");
        boolean fresh = hs.optBoolean("fresh", false);
        int activeCount = hs.optInt("active", 0);
        int unresolved = hs.optInt("unresolved", 0);
        List<JSONObject> checks = Snapshot.list(Snapshot.arr(ha, "checks"));
        List<JSONObject> events = Snapshot.list(Snapshot.arr(ha, "events"));

        boolean isDemo = rt.optBoolean("is_demo", false);
        int totalChk = (checks.isEmpty() || (isDemo && checks.size() < 15)) ? 15 : checks.size();
        int okChk = (checks.isEmpty() || (isDemo && checks.size() < 15)) ? (fresh && activeCount == 0 ? 15 : 0) : 0;
        if (!checks.isEmpty() && !(isDemo && checks.size() < 15)) {
            for (JSONObject chk : checks) {
                if (RuntimeProjection.isCheckNormal(chk)) okChk++;
            }
        }
        float ratio = fresh && totalChk > 0 ? (float) okChk / totalChk : 0f;
        int ringColor = !fresh ? AMBER : (activeCount > 0 || okChk < totalChk ? ROSE : TEAL);

        // Left radial health ring
        float cx = 31f, cy = 37f, radius = 25f;
        Paint track = new Paint(Paint.ANTI_ALIAS_FLAG);
        track.setStyle(Paint.Style.STROKE);
        track.setStrokeWidth(4.5f);
        track.setColor(Color.WHITE);
        track.setAlpha(32);
        c.drawCircle(cx, cy, radius, track);

        RectF oval = new RectF(cx - radius, cy - radius, cx + radius, cy + radius);
        Paint glow = new Paint(Paint.ANTI_ALIAS_FLAG);
        glow.setStyle(Paint.Style.STROKE);
        glow.setStrokeWidth(8.5f);
        glow.setStrokeCap(Paint.Cap.ROUND);
        glow.setColor(ringColor);
        glow.setAlpha(42);
        float sweep = fresh ? Math.max(12f, 360f * ratio) : 90f;
        c.drawArc(oval, -90f, sweep, false, glow);

        Paint arc = new Paint(Paint.ANTI_ALIAS_FLAG);
        arc.setStyle(Paint.Style.STROKE);
        arc.setStrokeWidth(4.5f);
        arc.setStrokeCap(Paint.Cap.ROUND);
        arc.setColor(ringColor);
        arc.setAlpha(235);
        c.drawArc(oval, -90f, sweep, false, arc);

        Paint bigTxt = new Paint(Paint.ANTI_ALIAS_FLAG);
        bigTxt.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        bigTxt.setTextSize(12.5f);
        bigTxt.setTextAlign(Paint.Align.CENTER);
        bigTxt.setColor(TEXT);
        c.drawText(!fresh ? "—" : (okChk + "/" + totalChk), cx, cy + 2.5f, bigTxt);

        Paint subTxt = new Paint(Paint.ANTI_ALIAS_FLAG);
        subTxt.setTextSize(8.2f);
        subTxt.setTextAlign(Paint.Align.CENTER);
        subTxt.setColor(MUTED);
        c.drawText(activeCount > 0 ? (isEn ? "Check" : "需核实") : (isEn ? "Health" : "健康巡检"), cx, cy + 13f, subTxt);

        // Right 24h smooth stability sparkline
        float left = 74f, right = w - 2f, chartW = Math.max(120f, right - left);
        int[] healedPerHr = new int[24];
        int[] activePerHr = new int[24];
        int healed24h = 0;
        for (JSONObject ev : events) {
            String st = ev.optString("current_state", ev.optString("state", ""));
            boolean resolved = "RESOLVED".equalsIgnoreCase(st);
            long t = Snapshot.at(ev.optString("first_seen_at", ev.optString("last_seen_at")));
            if (t <= 0) continue;
            long age = Math.max(0, now - t);
            if (age <= 86400) {
                int idx = 23 - (int) Math.min(23, age / 3600);
                if (resolved) { healedPerHr[idx]++; healed24h++; }
                else activePerHr[idx]++;
            }
        }
        if (fresh && activeCount > 0) activePerHr[23] = Math.max(1, activePerHr[23]);

        Paint dot = new Paint(Paint.ANTI_ALIAS_FLAG);
        Paint leg = new Paint(Paint.ANTI_ALIAS_FLAG);
        leg.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        leg.setTextSize(9.5f);
        leg.setTextAlign(Paint.Align.LEFT);
        float lx = left, ly = 11f;

        dot.setColor(ringColor); dot.setAlpha(240);
        c.drawCircle(lx + 3f, ly - 3f, 2.6f, dot);
        leg.setColor(TEXT);
        String s1 = isEn ? ("Active " + activeCount) : ("活跃 " + activeCount);
        c.drawText(s1, lx + 9f, ly, leg);
        lx += 9f + leg.measureText(s1) + 12f;

        dot.setColor(healed24h > 0 ? AMBER : TEAL); dot.setAlpha(240);
        c.drawCircle(lx + 3f, ly - 3f, 2.6f, dot);
        leg.setColor(MUTED);
        c.drawText((isEn ? "24h Healed " : "24h自愈 ") + healed24h, lx + 9f, ly, leg);

        leg.setTextAlign(Paint.Align.RIGHT);
        leg.setColor(unresolved > 0 ? ROSE : TEAL);
        c.drawText((isEn ? "Pending " : "未决 ") + Math.max(0, unresolved), right, ly, leg);

        float topY = 24f, botY = 58f;
        Paint grid = new Paint(Paint.ANTI_ALIAS_FLAG);
        grid.setStyle(Paint.Style.STROKE);
        grid.setStrokeWidth(0.7f);
        grid.setColor(Color.WHITE);
        grid.setAlpha(28);
        grid.setPathEffect(new DashPathEffect(new float[]{3f, 3f}, 0));
        c.drawLine(left, topY, right, topY, grid);
        grid.setPathEffect(null);
        grid.setAlpha(36);
        c.drawLine(left, botY, right, botY, grid);

        float[] xs = new float[24], ys = new float[24];
        for (int i = 0; i < 24; i++) {
            xs[i] = left + (chartW * i) / 23f;
            if (!fresh) ys[i] = (topY + botY) / 2f;
            else if (activePerHr[i] > 0) ys[i] = botY - 4f;
            else if (healedPerHr[i] > 0) ys[i] = topY + Math.min(18f, 7f + healedPerHr[i] * 2.8f);
            else ys[i] = topY + 1.5f;
        }

        Path linePath = new Path();
        linePath.moveTo(xs[0], ys[0]);
        for (int i = 0; i < 23; i++) {
            float midX = (xs[i] + xs[i + 1]) / 2f;
            linePath.cubicTo(midX, ys[i], midX, ys[i + 1], xs[i + 1], ys[i + 1]);
        }
        Path areaPath = new Path(linePath);
        areaPath.lineTo(xs[23], botY);
        areaPath.lineTo(xs[0], botY);
        areaPath.close();

        int lineColor = !fresh ? AMBER : (activeCount > 0 ? ROSE : TEAL);
        Paint areaPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        areaPaint.setShader(new LinearGradient(0, topY, 0, botY,
            Color.argb(92, Color.red(lineColor), Color.green(lineColor), Color.blue(lineColor)),
            Color.argb(6, Color.red(lineColor), Color.green(lineColor), Color.blue(lineColor)),
            Shader.TileMode.CLAMP));
        c.drawPath(areaPath, areaPaint);

        Paint lineGlow = new Paint(Paint.ANTI_ALIAS_FLAG);
        lineGlow.setStyle(Paint.Style.STROKE);
        lineGlow.setStrokeWidth(4.2f);
        lineGlow.setColor(lineColor);
        lineGlow.setAlpha(45);
        c.drawPath(linePath, lineGlow);

        Paint lineStroke = new Paint(Paint.ANTI_ALIAS_FLAG);
        lineStroke.setStyle(Paint.Style.STROKE);
        lineStroke.setStrokeWidth(1.8f);
        lineStroke.setStrokeCap(Paint.Cap.ROUND);
        lineStroke.setStrokeJoin(Paint.Join.ROUND);
        lineStroke.setColor(lineColor);
        lineStroke.setAlpha(240);
        c.drawPath(linePath, lineStroke);

        if (fresh) {
            for (int i = 0; i < 24; i++) {
                if (activePerHr[i] > 0) {
                    dot.setColor(ROSE); dot.setAlpha(90); c.drawCircle(xs[i], ys[i], 5.5f, dot);
                    dot.setColor(ROSE); dot.setAlpha(255); c.drawCircle(xs[i], ys[i], 2.6f, dot);
                } else if (healedPerHr[i] > 0) {
                    dot.setColor(AMBER); dot.setAlpha(75); c.drawCircle(xs[i], ys[i], 4.2f, dot);
                    dot.setColor(AMBER); dot.setAlpha(245); c.drawCircle(xs[i], ys[i], 2.0f, dot);
                }
            }
            dot.setColor(lineColor); dot.setAlpha(85); c.drawCircle(xs[23], ys[23], 5f, dot);
            dot.setColor(TEXT); dot.setAlpha(255); c.drawCircle(xs[23], ys[23], 2.2f, dot);
        }

        Paint axis = new Paint(Paint.ANTI_ALIAS_FLAG);
        axis.setTextSize(8.2f);
        axis.setColor(MUTED);
        axis.setAlpha(190);
        axis.setTextAlign(Paint.Align.LEFT); c.drawText(isEn ? "24h ago" : "24h前", left, 70f, axis);
        axis.setTextAlign(Paint.Align.CENTER); c.drawText("12h", left + chartW / 2f, 70f, axis);
        axis.setTextAlign(Paint.Align.RIGHT); c.drawText(isEn ? "Now" : "现在", right, 70f, axis);
        return b;
    }
}
