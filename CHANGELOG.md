# Changelog | 版本更新日志

All notable changes to **Atlas Risk Cockpit** are documented here.

## [1.3.0] - 2026-12-22

### Added
- **Strategy-Agnostic Local Pre-Trade Risk Gate (`POST /api/v1/pre-trade-check`)**:
  - 7 Fail-Closed validation checks (stop direction, per-asset stop-width ceiling 6% equities / 8% crypto, single-trade max loss %, Fail-Closed audit on unprotected live open positions, open slot / correlated sector / gross leverage caps, FOMC & ±24h earnings blackout windows, and 24h-freshness news catalyst VETO).
  - Rolling 1,000-entry JSONL audit trail (`data/pre_trade_audit.jsonl`) + `GET /api/v1/pre-trade-check/history` endpoint.
  - Zero-dependency Python client example (`examples/pre_trade_check_client.py`) and interactive Gate Tester inside Console Settings (`⚙ 设置与门禁`).
- **Console UI V4.9.6 Upgrade**:
  - Bundled **TradingView Lightweight Charts 4.2.3** (zero CDN) with EMA20/50/200 and live 4h trigger & structural stop levels.
  - Smooth **Dual Catalyst Pulse Ribbon** & rolling 4h (15m cadence) AI anomaly attribution strip.
  - Responsive **mobile anti-jitter drawer** adaptation and touch debounce on Spatial Portal.
- **Linux `systemd` 7×24 Self-Healing Watchdog Kit (`packaging/systemd/`)**:
  - Desensitized `atlas-watchdog.py`, `atlas-risk-cockpit.service`, `atlas-watchdog.service`, `atlas-watchdog.timer`, and `install_systemd.sh` for service heartbeat recovery, disk-usage alerts, and SQLite WAL checkpointing.
- **Storefront & Fulfillment Upgrade**:
  - Redesigned bilingual landing site (`中文 / EN`) aligned 100% with shipped `v1.3` deliverables (removed unimplemented claims), interactive Pre-Trade Gate snippet & ALLOW/DENY response preview, and dual-channel checkout modal (24/7 automated USDT + reserved Creem Alipay/Card channel).

## [1.1.0] - 2026-12-16

### Added
- **One-Click Minimal Obsidian Dark Mode (`◐ 极简暗黑` / `✦ 空间壁纸`)**: Instant distraction-free trading mode persisted in `localStorage` with zero wallpaper/blur overhead.
- **3-Second Opportunity & Anomaly Radar**: Sort 30+ contracts in one click by Actionable Value or Abnormal Volatility.
- **Trader Keyboard Flow & Footer Hint Bar**: Navigate contracts and timeframes without touching the mouse (`↑`/`↓`, `1`–`4`, `M`, `Esc`).
- **Working Live Data Bridges (`examples/`)**: `examples/binance_public_feed.py` and `examples/freqtrade_bridge.py`.
- **Automated CI & Security Governance**: GitHub Actions CI, `SECURITY.md` (48h response SLA), and `CHANGELOG.md`.

### Fixed
- Evergreen interactive demo timestamps (`demo/static-fetch-shim.js`) dynamically rebased to `Date.now()`.
- Spatial Portal-first navigation on `/demo/` with mobile touch debounce.

## [1.0.0] - 2026-12-15

### Added
- Initial MIT open-source release of **Atlas Risk Cockpit** (Spatial Command Portal + Multi-Asset Risk Console UI + Open JSON Adapter v1).
- Multi-timeframe interactive canvas (`5m / 15m / 1h / 4h`) with 4h EMA200 regime filter, Donchian trigger rails, and benchmark overlay (`QQQ / SPY / BTC`).
