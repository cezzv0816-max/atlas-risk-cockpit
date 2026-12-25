"""VnPy (VeighNa CTP) Domestic Futures CTA + Atlas Local Pre-Trade Risk Firewall Bridge.

Designed for Chinese futures CTA / quantitative traders (SHFE / DCE / CZCE / CFFEX via CTP):
  - Pure in-process sub-millisecond rule evaluation (zero HTTP overhead, zero external pip deps).
  - Currency-agnostic: pass notional and equity in CNY (`notional_usdt` / `equity_usdt` are
    evaluated strictly as a unitless ratio `notional * stop_pct / equity`).
  - Demonstrates Layer-8 `entry_pause` (one-click pre-holiday / long-weekend entry pause
    that blocks new opening entries while keeping stop-loss / exit orders 100% live).

Run standalone demo (zero vnpy installation required):
    python examples/vnpy_cta_guard.py
"""
from __future__ import annotations

import pathlib
import sys
import tempfile

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from atlas_risk_guard import GateConfig, PreTradeRiskGate, verify_audit_chain, write_entry_pause


def guarded_cta_open(
    gate: PreTradeRiskGate,
    vt_symbol: str,
    side: str,
    volume: int,
    contract_multiplier: float,
    entry_price: float,
    stop_price: float,
    equity_cny: float,
) -> dict:
    """Drop-in pre-trade check before `self.buy(...)` / `self.short(...)` inside VnPy CtaTemplate."""
    notional_cny = abs(volume) * contract_multiplier * entry_price
    verdict = gate.evaluate({
        "account_id": "ctp-main-cny",
        "strategy_id": "vnpy-donchian-cta",
        "symbol": vt_symbol.split(".")[0],
        "side": side,
        "entry_price": entry_price,
        "stop_price": stop_price,
        "notional_usdt": round(notional_cny, 2),
        "equity_usdt": round(equity_cny, 2),
        "open_positions": [],
    })
    return {"allowed": verdict["allow"], "verdict": verdict}


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig.standalone_rules_only(
                mode="enforce",
                max_stop_distance_equity_pct=3.5,
                symbol_max_stop_pct={"RB2505": 2.5, "AU2506": 2.0, "IF2506": 2.0},
                custom_sectors={"RB2505": "ferrous", "AU2506": "metals", "IF2506": "cn_index"},
                max_loss_per_trade_pct=1.0,
            ),
        )

        # Case 1: Normal session SHFE Rebar (RB2505, 10 tons/lot) -> 1.8% stop, 0.72% risk (ALLOWED!)
        r1 = guarded_cta_open(
            gate=gate, vt_symbol="RB2505.SHFE", side="LONG", volume=6,
            contract_multiplier=10.0, entry_price=3350.0, stop_price=3290.0, equity_cny=500_000.0,
        )
        print("[1] VnPy CTP RB2505 normal session open:")
        print(f"    allowed={r1['allowed']} decision={r1['verdict']['decision']} latency={r1['verdict']['latency_ms']}ms")

        # Case 2: Pre-holiday one-click entry_pause ON -> blocks ALL new entries (exits stay untouched!)
        write_entry_pause(paused=True, reason="National Day holiday gap protection", hours=72, data_dir=td)
        r2 = guarded_cta_open(
            gate=gate, vt_symbol="RB2505.SHFE", side="LONG", volume=6,
            contract_multiplier=10.0, entry_price=3350.0, stop_price=3290.0, equity_cny=500_000.0,
        )
        print("[2] Same RB2505 entry after 1-click holiday entry_pause ON:")
        print(f"    allowed={r2['allowed']} blocked_by={r2['verdict']['blocked_by']}")

        chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
        print(f"[SHA-256 Audit Chain] ok={chain['ok']} checked={chain['checked']}")
        assert r1["allowed"] is True
        assert r2["allowed"] is False and "ENTRY_PAUSE_ACTIVE" in r2["verdict"]["blocked_by"]
        assert chain["ok"] is True and chain["checked"] == 2


if __name__ == "__main__":
    main()
