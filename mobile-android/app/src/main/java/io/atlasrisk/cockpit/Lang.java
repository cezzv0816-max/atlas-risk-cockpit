package io.atlasrisk.cockpit;

import android.content.Context;
import android.content.SharedPreferences;
import java.util.Locale;

/** Bilingual ZH / EN helper for Atlas Risk Cockpit Android client. */
final class Lang {
    private static final String PREFS = "atlas_cockpit_mobile_v1";
    private static final String KEY_LANG = "ui_lang";

    static boolean isEn(Context c) {
        if (c == null) return false;
        SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String v = sp.getString(KEY_LANG, "");
        if ("en".equalsIgnoreCase(v)) return true;
        if ("zh".equalsIgnoreCase(v)) return false;
        Locale loc = c.getResources().getConfiguration().getLocales().get(0);
        return loc != null && !"zh".equalsIgnoreCase(loc.getLanguage());
    }

    static void set(Context c, String lang) {
        if (c == null || lang == null) return;
        String norm = lang.toLowerCase(Locale.US).startsWith("en") ? "en" : "zh";
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY_LANG, norm).apply();
    }

    static String toggle(Context c) {
        String next = isEn(c) ? "zh" : "en";
        set(c, next);
        return next;
    }

    static String t(Context c, String zh, String en) {
        return isEn(c) ? en : zh;
    }

    static String trTag(boolean en, String raw) {
        if (!en || raw == null) return raw == null ? "" : raw;
        if (raw.contains("负费拥挤") || raw.contains("拦空")) return "Neg Fund · VETO";
        if (raw.contains("费率偏热")) return "Hot Fund · OI Up";
        if (raw.contains("大户多头聚集")) return "Whale Long Cluster";
        if (raw.contains("大户多头吸筹")) return "Whale Long Build";
        if (raw.contains("空头增仓")) return "Short OI Surge";
        if (raw.contains("放量异动")) return "OI Volume Spike";
        if (raw.contains("多头极挤") || raw.contains("多头拥挤")) return "Long Crowded";
        if (raw.contains("空头极挤") || raw.contains("空头拥挤")) return "Short Crowded";
        if (raw.contains("空头费率")) return "Crowded Short Fund";
        if (raw.contains("多头费率") || raw.contains("高费率")) return "High Funding";
        if (raw.contains("增仓")) return "OI Surge";
        if (raw.contains("异动")) return "Anomaly";
        return raw;
    }

    static String trExit(boolean en, String raw) {
        if (!en || raw == null) return raw == null ? "" : raw;
        if (raw.contains("人工") || raw.contains("手动")) return "Manual Close";
        if (raw.contains("移动止盈")) return "Trailing TP";
        if (raw.contains("假破位")) return "Early Exit";
        if (raw.contains("硬止损")) return "Hard Stop";
        if (raw.contains("策略")) return "Auto Exit";
        if (raw.contains("结算中")) return "Settling";
        if (raw.contains("原生") || raw.contains("已平仓")) return "Closed";
        return raw;
    }

    static String trCalTitle(boolean en, String raw) {
        if (!en || raw == null) return raw == null ? "" : raw;
        String s = raw.replace("公布日程", "").replace(" · 财报日程", " Earnings").replace("财报日程", "Earnings").replace("财报", "Earnings");
        s = s.replace("美股财报保护", "US Earnings Guard");
        return s;
    }
}
