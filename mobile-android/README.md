# Atlas Risk Cockpit — Native Android Shell (`v1.5.2`)

Zero-dependency pure Android SDK (`android.app.Activity` + `WebView`, Java 17, API 26–34) mobile companion app for Atlas Risk Cockpit.

## Highlights
- **Zero third-party libraries** (~300 KB APK), zero analytics/trackers, pure Obsidian `#08090B` immersive theme.
- **Dual Mode**: Opens the live public V5.2 Demo (`https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/`) out of the box, or tap the bottom-left `⚙` button to connect to your self-hosted LAN / Tailscale / VPS commercial server (`http://192.168.x.x:8899/` or `https://...`).
- **Native Gallery File Picker**: Supports uploading local `JPG / PNG / WebP / MP4 / WebM` wallpapers directly from Android Photos/Files for both the Portal and Console.
- **Cloud Build via GitHub Actions**: Automatically compiled, signed, and verified by `.github/workflows/build-android-apk.yml` — no local Android Studio required.

## Local Build (Optional, if JDK 17 + Android SDK 34 installed)
```bash
cd mobile-android
gradle assembleRelease
```
