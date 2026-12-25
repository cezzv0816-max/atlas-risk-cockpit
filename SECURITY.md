# Security Policy | 安全策略与威胁边界

## Supported Versions | 支持版本

| Version | Supported | Security Updates |
| --- | :---: | --- |
| `1.5.x` (Active) | ✅ | Actively maintained (48h response SLA) |
| `1.4.x` | ✅ | Security fixes only |
| `< 1.4` | ❌ | End of life — upgrade to `1.5.x` |

## Security Architecture & Failure Boundaries | 安全架构与失效边界

1. **Zero Cloud Custody（零云端托管）**: Runs 100% locally on Python 3.10+ stdlib (`zero pip dependencies`). No positions, trade logs, or credentials ever leave your machine.
2. **Loopback-Only Binding（强制本地回环监听）**: The Pre-Trade Risk Gate binds to `127.0.0.1:8899` by default and carries **no built-in authentication layer**. **NEVER expose port `8899` directly to the public internet.** For remote access on a VPS, bind to `127.0.0.1` and front it with Caddy/Nginx HTTPS + bearer token or mTLS (or an SSH tunnel / Tailscale).
3. **Fail-Closed Configuration & Transport Contract（配置与通信故障默认阻断）**:
   - **Corrupted/missing config**: If `ATLAS_CONFIG_PATH` is unreadable, invalid JSON, or violates schema bounds, the gate enters `DEGRADED_FAIL_CLOSED` (`GET /health` returns HTTP `503`), refuses **every** order with `decision="ERROR"`, `outcome_type="SYSTEM_ERROR"`, `blocked_by=["CONFIG_INVALID_FAIL_CLOSED"]`, and **never** falls back to permissive defaults (even if `mode="shadow"` is requested).
   - **Client timeout / unreachable gate**: `AtlasGuardClient` defaults to `timeout=1.0s` and `fail_closed=True`, returning `allow=False`, `blocked_by=["GATE_UNREACHABLE_FAIL_CLOSED"]`. Callers may opt into `fail_closed=False` only explicitly.
4. **Tamper-Evident Audit Trail（可验证防篡改审计链）**: Every receipt written to `data/pre_trade_audit.jsonl` includes `account_id`, `strategy_id`, monotonic `audit.seq`, `audit.prev_sha256`, and `audit.entry_sha256`. Verify integrity offline or via HTTP anytime:
   ```bash
   python -m atlas_risk_guard.verify_audit data/pre_trade_audit.jsonl
   # or GET http://127.0.0.1:8899/api/v1/pre-trade-check/verify
   ```
5. **Read-Only API Key Discipline**: Never grant withdrawal or trading permissions to monitoring keys.
6. **Zero Telemetry & Official Domains Only**: Zero beacons, zero phone-home endpoints. Official domains:
   - GitHub: `https://github.com/cezzv0816-max/atlas-risk-cockpit`
   - Website & Demo: `https://atlasrisk.top/` (GitHub Pages mirror: `https://cezzv0816-max.github.io/atlas-risk-cockpit/`)

## Reporting a Vulnerability

- **Preferred Channel**: Open a **GitHub Private Security Advisory** (`Security` → `Advisories` → `Report a vulnerability`).
- **Response SLA**: Initial acknowledgement within **48 hours**; verified patches published in `CHANGELOG.md`.
