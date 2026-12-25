"""Interactive Brokers (IBKR / ib_async) & Alpaca Equities / CME Futures + Atlas Risk Firewall Bridge.

Works with US/EU regulated brokers (Interactive Brokers Ireland MiCA-licensed accounts,
IBKR TWS / Gateway via `ib_async`, Alpaca `alpaca-py`, Tradovate CME futures).
Enforces stop ceilings, 1% single-trade risk budget, ±24h US earnings blackouts, FOMC
windows, and holiday/thin-market `entry_pause` locally before submitting bracket orders.

Run standalone demo (zero ib_async / alpaca-py required):
    python examples/ibkr_futures_guard.py
"""
from __future__ import annotations

import pathlib
import sys
import tempfile
from datetime import datetime, timedelta, timezone

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from atlas_risk_guard import GateConfig, PreTradeRiskGate, verify_audit_chain


def guarded_ibkr_bracket(
    gate: PreTradeRiskGate,
    symbol: str,
    side: str,
    qty: float,
    multiplier: float,
    entry_price: float,
    stop_price: float,
    account_net_liq_usd: float,
) -> dict:
    """Validate an IBKR equity (multiplier=1) or CME futures (e.g. MNQ multiplier=2, MES multiplier=5) bracket."""
    notional_usd = abs(qty) * multiplier * entry_price
    verdict = gate.evaluate({
        "account_id": "ibkr-eu-reg",
        "strategy_id": "cme-us-momentum",
        "symbol": symbol,
        "side": side,
        "entry_price": entry_price,
        "stop_price": stop_price,
        "notional_usdt": round(notional_usd, 2),
        "equity_usdt": round(account_net_liq_usd, 2),
        "open_positions": [],
    })
    if not verdict["allow"]:
        return {"placed": False, "verdict": verdict}

    # --- Replace stub with real ib_async / alpaca-py bracket submission ---
    # bracket = ib.bracketOrder('BUY' if side == 'LONG' else 'SELL', qty, entry_price, tp_price, stop_price)
    # for o in bracket: ib.placeOrder(contract, o)
    return {"placed": True, "symbol": symbol, "notional_usd": round(notional_usd, 2), "verdict": verdict}


def main() -> None:
    now = datetime.now(timezone.utc)
    # Inject a simulated live broker + calendar snapshot (NVDA earnings release 12h away)
    context_provider = lambda: (
        {
            "captured_at": now.isoformat(),
            "operator_summary": {
                "position_exposure": {"rows": []},
                "account_balance": {"equity": 50_000.0},
            },
            "catalyst_veto": {"active": {}},
        },
        {
            "checked_at": now.isoformat(),
            "events": [],
            "calendar": [
                {
                    "symbol": "NVDA",
                    "event_type": "earnings_release_schedule",
                    "scheduled_at": (now + timedelta(hours=12)).isoformat(),
                }
            ],
        },
    )

    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig(
                mode="enforce",
                max_stop_distance_equity_pct=6.0,
                symbol_max_stop_pct={"MNQ": 2.0, "MES": 1.8},
                custom_sectors={"MNQ": "us_index_futures", "MES": "us_index_futures"},
                max_loss_per_trade_pct=1.0,
                earnings_guard_enabled=True,
                fomc_blackout_enabled=True,
                news_veto_enabled=True,
            ),
            context_provider=context_provider,
        )

        # Case 1: NVDA equity order 12h before earnings -> BLOCKED by ±24h Earnings Guard!
        r1 = guarded_ibkr_bracket(
            gate=gate, symbol="NVDA.O", side="LONG", qty=40, multiplier=1.0,
            entry_price=140.0, stop_price=135.0, account_net_liq_usd=50_000.0,
        )
        print("[1] IBKR NVDA entry 12h before earnings:")
        print(f"    placed={r1['placed']} blocked_by={r1['verdict']['blocked_by']}")

        # Case 2: CME Micro Nasdaq (MNQ, $2/pt) clean 1.0% stop -> 0.84% account risk -> ALLOWED!
        r2 = guarded_ibkr_bracket(
            gate=gate, symbol="MNQ", side="LONG", qty=1, multiplier=2.0,
            entry_price=21000.0, stop_price=20790.0, account_net_liq_usd=50_000.0,
        )
        print("[2] CME MNQ futures bracket (1.0% stop, 0.84% account risk):")
        print(f"    placed={r2['placed']} decision={r2['verdict']['decision']} latency={r2['verdict']['latency_ms']}ms")

        chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
        print(f"[SHA-256 Audit Chain] ok={chain['ok']} checked={chain['checked']}")
        assert r1["placed"] is False and "EARNINGS_WINDOW_24H_PROTECTION" in r1["verdict"]["blocked_by"]
        assert r2["placed"] is True
        assert chain["ok"] is True and chain["checked"] == 2


if __name__ == "__main__":
    main()
