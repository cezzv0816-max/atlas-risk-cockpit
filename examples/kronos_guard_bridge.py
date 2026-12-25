"""AI Foundation Model (Kronos / LLM / ML) + Atlas Deterministic Pre-Trade Firewall Bridge.

Why pair a probabilistic K-line model (such as Tsinghua's shiyu-coder/Kronos) or an LLM
trading agent with Atlas Risk Guard?
  - Probabilistic models generate forecasts (raw signals), NOT hard execution safety.
  - Never guard a probabilistic model with another probabilistic model.
  - Atlas adds a sub-millisecond rule-eval, zero-dependency, deterministic Fail-Closed mechanical brake in front
    of order submission — blocking wide-stop hallucinations, oversized notional, unprotected
    existing positions, and counter-news entries, with fsynced SHA-256 hash-chained receipts.

Run this standalone demo (zero torch / zero external pip deps required):
    python examples/kronos_guard_bridge.py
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


def forecast_paths_to_order(
    symbol: str,
    last_close: float,
    forecast_highs: list[float],
    forecast_lows: list[float],
    forecast_closes: list[float],
    equity: float,
    target_notional: float,
    stop_buffer_pct: float = 0.002,
) -> dict[str, Any]:
    """Convert Kronos multi-step OHLC forecast paths into a concrete entry + structural stop.

    In production with Kronos (https://github.com/shiyu-coder/Kronos):
        pred_df = predictor.predict(df=x_df, x_timestamp=x_ts, y_timestamp=y_ts,
                                    pred_len=24, T=1.0, top_p=0.9, sample_count=10)
        order = forecast_paths_to_order(
            symbol="BTC/USDT:USDT",
            last_close=float(x_df["close"].iloc[-1]),
            forecast_highs=pred_df["high"].tolist(),
            forecast_lows=pred_df["low"].tolist(),
            forecast_closes=pred_df["close"].tolist(),
            equity=10000.0,
            target_notional=1500.0,
        )
    """
    end_close = float(forecast_closes[-1])
    side = "LONG" if end_close >= last_close else "SHORT"
    if side == "LONG":
        stop_price = round(min(forecast_lows) * (1.0 - stop_buffer_pct), 4)
    else:
        stop_price = round(max(forecast_highs) * (1.0 + stop_buffer_pct), 4)
    return {
        "account_id": "kronos-ai-desk",
        "strategy_id": "kronos-small-4h",
        "symbol": symbol,
        "side": side,
        "entry_price": round(last_close, 4),
        "stop_price": stop_price,
        "notional_usdt": round(target_notional, 2),
        "equity_usdt": round(equity, 2),
        "open_positions": [],
    }


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig.standalone_rules_only(
                mode="enforce",
                max_stop_distance_crypto_pct=8.0,
                max_stop_distance_equity_pct=6.0,
                max_loss_per_trade_pct=1.0,
            ),
        )

        # Case 1: Model forecasts a wild volatile swing -> implied stop is 10.2% wide (BLOCKED!)
        wild_order = forecast_paths_to_order(
            symbol="BTC/USDT:USDT",
            last_close=95000.0,
            forecast_highs=[96800.0, 98200.0, 99500.0],
            forecast_lows=[91000.0, 85500.0, 88200.0],
            forecast_closes=[96200.0, 97400.0, 98900.0],
            equity=10000.0,
            target_notional=2000.0,
        )
        v1 = gate.evaluate(wild_order)
        print("[1] Kronos wide-stop / high-volatility forecast:")
        print(f"    decision={v1['decision']} allow={v1['allow']} blocked_by={v1['blocked_by']} latency={v1['latency_ms']}ms")

        # Case 2: Tight, disciplined structure (2.8% stop, 0.42% projected account risk -> ALLOWED!)
        clean_order = forecast_paths_to_order(
            symbol="BTC/USDT:USDT",
            last_close=95000.0,
            forecast_highs=[95900.0, 96800.0, 97600.0],
            forecast_lows=[94200.0, 92600.0, 93800.0],
            forecast_closes=[95600.0, 96400.0, 97200.0],
            equity=10000.0,
            target_notional=1500.0,
        )
        v2 = gate.evaluate(clean_order)
        print("[2] Kronos disciplined structure forecast:")
        print(f"    decision={v2['decision']} allow={v2['allow']} blocked_by={v2['blocked_by']} latency={v2['latency_ms']}ms")

        # Case 3: Server-configured SHADOW onboarding gate (callers cannot downgrade enforce->shadow!)
        shadow_gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig.standalone_rules_only(
                mode="shadow",
                max_stop_distance_crypto_pct=8.0,
                max_stop_distance_equity_pct=6.0,
                max_loss_per_trade_pct=1.0,
            ),
        )
        v3 = shadow_gate.evaluate(wild_order)
        print("[3] Same wide-stop order in server-configured SHADOW onboarding mode:")
        print(f"    decision={v3['decision']} allow={v3['allow']} would_block={v3['would_block']} shadow_blocked_by={v3['shadow_blocked_by']}")

        chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
        print(f"[SHA-256 Audit Chain] ok={chain['ok']} checked={chain['checked']} head={str(chain.get('head_sha256') or '')[:16]}...")
        assert v1["allow"] is False and "FINAL_STOP_DISTANCE_INVALID" in v1["blocked_by"]
        assert v2["allow"] is True
        assert v3["allow"] is True and v3["would_block"] is True
        assert chain["ok"] is True and chain["checked"] == 3


if __name__ == "__main__":
    main()
