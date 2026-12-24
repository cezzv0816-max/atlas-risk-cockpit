package io.atlasrisk.cockpit;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.app.job.*;
import android.content.*;
import android.os.Build;
import android.os.SystemClock;
import org.json.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.zip.GZIPInputStream;

/** Background & on-demand read-only telemetry fetcher (supports both public static Demo and self-hosted HTTP/HTTPS servers). */
public class RefreshJob extends JobService {
    static final int PERIODIC = 71026, MANUAL = 71027;
    static final long ALARM_INTERVAL_MS = 5 * 60 * 1000L;
    static final String ACTION_ALARM_REFRESH = "io.atlasrisk.ALARM_REFRESH";
    static final Object LOCK = new Object();

    private static final class Run {
        volatile HttpURLConnection connection;
        volatile boolean cancelled;
    }

    private final java.util.concurrent.ConcurrentHashMap<Integer, Run> runs = new java.util.concurrent.ConcurrentHashMap<>();

    static void schedule(Context c, boolean manual) {
        JobScheduler scheduler = c.getSystemService(JobScheduler.class);
        if (scheduler == null) return;
        JobInfo.Builder b = new JobInfo.Builder(manual ? MANUAL : PERIODIC, new ComponentName(c, RefreshJob.class))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY);
        if (manual) {
            if (Build.VERSION.SDK_INT >= 31) b.setExpedited(true);
        } else {
            b.setPeriodic(15 * 60 * 1000L).setPersisted(true);
        }
        try { scheduler.schedule(b.build()); } catch (Exception ignored) {}
        if (!manual) scheduleAlarm(c);
    }

    static PendingIntent alarmIntent(Context c) {
        Intent i = new Intent(c, AtlasWidget.class).setAction(ACTION_ALARM_REFRESH);
        return PendingIntent.getBroadcast(c, 4, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void scheduleAlarm(Context c) {
        try {
            AlarmManager am = c.getSystemService(AlarmManager.class);
            if (am != null) {
                long triggerAt = SystemClock.elapsedRealtime() + ALARM_INTERVAL_MS;
                am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, alarmIntent(c));
            }
        } catch (Exception ignored) {}
    }

    static void cancelAlarm(Context c) {
        try {
            AlarmManager am = c.getSystemService(AlarmManager.class);
            if (am != null) am.cancel(alarmIntent(c));
        } catch (Exception ignored) {}
    }

    static byte[] bounded(InputStream in, int limit) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) != -1) {
            if (out.size() + n > limit) throw new IOException("Response too large");
            out.write(buf, 0, n);
        }
        return out.toByteArray();
    }

    static boolean fetchSync(Context c, Run task) {
        boolean ok = false;
        synchronized (LOCK) {
            HttpURLConnection connection = null;
            try {
                if (task != null && task.cancelled) return false;
                String baseUrl = Store.baseUrl(c);
                boolean isDemo = Store.isDemoUrl(baseUrl);
                String authHeader = isDemo ? null : Store.authorizationOrNull(c);
                String statusUrl = baseUrl + (isDemo ? "api/status.json" : "api/status?view=overview");
                connection = (HttpURLConnection) new URL(statusUrl).openConnection();
                if (task != null) task.connection = connection;
                connection.setInstanceFollowRedirects(true);
                connection.setConnectTimeout(12000);
                connection.setReadTimeout(18000);
                if (authHeader != null) connection.setRequestProperty("Authorization", authHeader);
                connection.setRequestProperty("Accept-Encoding", "gzip");
                int code = connection.getResponseCode();
                if (code != 200) {
                    throw new IOException(code == 401 ? "认证失败，请核对账户密码" : "读取失败 HTTP " + code);
                }
                byte[] wire;
                try (InputStream in = connection.getInputStream()) {
                    wire = bounded(in, 4 * 1024 * 1024);
                }
                String encoding = connection.getHeaderField("Content-Encoding");
                byte[] json = wire;
                if ("gzip".equalsIgnoreCase(encoding)) {
                    try (InputStream in = new GZIPInputStream(new ByteArrayInputStream(wire))) {
                        json = bounded(in, 16 * 1024 * 1024);
                    }
                }
                JSONObject raw = new JSONObject(new String(json, StandardCharsets.UTF_8));
                JSONObject view = Snapshot.merge(raw, Store.read(c, "view"), System.currentTimeMillis() / 1000, isDemo);
                try {
                    String newsUrl = baseUrl + (isDemo ? "api/news.json" : "api/news-workbench?limit=20");
                    JSONObject newsJson = fetchJsonAux(newsUrl, authHeader);
                    if (newsJson != null) RuntimeProjection.mergeNewsCalendar(view, newsJson);
                } catch (Exception ignored) {}
                try {
                    String anUrl = baseUrl + (isDemo ? "api/analytics.json" : "api/analytics");
                    JSONObject anJson = fetchJsonAux(anUrl, authHeader);
                    if (anJson != null) Board.mergeAnalytics(view, anJson);
                } catch (Exception ignored) {}
                if (task == null || !task.cancelled) {
                    Store.write(c, "view", view);
                    Store.write(c, "result", new JSONObject()
                        .put("message", isDemo ? "演示同步成功" : "读取成功")
                        .put("at", System.currentTimeMillis() / 1000));
                    ok = true;
                }
            } catch (Exception e) {
                try {
                    if (task == null || !task.cancelled) {
                        String msg = e instanceof javax.net.ssl.SSLException
                            ? "证书验证失败，已保留上次记录"
                            : (e.getMessage() != null && e.getMessage().startsWith("认证失败")
                                ? e.getMessage()
                                : "连接超时或服务器不可达，已保留上次快照");
                        Store.write(c, "result", new JSONObject().put("message", msg).put("at", System.currentTimeMillis() / 1000));
                    }
                } catch (Exception ignored) {}
            } finally {
                if (connection != null) connection.disconnect();
                if (task != null) task.connection = null;
            }
        }
        return ok;
    }

    private static JSONObject fetchJsonAux(String url, String auth) throws Exception {
        HttpURLConnection conn = null;
        try {
            conn = (HttpURLConnection) new URL(url).openConnection();
            conn.setInstanceFollowRedirects(true);
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(8000);
            if (auth != null) conn.setRequestProperty("Authorization", auth);
            conn.setRequestProperty("Accept-Encoding", "gzip");
            if (conn.getResponseCode() != 200) return null;
            byte[] wire;
            try (InputStream in = conn.getInputStream()) {
                wire = bounded(in, 1024 * 1024);
            }
            String enc = conn.getHeaderField("Content-Encoding");
            byte[] data = wire;
            if ("gzip".equalsIgnoreCase(enc)) {
                try (InputStream in = new GZIPInputStream(new ByteArrayInputStream(wire))) {
                    data = bounded(in, 4 * 1024 * 1024);
                }
            }
            return new JSONObject(new String(data, StandardCharsets.UTF_8));
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    static void fetchAsync(Context c, Runnable after) {
        Context app = c.getApplicationContext();
        new Thread(() -> {
            try {
                fetchSync(app, null);
                AtlasWidget.updateAll(app);
                scheduleAlarm(app);
            } finally {
                if (after != null) after.run();
            }
        }, "Atlas-immediate").start();
    }

    @Override
    public boolean onStartJob(JobParameters params) {
        Run task = new Run();
        Run previous = runs.put(params.getJobId(), task);
        if (previous != null) {
            previous.cancelled = true;
            if (previous.connection != null) previous.connection.disconnect();
        }
        new Thread(() -> {
            fetchSync(this, task);
            runs.remove(params.getJobId(), task);
            if (!task.cancelled) {
                AtlasWidget.updateAll(this);
                scheduleAlarm(this);
                jobFinished(params, false);
            }
        }, "Atlas-readonly").start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        Run task = runs.remove(params.getJobId());
        if (task != null) {
            task.cancelled = true;
            if (task.connection != null) task.connection.disconnect();
        }
        return false;
    }
}
