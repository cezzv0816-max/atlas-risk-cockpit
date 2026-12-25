# Security Policy | 安全策略与威胁边界

## Supported Versions | 支持版本

| Version | Supported | Security Updates |
| --- | :---: | --- |
| `1.6.x` (Active) | ✅ | Actively maintained (48h response SLA) — strict Fail-Closed defaults + authenticated production server |
| `1.5.x` | ⚠️ | Upgrade to `1.6.0+` (fixes Fail-Open missing-input/context paths & adds local HTTP security boundary) |
| `< 1.5` | ❌ | End of life — upgrade to `1.6.x` |

## Security Architecture & Failure Boundaries | 安全架构与失效边界

1. **Zero Cloud Custody（零云端托管）**: Runs 100% locally on Python 3.10+ stdlib (`dependencies = []`). No positions, trade logs, or credentials ever leave your machine.
2. **Production Gateway vs. Demo Server Separation（生产网关与演示端严格隔离）**:
   - **Production (`atlas-gate-server` / `python -m atlas_risk_guard.server`)**: Zero synthetic positions, zero fake equity, zero fake news/VETO. Requires live snapshots via `--context-file` (or explicit opt-in `--standalone-rules-only`).
   - **Interactive Demo (`adapter/demo_server.py`)**: Synthetic preview data ONLY — **NEVER connect live trading bots to `demo_server.py`**.
3. **Local HTTP Security Boundary (`v1.6.0`+)（本地 HTTP 安全边界）**:
   - **Loopback-only by default**: `atlas-gate-server` binds strictly to `127.0.0.1:8899` and **refuses to start** on non-loopback hosts (`0.0.0.0`, etc.) unless **both** `ATLAS_ALLOW_NON_LOOPBACK=1` and `ATLAS_API_TOKEN` are set.
   - **Bearer Token Auth**: Setting `ATLAS_API_TOKEN` enforces constant-time `Authorization: Bearer <token>` on all `/api/*` and `/metrics` endpoints (unauthenticated `/health` returns minimal liveness only).
   - **Browser CSRF & DNS-Rebinding Protection**: All JSON `POST` endpoints enforce strict `Content-Type: application/json` (`415 Unsupported Media Type` on `text/plain` / form payloads), reject cross-origin `Origin` headers (`403 Forbidden`), and enforce loopback `Host` allowlisting (`403 Forbidden`).
   - **CLI-Only Production `entry_pause`**: On `atlas-gate-server`, `POST /api/v1/entry-pause` is **disabled (`403`) by default** — use the atomic local CLI `atlas-entry-pause on/off` instead (opt-in HTTP mutation requires BOTH `ATLAS_ALLOW_HTTP_ENTRY_PAUSE=1` and `ATLAS_API_TOKEN`).
   - **Media Upload Magic-Byte Validation**: `adapter/demo_server.py` validates file magic bytes (`PNG`/`JPEG`/`WEBP`/`MP4`/`WEBM`) on `/api/settings/wallpaper/upload`, rejecting spoofed extensions with `400`.
4. **Strict Fail-Closed Enforcement & Anti-Spoofing（严格 Fail-Closed 与防调用方绕过）**:
   - **Anti-downgrade**: `allow_request_mode_override=False` by default — callers cannot downgrade an `enforce` server by sending `"mode": "shadow"`.
   - **Authoritative account state**: `trust_request_positions=False` and `trust_request_equity=False` by default when a `context_provider` / `--context-file` is attached — callers cannot spoof empty `open_positions` or inflate `equity_usdt`.
   - **Missing/stale inputs fail closed**: Missing `notional_usdt`, `equity_usdt`, `open_positions`, or missing/stale (`> 600s`) calendar/news feeds **DENY** by default instead of skipping.
   - **Corrupted config or `entry_pause.json`**: Fails closed (`SYSTEM_ERROR`, HTTP `503`) on every order, even in `shadow` mode.
   - **Client timeout / unreachable gate**: `AtlasGuardClient` defaults to `timeout=1.0s` and `fail_closed=True`, returning `allow=False`, `blocked_by=["GATE_UNREACHABLE_FAIL_CLOSED"]`.
5. **Audit Chain Integrity & Honest Threat Model（审计链与真实威胁模型）**:
   - Written via cross-process OS file lock (`msvcrt` / `fcntl`) + `O_APPEND` + `os.fsync()`. Each record carries `config_sha256`, monotonic `audit.seq`, `audit.prev_sha256`, and `audit.entry_sha256`.
   - `verify_audit_chain()` rejects head truncation (`first_seq != 1`) by default (`--allow-truncated-head` only for explicitly rotated archives).
   - **Threat model**: Without a secret key (`LOCAL_HASH_CHAIN_ONLY`), the SHA-256 chain detects accidental edits, corruption, and head truncation, **not** a local attacker with file write access who recomputes the whole log. For tamper-resistance against local tampering, set an out-of-band `ATLAS_AUDIT_HMAC_KEY` (`HMAC_SHA256_AUTHENTICATED`) and ship/anchor audit hashes off-host.
6. **Zero Telemetry & Official Domains Only**: Zero beacons, zero phone-home endpoints. Official domains:
   - GitHub: `https://github.com/cezzv0816-max/atlas-risk-cockpit`
   - Website & Demo: `https://atlasrisk.top/` (GitHub Pages mirror: `https://cezzv0816-max.github.io/atlas-risk-cockpit/`)

## Reporting a Vulnerability

- **Preferred Channel**: Open a **GitHub Private Security Advisory** (`Security` → `Advisories` → `Report a vulnerability`).
- **Response SLA**: Initial acknowledgement within **48 hours**; verified patches published in `CHANGELOG.md`.
