package io.atlasrisk.cockpit;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import org.json.JSONObject;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.KeyStore;
import java.util.Locale;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

/** Local configuration, Keystore AES-GCM optional Basic Auth, and atomic JSON cache for Atlas Risk Cockpit. */
final class Store {
    static final String DEFAULT_DEMO_URL = "https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/";
    static final String DEFAULT_VERIFY_URL = "https://cezzv0816-max.github.io/atlas-risk-cockpit/verify/";
    private static final String PREFS = "atlas_cockpit_mobile_v1";
    private static final String KEY_URL = "base_url";
    private static final String KEY_ALIAS = "atlas-cockpit-auth";

    static String baseUrl(Context c) {
        SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String raw = sp.getString(KEY_URL, DEFAULT_DEMO_URL);
        if (raw == null || raw.trim().isEmpty()) return DEFAULT_DEMO_URL;
        return normalizeUrl(raw);
    }

    static String normalizeUrl(String raw) {
        if (raw == null) return DEFAULT_DEMO_URL;
        String u = raw.trim();
        if (u.isEmpty()) return DEFAULT_DEMO_URL;
        int hash = u.indexOf('#');
        if (hash >= 0) u = u.substring(0, hash);
        if (!u.startsWith("http://") && !u.startsWith("https://")) u = "http://" + u;
        if (!u.endsWith("/")) u = u + "/";
        return u;
    }

    static void setBaseUrl(Context c, String raw) {
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putString(KEY_URL, normalizeUrl(raw)).apply();
    }

    static boolean isDemoUrl(String url) {
        if (url == null) return true;
        String u = url.toLowerCase(Locale.US);
        return u.contains("cezzv0816-max.github.io/atlas-risk-cockpit/demo");
    }

    static boolean isDemo(Context c) {
        return isDemoUrl(baseUrl(c));
    }

    static String hostOf(String url) {
        try {
            Uri u = Uri.parse(url);
            return u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.US);
        } catch (Exception e) {
            return "";
        }
    }

    static String verifyUrl(Context c) {
        if (isDemo(c)) return DEFAULT_VERIFY_URL;
        return baseUrl(c) + "verify/";
    }

    static JSONObject read(Context c, String name) {
        try {
            byte[] b = Files.readAllBytes(c.getFileStreamPath(name).toPath());
            if (b.length > 4194304) return new JSONObject();
            return new JSONObject(new String(b, StandardCharsets.UTF_8));
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    static void write(Context c, String name, JSONObject value) throws Exception {
        android.util.AtomicFile f = new android.util.AtomicFile(c.getFileStreamPath(name));
        java.io.FileOutputStream out = null;
        try {
            out = f.startWrite();
            out.write(value.toString().getBytes(StandardCharsets.UTF_8));
            f.finishWrite(out);
        } catch (Exception e) {
            if (out != null) f.failWrite(out);
            throw e;
        }
    }

    private static SecretKey key() throws Exception {
        KeyStore ks = KeyStore.getInstance("AndroidKeyStore");
        ks.load(null);
        if (ks.containsAlias(KEY_ALIAS)) return (SecretKey) ks.getKey(KEY_ALIAS, null);
        KeyGenerator g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        g.init(new KeyGenParameterSpec.Builder(KEY_ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .build());
        return g.generateKey();
    }

    static void saveLogin(Context c, String user, String pass) throws Exception {
        String u = user == null ? "" : user.trim();
        String p = pass == null ? "" : pass;
        if (u.isEmpty() || u.contains(":") || p.isEmpty()) {
            c.deleteFile("login");
            return;
        }
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, key());
        byte[] encrypted = cipher.doFinal((u + ":" + p).getBytes(StandardCharsets.UTF_8));
        write(c, "login", new JSONObject()
            .put("iv", Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP))
            .put("data", Base64.encodeToString(encrypted, Base64.NO_WRAP)));
    }

    static boolean hasLogin(Context c) {
        JSONObject j = read(c, "login");
        return j.has("iv") && j.has("data");
    }

    static String[] credentials(Context c) throws Exception {
        JSONObject j = read(c, "login");
        if (!j.has("iv") || !j.has("data")) throw new IllegalStateException("NO_LOGIN");
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, Base64.decode(j.getString("iv"), Base64.NO_WRAP)));
        String raw = new String(cipher.doFinal(Base64.decode(j.getString("data"), Base64.NO_WRAP)), StandardCharsets.UTF_8);
        int idx = raw.indexOf(':');
        if (idx <= 0) throw new IllegalStateException("BAD_LOGIN");
        return new String[]{raw.substring(0, idx), raw.substring(idx + 1)};
    }

    static String authorizationOrNull(Context c) {
        if (!hasLogin(c)) return null;
        try {
            String[] cred = credentials(c);
            return "Basic " + Base64.encodeToString((cred[0] + ":" + cred[1]).getBytes(StandardCharsets.UTF_8), Base64.NO_WRAP);
        } catch (Exception e) {
            return null;
        }
    }
}
