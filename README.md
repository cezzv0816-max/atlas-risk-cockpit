<h1 align="center">Atlas Risk Cockpit</h1>

<p align="center">
  <strong>Local Risk Firewall &amp; Live Multi-Asset Terminal for Trading Bots.</strong><br />
  <em>AI can write your trading bot. Atlas guards your stop-losses at 3 AM.</em><br />
  <strong>量化机器人的本地风控防火墙 &amp; 多资产实盘终端</strong> — AI 可以替你写策略，Atlas 替你守止损、值夜班。
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://pypi.org/project/atlas-risk-guard/"><img src="https://img.shields.io/pypi/v/atlas-risk-guard?style=flat-square&amp;color=6ce0c2&amp;label=PyPI" alt="PyPI Version" /></a>
  <a href="https://pepy.tech/projects/atlas-risk-guard"><img src="https://static.pepy.tech/badge/atlas-risk-guard" alt="PyPI Downloads" /></a>
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki" /></a>
  <a href="https://securityscorecards.dev/viewer/?uri=github.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://api.securityscorecards.dev/projects/github.com/cezzv0816-max/atlas-risk-cockpit/badge" alt="OpenSSF Scorecard" /></a>
  <br />
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/"><img src="https://img.shields.io/badge/Website-Live-7ec2b1?style=flat-square" alt="Live Website" /></a>
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/"><img src="https://img.shields.io/badge/Interactive%20Demo-V5.1-ebd197?style=flat-square" alt="Interactive Demo" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20Zero%20Deps-a78bfa?style=flat-square" alt="Python 3.10+ Zero Deps" />
</p>

<p align="center">
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/"><strong>Official Website / 官网</strong></a>
  &nbsp;·&nbsp;
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/"><strong>Interactive V5.1 Demo / 在线演示</strong></a>
  &nbsp;·&nbsp;
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/verify/"><strong>Forward Audit Ledger / 公开验证账本</strong></a>
  &nbsp;·&nbsp;
  <a href="https://pypi.org/project/atlas-risk-guard/"><strong>PyPI (<code>pip install atlas-risk-guard</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://t.me/AtlasRISK"><strong>Telegram (<code>@AtlasRISK</code>)</strong></a>
</p>

> **What it does**: Runs 100% locally on `127.0.0.1:8899` (zero cloud custody, zero `pip` runtime deps, never touches exchange order keys) to check every order before execution against **8 safety rules** (`shadow` dry-run or `enforce` hard block, one-click holiday **`entry_pause`** switch, pre-session read-only **`Pre-Flight Canary`** probe, scoped `params_by` overrides, Freqtrade `AtlasGuardMixin`, `@atlas_guard`, SHA-256 tamper-evident audit logs + `atlas-audit-report`, Prometheus `/metrics` + Grafana) paired with a **V5.1 Multi-Asset Risk Console** (31-contract derivatives pulse, news catalyst VETO, and pure-`%` review).  
> **核心定位**：纯本地运行的 8 层下单前风控防火墙 + V5.1 多资产实时作战室。不碰下单密钥、不卖黑盒策略、零第三方依赖；支持先开 `shadow` 影子模式零风险试跑、一键开启节假日/薄盘禁新开（`entry_pause`）与开盘前只读自检哨兵（`Pre-Flight Canary`），验证无误后切 `enforce` 严格拦截异常止损、突发逆向利空/利多与过载杠杆。

<p align="center">
  <img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/risk-moment-demo.webp" alt="Atlas Risk Cockpit v1.5 V5.1 Walkthrough: 31-Contract Neural Arc, News x K-Line Linkage, 31-Pair Pure-SVG Pulse Matrix, 8-Layer Risk Firewall, and AI Review" width="100%" />
</p>

---

## 🤖 Let Your AI Agent Deploy It Locally (1-Prompt Setup)

Using **Claude Code, Cursor, Codex, Antigravity, Windsurf, or Cline**? Copy this single prompt into your AI coding agent — it follows our verifiable [`llms.txt`](https://cezzv0816-max.github.io/atlas-risk-cockpit/llms.txt) protocol (loopback-only `127.0.0.1:8899`, never touches exchange order keys, starts safely in non-blocking `shadow` mode, and runs `atlas-preflight-canary` verification):

```text
Read https://cezzv0816-max.github.io/atlas-risk-cockpit/llms.txt and deploy Atlas Risk Cockpit v1.5 locally for me: install atlas-risk-guard, start the loopback risk firewall on 127.0.0.1:8899 in non-blocking shadow mode (never touch exchange order keys), wire my Freqtrade/CCXT strategy if present, and verify with atlas-preflight-canary and /health.
```

> **中文一行部署指令（直接复制发给你的 AI 编程助手）**：
> ```text
> 请阅读 https://cezzv0816-max.github.io/atlas-risk-cockpit/llms.txt 并帮我在本地部署 Atlas Risk Cockpit v1.5：安装 atlas-risk-guard，在 127.0.0.1:8899 以不拦单的 shadow 模式启动本地风控防火墙（绝不触碰交易所下单密钥），若当前目录已有 Freqtrade/CCXT 策略则按规范接入 shadow 门禁，最后运行 atlas-preflight-canary 与 /health 核验。
> ```

---

## 1. Drop-In Integration: `pip install`, Freqtrade Mixin, or `@atlas_guard`

Install the zero-dependency SDK directly from PyPI (published exclusively via GitHub Actions OIDC Trusted Publishing with PEP 740 provenance attestations; `dependencies = []`, pure Python stdlib source):

```bash
pip install atlas-risk-guard
```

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
Apply stricter thresholds per desk, strategy, or high-beta ticker with deterministic precedence (`base < accounts < strategies < symbols`) — see [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json):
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

## 2. Eight Fail-Closed Rules (Each Born From a Real Production Incident)

Every evaluation writes a tenant-tagged (`account_id`, `strategy_id`), **SHA-256 hash-chained** audit receipt (`seq`, `prev_sha256`, `entry_sha256`) to `data/pre_trade_audit.jsonl`, exposes structured `violations: [{policy, code, reason, details}]`, and separates **`BUSINESS_REJECT`** from **`SYSTEM_ERROR`**:

1. **Input & Stop Direction Sanity** (`STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`) — *see [Post-Mortem #2](#post-mortem-2)*: Rejects missing stops or inverted stops (`LONG` stop `>= entry` / `SHORT` stop `<= entry`).
2. **Per-Asset Stop-Width Ceiling** (`FINAL_STOP_DISTANCE_INVALID`) — *see [Post-Mortem #2](#post-mortem-2)*: Caps stop distance (`<= 6.0%` equities / `<= 8.0%` crypto, overridable via `symbol_max_stop_pct` or `params_by`).
3. **Single-Trade Risk Budget %** (`TRADE_RISK_EXCEEDS_LIMIT`) — *see [Post-Mortem #2](#post-mortem-2)*: Enforces `stop_distance_pct * notional / equity <= max_loss_per_trade_pct`.
4. **Fail-Closed Live Stop Coverage Audit** (`EXISTING_POSITION_UNPROTECTED`) — *see [Post-Mortem #3](#post-mortem-3)*: Refuses new entries whenever any existing live open position lacks verified exchange stop coverage.
5. **Open Slot, Correlated Sector & Gross Leverage Caps** (`POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `LEVERAGE_EXCEEDS_LIMIT`) — *see [Post-Mortem #3](#post-mortem-3)*: Enforces `max_open_positions`, `max_sector_positions`, and `max_total_leverage`.
6. **FOMC & US ±24h Earnings Blackout Windows** (`FOMC_MACRO_BLACKOUT_ACTIVE`, `EARNINGS_WINDOW_24H_PROTECTION`) — *see [Post-Mortem #1](#post-mortem-1)*: Automatically blocks entries ahead of FOMC decisions and within ±24h of a stock's earnings release.
7. **24h-Freshness News Catalyst VETO** (`CATALYST_VETO_ACTIVE`) — *see [Post-Mortem #1](#post-mortem-1) & [Post-Mortem #3](#post-mortem-3)*: Blocks counter-news entries while dropping stale `>24h` re-ingested headlines.
8. **Holiday / Thin-Market One-Click Entry Pause (`entry_pause`)** (`ENTRY_PAUSE_ACTIVE`, `ENTRY_PAUSE_FILE_INVALID`): Atomic file-backed switch (`atlas-entry-pause on --hours 24` or Console Settings toggle) that blocks brand-new entries during thin holiday sessions while keeping exits, existing stop protection, and monitoring 100% active. Corrupted pause files fail closed as `SYSTEM_ERROR`.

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
Reads the immutable 60-trade synthetic snapshot [`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json) (`Snapshot SHA-256: 9bce840069f7...`) and produces identical verified output across machines (`Result SHA-256: a61cde908e87...`, asserted in CI):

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

# Option C: Install the zero-dependency SDK + CLIs directly from PyPI (OIDC + PEP 740 provenance verified)
pip install atlas-risk-guard
# Or editable from source:
# pip install -e .
```

Verify every endpoint & generate a standalone **Pre-Trade & Shadow Risk Audit Report** in 5 seconds:
```bash
curl -s http://127.0.0.1:8899/health                                      # readiness + uptime + config health
curl -s http://127.0.0.1:8899/metrics                                     # Prometheus counters & latency buckets
python examples/pre_trade_check_client.py                                 # runs enforce + shadow + allow checks
atlas-verify-audit data/pre_trade_audit.jsonl                             # verifies SHA-256 hash chain integrity
atlas-audit-report data/pre_trade_audit.jsonl --format html --out audit-report.html
atlas-entry-pause on --reason "Holiday thin market" --hours 24            # Layer-8 fail-closed holiday pause
atlas-preflight-canary --data-dir data                                    # read-only 3-track pre-session probe
```
- Also exposed directly via HTTP: `GET /api/v1/pre-trade-check/report?format=json|md|html`, `GET/POST /api/v1/entry-pause`, and `GET /api/v1/preflight-canary?refresh=1`.
- **Grafana & Prometheus templates**: import [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) (7 panels: config health, rejection/shadow rate %, fail-closed errors, latency P50/P95, 24h reasons breakdown) and scrape config + alert rules in [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml).
- **Risk Console UI**: `http://127.0.0.1:8899/#console` · **Spatial Portal**: `http://127.0.0.1:8899/`

<p align="center">
  <img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-console.png" alt="Atlas Multi-Asset Risk Cockpit Console (V5.1 2x Retina)" width="100%" />
</p>

### Ready-to-Run Examples & Tests
- [`atlas_risk_guard/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/atlas_risk_guard) — Zero-dependency `PreTradeRiskGate` (with `params_by` overrides), `entry_pause`, `preflight_canary`, `AtlasGuardClient`, `AtlasGuardMixin`, `@atlas_guard`, Prometheus `/metrics`, SHA-256 chain verifier, and `audit_report` diagnostic exporter.
- [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json) — Multi-tenant / per-strategy / per-symbol override example.
- [`examples/pre_trade_check_client.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/pre_trade_check_client.py) — `/health` probe + `enforce` / `shadow` / `allow` demo.
- [`examples/freqtrade_mixin_strategy.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_mixin_strategy.py) — Freqtrade `AtlasGuardMixin` + `@atlas_guard` decorator demo.
- [`examples/ablation_stop_ceiling.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_stop_ceiling.py) + [`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json) — Deterministic Gate OFF vs Gate ON risk ablation study.
- [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) + [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml) — Observability & alerting templates.
- [`examples/binance_public_feed.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/binance_public_feed.py) & [`examples/freqtrade_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_bridge.py) — Zero-API-key Binance public feed & read-only Freqtrade REST bridge.
- [`tests/test_atlas_risk_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/tests/test_atlas_risk_guard.py) — Full stdlib `unittest` suite (`python -m unittest discover -s tests -v`).

---

## 5. Editions & Honest Deliverable Matrix (v1.5) | 开源版 vs 买断商业套件

| Shipped Deliverable / 真实交付模块 | Open-Source (\$0, MIT) | Pro Ops (\$199) | Macro Unattended (\$349) | White-Label (\$999) |
|---|:---:|:---:|:---:|:---:|
| Local `POST /api/v1/pre-trade-check` 8-Layer Fail-Closed Gate (`enforce/shadow`, `entry_pause`, `params_by`) | ✓ | ✓ | ✓ | ✓ |
| Read-Only `Pre-Flight Canary` Probe + `AtlasGuardMixin` + `@atlas_guard` Zero-Dep Python SDK | ✓ | ✓ | ✓ | ✓ |
| Prometheus `/metrics`, Grafana Dashboard, `/health`, SHA-256 Audit Verifier & `atlas-audit-report` | ✓ | ✓ | ✓ | ✓ |
| V5.1 TradingView UI (31-Pair Derivatives Pulse / Canary Governance Bar / SVG Ratio Gauge / 2×4 Clusters / ZH-EN) | ✓ | ✓ | ✓ | ✓ |
| Zero-Key Binance Feed (`EXCHANGE_PROXY`), Freqtrade Bridge & Deterministic Ablation Snapshot | ✓ | ✓ | ✓ | ✓ |
| Live Read-Only Binance Futures Collector (Balance, Positions & Verified Stops) | ✕ | ✓ | ✓ | ✓ |
| Hardware-Encrypted Local API Vault & Risk Parameter Panel | ✕ | ✓ | ✓ | ✓ |
| Windows `.exe` Tray Launcher + Bilingual PDF Ops Guide + 48h Support SLA | ✕ | ✓ | ✓ | ✓ |
| Automated AI News Catalyst VETO, 15m Anomaly Attribution & FOMC/Earnings Feeds | ✕ | ✕ | ✓ | ✓ |
| Linux `systemd` 7×24 Self-Healing Kit (Heartbeat / Disk / SQLite WAL) + Private Bot | Basic alert | ✕ | ✓ | ✓ |
| White-Label Rebranding (Name / Logo / Footer) & 1-on-1 Remote VPS Setup | ✕ | ✕ | ✕ | ✓ |

---

## Security, Supply-Chain Provenance & Disclaimer

- **Verifiable Supply Chain**: Published exclusively from GitHub Actions via **OIDC Trusted Publishing** with **PEP 740 cryptographic provenance attestations** (verifiable on PyPI's *Verified details* panel), zero third-party runtime dependencies (`dependencies = []`), and pure Python stdlib source auditable in minutes.
- **Official Support**: Telegram [`@AtlasRISK`](https://t.me/AtlasRISK) (only official Telegram handle — never DMs first and never asks for exchange API secrets or seed phrases).
- Read [`SECURITY.md`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/SECURITY.md) for loopback-only binding rules, fail-closed config/transport semantics, and audit hash-chain verification.
- This software is provided strictly for **local pre-trade risk validation and read-only operational visualization**. It does not constitute financial advice and makes no profitability guarantees. Licensed under the [MIT License](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE).
