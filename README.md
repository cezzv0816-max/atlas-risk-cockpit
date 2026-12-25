<h1 align="center">Atlas Risk Guard &amp; Cockpit</h1>

<p align="center">
  <strong>Deterministic Fail-Closed Mechanical Brake for Any Python Trading Bot &amp; AI Agent (Zero Runtime Dependencies).</strong><br />
  <em>Broker- and currency-agnostic local 8-layer pre-trade risk firewall for <strong>Hyperliquid · IBKR · MetaTrader 5 (Forex/Prop) · Alpaca · VnPy · Freqtrade · CCXT · Kronos / LLM bots</strong> — paired with a V5.2 multi-asset console &amp; native Android app.</em>
</p>

<p align="center">
  <strong>English</strong>
  &nbsp;·&nbsp;
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/README_ZH.md">简体中文</a>
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/codeql.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/codeql.yml/badge.svg" alt="CodeQL SAST" /></a>
  <a href="https://securityscorecards.dev/viewer/?uri=github.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://api.securityscorecards.dev/projects/github.com/cezzv0816-max/atlas-risk-cockpit/badge" alt="OpenSSF Scorecard" /></a>
  <a href="https://pypi.org/project/atlas-risk-guard/"><img src="https://img.shields.io/pypi/v/atlas-risk-guard?style=flat-square&amp;color=6ce0c2&amp;label=PyPI" alt="PyPI Version" /></a>
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://img.shields.io/badge/DeepWiki-Ask%20AI-4c9aff?style=flat-square" alt="Ask DeepWiki" /></a>
  <br />
  <a href="https://atlasrisk.top/demo/"><img src="https://img.shields.io/badge/Interactive%20Demo-V5.2-ebd197?style=flat-square" alt="Interactive Demo" /></a>
  <a href="https://atlasrisk.top/verify/"><img src="https://img.shields.io/badge/Audit%20Ledger-Day--0-7ec2b1?style=flat-square" alt="Forward Audit Ledger" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20Zero%20Deps-a78bfa?style=flat-square" alt="Python 3.10+ Zero Deps" />
</p>

<p align="center">
  <a href="https://atlasrisk.top/demo/"><strong>Interactive Browser Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/verify/"><strong>90-Day Forward Audit Ledger</strong></a>
  &nbsp;·&nbsp;
  <a href="https://pypi.org/project/atlas-risk-guard/"><strong>PyPI (<code>pip install atlas-risk-guard</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><strong>Architecture Wiki</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/"><strong>Project Website</strong></a>
</p>

> **What it is**: A **broker-agnostic, currency-agnostic, deterministic pre-trade risk firewall** running locally in-process or on `127.0.0.1:8899` (**not** a black-box strategy and **not** an AI signal generator). Whether your bot trades **on-chain perps (Hyperliquid), EU/US regulated equities &amp; CME futures (Interactive Brokers / Alpaca), Forex &amp; Prop-Firm accounts (MetaTrader 5 / FTMO / Topstep), China CTP futures (VnPy), or AI foundation models (`shiyu-coder/Kronos`, LLM agents)** — **no Binance account is required**. Pure Python 3.10+ stdlib (`dependencies = []`), zero custody of trade keys, `< 1ms` Fail-Closed evaluation across **8 hard rules**, SHA-256 tamper-evident audit logs, Prometheus `/metrics`, plus an optional V5.2 console &amp; Android companion app.

### Works With Any Broker, Market, Currency &amp; AI Model (No Binance Required)

`PreTradeRiskGate` never connects to any broker API — it evaluates pure unitless risk math (`notional × stop_pct / equity`, so **USD, EUR, CNY, USDC, and USDT** work identically when matched) before your order leaves your machine:

| Market / Stack | Supported Venues &amp; Frameworks | Runnable Zero-Dep Bridge Example |
|---|---|---|
| **AI Foundation Models &amp; LLM Agents** | [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos), Claude / GPT / ML bots *(never guard a probabilistic model with another probabilistic model)* | [`examples/kronos_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/kronos_guard_bridge.py) |
| **EU / Global Self-Custody Perps (No CEX)** | **Hyperliquid** (`hyperliquid-python-sdk`, USDC), dYdX, Kraken, Coinbase, OKX, Bybit | [`examples/hyperliquid_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/hyperliquid_guard_bridge.py) |
| **Forex, Gold CFD &amp; Prop Firms** | **MetaTrader 5 (MT5)**, OANDA, cTrader — ideal for **FTMO / Topstep / Apex** hard loss caps | [`examples/mt5_forex_prop_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/mt5_forex_prop_guard.py) |
| **US / EU Regulated Stocks &amp; CME Futures** | **Interactive Brokers (IBKR / MiCA CASP, `ib_async`)**, **Alpaca (`alpaca-py`)**, Tradovate (`ES/NQ/MNQ/GC`) | [`examples/ibkr_futures_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ibkr_futures_guard.py) |
| **Domestic China Futures (CNY / CTP)** | **VnPy (VeighNa)** CTA strategies + 1-click pre-holiday gap `entry_pause` | [`examples/vnpy_cta_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/vnpy_cta_guard.py) |
| **Freqtrade &amp; CCXT Crypto Bots** | `AtlasGuardMixin` (defeats missing `super()` bypass) &amp; `@atlas_guard` decorator | [`examples/freqtrade_mixin_strategy.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_mixin_strategy.py) |

---

## 1. 30-Second Quickstart (Start in Non-Blocking `shadow` Mode)

Install the zero-dependency SDK + CLIs from PyPI (published via GitHub Actions OIDC Trusted Publishing with PEP 740 provenance attestations):

```bash
pip install atlas-risk-guard
```

Or run the local loopback risk gate directly from source (Python 3.10+ stdlib only, zero `pip install`):

```bash
git clone https://github.com/cezzv0816-max/atlas-risk-cockpit.git
cd atlas-risk-cockpit
ATLAS_GATE_MODE=shadow python adapter/demo_server.py
```

Verify the gate, run sample checks, and generate a standalone HTML/Markdown shadow audit report:

```bash
atlas-preflight-canary --data-dir data                                    # read-only pre-session health probe
python examples/pre_trade_check_client.py                                 # sample enforce / shadow / allow checks
atlas-verify-audit data/pre_trade_audit.jsonl                             # verify SHA-256 tamper-evident hash chain
atlas-audit-report data/pre_trade_audit.jsonl --format html --out shadow-report.html
```

Docker Compose is also included (`docker compose up -d`, loopback-only `127.0.0.1:8899`, persists `data/pre_trade_audit.jsonl`).

### Option A — Freqtrade `AtlasGuardMixin` (Prevents Missing `super()` Bypass)
Start in **`shadow`** mode for a week (records would-be blocks without halting trades), inspect `shadow-report.html`, then flip to **`enforce`**. `AtlasGuardMixin.__init_subclass__` automatically wraps `confirm_trade_entry` so forgetting `super()` can never silently skip the risk gate:

```python
from atlas_risk_guard import AtlasGuardMixin
from freqtrade.strategy import IStrategy

class MyStrategy(AtlasGuardMixin, IStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_account_id = "main-usdm"
    atlas_guard_mode = "shadow"       # logs would-be blocks only; switch to "enforce" when verified
    atlas_guard_timeout = 1.0         # explicit 1.0s timeout, fail_closed=True by default
    stoploss = -0.04

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs) -> bool:
        return True  # AtlasGuardMixin enforces the gate before this body executes
```

### Option B — One-Line `@atlas_guard` Decorator for CCXT / Custom Python Bots
```python
from atlas_risk_guard import atlas_guard

@atlas_guard(url="http://127.0.0.1:8899", account_id="desk-1", mode="shadow")
def place_order(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=1000.0):
    ...  # only executes if Atlas returns allow=True (or shadow dry-run)
```

### Option C — Pure In-Process Python Library (Zero Server, Zero Port)
Prefer **not** to run a separate local HTTP process? Import `PreTradeRiskGate` directly inside your strategy loop — zero sockets, zero background daemon, same 8 Fail-Closed rules & SHA-256 audit chain:

```python
from atlas_risk_guard import GateConfig, PreTradeRiskGate

gate = PreTradeRiskGate(data_dir="data", config=GateConfig(mode="shadow"))  # flip to "enforce" after review
verdict = gate.evaluate({
    "account_id": "desk-1", "strategy_id": "donchian-4h",
    "symbol": "NBIS/USDT:USDT", "side": "SHORT",
    "entry_price": 84.88, "stop_price": 91.86, "notional_usdt": 120.0, "equity_usdt": 1000.0,
})
if verdict["allow"]:
    ...  # submit order
```

### Option D — Scoped Overrides (`params_by`) with Strict Fail-Closed Config Validation
Tighten limits per account, strategy, or high-beta symbol (`base < accounts < strategies < symbols`) — see [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json):

```json
{
  "mode": "enforce",
  "max_stop_distance_equity_pct": 6.0,
  "params_by": {
    "accounts": { "conservative-desk": { "max_loss_per_trade_pct": 0.5, "max_total_leverage": 2.0 } },
    "strategies": { "breakout-15m": { "max_stop_distance_equity_pct": 5.0 } },
    "symbols": { "NBIS": { "max_stop_distance_equity_pct": 4.5, "max_loss_per_trade_pct": 0.75 } }
  }
}
```
> Any unknown key, invalid threshold, or unreadable config file fails closed (`SYSTEM_ERROR / CONFIG_INVALID_FAIL_CLOSED`) instead of falling back to permissive defaults — even when `mode="shadow"` is requested.

---

## 2. Eight Fail-Closed Pre-Trade Rules (100% Functional Under MIT)

Every check writes a tenant-tagged (`account_id`, `strategy_id`), **SHA-256 hash-chained** receipt (`seq`, `prev_sha256`, `entry_sha256`) to `data/pre_trade_audit.jsonl`, returns structured `violations: [{policy, code, reason, details}]`, and strictly separates **`BUSINESS_REJECT`** from **`SYSTEM_ERROR`**:

1. **Input & Stop Direction Sanity** (`STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`): Rejects missing stops or inverted stops (`LONG` stop `>= entry` / `SHORT` stop `<= entry`).
2. **Per-Asset & Per-Symbol Stop-Width Ceiling** (`FINAL_STOP_DISTANCE_INVALID`): Caps structural stop distance (`<= 6.0%` equities / `<= 8.0%` crypto by default, overridable via `params_by`).
3. **Post-Rounding Single-Trade Risk Budget %** (`TRADE_RISK_EXCEEDS_LIMIT`): Re-verifies `stop_distance_pct * notional / equity <= max_loss_per_trade_pct` *after* exchange `MIN_NOTIONAL` / `stepSize` rounding so a `1.0%` risk rule is never silently inflated to `2.7%`.
4. **Live Open-Position Stop Coverage Audit** (`EXISTING_POSITION_UNPROTECTED`): Refuses brand-new entries whenever any currently open position lacks a verified exchange stop-loss. *(In open-source deployments, pass your bot's current `open_positions` directly in the `POST /api/v1/pre-trade-check` payload or connect [`examples/freqtrade_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_bridge.py) — all 8 layers work in live production without proprietary components.)*
5. **Open Slot, Correlated Sector & Gross Leverage Caps** (`POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `LEVERAGE_EXCEEDS_LIMIT`): Prevents correlated concentration (e.g., stacking multiple high-beta semis or crypto perps simultaneously).
6. **Macro & Earnings Blackout Windows** (`FOMC_MACRO_BLACKOUT_ACTIVE`, `EARNINGS_WINDOW_24H_PROTECTION`): Blocks entries during configured FOMC windows and within ±24h of a stock's earnings release.
7. **24h-Freshness News Catalyst VETO** (`CATALYST_VETO_ACTIVE`): Blocks counter-news entries when active catalyst flags are supplied, while hard-dropping stale `>24h` re-ingested headlines.
8. **Holiday / Thin-Market One-Click Entry Pause (`entry_pause`)** (`ENTRY_PAUSE_ACTIVE`, `ENTRY_PAUSE_FILE_INVALID`): Atomic file-backed switch (`atlas-entry-pause on --hours 24`) that halts brand-new entries only while keeping exits, active exchange stops, and monitoring 100% online. Corrupted pause files fail closed as `SYSTEM_ERROR`.

---

## 3. Project Origin, Timeline & Deterministic Verification

**Timeline Transparency**: The public repository was created in **December 2026** (`v1.0.0 → v1.5.3`) by extracting and decoupling the strategy-agnostic pre-trade risk layer from a private 7×24 multi-asset trading engine (`200+` internal iterations). To keep accountability strictly verifiable going forward rather than relying on private history, a separate pre-registered **90-day forward audit ledger** starts from **Trade #0** on [`/verify/`](https://atlasrisk.top/verify/) with locked canonical ruleset SHA-256 hashes and zero dollar balances disclosed.

**Failure Modes Extracted to Prevent** *(engineering design rationale from internal pre-extraction incidents — not a live profitability claim)*:
- **Wide-Stop + `MIN_NOTIONAL` Amplification (`NBIS` 8.22% stop)**: An exchange minimum order size forced a wide chase breakout above the `1.0%` per-trade loss budget (`FINAL_STOP_DISTANCE_INVALID` + `TRADE_RISK_EXCEEDS_LIMIT`).
- **Counter-News Shorting (`AAPL` Breaking Supply Pact)**: Pure price-action signals triggered short entries during a `2.5×` volatility news spike (`CATALYST_VETO_ACTIVE`).
- **Stale Headline Replay & Unbounded State Growth**: Re-ingested `>24h` headlines caused phantom blocks and long-running state files needed bounded retention — hardened via the 24h freshness cutoff and atomic state checks.

### Deterministic Regression Benchmark (3 Seconds, Zero Deps)
```bash
python examples/ablation_stop_ceiling.py
```
Replays a fixed, immutable **60-signal synthetic test snapshot** ([`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json), `Snapshot SHA-256: 9bce840069f7...`) to verify bit-for-bit gate filtering behavior in CI (`Result SHA-256: a61cde908e87...` — synthetic regression harness only, **not** live trading proof):

| Fixed 60-Signal Synthetic Snapshot | Gate OFF | Gate ON (6% Stop / 1% Risk) | Filter Effect |
|---|---:|---:|---|
| Signals Allowed / Blocked | `60` / `0` | `44` / `16` | 16 wide-stop / risk-cap violations blocked |
| Worst Single-Signal Loss (%) | `-2.59%` | **`-1.12%`** | **-56.8%** tail-loss reduction |
| Synthetic Max Drawdown (%) | `-13.39%` | **`-3.80%`** | **-71.6%** drawdown reduction |

### Reproducible Latency, Throughput & Concurrency Benchmark (Zero Deps)
```bash
python examples/benchmark_gate.py
```
Runs three independent suites against isolated temp directories (also exercised in CI across Linux & Windows): in-process 8-layer rule evaluation + disk SHA-256 audit append, single-client loopback `POST /api/v1/pre-trade-check`, and 4-thread concurrent loopback stress testing — reporting real `P50 / P95 / P99 / Max` latency, throughput (`ops/s`), peak heap, and full monotonic SHA-256 hash-chain verification (`--json` supported).

---

## 4. Observability, V5.2 Multi-Asset Console, Custom Watchlist & Native Android App (`v1.5.3`)

```bash
curl -s http://127.0.0.1:8899/health                                      # readiness + uptime + config health
curl -s http://127.0.0.1:8899/metrics                                     # Prometheus counters & latency buckets
atlas-entry-pause on --reason "Holiday thin market" --hours 24            # Layer-8 fail-closed holiday pause
atlas-preflight-canary --data-dir data                                    # read-only 3-track pre-session probe
```
- **HTTP API**: `POST /api/v1/pre-trade-check`, `GET /api/v1/pre-trade-check/verify`, `GET /api/v1/pre-trade-check/report?format=json|md|html`, `GET/POST /api/v1/entry-pause`, `GET /api/v1/preflight-canary?refresh=1`, `GET/POST /api/settings/watchlist`, `GET/POST /api/settings/wallpaper`.
- **Grafana & Prometheus**: Ready-to-import dashboard in [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) and scrape/alert rules in [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml).

### V5.2 Web Console & Spatial Command Portal (`http://127.0.0.1:8899/`)
Try every view zero-install in your browser at [`/demo/`](https://atlasrisk.top/demo/) (live public Binance Futures K-lines, zero login):
- **Spatial Command Portal & Custom Wallpapers**: Holographic 5-node portal (accounts, 31-pair star map, 4-core runtime, news catalysts, earnings calendar) with **independent Portal & Console wallpaper switchers** supporting built-in themes or local **JPG/PNG/WebP images & MP4/WebM video uploads (≤ 64 MB)**, plus **`M`-key** instant toggle to high-contrast **Obsidian Dark** terminal mode.
- **Multi-Asset Desk + `+ Watch` Custom Binance Futures Watchlist**: 31 built-in cross-asset perpetuals (Crypto, Metals, Energy, US/HK/KR Equities) plus a **`+ Watch`** sidebar manager — type any Binance USDT-M symbol (e.g., `DOGE`, `BNB`, `XRP`, `SUI`, `1000PEPE`) or click a 1-tap prompt on empty search to validate live against Binance Futures and immediately stream `5m / 15m / 1h / 4h` K-lines, 4h EMA200, Donchian rails, 8h funding, and top-trader ratios.
- **Risk Governance, Intel & Interactive Gate Tester**: 31-pair derivatives crowding pulse bar, 2×4 risk cluster matrix, `Canary PASS` & holiday `entry_pause` controls, 15m anomaly news attribution, 4-core CPU/memory/scan telemetry, interactive 8-layer Pre-Trade Gate tester (plain-language verdict + raw JSON), strict 0-leak **`ZH / EN` switcher**, keyboard-first navigation (`/`, `↑↓`, `1–4`, `Tab`, `M`), and a 12-step guided tour.

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-portal-en.png" alt="Spatial Command Portal with custom animated wallpaper" /><br /><sub><b>Spatial Command Portal</b> — 5-node live holographic entry + custom image/MP4 wallpaper</sub></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-console-en.png" alt="Obsidian Multi-Asset Risk Console" /><br /><sub><b>Obsidian Multi-Asset Desk</b> — 31 contracts + <code>+ Watch</code> custom Binance perps, pulse &amp; 2×4 clusters</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-gate-en.png" alt="Interactive 8-Layer Pre-Trade Gate Tester" /><br /><sub><b>Interactive 8-Layer Gate Tester</b> — plain-English DENY/SHADOW breakdown + SHA-256 JSON receipt</sub></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-intel-en.png" alt="Intelligence Attribution & Runtime Telemetry" /><br /><sub><b>Intel, Pure-% Review &amp; Telemetry</b> — 15m anomaly attribution, decision trail &amp; 4-core scan metrics</sub></td>
  </tr>
</table>

### Native Android App (`v1.5.3`) & Mobile PWA
- **Zero-Dependency Native Android Client ([`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android))**: Pure Java Android 8.0–15 (`io.atlasrisk.cockpit`) built & signed automatically via Cloud CI ([`.github/workflows/build-android-apk.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/.github/workflows/build-android-apk.yml)), working out-of-the-box with the public Live Demo or any self-hosted LAN / Tailscale / HTTPS server:
  - **Obsidian Control Hub**: 2×2 telemetry grid (Account / Positions / Host Load / Catalyst VETO), Near-Trigger Top 3 energy bars, 15m anomaly attribution, Macro/Earnings calendar, and 90-Day Audit Ledger shortcut;
  - **31-Contract Crowding Radar Bottom Sheets (`SheetUI`)**: Filter tabs (`All / Crowding / Watch Long / Watch Short`), long/short ratio bars, and 4h breakout proximity bars;
  - **Home-Screen Translucent Glass HUD Widget (`AtlasWidget`)**: Rainmeter-style glass widget showing live account/Demo state, radial health ring, 24h stability sparkline, and Top 3 triggers directly on your phone home screen;
  - **Fullscreen Console WebView (`ConsoleActivity`) + Hardware Keystore Auth**: Native photo/MP4 wallpaper picker (`onShowFileChooser`) and Android Keystore AES-GCM storage for optional Basic Auth credentials.
- **Cross-Platform Mobile PWA (`web/manifest.json` / `demo/manifest.json`)**: Add to Home Screen directly from iOS Safari or Android Chrome for standalone fullscreen mobile monitoring.

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-widget-en.jpg" alt="Android Home-Screen Glass HUD Widget" /><br /><sub><b>Home-Screen Glass HUD Widget</b> — 15/15 health ring, 24h stability sparkline, Top 3 triggers &amp; calendar</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-hub-en.jpg" alt="Android Obsidian Control Hub" /><br /><sub><b>Obsidian Control Hub</b> — live 2×2 host/risk telemetry, catalyst VETO, 15m anomaly feed &amp; quick tools</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-radar-en.jpg" alt="Android 31-Contract Crowding Radar Sheet" /><br /><sub><b>31-Contract Crowding Radar</b> — native bottom sheet with long/short crowding &amp; funding filters</sub></td>
  </tr>
</table>
<p align="center"><sub><i>Real-device Galaxy S25 Ultra screenshots of the bilingual ZH/EN Android v1.5.3 client connected to the public Live Demo (masked <code>DEMO</code> equity, zero cherry-picked PnL).</i></sub></p>

### Repository Map & Tests
- [`atlas_risk_guard/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/atlas_risk_guard) — Core zero-dep `PreTradeRiskGate` (`params_by`), `entry_pause`, `preflight_canary`, `AtlasGuardClient`, `AtlasGuardMixin`, `@atlas_guard`, Prometheus `/metrics`, SHA-256 verifier, `audit_report`, and PEP 561 `py.typed`.
- [`adapter/demo_server.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/adapter/demo_server.py) — Local stdlib HTTP server hosting the risk gate API, custom watchlist/wallpaper settings, and V5.2 console UI (`127.0.0.1:8899`).
- [`web/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/web) & [`demo/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/demo) — Spatial Portal, V5.2 TradingView Console, strict ZH/EN i18n, custom watchlist & wallpaper UI, PWA manifest, and static live-Binance Demo shim.
- [`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android) — Zero-dependency native Android `v1.5.3` Obsidian Hub, crowding radar bottom sheets, and glass home-screen HUD widget.
- [`verify/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/verify) — Physically isolated 90-day pre-registered Forward Verification Ledger (`ledger.json` + ruleset SHA-256 manifest).
- [`examples/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/examples) — Cross-market bridges (`kronos_guard_bridge.py`, `hyperliquid_guard_bridge.py`, `mt5_forex_prop_guard.py`, `ibkr_futures_guard.py`, `vnpy_cta_guard.py`, `freqtrade_mixin_strategy.py`, `pre_trade_check_client.py`), `gate_config_params_by.json`, `ablation_stop_ceiling.py`, and `benchmark_gate.py`.
- [`tests/test_atlas_risk_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/tests/test_atlas_risk_guard.py) — Stdlib `unittest` suite (`python -m unittest discover -s tests -v`), tested in CI across Python `3.10–3.13` (Linux) and `3.12` (Windows).

---

## 5. AI Coding Assistants Reference (`llms.txt`)

If you use Claude Code, Cursor, Codex, or Windsurf to help wire `atlas-risk-guard` into an existing repository, a plain-text integration specification is checked into this repo at [`llms.txt`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/llms.txt). **Please inspect the file directly before passing it to any coding agent** — it specifies loopback-only binding (`127.0.0.1:8899`), non-blocking `shadow` mode first, zero strategy modification, and zero access to exchange API keys.

---

## 6. Security, Supply-Chain Provenance & License

- **Auditable Supply Chain**: Zero third-party runtime dependencies (`dependencies = []`), pure Python stdlib source, GitHub Actions OIDC Trusted Publishing with **PEP 740 provenance attestations** on PyPI, CodeQL SAST, and OpenSSF Scorecard monitoring. Read [`SECURITY.md`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/SECURITY.md) for loopback binding, fail-closed semantics, and private vulnerability reporting.
- **Open-Source Boundary (100% Permissive MIT — Not AGPL)**: Everything in this repository — the 8-layer SDK, Freqtrade/CCXT adapters, audit & canary CLIs, Prometheus/Grafana templates, V5.2 Console UI, and native Android client — is released under the permissive **MIT License** ([`LICENSE`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE), **non-copyleft**, zero source-disclosure obligations for private or commercial modifications). For teams that prefer a pre-packaged self-hosted desktop/ops deployment instead of wiring standalone collectors and daemon tooling themselves, optional packaging details are maintained separately on the [project website](https://atlasrisk.top/).
- **Disclaimer**: Provided strictly for local pre-trade risk validation, audit logging, and read-only visualization. Not financial advice; makes no profitability guarantees.
