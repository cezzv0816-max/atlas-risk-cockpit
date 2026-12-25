# Atlas Adapter Schema v1 & Pre-Trade Risk Gate API Contract (v1.6.1)

Any Hyperliquid, IBKR, MT5, Alpaca, VnPy, Freqtrade, CCXT, or AI-generated Python strategy can integrate locally over loopback HTTP+JSON (`127.0.0.1:8899`) against **`atlas-gate-server`** (`python -m atlas_risk_guard.server`) with zero external runtime dependencies.

> **Security Boundary (`v1.6.0`)**:
> - Set `ATLAS_API_TOKEN` to require `Authorization: Bearer <token>` on all `/api/*` and `/metrics` endpoints.
> - All JSON `POST` endpoints require `Content-Type: application/json` (`415 Unsupported Media Type` otherwise, blocking browser `text/plain` CSRF).
> - Cross-origin `Origin` headers and non-loopback `Host` headers are rejected with `403 Forbidden`.
> - `POST /api/v1/entry-pause` returns `403 Forbidden` by default on `atlas-gate-server` (use local CLI `atlas-entry-pause on/off`).

## 1. Operational & Observability Endpoints

| Endpoint | Purpose | Contract |
|---|---|---|
| `GET /health` / `GET /status` | Startup readiness probe | HTTP `200` when healthy (`503` when `DEGRADED_FAIL_CLOSED`): `{"ok": true, "status": "READY", "version": "1.6.1", "rule_version": "atlas-pretrade-v1.6", "deployment_role": "production_gate", "demo_synthetic_context": false, "config_sha256": "..."}` *(returns minimal liveness when `ATLAS_API_TOKEN` is set and request is unauthenticated)* |
| `GET /metrics` | Prometheus metrics exposition | In-process counters & latency histogram (`atlas_pre_trade_check_requests_total`, `rejects_total`, `errors_total`, `latency_seconds`, `atlas_gate_config_healthy`, `atlas_entry_pause_active`, `atlas_preflight_canary_ok`; resets on process restart) |
| `GET /api/v1/pre-trade-check/history` | Tenant-filtered audit log | Query params: `?limit=50&account_id=main&strategy_id=donchian` |
| `GET /api/v1/pre-trade-check/verify` | Genesis-to-tip SHA-256 / HMAC audit verification | HTTP `200` (`ok: true`, includes `trust_model` and `head_sha256`) or `409` if tampered, head-truncated, or HMAC invalid |
| `GET /api/v1/pre-trade-check/report` | Diagnostic shadow/enforce audit report | `?format=json\|md\|html&account_id=...&strategy_id=...` |
| `GET /api/v1/entry-pause` | Read Layer-8 holiday entry-pause state | HTTP `200` (`INACTIVE`/`ACTIVE`/`EXPIRED`) or `503` (`INVALID_FAIL_CLOSED`). `POST` is `403` by default on production server. |
| `GET/POST /api/v1/preflight-canary` | Read-only 3-track pre-session health probe | HTTP `200` (`PASS`) or `503` (`FAIL`); zero orders, zero audit mutation |

## 2. Pre-Trade Risk Gate (`POST /api/v1/pre-trade-check`)

### Request Body (`Content-Type: application/json`)
```json
{
  "account_id": "main-usdm",
  "strategy_id": "donchian-4h",
  "symbol": "NBIS/USDT:USDT",
  "side": "SHORT",
  "entry_price": 84.88,
  "stop_price": 91.86,
  "notional_usdt": 120.0,
  "equity_usdt": 1000.0,
  "min_notional": 100.0,
  "step_size": 0.1,
  "open_positions": []
}
```
- `notional_usdt` (or `quantity`) & `equity_usdt`: **Required** under strict `require_risk_inputs=True` (default). Missing/non-positive values fail closed (`RISK_INPUT_MISSING_FAIL_CLOSED`, `LEVERAGE_INPUT_MISSING_FAIL_CLOSED`). When `--context-file` / `context_provider` is attached, server-authoritative equity is used by default (`trust_request_equity=False`).
- `min_notional` / `step_size` (optional): Exchange round-up filters (strictly merged with `GateConfig.symbol_exchange_filters` by taking the larger post-rounding `effective_notional` so callers can never weaken configured filters).
- `open_positions`: Ignored when a server `context_provider` / `--context-file` is attached (`trust_request_positions=False`); **required** (pass `[]` if flat) in standalone mode without a `context_provider`.
- `mode` (optional): **Ignored by default** (`allow_request_mode_override=False`) so callers cannot downgrade an `enforce` server to `shadow`.

### Response Body (`200 OK` for `ALLOW` / `DENY` / `SHADOW_ALLOW`, `503` for `SYSTEM_ERROR`)
```json
{
  "schema": "atlas_pre_trade_check_v1",
  "request_id": "ptc_9a81f2c0d31e",
  "rule_version": "atlas-pretrade-v1.6",
  "config_sha256": "...",
  "checked_at": "2026-12-25T12:00:00+00:00",
  "latency_ms": 0.18,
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
  "applied_overrides": [],
  "violations": [
    {
      "policy": "MAX_STOP_DISTANCE",
      "code": "FINAL_STOP_DISTANCE_INVALID",
      "reason": "stop width 8.22% exceeds 6.00% ceiling (ai_software)",
      "details": {"stop_pct": 8.2234, "max_stop_pct": 6.0, "sector": "ai_software"}
    }
  ],
  "checks": [],
  "audit": {
    "seq": 42,
    "prev_sha256": "...",
    "entry_sha256": "...",
    "hmac_sha256": "..."
  }
}
```

### Stable Reason & Error Enums (`v1.6.1`)
- **Business Rejections (`outcome_type: "BUSINESS_REJECT"`)**:
  - Input & Stop: `INVALID_SYMBOL_OR_SIDE`, `INVALID_EXCHANGE_FILTER`, `STOP_PRICE_MISSING`, `STOP_DIRECTION_INVALID`, `FINAL_STOP_DISTANCE_INVALID`
  - Sizing, Account Freshness & Exposure: `TRADE_RISK_EXCEEDS_LIMIT`, `RISK_INPUT_MISSING_FAIL_CLOSED`, `RISK_UNCOMPUTABLE_INVALID_STOP`, `ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `ACCOUNT_CONTEXT_STALE_FAIL_CLOSED`, `POSITION_STATE_MISSING_FAIL_CLOSED`, `EXISTING_POSITION_UNPROTECTED`, `POSITION_SLOT_FULL`, `SECTOR_CORRELATION_CAP`, `POSITION_NOTIONAL_MISSING_FAIL_CLOSED`, `LEVERAGE_EXCEEDS_LIMIT`, `LEVERAGE_INPUT_MISSING_FAIL_CLOSED`
  - Macro, Earnings, News & Pause: `FOMC_MACRO_BLACKOUT_ACTIVE`, `MACRO_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `MACRO_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `MACRO_CONTEXT_STALE_FAIL_CLOSED`, `EARNINGS_WINDOW_24H_PROTECTION`, `EARNINGS_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `EARNINGS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `EARNINGS_CONTEXT_STALE_FAIL_CLOSED`, `CATALYST_VETO_ACTIVE`, `NEWS_CONTEXT_UNAVAILABLE_FAIL_CLOSED`, `NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`, `NEWS_CONTEXT_STALE_FAIL_CLOSED`, `ENTRY_PAUSE_ACTIVE`
- **System Errors (`outcome_type: "SYSTEM_ERROR"`, HTTP `503`, always Fail-Closed)**:
  - `CONFIG_INVALID_FAIL_CLOSED`, `ENTRY_PAUSE_FILE_INVALID`, `CONTEXT_PROVIDER_ERROR_FAIL_CLOSED`, `AUDIT_WRITE_FAILED_FAIL_CLOSED`, `GATE_UNREACHABLE_FAIL_CLOSED` (client timeout/auth/transport failure; default `timeout=1.0s`, `fail_closed=True`).

## 3. Demo UI-Only Endpoints (`adapter/demo_server.py` ONLY)
- `GET /api/branding`, `GET /api/status`, `GET /api/analytics`, `GET /api/news-workbench`, `GET /api/commission-coverage`, `GET/POST /api/settings/watchlist`, `GET/POST /api/settings/wallpaper`, `POST /api/settings/wallpaper/upload` (validates file magic bytes). All responses from `demo_server.py` set `demo_synthetic_context: true`.
