# Atlas Risk Cockpit — Native Android App (`v1.5.3`)

Zero-dependency native Android client (`io.atlasrisk.cockpit`, Android 8.0–15 / API 26–34) for **Atlas Risk Cockpit** — works out-of-the-box with the public V5.2 Live Demo and connects seamlessly to any self-hosted commercial server (LAN, Tailscale, or HTTPS VPS).

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="../web/media/preview-mobile-widget-en.jpg" alt="Home-Screen Glass HUD Widget" /><br /><sub><b>Glass HUD Widget</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="../web/media/preview-mobile-hub-en.jpg" alt="Obsidian Control Hub" /><br /><sub><b>Obsidian Control Hub</b></sub></td>
    <td width="33%" align="center" valign="top"><img src="../web/media/preview-mobile-radar-en.jpg" alt="31-Contract Crowding Radar" /><br /><sub><b>31-Contract Radar Sheet</b></sub></td>
  </tr>
</table>

## What's Included in `v1.5.3`
- **Obsidian Control Hub (`MainActivity`)**:
  - Live 2×2 telemetry grid (Account / Positions / Host Load / Catalyst VETO) with clickable detail sheets;
  - Colored **Near-Trigger Top 3** (4h Donchian breakout proximity) & **Recent Closed Trades & Performance** cards;
  - **AI 15m Anomaly Attribution** feed;
  - **Quick Tools**: Instant refresh, pin home-screen widget, Macro & Earnings Calendar, **31-Contract Regime & Derivatives Crowding Radar**, 90-Day Public Verification Ledger;
  - Collapsible **Server & Connection Settings** with 1-tap switch between official Live Demo and self-hosted LAN/HTTPS servers (optional HTTP Basic Auth stored in Android Keystore AES-GCM).
- **Institutional Obsidian Bottom Sheets (`SheetUI`)**:
  - Bespoke dark glass bottom sheets with interactive filter tabs (`全部 / 拥挤异动 / 盯多队列 / 盯空队列`), Long/Short crowding ratio bars, 4h trigger energy bars, 2×3 strategy performance grid, and chronological timeline cards.
- **Fullscreen Console WebView (`ConsoleActivity`)**:
  - Hardware-accelerated WebView with native gallery/MP4 picker (`onShowFileChooser`) for Portal & Console custom wallpapers, smart back gesture handling, and automatic Keystore Basic Auth.
- **Home-Screen Translucent Glass HUD Widget (`AtlasWidget` + `HealthChart`)**:
  - Rainmeter-style glass widget displaying balance/Demo status, multi-position summary, radial health ring + 24h stability sparkline, 4-timeframe bar coverage, Top 3 energy bars, calendar, and recent closed trades.

## Build
```bash
cd mobile-android
gradle assembleRelease --no-daemon
```
CI builds, aligns, signs, and publishes `AtlasRiskCockpit-Android-v1.5.3.apk` via `.github/workflows/build-android-apk.yml`.
