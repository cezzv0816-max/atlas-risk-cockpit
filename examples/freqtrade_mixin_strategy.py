#!/usr/bin/env python3
"""Drop-in Freqtrade `AtlasGuardMixin` & `@atlas_guard` decorator integration example.

Notice that `MyFreqtradeStrategy` defines its own `confirm_trade_entry` WITHOUT calling
`super()` — `AtlasGuardMixin.__init_subclass__` automatically wraps it so forgetting
`super()` can never silently bypass the Fail-Closed risk gate.
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from atlas_risk_guard import AtlasGuardMixin, atlas_guard


# --- 1) Freqtrade IStrategy Mixin pattern ---
# In real Freqtrade, inherit from `(AtlasGuardMixin, IStrategy)`.
class _DummyIStrategy:
    stoploss = -0.04  # 4.0% structural stop


class MyFreqtradeStrategy(AtlasGuardMixin, _DummyIStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_account_id = "ft-main"
    atlas_guard_mode = "shadow"  # Start in "shadow" to audit without blocking, then switch to "enforce"
    atlas_guard_timeout = 1.0
    atlas_guard_fail_closed = True

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs):
        # Your custom strategy logic here. No super() call needed!
        return True


# --- 2) One-line @atlas_guard decorator for AI-generated / CCXT bots ---
@atlas_guard(
    url="http://127.0.0.1:8899",
    account_id="ai-agent-01",
    strategy_id="ai_momentum_bot",
    mode="enforce",
    timeout=1.0,
    fail_closed=True,
)
def place_exchange_order(symbol: str, side: str, entry_price: float, stop_price: float,
                         notional_usdt: float, equity_usdt: float = 1000.0) -> dict:
    # Only executes if Atlas Pre-Trade Risk Gate returns allow=True
    return {"executed": True, "symbol": symbol, "side": side, "notional_usdt": notional_usdt}


if __name__ == "__main__":
    strat = MyFreqtradeStrategy()
    ok = strat.confirm_trade_entry(
        pair="BTC/USDT:USDT", order_type="limit", amount=0.002, rate=94200.0,
        time_in_force="GTC", current_time=None, entry_tag="demo", side="long",
    )
    print("Mixin confirm_trade_entry:", ok, "verdict:", getattr(strat, "last_atlas_verdict", {}).get("decision"))

    res = place_exchange_order(
        symbol="NBIS/USDT:USDT", side="SHORT", entry_price=84.88, stop_price=91.86,
        notional_usdt=120.0, equity_usdt=1000.0,
    )
    print("Decorator result:", res.get("executed"), res.get("atlas_verdict", {}).get("blocked_by"))
