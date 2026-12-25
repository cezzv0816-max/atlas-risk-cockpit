#!/usr/bin/env python3
"""Minimal v1.6 client example: probe /health and query Atlas Pre-Trade Risk Gate.

Zero third-party dependencies (Python 3.10+ stdlib only).
Demonstrates:
  1. Startup /health availability probe before trading.
  2. Explicit 1.0s timeout + Fail-Closed degradation contract.
  3. Tenant/strategy tagging (`account_id`, `strategy_id`).
  4. `enforce` vs `shadow` (advisory) mode comparison.
  5. Broker- and currency-agnostic order checks (see `kronos_guard_bridge.py`, `hyperliquid_guard_bridge.py`, `mt5_forex_prop_guard.py`, `ibkr_futures_guard.py`, `vnpy_cta_guard.py`).
"""
import json
import os
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from atlas_risk_guard import AtlasGuardClient


def main() -> None:
    client = AtlasGuardClient(
        base_url=os.environ.get("ATLAS_URL", "http://127.0.0.1:8899"),
        timeout=1.0,
        fail_closed=True,
        account_id=os.environ.get("ATLAS_ACCOUNT_ID", "main-usdm"),
        strategy_id="demo-breakout-v1",
    )

    health = client.health()
    print("=== 1. /health PROBE ===")
    print(json.dumps(health, ensure_ascii=False, indent=2))
    if not health.get("ok"):
        print("Gate not healthy — refusing to trade (Fail-Closed).")
        return

    print("\n=== 2. ENFORCE MODE — WIDE-STOP CHASE REJECTION (NBIS 8.22% > 6.0%) ===")
    denied = client.check(
        symbol="NBIS/USDT:USDT",
        side="SHORT",
        entry_price=84.88,
        stop_price=91.86,
        notional_usdt=120.0,
        equity_usdt=1000.0,
        mode="enforce",
    )
    print(json.dumps(denied, ensure_ascii=False, indent=2))

    print("\n=== 3. SHADOW MODE — ADVISORY LOGGING WITHOUT BLOCKING ===")
    shadow = client.check(
        symbol="NBIS/USDT:USDT",
        side="SHORT",
        entry_price=84.88,
        stop_price=91.86,
        notional_usdt=120.0,
        equity_usdt=1000.0,
        mode="shadow",
    )
    print(f"allow={shadow['allow']} would_block={shadow['would_block']} "
          f"decision={shadow['decision']} shadow_blocked_by={shadow['shadow_blocked_by']}")

    print("\n=== 4. ENFORCE MODE — COMPLIANT BTC ENTRY ===")
    allowed = client.check(
        symbol="BTC/USDT:USDT",
        side="LONG",
        entry_price=94200.0,
        stop_price=90500.0,
        notional_usdt=200.0,
        equity_usdt=1000.0,
        mode="enforce",
    )
    print(f"allow={allowed['allow']} decision={allowed['decision']} "
          f"seq={allowed['audit']['seq']} latency_ms={allowed['latency_ms']}")


if __name__ == "__main__":
    main()
