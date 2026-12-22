# Atlas Risk Cockpit v1.3 — Self-Hosted Pre-Trade Risk Gate & Multi-Asset TradingView Cockpit

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/"><img src="https://img.shields.io/badge/Live%20Website-Open-7ec2b1?style=for-the-badge" alt="Live Website" /></a>
  <a href="https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/"><img src="https://img.shields.io/badge/Interactive%20Demo-V4.9.6-ebd197?style=for-the-badge" alt="Interactive Demo" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20Stdlib-a78bfa?style=for-the-badge" alt="Python 3.10+" />
  <img src="https://img.shields.io/badge/Self--Hosted-Zero%20Cloud%20Custody-10b981?style=for-the-badge" alt="Self-Hosted" />
</p>

> **AI can write your strategy. Who watches your stops and works the night shift at 3 AM?**  
> 专为 **量化开发者与多资产实盘交易者** 打造的私有化防爆风控层（MIT 开源 V4.9.6 TradingView 桌面/移动端前端 + 标准 JSON 适配器 v1 + 商业版 7 层本地 `POST /api/v1/pre-trade-check` Fail-Closed 门禁 API 与 Linux `systemd` 7×24 自愈守护套件）。**零云端托管、不碰下单权限、不卖黑盒信号、不承诺收益。**

- **Official Website / 官网**：[https://cezzv0816-max.github.io/atlas-risk-cockpit/](https://cezzv0816-max.github.io/atlas-risk-cockpit/)
- **Interactive Demo / 免安装在线演示 (V4.9.6)**：[https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/](https://cezzv0816-max.github.io/atlas-risk-cockpit/demo/)

---

## Strategy-Agnostic Pre-Trade Risk Gate (`POST /api/v1/pre-trade-check`) | 12 行代码接入任意策略

Keep your Freqtrade, CCXT, Binance SDK, or AI-generated strategy 100% private. Before placing an order, send one loopback HTTP POST to `http://127.0.0.1:8899/api/v1/pre-trade-check`:

```python
import json, urllib.request

def check_risk_gate(symbol, side, entry, stop, notional, equity):
    req = urllib.request.Request(
        "http://127.0.0.1:8899/api/v1/pre-trade-check",
        data=json.dumps({
            "symbol": symbol, "side": side,
            "entry_price": entry, "stop_price": stop,
            "notional_usdt": notional, "equity_usdt": equity,
        }).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=3) as r:
        return json.loads(r.read())
```

The commercial local risk server evaluates **7 Fail-Closed checks** and appends every verdict to a rolling JSONL audit trail (`data/pre_trade_audit.jsonl`):

1. **Input & Stop Direction Sanity**: Verifies `LONG` stop `< entry` and `SHORT` stop `> entry`.
2. **Per-Asset Stop-Width Ceiling**: Hard caps stop distance (`<= 6.0%` equities / `<= 8.0%` crypto) — logs `FINAL_STOP_DISTANCE_INVALID`.
3. **Max Single-Trade Loss %**: Computes `stop_distance_pct * notional / equity` against your configured `max_loss_per_trade_pct`.
4. **Fail-Closed Unprotected Live Stop Audit**: Refuses new entries (`LIVE_PROTECTION_RISK_UNAVAILABLE`) if any existing live open position lacks verified exchange stop coverage.
5. **Open Slot, Correlated Sector & Gross Leverage Caps**: Enforces `max_open_positions`, `max_sector_positions`, and `max_total_leverage`.
6. **FOMC & US ±24h Earnings Blackout Windows**: Automatically blocks entries ahead of FOMC decisions and within ±24h of a stock's earnings release.
7. **24h-Freshness News Catalyst VETO**: Blocks counter-news entries (`CATALYST_VETO_ACTIVE`) while dropping stale `>24h` re-ingested headlines.

---

## Real Production Post-Mortems (Desensitized) | 真实实盘踩坑复盘

Three concrete cases pulled from our 7×24 Linux production logs (dollar sizes omitted; engineering disclosure only — **not a profitability claim**):

1. **`AAPL` Catalyst VETO (`CATALYST_VETO_ACTIVE`)**: When `AAPL` spiked `2.5×` normal 15m volatility just `0.66%` from a 4h short trigger, the catalyst gate flagged the breaking \$8.5B US supply agreement (`MAJOR_CATALYST_BULLISH`) and automatically blocked counter-news shorting.
2. **`NBIS` Fail-Closed Wide-Stop Rejection (`FINAL_STOP_DISTANCE_INVALID`)**: High-beta AI equity `NBIS` triggered at `84.88` with a structural stop at `91.86` (`8.22% > 6.0%` equity ceiling). The Fail-Closed gate refused the oversized stop and recorded the audit event.
3. **Overnight SQLite WAL Bloat & Stale-News Replay Hardening**: Unattended multi-week runs uncovered unbounded SQLite WAL growth and re-ingested `>24h` headlines causing false blocks — now packaged as standard `packaging/systemd/` watchdogs and a hard 24h freshness filter.

---

## V4.9.6 Multi-Asset Cockpit & Multi-Device Experience

<p align="center">
  <img src="web/media/preview-console.png" alt="Atlas Multi-Asset Risk Cockpit Console" width="100%" />
</p>

- **Embedded TradingView Lightweight Charts 4.2.3** (zero external CDN): Smooth zoom/pan, OHLC crosshair, EMA20/50/200, and live 4h trigger & structural stop levels.
- **Dual Catalyst Pulse Ribbon & 15m Anomaly Attribution**: Rolling 4h move detection paired with matched headlines right above the main chart.
- **Minimal Obsidian Dark (`M` key) & Swappable Wallpapers**: Strip all wallpaper/blur effects in one click for distraction-free desk execution.
- **Mobile Anti-Jitter Drawer**: Touch-debounced responsive mobile layout so you can check exposure and catalysts cleanly from any phone browser.

---

## Quick Start (Docker or 30-Second Local Run) | 快速部署

### Option A — Docker Compose
```bash
git clone https://github.com/cezzv0816-max/atlas-risk-cockpit.git
cd atlas-risk-cockpit
docker compose up -d
```

### Option B — Local Python 3.10+ (Zero `pip install`)
```bash
git clone https://github.com/cezzv0816-max/atlas-risk-cockpit.git
cd atlas-risk-cockpit
python adapter/demo_server.py
```

Open in your browser:
- Risk Console: `http://127.0.0.1:8899/#console`
- Spatial Overview Portal: `http://127.0.0.1:8899/`

### Ready-to-Run Examples Included (`examples/`)
- [`examples/pre_trade_check_client.py`](examples/pre_trade_check_client.py) — Zero-dependency client calling `POST /api/v1/pre-trade-check` before order placement.
- [`examples/binance_public_feed.py`](examples/binance_public_feed.py) — Zero-API-key live Binance Futures 4h EMA200 & Donchian feed.
- [`examples/freqtrade_bridge.py`](examples/freqtrade_bridge.py) — Read-only Freqtrade REST API → Atlas snapshot bridge.
- [`adapter/SCHEMA.md`](adapter/SCHEMA.md) — Open JSON Adapter v1 & Pre-Trade Gate API schema.

---

## Editions & Honest Deliverable Matrix (v1.3) | 开源版 vs 买断商业套件

Every checkmark below corresponds 1:1 to real shipped code in `v1.3`:

| Shipped Deliverable / 真实交付模块 | Open-Source (\$0, MIT) | Pro Ops (\$199) | Macro Unattended (\$349) | White-Label (\$999) |
|---|:---:|:---:|:---:|:---:|
| V4.9.6 TradingView UI (Minimal Dark / Portal / Mobile) & JSON Adapter v1 | ✓ | ✓ | ✓ | ✓ |
| Zero-Key Binance Public Feed + Freqtrade Bridge + Custom Wallpapers | ✓ | ✓ | ✓ | ✓ |
| Live Read-Only Binance Futures Collector (Balance, Positions & Stops) | ✕ | ✓ | ✓ | ✓ |
| Hardware-Encrypted Local API Vault & Risk Parameter Panel | ✕ | ✓ | ✓ | ✓ |
| Expandable Watchlist + Hard Metrics + Pure-% Equity Curve Review | ✕ | ✓ | ✓ | ✓ |
| Windows `.exe` Tray Launcher + Docker Compose + Bilingual PDF Guide | ✕ | ✓ | ✓ | ✓ |
| RSA-2048 2-Device License + 12-Month Updates & 48h Support SLA | ✕ | ✓ | ✓ | ✓ |
| Local `POST /api/v1/pre-trade-check` 7-Layer Fail-Closed Gate + Audit Log | Client example | ✕ | ✓ | ✓ |
| FOMC Blackout + ±24h Earnings Guard + 24h-Fresh News Catalyst VETO | ✕ | ✕ | ✓ | ✓ |
| Linux `systemd` 7×24 Self-Healing Kit (Heartbeat / Disk / WAL) + Private Bot | Basic alert | ✕ | ✓ | ✓ |
| White-Label Rebranding (Name / Logo / Footer) & 1-on-1 Remote Setup | ✕ | ✕ | ✕ | ✓ |

- **Pro Ops — \$199 USD one-time (~¥1,400 RMB)**
- **Macro Unattended — \$349 USD one-time (~¥2,500 RMB)**
- **White-Label — \$999 USD one-time (~¥7,200 RMB)**

All commercial tiers are one-time self-hosted licenses with **12 months of updates included** (optional annual renewal), a **2-device RSA-2048 license key**, and **48-hour email support SLA**.

---

## Security, Maintenance & Official Domains

- **100% Inspectable Local Code**: Open-source core uses Python 3.10+ stdlib only (zero `pip install`, zero telemetry).
- **CI & Governance**: Verified on every push by [GitHub Actions CI](.github/workflows/ci.yml), versioned in [`CHANGELOG.md`](CHANGELOG.md), and backed by [`SECURITY.md`](SECURITY.md).
- **Official Domains Only**: `https://github.com/cezzv0816-max/atlas-risk-cockpit` and `https://cezzv0816-max.github.io/atlas-risk-cockpit/`. Not affiliated with `atlas-quant-signals.com`, `atlasquantltd.com`, or any signal-selling site.

## Disclaimer

This software is provided strictly for **informational, local pre-trade risk validation, and read-only operational visualization**. It does not constitute financial or investment advice and makes no profitability guarantees. All trading executions are performed independently by the user on their own accounts at their own risk.

Licensed under the [MIT License](LICENSE).
