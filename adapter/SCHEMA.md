# Atlas Adapter Schema v1 & Pre-Trade Risk Gate API Contract (v1.5.3)

Any Freqtrade, CCXT, Binance SDK, or AI-generated Python strategy can integrate locally over loopback HTTP+JSON (`127.0.0.1:8899`) with zero external runtime dependencies.

## 1. Operational & Observability Endpoints

| Endpoint | Purpose | Contract |
|---|---|---|
| `GET /health` / `GET /status` | Startup readiness probe | HTTP `200` when config healthy (`503` when `DEGRADED_FAIL_CLOSED`): `{"ok": true, "status": "READY", "version": "1.5.1", "mode": "enforce", "uptime_seconds": 12.4, "last_audit_ts": "..."}` |
| `GET /metrics` | Prometheus metrics exposition | `atlas_pre_trade_check_requests_total`, `atlas_pre_trade_check_rejects_total`, `atlas_pre_trade_check_errors_total`, `atlas_pre_trade_check_latency_seconds` histogram, `atlas_gate_uptime_seconds`, `atlas_gate_config_healthy` |
| `GET /api/v1/pre-trade-check/history` | Tenant-filtered audit log | Query params: `?limit=50&account_id=main&strategy_id=donchian` |
| `GET /api/v1/pre-trade-check/verify` | Tamper-evident hash chain verification | HTTP `200` (`ok: true`) or `409` if any line/seq/SHA-256 was altered |

## 2. Pre-Trade Risk Gate (`POST /api/v1/pre-trade-check`)

### Request Body
```json
{
  "account_id": "main-usdm",
  "strategy_id": "donchian-4h",
  "mode": "enforce",
  "symbol": "NBIS/USDT:USDT",
  "side": "SHORT",
  "entry_price": 84.88,
  "stop_price": 91.86,
  "notional_usdt": 120.0,
  "equity_usdt": 1000.0
}
```
- `mode` (optional): `"enforce"` (default, blocks violations) or `"shadow"` (logs violations and sets `would_block=true`, `decision="SHADOW_ALLOW"`, `allow=true` for zero-risk onboarding).
- `account_id` / `strategy_id` (optional): Defaults to `"default"`; tagged on every audit receipt and Prometheus metric.

### Response Body (`200 OK` for `ALLOW` / `DENY` / `SHADOW_ALLOW`, `503` for `SYSTEM_ERROR`)
```json
{
  "schema": "atlas_pre_trade_check_v1",
  "request_id": "ptc_9a81f2c0d31e",
  "rule_version": "atlas-pretrade-v1.5",
  "checked_at": "2026-12-23T00:00:00+00:00",
  "latency_ms": 0.42,
  "mode": "enforce",
  "account_id": "main-usdm",
  "strategy_id": "donchian-4h",
  "symbol": "NBIS",
  "side": "SHORT",
  "sector": "ai_software",
  "allow": false,
  "would_block": true,
  "decision": "DENY",
  "outcome_type": "BUSINESS_REJECT",
  "fail_mode": "fail_closed",
  "blocked_by": ["FINAL_STOP_DISTANCE_INVALID"],
  "shadow_blocked_by": [],
  "violations": [
    {
      "policy": "MAX_STOP_DISTANCE",
      "code": "FINAL_STOP_DISTANCE_INVALID",
      "reason": "stop width 8.22% exceeds 6.00% ceiling (ai_software)",
      "details": {"stop_pct": 8.2234, "max_stop_pct": 6.0, "sector": "ai_software"}
    }
  ],
  "checks": [...],
  "audit": {
    "seq": 42,
    "prev_sha256": "...",
    "entry_sha256": "..."
  }
}
```

### Stable Reason & Error Enums
- **Business Rejections (`outcome_type: "BUSINESS_REJECT"`)**: `INVALID_SYMBOL_OR_SIDE`, `STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`, `FINAL_STOP_DISTANCE_INVALID`, `TRADE_RISK_EXCEEDS_LIMIT`, `EXISTING_POSITION_UNPROTECTED`, `POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `LEVERAGE_EXCEEDS_LIMIT`, `FOMC_MACRO_BLACKOUT_ACTIVE`, `EARNINGS_WINDOW_24H_PROTECTION`, `CATALYST_VETO_ACTIVE`.
- **System Errors (`outcome_type: "SYSTEM_ERROR"`, always Fail-Closed)**: `CONFIG_INVALID_FAIL_CLOSED`, `CONTEXT_PROVIDER_ERROR_FAIL_CLOSED`, `GATE_UNREACHABLE_FAIL_CLOSED` (client-side timeout/transport failure; default `timeout=1.0s`, `fail_closed=True`).

## 3. Read-Only Cockpit Endpoints
- `GET /api/branding`, `GET /api/status`, `GET /api/analytics`, `GET /api/news-workbench`, `GET /api/commission-coverage`.
