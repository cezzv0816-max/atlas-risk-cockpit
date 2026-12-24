# Atlas Risk Cockpit v1.4 — Fail-Closed Pre-Trade Risk Gate & Multi-Asset TradingView Cockpit

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/"><img src="https://img.shields.io/badge/Live%20Website-Open-7ec2b1?style=for-the-badge" alt="Live Website" /></a>
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/"><img src="https://img.shields.io/badge/Interactive%20Demo-V5.0-ebd197?style=for-the-badge" alt="Interactive Demo" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20Zero%20Deps-a78bfa?style=for-the-badge" alt="Python 3.10+ Zero Deps" />
  <img src="https://img.shields.io/badge/Self--Hosted-Fail--Closed-10b981?style=for-the-badge" alt="Fail-Closed" />
</p>

> **AI can write your strategy. Who watches your stops and works the night shift at 3 AM?**  
> Strategy-agnostic, zero-dependency, **local Fail-Closed Pre-Trade Risk Gate** (`POST /api/v1/pre-trade-check`) with **`shadow | enforce`** dual mode, **`params_by`** per-account/strategy/symbol overrides, **Freqtrade `AtlasGuardMixin` / `@atlas_guard`**, **SHA-256 hash-chained audit logs + one-command diagnostic report (`atlas-audit-report`)**, **Prometheus `/metrics` + Grafana dashboard**, and a **V5.0 Multi-Asset TradingView Risk Console**.  
> **Zero cloud custody · Zero third-party deps · Zero order execution · Not a black-box strategy.**

- **Official Website / 官网**：[https://cezzv0816-max.github.io/atlas-risk-cockpit/](https://cezzv0816-max.github.io/atlas-risk-cockpit/)
- **Interactive Demo / 免安装在线演示**：[https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/](https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/)

<p align="center">
  <img src="web/media/risk-moment-demo.webp" alt="Atlas Risk Cockpit v1.4 V5.0 Walkthrough: 31-Contract Neural Arc, News x K-Line Linkage, 31-Pair Pure-SVG Pulse Matrix, Local Fail-Closed Gate, and AI Review" width="100%" />
</p>

---

## 1. Drop-In Integration: Freqtrade Mixin, `@atlas_guard`, or Loopback HTTP

Keep your strategy 100% private on your own machine. Start in **`shadow`** mode (records would-be blocks without halting trades), export a 7-day diagnostic report with `atlas-audit-report`, then flip to **`enforce`**.

### Option A — Freqtrade `AtlasGuardMixin` (No `super()` Footgun)
`AtlasGuardMixin.__init_subclass__` automatically wraps your `confirm_trade_entry` callback so forgetting `super()` can **never** silently bypass the risk gate:

```python
from atlas_risk_guard import AtlasGuardMixin
from freqtrade.strategy import IStrategy

class MyAIStrategy(AtlasGuardMixin, IStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_account_id = "main-usdm"
    atlas_guard_mode = "shadow"       # flip to "enforce" after reviewing your shadow audit report
    atlas_guard_timeout = 1.0         # explicit 1.0s timeout, fail_closed=True by default
    stoploss = -0.04

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs) -> bool:
        return True  # AtlasGuardMixin enforces the gate before this body executes
```

### Option B — One-Line `@atlas_guard` Decorator for AI-Generated / CCXT Scripts
```python
from atlas_risk_guard import atlas_guard

@atlas_guard(url="http://127.0.0.1:8899", account_id="ai-desk-1", mode="enforce")
def place_order(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=1000.0):
    ...  # only executes if Atlas returns allow=True
```

### Option C — Per-Account, Per-Strategy & Per-Symbol Overrides (`params_by`)
Apply stricter thresholds per desk, strategy, or high-beta ticker with deterministic precedence (`base < accounts < strategies < symbols`) — see [`examples/gate_config_params_by.json`](examples/gate_config_params_by.json):
```json
{
  "mode": "enforce",
  "max_stop_distance_equity_pct": 6.0,
  "params_by": {
    "accounts": { "conservative-desk": { "max_loss_per_trade_pct": 0.5, "max_total_leverage": 2.0 } },
    "strategies": { "ai-breakout-15m": { "max_stop_distance_equity_pct": 5.0 } },
    "symbols": { "NBIS": { "max_stop_distance_equity_pct": 4.5, "max_loss_per_trade_pct": 0.75 } }
  }
}
```
> Any unknown key or invalid threshold inside `params_by` fails closed (`SYSTEM_ERROR / CONFIG_INVALID_FAIL_CLOSED`) instead of falling back to permissive defaults.

---

## 2. Seven Fail-Closed Rules (Each Born From a Real Production Incident)

Every evaluation writes a tenant-tagged (`account_id`, `strategy_id`), **SHA-256 hash-chained** audit receipt (`seq`, `prev_sha256`, `entry_sha256`) to `data/pre_trade_audit.jsonl`, exposes structured `violations: [{policy, code, reason, details}]`, and separates **`BUSINESS_REJECT`** from **`SYSTEM_ERROR`**:

1. **Input & Stop Direction Sanity** (`STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`) — *see [Post-Mortem #2](#post-mortem-2)*: Rejects missing stops or inverted stops (`LONG` stop `>= entry` / `SHORT` stop `<= entry`).
2. **Per-Asset Stop-Width Ceiling** (`FINAL_STOP_DISTANCE_INVALID`) — *see [Post-Mortem #2](#post-mortem-2)*: Caps stop distance (`<= 6.0%` equities / `<= 8.0%` crypto, overridable via `symbol_max_stop_pct` or `params_by`).
3. **Single-Trade Risk Budget %** (`TRADE_RISK_EXCEEDS_LIMIT`) — *see [Post-Mortem #2](#post-mortem-2)*: Enforces `stop_distance_pct * notional / equity <= max_loss_per_trade_pct`.
4. **Fail-Closed Live Stop Coverage Audit** (`EXISTING_POSITION_UNPROTECTED`) — *see [Post-Mortem #3](#post-mortem-3)*: Refuses new entries whenever any existing live open position lacks verified exchange stop coverage.
5. **Open Slot, Correlated Sector & Gross Leverage Caps** (`POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `LEVERAGE_EXCEEDS_LIMIT`) — *see [Post-Mortem #3](#post-mortem-3)*: Enforces `max_open_positions`, `max_sector_positions`, and `max_total_leverage`.
6. **FOMC & US ±24h Earnings Blackout Windows** (`FOMC_MACRO_BLACKOUT_ACTIVE`, `EARNINGS_WINDOW_24H_PROTECTION`) — *see [Post-Mortem #1](#post-mortem-1)*: Automatically blocks entries ahead of FOMC decisions and within ±24h of a stock's earnings release.
7. **24h-Freshness News Catalyst VETO** (`CATALYST_VETO_ACTIVE`) — *see [Post-Mortem #1](#post-mortem-1) & [Post-Mortem #3](#post-mortem-3)*: Blocks counter-news entries while dropping stale `>24h` re-ingested headlines.

---

## 3. Real Production Post-Mortems & Deterministic Ablation Proof

Three concrete cases pulled from our 7×24 Linux production logs (dollar sizes omitted; engineering disclosure only — **not a profitability claim**):

- <a id="post-mortem-1"></a>**Post-Mortem #1 — `AAPL` Catalyst VETO (`CATALYST_VETO_ACTIVE`)**: When `AAPL` spiked `2.5×` normal 15m volatility `0.66%` from a 4h short trigger, the catalyst gate flagged the breaking \$8.5B US supply pact (`MAJOR_CATALYST_BULLISH`) and automatically blocked counter-news shorting.
- <a id="post-mortem-2"></a>**Post-Mortem #2 — `NBIS` Fail-Closed Wide-Stop Rejection (`FINAL_STOP_DISTANCE_INVALID`)**: High-beta AI equity `NBIS` triggered at `84.88` with a structural stop at `91.86` (`8.22% > 6.0%` equity ceiling). The Fail-Closed gate refused the oversized chase entry and recorded the audit receipt.
- <a id="post-mortem-3"></a>**Post-Mortem #3 — Overnight SQLite WAL Bloat & Stale-News Replay Hardening**: Multi-week unattended runs exposed unbounded SQLite growth and re-ingested `>24h` headlines causing false blocks — now hardened with rolling retention watchdogs and a strict 24h freshness boundary.

### Reproduce the Bit-for-Bit Deterministic Ablation Study (3 Seconds, Zero Deps)
```bash
python examples/ablation_stop_ceiling.py
```
Reads the immutable 60-trade synthetic snapshot [`examples/ablation_snapshot_v1.json`](examples/ablation_snapshot_v1.json) (`Snapshot SHA-256: 9bce840069f7...`) and produces identical verified output across machines (`Result SHA-256: a61cde908e87...`, asserted in CI):

| Metric (Fixed 60-Signal Synthetic Snapshot) | Gate OFF (Unfiltered) | Gate ON (6% Stop / 1% Risk) | Risk Impact |
|---|---:|---:|---|
| Trades Executed / Blocked | `60` / `0` | `44` / `16` | 16 wide-stop / risk-cap violations blocked |
| Worst Single-Trade Loss (%) | `-2.59%` | **`-1.12%`** | **-56.8%** single-trade tail compression |
| Max Drawdown (%) | `-13.39%` | **`-3.80%`** | **-71.6%** drawdown compression |

---

## 4. Shadow Audit Report, Observability (Prometheus + Grafana) & Quick Start

```bash
# Option A: Docker Compose (persists data/pre_trade_audit.jsonl, loopback-only 127.0.0.1:8899)
git clone https://github.com/cezzv0816-max/atlas-risk-cockpit.git
cd atlas-risk-cockpit
docker compose up -d

# Option B: Local Python 3.10+ (Zero pip install; set ATLAS_GATE_MODE=shadow to test non-blocking)
python adapter/demo_server.py

# Option C: Install the zero-dependency SDK package locally (PyPI Trusted Publishing workflow included)
pip install -e .
```

Verify every endpoint & generate a standalone **Pre-Trade & Shadow Risk Audit Report** in 5 seconds:
```bash
curl -s http://127.0.0.1:8899/health                                      # readiness + uptime + config health
curl -s http://127.0.0.1:8899/metrics                                     # Prometheus counters & latency buckets
python examples/pre_trade_check_client.py                                 # runs enforce + shadow + allow checks
python -m atlas_risk_guard.verify_audit data/pre_trade_audit.jsonl        # verifies SHA-256 hash chain integrity
python -m atlas_risk_guard.audit_report data/pre_trade_audit.jsonl --format html --out audit-report.html
```
- Also exposed directly via HTTP: `GET /api/v1/pre-trade-check/report?format=json|md|html&account_id=...`
- **Grafana & Prometheus templates**: import [`deploy/grafana-atlas-gate.json`](deploy/grafana-atlas-gate.json) (7 panels: config health, rejection/shadow rate %, fail-closed errors, latency P50/P95, 24h reasons breakdown) and scrape config + alert rules in [`deploy/prometheus-atlas-gate.yml`](deploy/prometheus-atlas-gate.yml).
- **Risk Console UI**: `http://127.0.0.1:8899/#console` · **Spatial Portal**: `http://127.0.0.1:8899/`

<p align="center">
  <img src="web/media/preview-console.png" alt="Atlas Multi-Asset Risk Cockpit Console (V5.0 2x Retina)" width="100%" />
</p>

### Ready-to-Run Examples & Tests
- [`atlas_risk_guard/`](atlas_risk_guard/) — Zero-dependency `PreTradeRiskGate` (with `params_by` overrides), `AtlasGuardClient`, `AtlasGuardMixin`, `@atlas_guard`, Prometheus `/metrics`, SHA-256 chain verifier, and `audit_report` diagnostic exporter.
- [`examples/gate_config_params_by.json`](examples/gate_config_params_by.json) — Multi-tenant / per-strategy / per-symbol override example.
- [`examples/pre_trade_check_client.py`](examples/pre_trade_check_client.py) — `/health` probe + `enforce` / `shadow` / `allow` demo.
- [`examples/freqtrade_mixin_strategy.py`](examples/freqtrade_mixin_strategy.py) — Freqtrade `AtlasGuardMixin` + `@atlas_guard` decorator demo.
- [`examples/ablation_stop_ceiling.py`](examples/ablation_stop_ceiling.py) + [`examples/ablation_snapshot_v1.json`](examples/ablation_snapshot_v1.json) — Deterministic Gate OFF vs Gate ON risk ablation study.
- [`deploy/grafana-atlas-gate.json`](deploy/grafana-atlas-gate.json) + [`deploy/prometheus-atlas-gate.yml`](deploy/prometheus-atlas-gate.yml) — Observability & alerting templates.
- [`examples/binance_public_feed.py`](examples/binance_public_feed.py) & [`examples/freqtrade_bridge.py`](examples/freqtrade_bridge.py) — Zero-API-key Binance public feed & read-only Freqtrade REST bridge.
- [`tests/test_atlas_risk_guard.py`](tests/test_atlas_risk_guard.py) — Full stdlib `unittest` suite (`python -m unittest discover -s tests -v`).

---

## 5. Editions & Honest Deliverable Matrix (v1.4) | 开源版 vs 买断商业套件

| Shipped Deliverable / 真实交付模块 | Open-Source (\$0, MIT) | Pro Ops (\$199) | Macro Unattended (\$349) | White-Label (\$999) |
|---|:---:|:---:|:---:|:---:|
| Local `POST /api/v1/pre-trade-check` 7-Layer Fail-Closed Gate (`enforce` & `shadow`, `params_by`) | ✓ | ✓ | ✓ | ✓ |
| `AtlasGuardMixin` (Freqtrade) + `@atlas_guard` Decorator + Zero-Dep Python SDK | ✓ | ✓ | ✓ | ✓ |
| Prometheus `/metrics`, Grafana Dashboard, `/health`, SHA-256 Audit Verifier & `atlas-audit-report` | ✓ | ✓ | ✓ | ✓ |
| V5.0 TradingView UI (31-Pair Derivatives Pulse / SVG Ratio Gauge / 2×4 Clusters / Minimal Dark / ZH-EN) | ✓ | ✓ | ✓ | ✓ |
| Zero-Key Binance Feed (`EXCHANGE_PROXY`), Freqtrade Bridge & Deterministic Ablation Snapshot | ✓ | ✓ | ✓ | ✓ |
| Live Read-Only Binance Futures Collector (Balance, Positions & Verified Stops) | ✕ | ✓ | ✓ | ✓ |
| Hardware-Encrypted Local API Vault & Risk Parameter Panel | ✕ | ✓ | ✓ | ✓ |
| Windows `.exe` Tray Launcher + Bilingual PDF Ops Guide + 48h Support SLA | ✕ | ✓ | ✓ | ✓ |
| Automated AI News Catalyst VETO, 15m Anomaly Attribution & FOMC/Earnings Feeds | ✕ | ✕ | ✓ | ✓ |
| Linux `systemd` 7×24 Self-Healing Kit (Heartbeat / Disk / SQLite WAL) + Private Bot | Basic alert | ✕ | ✓ | ✓ |
| White-Label Rebranding (Name / Logo / Footer) & 1-on-1 Remote VPS Setup | ✕ | ✕ | ✕ | ✓ |

---

## Security & Disclaimer

- Read [`SECURITY.md`](SECURITY.md) for loopback-only binding rules, fail-closed config/transport semantics, and audit hash-chain verification.
- This software is provided strictly for **local pre-trade risk validation and read-only operational visualization**. It does not constitute financial advice and makes no profitability guarantees. Licensed under the [MIT License](LICENSE).
