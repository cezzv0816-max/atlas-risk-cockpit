"""MetaTrader 5 (Forex / Gold CFD / Prop Firm FTMO & Topstep) + Atlas Risk Firewall Bridge.

Why Forex & Prop-Firm traders use Atlas Risk Guard:
  - Prop firm challenges (FTMO, Topstep, Apex, FundedNext) terminate accounts on a single
    oversized loss or news-spike breach.
  - Atlas enforces per-symbol tight stop ceilings (e.g., 0.60% on EURUSD, 1.80% on XAUUSD),
    a hard single-trade loss cap (e.g., 0.50% per trade), FOMC blackout windows, and
    unprotected-position blocking BEFORE `MetaTrader5.order_send(...)` is ever called.
  - Currency-agnostic: pass notional and equity in USD, EUR, or GBP (any matching currency).

Run standalone demo (zero MetaTrader5 installation required):
    python examples/mt5_forex_prop_guard.py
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


def guarded_mt5_order(
    gate: PreTradeRiskGate,
    symbol: str,
    side: str,
    lots: float,
    contract_size: float,
    entry_price: float,
    stop_price: float,
    account_equity_usd: float,
    open_positions: list[dict[str, Any]],
) -> dict[str, Any]:
    """Check MT5 order against Prop-Firm hard risk limits before calling `mt5.order_send()`.

    Example lot sizing:
      - EURUSD: 1.00 standard lot = 100,000 units -> notional = lots * 100_000 * entry_price
      - XAUUSD: 1.00 standard lot = 100 oz        -> notional = lots * 100 * entry_price
    """
    notional_usd = abs(lots) * contract_size * entry_price
    verdict = gate.evaluate({
        "account_id": "ftmo-100k-eval",
        "strategy_id": "london-breakout-mt5",
        "symbol": symbol,
        "side": side,
        "entry_price": entry_price,
        "stop_price": stop_price,
        "notional_usdt": round(notional_usd, 2),
        "equity_usdt": round(account_equity_usd, 2),
        "open_positions": open_positions,
    })
    if not verdict["allow"]:
        return {"sent": False, "verdict": verdict}

    # --- Replace stub with real MetaTrader5.order_send(request) ---
    # import MetaTrader5 as mt5
    # res = mt5.order_send({...})
    return {"sent": True, "symbol": symbol, "lots": lots, "verdict": verdict}


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        # Strict Prop-Firm configuration: 0.50% max single-trade risk, tight FX/Gold stop caps
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig.standalone_rules_only(
                mode="enforce",
                max_stop_distance_equity_pct=1.8,
                symbol_max_stop_pct={"EURUSD": 0.60, "GBPUSD": 0.70, "XAUUSD": 1.80},
                custom_sectors={"EURUSD": "fx_g10", "GBPUSD": "fx_g10", "XAUUSD": "metals"},
                max_loss_per_trade_pct=0.50,
                max_open_positions=3,
                max_total_leverage=10.0,
                fail_closed_on_unprotected=True,
            ),
        )

        # Case 1: Fat-finger 3.0 lots on EURUSD with 0.45% stop -> projected loss 1.46% > 0.50% prop limit (BLOCKED!)
        r1 = guarded_mt5_order(
            gate=gate,
            symbol="EURUSD",
            side="LONG",
            lots=3.0,
            contract_size=100_000.0,
            entry_price=1.0850,
            stop_price=1.0801,
            account_equity_usd=100_000.0,
            open_positions=[],
        )
        print("[1] Prop-Firm oversized EURUSD 3.0-lot fat-finger:")
        print(f"    sent={r1['sent']} blocked_by={r1['verdict']['blocked_by']}")

        # Case 2: Disciplined 0.80 lot on EURUSD -> 0.45% stop, 0.39% account risk (ALLOWED!)
        r2 = guarded_mt5_order(
            gate=gate,
            symbol="EURUSD",
            side="LONG",
            lots=0.80,
            contract_size=100_000.0,
            entry_price=1.0850,
            stop_price=1.0801,
            account_equity_usd=100_000.0,
            open_positions=[],
        )
        print("[2] Prop-Firm disciplined EURUSD 0.80-lot entry:")
        print(f"    sent={r2['sent']} decision={r2['verdict']['decision']} latency={r2['verdict']['latency_ms']}ms")

        # Case 3: XAUUSD Gold with missing stop-loss (Fail-Closed BLOCKED!)
        r3 = guarded_mt5_order(
            gate=gate,
            symbol="XAUUSD",
            side="LONG",
            lots=0.20,
            contract_size=100.0,
            entry_price=2680.0,
            stop_price=0.0,
            account_equity_usd=100_000.0,
            open_positions=[],
        )
        print("[3] XAUUSD missing stop-loss (Fail-Closed):")
        print(f"    sent={r3['sent']} blocked_by={r3['verdict']['blocked_by']}")

        chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
        print(f"[SHA-256 Audit Chain] ok={chain['ok']} checked={chain['checked']}")
        assert r1["sent"] is False and "TRADE_RISK_EXCEEDS_LIMIT" in r1["verdict"]["blocked_by"]
        assert r2["sent"] is True
        assert r3["sent"] is False and "STOP_PRICE_MISSING" in r3["verdict"]["blocked_by"]
        assert chain["ok"] is True and chain["checked"] == 3


if __name__ == "__main__":
    main()
