# Changelog | 版本更新日志

All notable changes to **Atlas Risk Cockpit** are documented here.

## [1.6.1] - 2026-12-25

### Second-Round Adversarial Audit Hardening (Closing Final P1/P3 Edge Cases)
- **Non-Weakening `step_size` Filter Merge (`atlas_risk_guard/gate.py`)**: Replaced request-first `step_size` precedence with strict worst-case rounding comparison (`max(effective_notional_cfg, effective_notional_req)`) so a caller passing a smaller `step_size` (e.g. `0.5`) can never weaken a stricter configured `symbol_exchange_filters` rule (e.g. `10.0`). Non-numeric/malformed `min_notional`/`step_size` inputs now fail closed as `INVALID_EXCHANGE_FILTER`.
- **Independent Account (`status`) vs. News (`news`) Freshness + Missing/Future Timestamp Fail-Closed**:
  - Split `_context_age_seconds` into independent `_status_age_seconds` and `_news_age_seconds` so fresh news timestamps can never mask stale account equity or open positions (`ACCOUNT_CONTEXT_STALE_FAIL_CLOSED`).
  - Missing/unparseable `captured_at`/`checked_at` timestamps now fail closed (`ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `MACRO/EARNINGS/NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`) instead of never expiring; future-dated timestamps (`> 60s` clock skew) are rejected as stale.
  - Updated `preflight_canary.py` to verify both `status` and `news` freshness independently.
- **Strict Live Open-Position Stop Validation**: Replaced truthy `_num(exchange_stop_price)` with `_check_open_position_stop()` requiring strictly positive stops (`> 0`) and directional validity against `mark_price` (`LONG < mark_price`, `SHORT > mark_price`) so `-1`, `0`, or inverted stops trigger `EXISTING_POSITION_UNPROTECTED`.
- **Deployment, XSS & Documentation Hardening**:
  - Removed predictable default token fallback in `docker-compose.yml` (`${ATLAS_API_TOKEN:?...}` now required to boot) and explicitly documented `ATLAS_STANDALONE_RULES_ONLY=1` scope and TLS requirement off loopback.
  - Hardened `audit_report.py` HTML escaping on `audit.seq` to prevent XSS from tampered JSONL files.
  - Added an explicit 3-column Security & Boundary Truth Table in `README.md` / `README_ZH.md`, documented HMAC tail-truncation limits (requiring off-host log shipping / external anchoring) in `SECURITY.md`, and added `atlas_resolve_open_positions()` guidance to Freqtrade `AtlasGuardMixin` examples.
  - Expanded stdlib test suite from **30 → 36 adversarial tests** and finalized Day-1 (`0 / 50` trades) `verify/ledger.json` canonical ruleset lock (`1b63bf01...7c96`).

## [1.6.0] - 2026-12-25

### Security Hardening & Truth-Alignment (Adversarial Source Audit Remediation)
Following an adversarial line-by-line code review of `v1.5.3` (`HEAD 5a5b935`), `v1.6.0` closes every identified Fail-Open edge case, separates production serving from the interactive UI demo, hardens the local HTTP security boundary, upgrades the audit log for multi-process durability, and aligns all documentation claims 1:1 with verified code:

- **Eliminated All Fail-Open Silent Passes (`atlas_risk_guard/gate.py`, `RULE_VERSION = "atlas-pretrade-v1.6"`)**:
  - Missing or `<= 0` `notional_usdt` / `equity_usdt` now **DENY** (`RISK_INPUT_MISSING_FAIL_CLOSED`, `LEVERAGE_INPUT_MISSING_FAIL_CLOSED`) instead of `SKIPPED_NO_NOTIONAL` (including Freqtrade `AtlasGuardMixin` when `wallets` is unavailable).
  - Enabled Macro/Earnings/News guards (`fomc_blackout_enabled`, `earnings_guard_enabled`, `news_veto_enabled`) now **DENY** (`*_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `*_CONTEXT_STALE_FAIL_CLOSED`) when `context_provider` is missing or older than `context_max_age_seconds` (`600s`); added explicit `GateConfig.standalone_rules_only()` profile that transparently records `DISABLED_BY_CONFIG`.
  - Removed the hidden `5%` risk-cap tolerance (`* 1.05`): `max_loss_per_trade_pct` is now enforced strictly (`1.00%` means `1.00%`).
  - Implemented real exchange **`min_notional` and `step_size` round-up recomputation** (`symbol_exchange_filters` in `GateConfig` + per-request fields) for both single-trade loss % and gross leverage.
  - Changed `allow_request_mode_override`, `trust_request_positions`, and `trust_request_equity` defaults to **`False`** so callers cannot downgrade `enforce` → `shadow`, spoof empty `open_positions`, or inflate `equity_usdt` when a server `context_provider` is attached; standalone mode without `context_provider` requires explicit `open_positions` or fails closed.
  - Fixed add-on bypass (`allow_addon_bypass_caps=False`), capped `sector == "other"` (`max_other_sector_positions=2`), added configurable `custom_sectors`, and computed existing position notionals from `net_notional` / `notional_usdt` / `abs(qty) * mark_price` (failing closed if uncomputable).
  - Synchronized package & `/health` version via single-source `atlas_risk_guard/_version.py` (`1.6.0`) and switched `evaluate()` timing to high-resolution `time.perf_counter()`.
- **Clean Authenticated Production Gateway (`atlas_risk_guard/server.py`, CLI `atlas-gate-server`)**:
  - Separated production serving from `adapter/demo_server.py`: **zero synthetic positions, zero fake equity, zero fake AAPL VETO**. Supports `--context-file` (live broker snapshot) or `--standalone-rules-only`.
  - Enforces loopback-only default bind (refuses non-loopback unless BOTH `ATLAS_ALLOW_NON_LOOPBACK=1` and `ATLAS_API_TOKEN` are set), Bearer token auth, `Host` allowlisting, cross-origin `Origin` rejection (`403`), strict `Content-Type: application/json` CSRF guard (`415`), and **read-only `/api/v1/entry-pause`** (`POST` returns `403` unless `ATLAS_ALLOW_HTTP_ENTRY_PAUSE=1` + `ATLAS_API_TOKEN`).
  - Updated `Dockerfile` and `docker-compose.yml` to run `atlas_risk_guard.server` by default (demo UI moved to opt-in `demo` profile).
- **Hardened Interactive Demo Server (`adapter/demo_server.py`)**:
  - Tagged all responses with `demo_synthetic_context: true` and `deployment_role: "interactive_ui_demo"`, added `net_notional` to synthetic positions, enforced `Content-Type: application/json` (`415`) & `Host`/`Origin` boundary (`403`), and added real file **magic-byte verification** (`PNG`/`JPEG`/`WEBP`/`MP4`/`WEBM`) on wallpaper uploads.
- **Multi-Process Append-Only Audit Chain + Optional HMAC (`verify_audit_chain`)**:
  - Replaced full-file read-rewrite & silent 5,000-line truncation with cross-process OS file locking (`msvcrt`/`fcntl`) + `O_APPEND` + `os.fsync()`, embedding `config_sha256` on every receipt.
  - Rejects head truncation (`first_seq != 1`) by default (`allow_truncated_head=False`) and adds optional `ATLAS_AUDIT_HMAC_KEY` signing/verification (`--hmac-key`, reporting honest `trust_model`: `LOCAL_HASH_CHAIN_ONLY` vs `HMAC_SHA256_AUTHENTICATED`).
- **Tests, Docs & Transparent Day-1 Ledger Re-Registration**:
  - Expanded stdlib test suite from **11 → 30 adversarial tests** (including 4-process concurrent audit appends, CSRF/auth/Host/Origin checks, anti-spoofing, and exchange filter round-up).
  - Replaced blanket `"<1ms"` claim with reproducible `examples/benchmark_gate.py` latency table (`0.15ms` pure rule eval; `1.45ms` in-process `fsync`; `2.70ms` loopback HTTP).
  - Transparently re-registered Day-1 (`0 / 50` closed trades) `verify/ledger.json` ruleset SHA-256 (`74a0e1a4...1a2c`) and exact-1.00% ablation result SHA-256 (`5a2601586f41...`, worst single loss `-2.59% → -0.98%`).

## [1.5.3] - 2026-12-25

### Added & Improved
- **Unified `v1.5.3` / `V5.2` Release Alignment (Zero Rule-Logic Change)**: Unified version numbering across PyPI (`atlas-risk-guard==1.5.3`), GitHub Releases (`v1.5.3`), native Android client (`v1.5.3`), V5.2 Console UI, and `llms.txt` / `adapter/SCHEMA.md` while keeping all 4 frozen ruleset files in `verify/ledger.json` (`gate.py`, `entry_pause.py`, `preflight_canary.py`, `ablation_snapshot_v1.json`) 100% byte-for-byte unchanged.
- **Reproducible Zero-Dep Benchmark & 11× HTTP Context Cache (`examples/benchmark_gate.py`)**: Added stdlib benchmark harness verifying in-process (`P50 < 1 ms` eval / `2.81 ms` disk SHA-256), loopback HTTP (`3.12 ms`, `281 req/s`), and 4-thread concurrent stress (`237 req/s`, 0 hash-chain gaps) in CI; added 2-second thread-safe context cache in `adapter/demo_server.py`.
- **Actionable Bilingual Remediation Hints & Complete English UI**: Added deterministic stop-price and position-size remediation hints to the Gate Tester (`web/app.js` & `demo/app.js`), completed 100% English localization across Portal 31-contract fan, Console KPIs, and Catalyst/Anomaly tickers, expanded synthetic K-line bars (`220` bars) to remove left-edge blanks, and deployed primary custom domain `https://atlasrisk.top/` with read-only edge market/RSS proxies.
- **Bilingual Native Android Client (`v1.5.3`)**: Upgraded `mobile-android/` (`io.atlasrisk.cockpit`) with ZH/EN language switching, Obsidian Glass HUD polish, `atlasrisk.top/demo/` default endpoint, and refreshed real-device Galaxy S25 Ultra ZH/EN Demo screenshots.

## [1.5.1.post1] - 2026-12-24

### Changed
- **PEP 440 Packaging & Docs Refresh (Zero Rule-Logic Change)**: Published `1.5.1.post1` to ship `atlas_risk_guard/py.typed` (PEP 561 typing marker), enriched PyPI project URLs (`Interactive Demo`, `Forward Audit Ledger`, `Documentation`, `Changelog`), Python `3.13` classifier, and the engineer-first English `README.md` + dedicated `README_ZH.md` — keeping all 4 pre-registered frozen ruleset files in `verify/ledger.json` (`gate.py`, `entry_pause.py`, `preflight_canary.py`, `ablation_snapshot_v1.json`) 100% byte-for-byte unchanged.
- **Supply-Chain & Console Additions**: Added CodeQL SAST, OpenSSF Scorecard, Dependabot, Python `3.10–3.13` Linux + Windows CI matrix, `+ Watch` custom Binance USDT-M Futures watchlist in the V5.2 Console & Demo, and real-device showcase screenshots for the native Android `v1.5.3` client.

## [1.5.1] - 2026-12-24

### Changed
- **PyPI Package Page & Provenance Docs**: Updated `README.md` with PyPI badge, `pip install atlas-risk-guard` quickstart, PEP 740 OIDC provenance disclosure, and absolute GitHub media/documentation URLs so images and links render cleanly on `pypi.org/project/atlas-risk-guard/`.
- **Idempotent Tag Publishing**: Added `v*` tag trigger with `skip-existing: true` to `.github/workflows/publish-pypi.yml`.

## [1.5.0] - 2026-12-24

### Added
- **Layer 8 Fail-Closed Holiday / Thin-Market Entry Pause (`entry_pause`)**:
  - Added atomic file-backed operational switch (`atlas_risk_guard/entry_pause.py`, CLI `atlas-entry-pause on/off/status`, HTTP `GET/POST /api/v1/entry-pause`) with `--hours` / `--until` auto-resume and Fail-Closed protection (`ENTRY_PAUSE_FILE_INVALID`) on corrupted state files.
  - Blocks brand-new opening entries (`ENTRY_PAUSE_ACTIVE`) while keeping exits, reductions, stop-loss monitoring, and health checks 100% operational.
- **Read-Only Pre-Flight Canary Probe (`Pre-Flight Canary`)**:
  - Added zero-execution, zero-audit-mutation pre-session probe (`atlas_risk_guard/preflight_canary.py`, CLI `atlas-preflight-canary`, HTTP `GET/POST /api/v1/preflight-canary`) checking config health, SHA-256 audit chain integrity, `entry_pause` integrity, context freshness, and 3-track synthetic dry runs (`crypto_4h`, `commodities_4h`, `equity_1h`).
  - Exposed `atlas_entry_pause_active` and `atlas_preflight_canary_ok` gauges in Prometheus `/metrics` and added `packaging/systemd/atlas-preflight-canary.{service,timer}` for commercial unattended deployments.
- **V5.1 Console & Storefront Upgrade**:
  - Added live `哨兵 PASS / 暂停开仓` (`Canary PASS / PAUSED`) governance pills to the Portfolio Governance Bar and a one-click Holiday Pause & Pre-Flight Canary control card in Settings (`⚙ 设置与门禁`), fully interactive in both self-hosted mode and the static GitHub Pages Demo.

## [1.4.2] - 2026-12-23

### Added
- **Scoped Multi-Tenant Overrides (`params_by`)**: Added `accounts`, `strategies`, and `symbols` override scopes in `GateConfig` (`base < accounts < strategies < symbols`) with strict Fail-Closed validation (`examples/gate_config_params_by.json`).
- **One-Command Shadow & Pre-Trade Audit Report (`atlas-audit-report`)**: Added zero-dependency `atlas_risk_guard/audit_report.py` CLI (`--format md|html|json`) and `GET /api/v1/pre-trade-check/report` HTTP endpoint summarizing SHA-256 chain integrity, interception rates, wide-stop violations, and catalyst VETO hits.
- **Deterministic Ablation Snapshot**: Added immutable 60-signal dataset (`examples/ablation_snapshot_v1.json`) verified by `Snapshot SHA-256` and CI-asserted `Result SHA-256`.
- **Observability & Distribution**: Added ready-to-import Grafana dashboard (`deploy/grafana-atlas-gate.json`), Prometheus scrape & alert rules (`deploy/prometheus-atlas-gate.yml`), PyPI Trusted Publishing workflow (`.github/workflows/publish-pypi.yml`), and an 18-second Risk Moment GIF walkthrough (`web/media/risk-moment-demo.gif`).

## [1.4.1] - 2026-12-23

### Added
- **V5.0 Multi-Asset Console & Strict-CSP Storefront Overhaul**: 31-contract Derivatives Pulse Bar + sortable pure-SVG matrix drawer, CSP-safe SVG top-trader long/short gauge, single-line Portfolio Governance bar, 2×4 Risk Cluster Matrix, Spotlight Dim Scrim guided tour, live `ZH / EN` console switcher, and native 2x Retina (`3200×1840`) preview assets.

## [1.4.0] - 2026-12-23

### Added
- **Open-Source `atlas_risk_guard` SDK (`pyproject.toml`, PyPI-ready, zero runtime dependencies)**:
  - Wired the real 7-layer Fail-Closed `PreTradeRiskGate` directly into `adapter/demo_server.py` (`POST /api/v1/pre-trade-check`), fixing `501 Unsupported method` on the open-source server.
  - **`shadow` | `enforce` Modes**: Global (`ATLAS_GATE_MODE`) or per-request advisory `shadow` mode returning `allow=true`, `would_block=true`, `decision="SHADOW_ALLOW"` for zero-risk onboarding.
  - **Defensive `AtlasGuardMixin` & `@atlas_guard` Decorator**: Automatically wraps Freqtrade `confirm_trade_entry` via `__init_subclass__` without requiring `super()`, eliminating silent risk-gate bypasses.
  - **Structured Rejection & Failure Contracts**: Machine-parseable `violations: [{policy, code, reason, details}]`, explicit separation of `BUSINESS_REJECT` vs `SYSTEM_ERROR`, strict fail-closed on missing/corrupted config (`CONFIG_INVALID_FAIL_CLOSED`), and documented client `timeout=1.0s` + `fail_closed=True` contract.
  - **Multi-Tenant Audit Hash Chain & Verifier**: Added `account_id` and `strategy_id` tagging, monotonic `seq` + `prev_sha256` / `entry_sha256` tamper-evident hash chain, filtered `GET /api/v1/pre-trade-check/history?account_id=...`, `GET /api/v1/pre-trade-check/verify`, and CLI `python -m atlas_risk_guard.verify_audit`.
  - **Prometheus `/metrics` & `/health` Readiness**: Added zero-dep Prometheus exposition (`requests_total`, `rejects_total`, `errors_total`, `latency_seconds` histogram, `uptime_seconds`, `config_healthy`) and minimal `/health` + `/status` endpoints.
  - **Reproducible Ablation Study (`examples/ablation_stop_ceiling.py`)**, proxy support (`EXCHANGE_PROXY`) in `examples/binance_public_feed.py`, and full stdlib unit/integration test suite (`tests/test_atlas_risk_guard.py`).
- **Docker & Security Hardening**: Honored `ATLAS_HOST`/`ATLAS_PORT`/`ATLAS_GATE_MODE`/`ATLAS_DATA_DIR` in `demo_server.py`, updated `Dockerfile` + `docker-compose.yml` to persist `./data`, and expanded `SECURITY.md` with loopback-only and fail-closed boundaries.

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
