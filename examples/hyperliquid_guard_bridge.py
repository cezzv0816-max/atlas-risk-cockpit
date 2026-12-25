"""Hyperliquid Self-Custody Perpetuals + Atlas Local Pre-Trade Risk Firewall Bridge.

Ideal for EU / UK / Global crypto quant traders running on-chain perpetual futures via
`hyperliquid-python-sdk` (USDC-margined, zero CEX / zero Binance dependency).
Atlas runs 100% locally in-process (or on 127.0.0.1:8899) and NEVER touches your wallet
private key or API agent signer.

Run standalone demo (zero hyperliquid SDK required):
    python examples/hyperliquid_guard_bridge.py
"""
from __future__ import annotations

import pathlib
import sys
import tempfile
from typing import Any

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from atlas_risk_guard import GateConfig, PreTradeRiskGate, verify_audit_chain


def guarded_hyperliquid_order(
    gate: PreTradeRiskGate,
    coin: str,
    is_buy: bool,
    size_coins: float,
    entry_px: float,
    stop_px: float,
    account_equity_usdc: float,
    open_positions: list[dict[str, Any]],
    mode: str = "enforce",
) -> dict[str, Any]:
    """Validate a Hyperliquid perp order before calling `exchange.order(...)`.

    Note on quote currency: `notional_usdt` and `equity_usdt` are unitless ratio inputs
    (USDC, USD, EUR, USDT all work identically when expressed in the same account currency).
    """
    notional_usdc = abs(size_coins) * entry_px
    verdict = gate.evaluate({
        "account_id": "hl-eu-main",
        "strategy_id": "hl-perp-breakout",
        "mode": mode,
        "symbol": f"{coin.upper()}/USDC:USDC",
        "side": "LONG" if is_buy else "SHORT",
        "entry_price": entry_px,
        "stop_price": stop_px,
        "notional_usdt": round(notional_usdc, 2),
        "equity_usdt": round(account_equity_usdc, 2),
        "open_positions": open_positions,
    })
    if not verdict["allow"]:
        return {"submitted": False, "verdict": verdict}

    # --- Replace this stub with your real `hyperliquid.exchange.Exchange` call ---
    # res = exchange.order(coin, is_buy, size_coins, entry_px, {"limit": {"tif": "Ioc"}})
    return {
        "submitted": True,
        "venue": "hyperliquid-perp",
        "coin": coin,
        "side": "LONG" if is_buy else "SHORT",
        "notional_usdc": round(notional_usdc, 2),
        "verdict": verdict,
    }


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig.standalone_rules_only(
                mode="enforce",
                max_stop_distance_crypto_pct=6.5,
                max_loss_per_trade_pct=1.0,
                max_total_leverage=3.0,
                fail_closed_on_unprotected=True,
            ),
        )

        # Case 1: Existing ETH perp on Hyperliquid lost its trigger stop -> Fail-Closed BLOCKS new SOL entry!
        r1 = guarded_hyperliquid_order(
            gate=gate,
            coin="SOL",
            is_buy=True,
            size_coins=12.0,
            entry_px=195.0,
            stop_px=188.0,
            account_equity_usdc=10000.0,
            open_positions=[{"symbol": "ETH", "notional_usdt": 2000.0, "exchange_stop_price": None}],
        )
        print("[1] Hyperliquid unprotected open ETH position (Fail-Closed):")
        print(f"    submitted={r1['submitted']} blocked_by={r1['verdict']['blocked_by']}")

        # Case 2: Existing ETH stop verified + clean SOL entry (3.59% stop, 0.84% account risk -> ALLOW)
        r2 = guarded_hyperliquid_order(
            gate=gate,
            coin="SOL",
            is_buy=True,
            size_coins=12.0,
            entry_px=195.0,
            stop_px=188.0,
            account_equity_usdc=10000.0,
            open_positions=[{"symbol": "ETH", "notional_usdt": 2000.0, "exchange_stop_price": 3180.0}],
        )
        print("[2] Hyperliquid all open stops verified + clean SOL entry:")
        print(f"    submitted={r2['submitted']} decision={r2['verdict']['decision']} latency={r2['verdict']['latency_ms']}ms")

        chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
        print(f"[SHA-256 Audit Chain] ok={chain['ok']} checked={chain['checked']}")
        assert r1["submitted"] is False and "EXISTING_POSITION_UNPROTECTED" in r1["verdict"]["blocked_by"]
        assert r2["submitted"] is True
        assert chain["ok"] is True and chain["checked"] == 2


if __name__ == "__main__":
    main()
