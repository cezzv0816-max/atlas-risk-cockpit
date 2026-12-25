#!/usr/bin/env python3
"""Deterministic, Reproducible Ablation Study: Stop-Width Ceiling & Risk-% Gate.

Zero external dependencies (Python 3.10+ stdlib only). Runs in <100ms.
Reads an immutable 60-trade high-beta equity snapshot (`examples/ablation_snapshot_v1.json`)
verified by SHA-256 and runs the exact same trade stream twice:
  - Baseline (Gate OFF): all 60 strategy signals execute as emitted.
  - Guarded  (Gate ON):  every signal passes through `PreTradeRiskGate` (6.0% equity stop
                         ceiling + 1.0% max single-trade loss cap).

Outputs both `snapshot_sha256` and deterministic `result_sha256` so third parties can verify
exact bit-for-bit reproducibility across machines.

Note: Demonstrates *risk-profile impact* (tail-loss & drawdown compression) ONLY —
NOT a profitability or investment performance claim.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import pathlib
import random
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from atlas_risk_guard import GateConfig, PreTradeRiskGate

SNAPSHOT_PATH = pathlib.Path(__file__).resolve().parent / "ablation_snapshot_v1.json"


def _canonical_sha256(obj: object) -> str:
    blob = json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(blob).hexdigest()


def generate_dataset(n_trades: int = 60, seed: int = 20261222) -> list[dict]:
    rng = random.Random(seed)
    symbols = ["NVDA/USDT:USDT", "NBIS/USDT:USDT", "MU/USDT:USDT", "PLTR/USDT:USDT", "AMD/USDT:USDT", "AAPL/USDT:USDT"]
    trades = []
    for i in range(n_trades):
        sym = symbols[i % len(symbols)]
        side = "LONG" if rng.random() > 0.4 else "SHORT"
        entry = round(rng.uniform(60.0, 260.0), 2)
        is_wide_chase = (i % 5 == 1)
        stop_pct = round(rng.uniform(6.5, 11.5) if is_wide_chase else rng.uniform(1.8, 5.2), 2)
        stop = round(entry * (1.0 - stop_pct / 100.0) if side == "LONG" else entry * (1.0 + stop_pct / 100.0), 2)
        notional = round(rng.uniform(140.0, 280.0), 2)
        hit_stop = rng.random() < (0.75 if is_wide_chase else 0.52)
        if hit_stop:
            outcome_pct = -(stop_pct + rng.uniform(0.15, 0.55))
        else:
            outcome_pct = rng.uniform(stop_pct * 1.1, stop_pct * 2.1)
        trades.append({
            "idx": i + 1, "symbol": sym, "side": side,
            "entry_price": entry, "stop_price": stop, "stop_pct": stop_pct,
            "notional_usdt": notional, "outcome_pct": round(outcome_pct, 3),
        })
    return trades


def load_snapshot(path: pathlib.Path = SNAPSHOT_PATH) -> tuple[list[dict], str]:
    if path.is_file():
        payload = json.loads(path.read_text(encoding="utf-8"))
        trades = payload["trades"]
        snap_hash = _canonical_sha256(trades)
        expected = payload.get("trades_sha256")
        if expected and expected != snap_hash:
            raise RuntimeError(f"Snapshot integrity mismatch: expected {expected}, got {snap_hash}")
        return trades, snap_hash
    trades = generate_dataset(n_trades=60, seed=20261222)
    return trades, _canonical_sha256(trades)


def simulate(trades: list[dict], *, use_gate: bool, starting_equity: float = 1000.0) -> dict:
    equity = starting_equity
    peak = starting_equity
    max_dd_pct = 0.0
    worst_trade_pct = 0.0
    executed = 0
    blocked = 0
    blocked_reasons: dict[str, int] = {}

    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig(
                mode="enforce",
                max_stop_distance_equity_pct=6.0,
                max_loss_per_trade_pct=1.0,
                max_open_positions=5,
                max_sector_positions=2,
                max_total_leverage=3.0,
                fomc_blackout_enabled=False,
                earnings_guard_enabled=False,
                news_veto_enabled=False,
            ),
        )
        for t in trades:
            if use_gate:
                verdict = gate.evaluate({
                    "account_id": "ablation-sim",
                    "strategy_id": "equity-breakout",
                    "symbol": t["symbol"],
                    "side": t["side"],
                    "entry_price": t["entry_price"],
                    "stop_price": t["stop_price"],
                    "notional_usdt": t["notional_usdt"],
                    "equity_usdt": equity,
                })
                if not verdict["allow"]:
                    blocked += 1
                    for code in verdict["blocked_by"]:
                        blocked_reasons[code] = blocked_reasons.get(code, 0) + 1
                    continue

            executed += 1
            pnl_usdt = t["notional_usdt"] * (t["outcome_pct"] / 100.0)
            trade_pct_of_eq = (pnl_usdt / equity) * 100.0
            worst_trade_pct = min(worst_trade_pct, trade_pct_of_eq)
            equity += pnl_usdt
            peak = max(peak, equity)
            dd_pct = ((peak - equity) / peak) * 100.0 if peak > 0 else 0.0
            max_dd_pct = max(max_dd_pct, dd_pct)

    return {
        "executed": executed,
        "blocked": blocked,
        "blocked_reasons": dict(sorted(blocked_reasons.items())),
        "final_equity": round(equity, 2),
        "cum_return_pct": round((equity / starting_equity - 1.0) * 100.0, 2),
        "max_drawdown_pct": round(max_dd_pct, 2),
        "worst_single_trade_pct": round(worst_trade_pct, 2),
    }


def run_ablation(snapshot_path: pathlib.Path = SNAPSHOT_PATH) -> dict:
    trades, snap_hash = load_snapshot(snapshot_path)
    off = simulate(trades, use_gate=False)
    on = simulate(trades, use_gate=True)
    summary = {
        "schema": "atlas_ablation_v1",
        "snapshot_file": snapshot_path.name,
        "snapshot_trades": len(trades),
        "snapshot_sha256": snap_hash,
        "gate_off": off,
        "gate_on": on,
    }
    summary["result_sha256"] = _canonical_sha256(summary)
    return summary


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run deterministic Atlas Risk Guard stop-ceiling ablation study.")
    parser.add_argument("--json", action="store_true", help="Output deterministic JSON payload")
    parser.add_argument("--write-snapshot", action="store_true", help="Regenerate examples/ablation_snapshot_v1.json")
    args = parser.parse_args(argv)

    if args.write_snapshot:
        trades = generate_dataset(n_trades=60, seed=20261222)
        payload = {
            "schema": "atlas_ablation_snapshot_v1",
            "seed": 20261222,
            "description": "Fixed 60-trade synthetic high-beta equity dataset modeled on Post-Mortem #2 (NBIS wide stop).",
            "trades_sha256": _canonical_sha256(trades),
            "trades": trades,
        }
        SNAPSHOT_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")

    res = run_ablation()
    if args.json:
        print(json.dumps(res, indent=2))
        return 0

    off = res["gate_off"]
    on = res["gate_on"]
    print("Atlas Risk Guard v1.5 — Deterministic Stop-Ceiling & Risk-Cap Ablation (Fixed Snapshot)")
    print("=" * 88)
    print(f"{'Metric':<30} | {'Gate OFF (Unfiltered)':>24} | {'Gate ON (6% Stop / 1% Risk)':>26}")
    print("-" * 88)
    print(f"{'Trades Executed':<30} | {off['executed']:>24d} | {on['executed']:>26d}")
    print(f"{'Trades Blocked by Gate':<30} | {off['blocked']:>24d} | {on['blocked']:>26d}")
    print(f"{'Worst Single-Trade Loss (%)':<30} | {off['worst_single_trade_pct']:>23.2f}% | {on['worst_single_trade_pct']:>25.2f}%")
    print(f"{'Max Drawdown (%)':<30} | {-off['max_drawdown_pct']:>23.2f}% | {-on['max_drawdown_pct']:>25.2f}%")
    print(f"{'Ending Equity (from $1000)':<30} | {'$' + str(off['final_equity']):>24} | {'$' + str(on['final_equity']):>26}")
    print("-" * 88)
    print("Blocked reasons breakdown (Gate ON):", on["blocked_reasons"])
    print("Snapshot SHA-256 :", res["snapshot_sha256"])
    print("Result   SHA-256 :", res["result_sha256"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
