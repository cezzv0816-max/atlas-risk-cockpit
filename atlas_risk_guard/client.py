"""Zero-dependency HTTP client for Atlas Local Pre-Trade Risk Gate (v1.6).

Explicit Fail-Closed timeout & degradation contract:
  - Default timeout is 1.0s (configurable).
  - Supports Bearer token auth (`api_token` arg or `ATLAS_API_TOKEN` env var).
  - If the local risk gate is unreachable, rejects auth (401/403), times out, returns HTTP 5xx,
    or produces malformed JSON, `fail_closed=True` (default) returns `allow=False`,
    `decision="ERROR"`, `outcome_type="SYSTEM_ERROR"`, `blocked_by=["GATE_UNREACHABLE_FAIL_CLOSED"]`.
  - Callers may opt into `fail_closed=False` explicitly when running non-blocking shadow experiments.
"""
from __future__ import annotations

from datetime import datetime, timezone
import json
import os
from typing import Any
import urllib.error
import urllib.request


class RiskGateDenied(RuntimeError):
    """Raised by @atlas_guard(raise_on_deny=True) when a pre-trade check denies an order."""

    def __init__(self, verdict: dict[str, Any]):
        self.verdict = verdict
        codes = ", ".join(verdict.get("blocked_by") or [verdict.get("decision") or "DENY"])
        super().__init__(f"Atlas Risk Gate blocked order: {codes}")


class AtlasGuardClient:
    """Loopback client for Atlas Local Pre-Trade Risk Gate (stdlib only)."""

    def __init__(
        self,
        base_url: str | None = None,
        *,
        timeout: float = 1.0,
        fail_closed: bool = True,
        account_id: str = "default",
        strategy_id: str = "default",
        mode: str | None = None,
        api_token: str | None = None,
    ):
        url = base_url or os.environ.get("ATLAS_URL", "http://127.0.0.1:8899")
        self.base_url = url.rstrip("/")
        self.timeout = max(0.05, float(timeout))
        self.fail_closed = bool(fail_closed)
        self.account_id = account_id
        self.strategy_id = strategy_id
        self.mode = mode  # None -> server default; or "enforce" | "shadow"
        tok = api_token if api_token is not None else os.environ.get("ATLAS_API_TOKEN")
        self.api_token = tok.strip() if isinstance(tok, str) and tok.strip() else None

    def _headers(self, *, json_body: bool = False) -> dict[str, str]:
        hdrs = {"Accept": "application/json"}
        if json_body:
            hdrs["Content-Type"] = "application/json"
        if self.api_token:
            hdrs["Authorization"] = f"Bearer {self.api_token}"
        return hdrs

    def health(self) -> dict[str, Any]:
        """Probe GET /health before starting a trading loop."""
        req = urllib.request.Request(
            f"{self.base_url}/health",
            headers=self._headers(json_body=False),
            method="GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:
            return {
                "ok": False,
                "status": "UNREACHABLE",
                "error": f"{type(exc).__name__}: {exc}",
            }

    def _degraded_verdict(self, symbol: str, side: str, err: Exception) -> dict[str, Any]:
        now_iso = datetime.now(timezone.utc).isoformat()
        detail = f"{type(err).__name__}: {err}"
        if self.fail_closed:
            return {
                "schema": "atlas_pre_trade_check_v1",
                "checked_at": now_iso,
                "account_id": self.account_id,
                "strategy_id": self.strategy_id,
                "symbol": symbol,
                "side": side,
                "allow": False,
                "would_block": True,
                "decision": "ERROR",
                "outcome_type": "SYSTEM_ERROR",
                "fail_mode": "fail_closed",
                "blocked_by": ["GATE_UNREACHABLE_FAIL_CLOSED"],
                "shadow_blocked_by": [],
                "violations": [{
                    "policy": "SYSTEM_TRANSPORT",
                    "code": "GATE_UNREACHABLE_FAIL_CLOSED",
                    "reason": detail,
                    "details": {"base_url": self.base_url, "timeout_seconds": self.timeout},
                }],
                "checks": [],
            }
        return {
            "schema": "atlas_pre_trade_check_v1",
            "checked_at": now_iso,
            "account_id": self.account_id,
            "strategy_id": self.strategy_id,
            "symbol": symbol,
            "side": side,
            "allow": True,
            "would_block": False,
            "decision": "FAIL_OPEN_ALLOW",
            "outcome_type": "SYSTEM_ERROR",
            "fail_mode": "fail_open",
            "blocked_by": [],
            "shadow_blocked_by": ["GATE_UNREACHABLE_FAIL_OPEN"],
            "violations": [{
                "policy": "SYSTEM_TRANSPORT",
                "code": "GATE_UNREACHABLE_FAIL_OPEN",
                "reason": detail,
                "details": {"base_url": self.base_url, "timeout_seconds": self.timeout},
            }],
            "checks": [],
        }

    def check(
        self,
        *,
        symbol: str,
        side: str,
        entry_price: float,
        stop_price: float,
        notional_usdt: float | None = None,
        equity_usdt: float | None = None,
        quantity: float | None = None,
        min_notional: float | None = None,
        step_size: float | None = None,
        account_id: str | None = None,
        strategy_id: str | None = None,
        mode: str | None = None,
        open_positions: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "symbol": symbol,
            "side": side,
            "entry_price": entry_price,
            "stop_price": stop_price,
            "account_id": account_id or self.account_id,
            "strategy_id": strategy_id or self.strategy_id,
        }
        if notional_usdt is not None:
            payload["notional_usdt"] = notional_usdt
        if equity_usdt is not None:
            payload["equity_usdt"] = equity_usdt
        if quantity is not None:
            payload["quantity"] = quantity
        if min_notional is not None:
            payload["min_notional"] = min_notional
        if step_size is not None:
            payload["step_size"] = step_size
        eff_mode = mode or self.mode
        if eff_mode:
            payload["mode"] = eff_mode
        if open_positions is not None:
            payload["open_positions"] = open_positions

        req = urllib.request.Request(
            f"{self.base_url}/api/v1/pre-trade-check",
            data=json.dumps(payload).encode("utf-8"),
            headers=self._headers(json_body=True),
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                body = json.loads(resp.read().decode("utf-8"))
                if not isinstance(body, dict) or "allow" not in body:
                    raise ValueError("Malformed gate response: missing 'allow'")
                return body
        except urllib.error.HTTPError as exc:
            try:
                body = json.loads(exc.read().decode("utf-8"))
                if isinstance(body, dict) and "allow" in body:
                    return body
            except Exception:
                pass
            return self._degraded_verdict(symbol, side, exc)
        except Exception as exc:
            return self._degraded_verdict(symbol, side, exc)
