<h1 align="center">Atlas Risk Guard &amp; Cockpit</h1>

<p align="center">
  <strong>Deterministic Strict Fail-Closed Mechanical Brake for Any Python Trading Bot &amp; AI Agent (Zero Runtime Dependencies).</strong><br />
  <em>Broker- and currency-agnostic local 8-layer pre-trade risk firewall for <strong>Hyperliquid · IBKR · MetaTrader 5 (Forex/Prop) · Alpaca · VnPy · Freqtrade · CCXT · Kronos / LLM bots</strong> — with a clean authenticated production gateway (<code>atlas-gate-server</code>), plus an optional V5.2 UI demo &amp; native Android app.</em>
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
  <a href="https://pypi.org/project/atlas-risk-guard/"><img src="https://img.shields.io/pypi/v/atlas-risk-guard?style=flat-square&amp;color=6ce0c2&amp;label=PyPI%20SDK" alt="PyPI SDK Version" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-guard"><img src="https://img.shields.io/badge/Core%20SDK%20Repo-atlas--risk--guard%20v2.5.0-2ea043?style=flat-square" alt="Core SDK Repo" /></a>
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://img.shields.io/badge/DeepWiki-Ask%20AI-4c9aff?style=flat-square" alt="Ask DeepWiki" /></a>
  <br />
  <a href="https://atlasrisk.top/demo/"><img src="https://img.shields.io/badge/Interactive%20Demo-V5.2-ebd197?style=flat-square" alt="Interactive Demo" /></a>
  <a href="https://atlasrisk.top/verify/"><img src="https://img.shields.io/badge/Audit%20Ledger-v1.6.1%20Frozen-7ec2b1?style=flat-square" alt="Forward Audit Ledger" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20Zero%20Deps-a78bfa?style=flat-square" alt="Python 3.10+ Zero Deps" />
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-guard"><strong>Standalone SDK &amp; MCP Proxy Repo (<code>v2.5.0</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/demo/"><strong>Interactive Browser Demo (V5.2)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/verify/"><strong>90-Day Forward Audit Ledger (<code>v1.6.1</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://pypi.org/project/atlas-risk-guard/"><strong>PyPI (<code>pip install atlas-risk-guard</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/"><strong>Project Website</strong></a>
</p>

> **Looking for the lean pure-Python Pre-Trade Risk SDK, Transparent MCP Proxy &amp; Claude Code Plugin (`v2.5.0`)?**
> The core SDK now lives in its dedicated zero-bloat repository: **[`cezzv0816-max/atlas-risk-guard`](https://github.com/cezzv0816-max/atlas-risk-guard)** (14 pluggable rules, bidirectional `ENTRY`/`REDUCE_ONLY` snapshot-gated reservations, account circuit breakers, two-role HTTP auth, locked `ccy`/`quote_ccy`/`fx_rates`, transparent **`atlas-mcp-proxy`** wrapping `alpaca-mcp-server` or any broker MCP in-band, native **Claude Code Plugin + `PreToolUse` hard wall (`claude plugin marketplace add cezzv0816-max/atlas-risk-guard`)**, portable **Agent Skill `npx skills add cezzv0816-max/atlas-risk-guard`**, 10-second zero-key **`atlas-redteam-demo`**, 5 read-only broker adapters, and 66+ zero-dep tests on PyPI `v2.5.0`).
> **This repository (`atlas-risk-cockpit`)** serves as the **V5.2 Visual Cockpit, Online Demo, 4-Platform MIT Releases (Windows / Linux / macOS / 197 KB Android APK), and the frozen `v1.6.1` baseline for the 90-Day Public Forward Audit Ledger** (`1b63bf01...7c96`).

> **What it is (`v1.6.1`)**: A **broker-agnostic, currency-agnostic, strict Fail-Closed pre-trade risk firewall** running locally in-process or via the clean authenticated `atlas-gate-server` on `127.0.0.1:8899` (**not** a black-box strategy and **not** an AI signal generator). Hardened through multi-round adversarial source audits (`36/36` stdlib tests, zero third-party runtime dependencies `dependencies = []`, zero custody of trade keys): works with **Hyperliquid, Interactive Brokers (IBKR), MetaTrader 5 (FTMO / Topstep), Alpaca, VnPy, Freqtrade, CCXT, and AI bots (`shiyu-coder/Kronos`, LLMs)** — **no Binance account required**. Sub-millisecond rule evaluation (`~1.5–4ms` end-to-end with `fsync` audit append &amp; loopback HTTP), cross-process locked append-only SHA-256 / optional HMAC-SHA256 audit log, and Prometheus `/metrics`.

### Works With Any Broker, Market, Currency &amp; AI Model (No Binance Required)

`PreTradeRiskGate` never connects to any broker API — it evaluates pure unitless risk math (`effective_notional × stop_pct / equity`, after real `min_notional` / `step_size` round-up, so **USD, EUR, CNY, USDC, and USDT** work identically when matched) before your order leaves your machine:

| Market / Stack | Supported Venues &amp; Frameworks | Runnable Zero-Dep Bridge Example |
|---|---|---|
| **AI Foundation Models &amp; LLM Agents** | [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos), Claude / GPT / ML bots *(never guard a probabilistic model with another probabilistic model)* | [`examples/kronos_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/kronos_guard_bridge.py) |
| **EU / Global Self-Custody Perps (No CEX)** | **Hyperliquid** (`hyperliquid-python-sdk`, USDC), dYdX, Kraken, Coinbase, OKX, Bybit | [`examples/hyperliquid_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/hyperliquid_guard_bridge.py) |
| **Forex, Gold CFD &amp; Prop Firms** | **MetaTrader 5 (MT5)**, OANDA, cTrader — ideal for **FTMO / Topstep / Apex** hard loss caps | [`examples/mt5_forex_prop_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/mt5_forex_prop_guard.py) |
| **US / EU Regulated Stocks &amp; CME Futures** | **Interactive Brokers (IBKR / MiCA CASP, `ib_async`)**, **Alpaca (`alpaca-py`)**, Tradovate (`ES/NQ/MNQ/GC`) | [`examples/ibkr_futures_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ibkr_futures_guard.py) |
| **Domestic China Futures (CNY / CTP)** | **VnPy (VeighNa)** CTA strategies + 1-click pre-holiday gap `entry_pause` | [`examples/vnpy_cta_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/vnpy_cta_guard.py) |
| **Freqtrade &amp; CCXT Crypto Bots** | `AtlasGuardMixin` (defeats missing `super()` bypass) &amp; `@atlas_guard` decorator | [`examples/freqtrade_mixin_strategy.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_mixin_strategy.py) |

---

## 1. 30-Second Quickstart (Production Gate vs. Interactive Demo UI)

> **Important Separation (`v1.6.0`)**:
> - **For real trading bots**: run **`atlas-gate-server`** (`python -m atlas_risk_guard.server`) — **zero synthetic/demo data**, Bearer token auth (`ATLAS_API_TOKEN`), strict `Content-Type: application/json` CSRF guard, read-only `/api/v1/entry-pause` (CLI-controlled), and server-authoritative position/equity loading from `--context-file` (or explicit `--standalone-rules-only`).
> - **For visual UI preview only**: run `python adapter/demo_server.py` (contains synthetic demo positions `XAU/MRVL/AMZN` and demo news — **NEVER attach live trading bots to `demo_server.py`**).

Install the zero-dependency SDK + 5 CLIs from PyPI (published via GitHub Actions OIDC Trusted Publishing with PEP 740 provenance attestations):

```bash
pip install atlas-risk-guard
atlas-redteam-demo                               # <1s zero-key live demo blocking 6 real LLM/bot exploits
npx skills add cezzv0816-max/atlas-risk-guard    # install Agent Skill for Claude Code / Cursor / Codex
```

Start the **clean production risk gate** on loopback `127.0.0.1:8899` in non-blocking **`shadow`** onboarding mode first:

```bash
# Option 1: Feed live broker/news JSON snapshots from your adapter (all 8 layers enforced)
ATLAS_API_TOKEN="replace-with-random-secret" ATLAS_GATE_MODE=shadow \
  atlas-gate-server --context-file ./broker_context.json --data-dir ./data

# Option 2: Standalone rules-only profile (Layers 1-4 & 8 enforced; Layers 5-6 explicitly DISABLED_BY_CONFIG)
ATLAS_API_TOKEN="replace-with-random-secret" ATLAS_GATE_MODE=shadow \
  atlas-gate-server --standalone-rules-only --data-dir ./data
```

Verify health, audit chain integrity, and export a shadow report:

```bash
atlas-preflight-canary --standalone-rules-only --data-dir data            # read-only pre-session probe
atlas-verify-audit data/pre_trade_audit.jsonl                             # verify genesis-to-tip SHA-256 (or --hmac-key)
atlas-audit-report data/pre_trade_audit.jsonl --format html --out shadow-report.html
```

Docker Compose (`ATLAS_API_TOKEN="<random-secret>" docker compose up -d`) requires an explicit `ATLAS_API_TOKEN` (no predictable default) and runs the clean production `atlas-risk-gate` service on host loopback `127.0.0.1:8899`. **Note**: Compose ships with `ATLAS_STANDALONE_RULES_ONLY=1` out-of-the-box (Layers 1–4 &amp; 8 enforced; Layers 5–6 explicitly `DISABLED_BY_CONFIG`) — mount your live broker/news snapshot and set `ATLAS_CONTEXT_FILE` to activate full 8-layer protection. For remote access off loopback, place TLS (Caddy/Nginx/Tailscale) in front of `127.0.0.1:8899` since `atlas-gate-server` speaks plain HTTP. *(Optional isolated UI preview: `docker compose --profile demo up` on port `8898`.)*

### Option A — Freqtrade `AtlasGuardMixin` (Prevents Missing `super()` Bypass)
Start the server in **`shadow`** mode (callers cannot downgrade an `enforce` server to `shadow` unless the operator explicitly enables `allow_request_mode_override=True` in server config):

```python
import os
from atlas_risk_guard import AtlasGuardMixin
from freqtrade.strategy import IStrategy

class MyStrategy(AtlasGuardMixin, IStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_api_token = os.environ.get("ATLAS_API_TOKEN")
    atlas_guard_account_id = "main-usdm"
    atlas_guard_timeout = 1.0         # explicit 1.0s timeout, fail_closed=True by default
    stoploss = -0.04

    # Required ONLY when calling a --standalone-rules-only server without --context-file
    # (otherwise omit: the server uses authoritative open_positions from --context-file).
    def atlas_resolve_open_positions(self):
        return []  # or map Trade.get_open_trades() -> [{"pair": ..., "net_notional": ..., "exchange_stop_price": ...}]

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs) -> bool:
        return True  # AtlasGuardMixin enforces the gate before this body executes
```
> If `wallets` equity or `open_positions` is unavailable and the server has no authoritative `--context-file` snapshot, `v1.6.1` **fails closed** (`RISK_INPUT_MISSING_FAIL_CLOSED` / `POSITION_STATE_MISSING_FAIL_CLOSED`) instead of silently skipping.

### Option B — One-Line `@atlas_guard` Decorator for CCXT / Custom Python Bots
```python
import os
from atlas_risk_guard import atlas_guard

@atlas_guard(
    url="http://127.0.0.1:8899",
    api_token=os.environ.get("ATLAS_API_TOKEN"),
    account_id="desk-1",
    raise_on_deny=True,
)
def place_order(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt,
                open_positions, min_notional=100.0, step_size=0.001):
    ...  # only executes if Atlas returns allow=True
```

### Option C — Pure In-Process Python Library (Zero Server, Zero Port)
Import `PreTradeRiskGate` directly inside your strategy loop — zero sockets, same strict Fail-Closed rules & `O_APPEND + fsync` SHA-256 audit chain:

```python
from atlas_risk_guard import GateConfig, PreTradeRiskGate

# Use GateConfig.standalone_rules_only() when running without a macro/news context_provider;
# default GateConfig() fails closed on Layers 5-6 until a live context_provider is attached.
gate = PreTradeRiskGate(
    data_dir="data",
    config=GateConfig.standalone_rules_only(mode="enforce"),
)
verdict = gate.evaluate({
    "account_id": "desk-1", "strategy_id": "donchian-4h",
    "symbol": "NBIS/USDT:USDT", "side": "SHORT",
    "entry_price": 84.88, "stop_price": 91.86,
    "notional_usdt": 120.0, "equity_usdt": 1000.0,
    "min_notional": 100.0, "step_size": 0.1,
    "open_positions": [],
})
if verdict["allow"]:
    ...  # submit order
```

### Option D — Scoped Overrides (`params_by`) with Strict Fail-Closed Config Validation
Tighten limits per account, strategy, or symbol (`base < accounts < strategies < symbols`) — see [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json):

```json
{
  "mode": "enforce",
  "max_stop_distance_equity_pct": 6.0,
  "symbol_exchange_filters": { "BTC": { "min_notional": 100.0, "step_size": 0.001 } },
  "custom_sectors": { "EURUSD": "fx_g10", "GBPUSD": "fx_g10" },
  "params_by": {
    "accounts": { "conservative-desk": { "max_loss_per_trade_pct": 0.5, "max_total_leverage": 2.0 } },
    "strategies": { "breakout-15m": { "max_stop_distance_equity_pct": 5.0 } },
    "symbols": { "NBIS": { "max_stop_distance_equity_pct": 4.5, "max_loss_per_trade_pct": 0.75 } }
  }
}
```
> Any unknown key, invalid threshold, or unreadable config file fails closed (`SYSTEM_ERROR / CONFIG_INVALID_FAIL_CLOSED`) instead of falling back to permissive defaults — even when `mode="shadow"` is requested.

---

## 2. Eight Strict Fail-Closed Pre-Trade Rules (`v1.6.1` MIT)

Every check writes a tenant-tagged (`account_id`, `strategy_id`), `config_sha256`-stamped receipt to `data/pre_trade_audit.jsonl` via **cross-process locked `O_APPEND` + `os.fsync()`** (with optional `ATLAS_AUDIT_HMAC_KEY` authentication), returns structured `violations: [{policy, code, reason, details}]`, and strictly separates **`BUSINESS_REJECT`** from **`SYSTEM_ERROR`**:

1. **Input & Stop Direction Sanity** (`STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`, `INVALID_EXCHANGE_FILTER`): Rejects missing stops, inverted stops (`LONG` stop `>= entry` / `SHORT` stop `<= entry`), or negative/malformed exchange filter inputs.
2. **Per-Asset & Per-Symbol Stop-Width Ceiling** (`FINAL_STOP_DISTANCE_INVALID`): Caps structural stop distance (`<= 6.0%` equities / `<= 8.0%` crypto by default, overridable via `params_by`).
3. **Exact Post-Rounding Single-Trade Risk Budget %** (`TRADE_RISK_EXCEEDS_LIMIT`, `RISK_INPUT_MISSING_FAIL_CLOSED`): Computes `effective_notional` after applying exchange `step_size` and `min_notional` round-up rules (taking the **stricter / larger** rounded notional between `symbol_exchange_filters` and caller fields so callers can never weaken configured filters) and enforces exact `effective_notional * stop_pct / equity <= max_loss_per_trade_pct` (zero hidden tolerance; missing `notional_usdt` or `equity_usdt` **denies** by default).
4. **Live Open-Position Stop Coverage & Account Snapshot Freshness** (`EXISTING_POSITION_UNPROTECTED`, `POSITION_STATE_MISSING_FAIL_CLOSED`, `ACCOUNT_CONTEXT_STALE_FAIL_CLOSED`, `ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`): Refuses brand-new entries whenever any open position lacks a **positive, directionally valid** exchange stop-loss (`> 0`, `LONG < mark_price`, `SHORT > mark_price`). When a server `context_provider` / `--context-file` is attached, request-body `open_positions` and `equity_usdt` are ignored by default (`trust_request_positions=False`, `trust_request_equity=False`), and `status` timestamp freshness is enforced **independently** of `news` (missing, stale `> 600s`, or future-skewed `> 60s` timestamps fail closed).
5. **Open Slot, Configurable Sector Bucket & Gross Leverage Caps** (`POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `LEVERAGE_EXCEEDS_LIMIT`, `POSITION_NOTIONAL_MISSING_FAIL_CLOSED`): Enforces slot caps (including add-ons to existing symbols by default: `allow_addon_bypass_caps=False`), static default sector buckets + user-configurable `custom_sectors` + `max_other_sector_positions` cap (not a live rolling correlation matrix), and post-rounding gross leverage (computing existing position notionals from `net_notional`, `notional_usdt`, or `abs(qty) * mark_price`, failing closed if uncomputable).
6. **Macro & Earnings Blackout Windows** (`FOMC_MACRO_BLACKOUT_ACTIVE`, `EARNINGS_WINDOW_24H_PROTECTION`, `*_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `*_TIMESTAMP_MISSING_FAIL_CLOSED`, `*_CONTEXT_STALE_FAIL_CLOSED`): Blocks entries during configured FOMC windows and within ±24h of earnings. **Fails closed if `news` calendar context is missing, undated, future-skewed, or stale (`> context_max_age_seconds`)** — unless explicitly disabled (`GateConfig.standalone_rules_only()`).
7. **24h-Freshness News Catalyst VETO** (`CATALYST_VETO_ACTIVE`, `NEWS_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `NEWS_CONTEXT_STALE_FAIL_CLOSED`): Blocks counter-news entries when active catalyst flags are supplied, drops stale `>24h` re-ingested headlines, and enforces independent freshness on both `status.catalyst_veto` and `news.events`.
8. **Holiday / Thin-Market One-Click Entry Pause (`entry_pause`)** (`ENTRY_PAUSE_ACTIVE`, `ENTRY_PAUSE_FILE_INVALID`): Atomic `tempfile + fsync + os.replace` file-backed switch (`atlas-entry-pause on --hours 24`) that halts brand-new entries only while keeping exits, active exchange stops, and monitoring 100% online. Read-only over HTTP on production `atlas-gate-server` by default; corrupted pause files fail closed as `SYSTEM_ERROR`.

### Engineering Security & Boundary Matrix (Exact Scope)

| What Atlas Guarantees in Code | What Operator Must Supply | What Atlas Explicitly Does NOT Claim |
|---|---|---|
| Strict Fail-Closed defaults across Layers 1–8 (`36/36` adversarial CI tests); zero silent skips on missing inputs, missing/stale/future-skewed timestamps, or negative/inverted live stops | Live `--context-file` (broker + calendar/news snapshot) for full 8-layer protection — or explicit `--standalone-rules-only` (Layers 1–4 &amp; 8 only) | **Not** a trading strategy, signal generator, or profitability promise (ablation is a fixed 60-signal synthetic regression harness) |
| Anti-spoofing defaults (`allow_request_mode_override=False`, `trust_request_positions/equity=False`, `step_size` cannot weaken config) + Bearer/CSRF/Origin/Host HTTP boundary | Strong `ATLAS_API_TOKEN` + TLS termination (Caddy/Nginx/Tailscale) if ever accessed off loopback (`atlas-gate-server` speaks plain HTTP) | **Not** a live rolling correlation matrix (uses static default sector groups + user-configurable `custom_sectors`) |
| Cross-process locked `O_APPEND + fsync` SHA-256 chain with `config_sha256`, genesis head check (`first_seq == 1`), and optional `ATLAS_AUDIT_HMAC_KEY` | Out-of-band `ATLAS_AUDIT_HMAC_KEY` **plus** off-host log shipping / anchoring of `last_seq` + `head_sha256` to detect tail truncation (deleting the last N lines) or local root compromise | **No** external 3rd-party production track record yet (90-day forward ledger is currently Day 1 / `0 / 50` closed trades) |

---

## 3. Project Origin, Timeline & Reproducible Benchmarks

**Timeline Transparency**: The public repository was created in **December 2026** (`v1.0.0 → v1.6.1`) by extracting and decoupling the strategy-agnostic pre-trade risk layer from a private 7×24 multi-asset trading engine. Rather than relying on unverifiable private history, a separate pre-registered **90-day forward audit ledger** starts from **Trade #0** on [`/verify/`](https://atlasrisk.top/verify/) with locked canonical ruleset SHA-256 hashes and zero dollar balances disclosed. *(On Day 1 at `0 / 50` closed trades, we ran two rounds of adversarial source-code audits and re-registered the ruleset hash from `v1.5 → v1.6.0 → v1.6.1` before Trade #1 — see `verify/ledger.json` reports `#00-R1` &amp; `#00-R2`.)*

### Deterministic Synthetic Regression Harness (Zero Deps, 3 Seconds)
```bash
python examples/ablation_stop_ceiling.py
```
Replays a fixed, immutable **60-signal synthetic test snapshot** ([`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json), `Snapshot SHA-256: 9bce840069f7...`) to verify bit-for-bit gate filtering behavior in CI (`Result SHA-256: 5a2601586f41...` — synthetic regression harness only, **not** live trading or profitability proof):

| Fixed 60-Signal Synthetic Snapshot | Gate OFF | Gate ON (`v1.6` exact 6% Stop / 1.00% Risk) | Filter Effect |
|---|---:|---:|---|
| Signals Allowed / Blocked | `60` / `0` | `40` / `20` | 20 wide-stop / exact risk-cap violations blocked |
| Worst Single-Signal Loss (%) | `-2.59%` | **`-0.98%`** | **-62.2%** tail-loss reduction |
| Synthetic Max Drawdown (%) | `-13.39%` | **`-3.82%`** | **-71.5%** drawdown reduction |

### Reproducible Latency, Throughput & Concurrency Benchmark (Zero Deps)
```bash
python examples/benchmark_gate.py
```
Runs against isolated temp directories (exercised in CI across Linux & Windows) using high-resolution `time.perf_counter()` timing and real `O_APPEND + os.fsync()` persistence against `atlas-gate-server`:

| Workload (Reference: Python 3.12, Windows 11 SSD, `fsync_audit=True`) | P50 | P95 | P99 | Throughput |
|---|---:|---:|---:|---:|
| Pure 8-layer rule evaluation (in-process) | **`0.15 ms`** | `0.23 ms` | `0.30 ms` | — |
| In-process end-to-end (`O_APPEND` + `fsync` + file lock + SHA-256) | **`1.45 ms`** | `1.70 ms` | `1.93 ms` | `~648 ops/s` |
| Loopback HTTP `POST /api/v1/pre-trade-check` (`atlas-gate-server`, 1 thread) | **`2.70 ms`** | `3.63 ms` | `13.4 ms` | `~304 req/s` |
| Concurrent Loopback HTTP (4 threads, 0 chain seq gaps) | **`7.33 ms`** | `8.34 ms` | `9.87 ms` | `~531 req/s` |

*(Numbers vary by OS/filesystem/disk `fsync` latency; run `python examples/benchmark_gate.py --json` on your target host for exact measurements.)*

---

## 4. Observability, V5.2 Interactive Demo Console & Native Android App

```bash
curl -s http://127.0.0.1:8899/health                                      # readiness + uptime + config_sha256
curl -s -H "Authorization: Bearer $ATLAS_API_TOKEN" http://127.0.0.1:8899/metrics
atlas-entry-pause on --reason "Holiday thin market" --hours 24            # Layer-8 atomic CLI holiday pause
atlas-preflight-canary --standalone-rules-only --data-dir data            # read-only 3-track pre-session probe
```
- **Production API (`atlas-gate-server`)**: `GET /health`, `GET /metrics`, `POST /api/v1/pre-trade-check`, `GET /api/v1/pre-trade-check/history`, `GET /api/v1/pre-trade-check/verify`, `GET /api/v1/pre-trade-check/report?format=json|md|html`, `GET /api/v1/entry-pause` (read-only by default), `GET/POST /api/v1/preflight-canary`.
- **Grafana & Prometheus**: Ready-to-import dashboard in [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) and scrape/alert rules in [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml) *(note: `/metrics` counters live in process memory and reset on restart; durable history lives in `pre_trade_audit.jsonl`)*.

### V5.2 Interactive Demo Console (`adapter/demo_server.py` & [`/demo/`](https://atlasrisk.top/demo/))
Try the visual dashboard zero-install in your browser at [`/demo/`](https://atlasrisk.top/demo/) (live public Binance Futures K-lines, masked synthetic demo account):
- **Spatial Command Portal & Custom Wallpapers**: 5-node portal + independent Portal/Console wallpaper switcher (JPG/PNG/WebP/MP4/WebM verified by file magic bytes, ≤ 64 MB) + `M`-key instant **Obsidian Dark** mode.
- **Multi-Asset Desk + `+ Watch` Custom Binance Futures Watchlist**: 31 built-in perpetuals plus `+ Watch` live Binance Futures lookup, derivatives crowding pulse bar, 2×4 risk cluster matrix, interactive 8-layer Gate Tester, and strict `ZH / EN` i18n.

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
- **Zero-Dependency Native Android Client ([`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android))**: Pure Java Android 8.0–15 (`io.atlasrisk.cockpit`) built & signed via Cloud CI ([`.github/workflows/build-android-apk.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/.github/workflows/build-android-apk.yml)), featuring the Obsidian Control Hub, 31-Contract Crowding Radar bottom sheet, translucent Glass HUD home-screen widget, and Hardware Keystore AES-GCM Basic Auth storage.
- **Cross-Platform Mobile PWA (`web/manifest.json` / `demo/manifest.json`)**: Add to Home Screen from iOS Safari or Android Chrome.

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-widget-en.jpg" alt="Android Home-Screen Glass HUD Widget" /><br /><sub><b>Home-Screen Glass HUD Widget</b> — 15/15 health ring, 24h stability sparkline, Top 3 triggers &amp; calendar</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-hub-en.jpg" alt="Android Obsidian Control Hub" /><br /><sub><b>Obsidian Control Hub</b> — live 2×2 host/risk telemetry, catalyst VETO, 15m anomaly feed &amp; quick tools</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-radar-en.jpg" alt="Android 31-Contract Crowding Radar Sheet" /><br /><sub><b>31-Contract Crowding Radar</b> — native bottom sheet with long/short crowding &amp; funding filters</sub></td>
  </tr>
</table>
<p align="center"><sub><i>Real-device Galaxy S25 Ultra screenshots of the bilingual ZH/EN Android v1.5.3 client connected to the public Live Demo (masked <code>DEMO</code> equity, zero cherry-picked PnL).</i></sub></p>

### Repository Map & Adversarial Tests
- [`atlas_risk_guard/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/atlas_risk_guard) — Core zero-dep `PreTradeRiskGate` (`v1.6.1`), clean authenticated `server.py` (`atlas-gate-server`), `entry_pause`, `preflight_canary`, `AtlasGuardClient`, `AtlasGuardMixin`, `@atlas_guard`, Prometheus `/metrics`, `verify_audit`, `audit_report`, and PEP 561 `py.typed`.
- [`adapter/demo_server.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/adapter/demo_server.py) — **Interactive Web UI Demo Server ONLY** (synthetic account data for local UI preview; never attach live bots).
- [`web/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/web) & [`demo/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/demo) — Spatial Portal, V5.2 TradingView Console, strict ZH/EN i18n, PWA manifest, and static live-Binance Demo shim.
- [`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android) — Zero-dependency native Android `v1.5.3` client.
- [`verify/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/verify) — Physically isolated 90-day pre-registered Forward Verification Ledger (`ledger.json` + ruleset SHA-256 manifest).
- [`examples/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/examples) — Cross-market bridges (`kronos_guard_bridge.py`, `hyperliquid_guard_bridge.py`, `mt5_forex_prop_guard.py`, `ibkr_futures_guard.py`, `vnpy_cta_guard.py`, `freqtrade_bridge.py`, `freqtrade_mixin_strategy.py`), `gate_config_params_by.json`, `ablation_stop_ceiling.py`, and `benchmark_gate.py`.
- [`tests/test_atlas_risk_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/tests/test_atlas_risk_guard.py) — **36 adversarial stdlib `unittest` cases** covering Fail-Closed missing inputs/context/timestamps, split status-vs-news freshness, future clock-skew rejection, negative/inverted live stops, `min_notional`/`step_size` non-weakening round-up, anti-spoofing, multi-process concurrent audit appends, HMAC & head-truncation checks, HTML report XSS escaping, Bearer auth, CSRF `415`, cross-origin `403`, and wallpaper magic-byte validation across Python `3.10–3.13` (Linux & Windows).

---

## 5. AI Coding Assistants Reference (`llms.txt`)

If you use Claude Code, Cursor, Codex, or Windsurf to help wire `atlas-risk-guard` into an existing repository, inspect [`llms.txt`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/llms.txt) directly before passing it to any coding agent — it mandates `atlas-gate-server` (never `demo_server.py`), loopback-only binding (`127.0.0.1:8899`), Bearer token auth, `shadow` mode first, zero strategy modification, and zero access to exchange API keys.

---

## 6. Security, Supply-Chain Provenance & License

- **Auditable Supply Chain**: Zero third-party runtime dependencies (`dependencies = []`), pure Python stdlib source, GitHub Actions OIDC Trusted Publishing with **PEP 740 provenance attestations** on PyPI, CodeQL SAST, and OpenSSF Scorecard monitoring. Read [`SECURITY.md`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/SECURITY.md) for full threat boundaries and private vulnerability reporting.
- **Open-Source Boundary (100% Permissive MIT — Not AGPL)**: Everything in this repository — the `v1.6.1` SDK, authenticated `atlas-gate-server`, Freqtrade/CCXT/cross-market adapters, audit & canary CLIs, Prometheus/Grafana templates, V5.2 Console UI, and native Android client — is released under the permissive **MIT License** ([`LICENSE`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE), **non-copyleft**, zero source-disclosure obligations). Optional pre-packaged self-hosted desktop/ops deployment details are maintained separately on the [project website](https://atlasrisk.top/).
- **Disclaimer**: Provided strictly for local pre-trade risk validation, audit logging, and read-only visualization. Not financial advice; makes no profitability guarantees.
