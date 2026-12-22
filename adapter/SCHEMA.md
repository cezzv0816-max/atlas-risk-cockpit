# Atlas Adapter Schema v1 & Local Pre-Trade Risk Gate API

Any Python, Freqtrade, CCXT, or AI-generated strategy can connect to **Atlas Risk Cockpit** locally over HTTP+JSON with zero external cloud dependencies.

## 1. Read-Only Cockpit Endpoints (Open-Source UI Adapter)

| Endpoint | Purpose | Required Fields |
|---|---|---|
| `GET /api/branding` | White-label & Demo mode config | `schema: "atlas_terminal_branding_v1"`, `brand_name`, `brand_badge`, `demo_mode`, `footer_disclaimer` |
| `GET /api/status` | Multi-asset board, 4h EMA200 regime & positions | `schema: "atlas_next_console_v1"`, `captured_at`, `market_series.rows`, `analysis.rows`, `operator_summary.position_exposure` |
| `GET /api/analytics` | Strategy hard metrics, `%` equity curve & PnL review | `schema: "atlas_console_analytics_v1"`, `metrics` (`cum_return_pct`, `max_drawdown_pct`, `win_rate_pct`, `payoff_ratio`, `profit_factor`, `fee_cost_pct`), `equity_curve`, `closed_trades` |
| `GET /api/news-workbench` | Fresh macro/earnings calendar & catalyst events | `schema: "atlas_news_workbench_v1"`, `events`, `calendar`, `counts` |

## 2. Strategy-Agnostic Pre-Trade Risk Gate (`POST /api/v1/pre-trade-check`)

Available in the commercial self-hosted server (`server.py`). Call before opening any position; returns an auditable Fail-Closed `allow / deny` receipt logged locally in `data/pre_trade_audit.jsonl`:

```json
// Request: POST http://127.0.0.1:8899/api/v1/pre-trade-check
{
  "symbol": "NVDA/USDT:USDT",
  "side": "LONG",
  "entry_price": 135.20,
  "stop_price": 129.80,
  "notional_usdt": 250.0,
  "equity_usdt": 1000.0
}
```

```json
// Response (200 OK)
{
  "schema": "atlas_pre_trade_check_v1",
  "request_id": "ptc_9a81f2c0d31e",
  "rule_version": "atlas-pretrade-v1.3",
  "allow": true,
  "blocked_by": [],
  "checks": [
    {"rule": "STOP_LOSS_REQUIRED", "passed": true, "code": "OK", "detail": "stop distance 3.99%"},
    {"rule": "MAX_STOP_DISTANCE", "passed": true, "code": "OK", "detail": "3.99% <= 6.0%"},
    {"rule": "EXISTING_STOP_COVERAGE", "passed": true, "code": "OK", "detail": "0 open positions verified"},
    {"rule": "MACRO_BLACKOUT", "passed": true, "code": "OK", "detail": "fomc_window=4h clear"}
  ]
}
```

Inspect recent audit receipts anytime via `GET /api/v1/pre-trade-check/history?limit=50`.

## Quickstart (30 Seconds)

```bash
python adapter/demo_server.py
# Open http://127.0.0.1:8899/        (Spatial Portal)
# Open http://127.0.0.1:8899/#console (TradingView Risk Console)
```
