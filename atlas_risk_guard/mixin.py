"""Defensive strategy integration hooks: Freqtrade `AtlasGuardMixin` & `@atlas_guard` decorator.

Key defensive design:
  - `AtlasGuardMixin.__init_subclass__` automatically wraps any subclass's `confirm_trade_entry`
    callback WITHOUT requiring the strategy author to remember `super().confirm_trade_entry(...)`.
  - In v1.6 strict Fail-Closed mode, if `wallets` equity or server-side account context is
    unavailable, the gate DENIES (`RISK_INPUT_MISSING_FAIL_CLOSED`) instead of silently skipping.
"""
from __future__ import annotations

import functools
import inspect
import logging
from typing import Any, Callable

from .client import AtlasGuardClient, RiskGateDenied

_LOG = logging.getLogger(__name__)


class AtlasGuardMixin:
    """Drop-in Mixin for Freqtrade `IStrategy` subclasses (zero Freqtrade import required).

    Usage:
        class MyStrategy(AtlasGuardMixin, IStrategy):
            atlas_guard_url = "http://127.0.0.1:8899"
            atlas_guard_api_token = os.environ.get("ATLAS_API_TOKEN")
            atlas_guard_account_id = "main-usdm"

            def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                                    current_time, entry_tag, side, **kwargs):
                # No need to call super()! AtlasGuardMixin enforces the gate automatically.
                return True
    """

    atlas_guard_url: str = "http://127.0.0.1:8899"
    atlas_guard_timeout: float = 1.0
    atlas_guard_fail_closed: bool = True
    atlas_guard_account_id: str = "default"
    atlas_guard_strategy_id: str | None = None
    atlas_guard_mode: str | None = None  # None -> server default; ignored unless server allows override
    atlas_guard_api_token: str | None = None

    def __init_subclass__(cls, **kwargs: Any) -> None:
        super().__init_subclass__(**kwargs)
        # Wrap subclass-defined confirm_trade_entry unconditionally so forgetting super() cannot bypass the gate.
        user_fn = cls.__dict__.get("confirm_trade_entry")
        if user_fn is not None and not getattr(user_fn, "_atlas_guard_wrapped", False):
            @functools.wraps(user_fn)
            def _guarded_confirm(
                self,
                pair: str,
                order_type: str,
                amount: float,
                rate: float,
                time_in_force: str,
                current_time: Any,
                entry_tag: str | None,
                side: str,
                **kw: Any,
            ) -> bool:
                if not self._atlas_enforce_entry_gate(pair=pair, amount=amount, rate=rate, side=side):
                    return False
                return bool(
                    user_fn(self, pair, order_type, amount, rate, time_in_force, current_time, entry_tag, side, **kw)
                )

            _guarded_confirm._atlas_guard_wrapped = True  # type: ignore[attr-defined]
            cls.confirm_trade_entry = _guarded_confirm  # type: ignore[assignment]

    def _atlas_client(self) -> AtlasGuardClient:
        client = getattr(self, "_atlas_guard_client_instance", None)
        if client is None:
            client = AtlasGuardClient(
                base_url=self.atlas_guard_url,
                timeout=self.atlas_guard_timeout,
                fail_closed=self.atlas_guard_fail_closed,
                account_id=self.atlas_guard_account_id,
                strategy_id=self.atlas_guard_strategy_id or self.__class__.__name__,
                mode=self.atlas_guard_mode,
                api_token=self.atlas_guard_api_token,
            )
            self._atlas_guard_client_instance = client
        return client

    def atlas_resolve_stop_price(self, pair: str, side: str, rate: float) -> float:
        """Derive structural stop price from strategy stoploss (override for custom ATR stops)."""
        sl = getattr(self, "stoploss", None)
        if sl is None:
            return 0.0
        sl_ratio = abs(float(sl))
        is_short = str(side or "").strip().lower() in ("short", "sell")
        return rate * (1.0 + sl_ratio) if is_short else rate * (1.0 - sl_ratio)

    def _atlas_resolve_equity(self) -> float | None:
        wallets = getattr(self, "wallets", None)
        if wallets is not None and hasattr(wallets, "get_total_stake_amount"):
            try:
                val = float(wallets.get_total_stake_amount())
                if val > 0:
                    return val
            except Exception:
                return None
        return None

    def atlas_resolve_open_positions(self) -> list[dict[str, Any]] | None:
        """Optional override to supply live open positions when calling a standalone gate without context_provider."""
        return None

    def _atlas_enforce_entry_gate(self, *, pair: str, amount: float, rate: float, side: str) -> bool:
        norm_side = "SHORT" if str(side or "").strip().lower() in ("short", "sell") else "LONG"
        stop_price = self.atlas_resolve_stop_price(pair, norm_side, float(rate))
        notional = abs(float(amount) * float(rate))
        equity = self._atlas_resolve_equity()
        open_positions = self.atlas_resolve_open_positions()
        verdict = self._atlas_client().check(
            symbol=pair,
            side=norm_side,
            entry_price=float(rate),
            stop_price=float(stop_price),
            notional_usdt=notional,
            equity_usdt=equity,
            open_positions=open_positions,
        )
        self.last_atlas_verdict = verdict
        if not verdict.get("allow", False):
            _LOG.warning(
                "ATLAS_GUARD_DENY pair=%s side=%s decision=%s blocked_by=%s",
                pair, norm_side, verdict.get("decision"), verdict.get("blocked_by"),
            )
            return False
        if verdict.get("would_block"):
            _LOG.info(
                "ATLAS_GUARD_SHADOW_WOULD_BLOCK pair=%s side=%s shadow_blocked_by=%s",
                pair, norm_side, verdict.get("shadow_blocked_by"),
            )
        return True

    def confirm_trade_entry(
        self,
        pair: str,
        order_type: str,
        amount: float,
        rate: float,
        time_in_force: str,
        current_time: Any,
        entry_tag: str | None,
        side: str,
        **kwargs: Any,
    ) -> bool:
        """Default hook when subclass does not define its own `confirm_trade_entry`."""
        return self._atlas_enforce_entry_gate(pair=pair, amount=amount, rate=rate, side=side)


def atlas_guard(
    url: str = "http://127.0.0.1:8899",
    *,
    timeout: float = 1.0,
    fail_closed: bool = True,
    account_id: str = "default",
    strategy_id: str | None = None,
    mode: str | None = None,
    api_token: str | None = None,
    raise_on_deny: bool = False,
) -> Callable[[Callable[..., Any]], Callable[..., Any]]:
    """One-line decorator for AI-generated or CCXT trading functions.

    Reads `symbol` (or `pair`), `side`, `entry_price` (or `price`), `stop_price`,
    `notional_usdt`, `equity_usdt`, `quantity`, `min_notional`, `step_size`, and
    `open_positions` from the decorated function's bound arguments and enforces
    the Atlas Pre-Trade Risk Gate before running it.
    """
    def _decorator(fn: Callable[..., Any]) -> Callable[..., Any]:
        sig = inspect.signature(fn)
        client = AtlasGuardClient(
            base_url=url,
            timeout=timeout,
            fail_closed=fail_closed,
            account_id=account_id,
            strategy_id=strategy_id or fn.__name__,
            mode=mode,
            api_token=api_token,
        )

        @functools.wraps(fn)
        def _wrapper(*args: Any, **kwargs: Any) -> Any:
            bound = sig.bind_partial(*args, **kwargs)
            bound.apply_defaults()
            params = bound.arguments
            symbol = params.get("symbol") or params.get("pair") or ""
            side = params.get("side") or params.get("direction") or ""
            entry = params.get("entry_price")
            if entry is None:
                entry = params.get("price")
            stop = params.get("stop_price")
            notional = params.get("notional_usdt")
            equity = params.get("equity_usdt")
            qty = params.get("quantity")
            min_not = params.get("min_notional")
            step_sz = params.get("step_size")
            open_pos = params.get("open_positions")

            verdict = client.check(
                symbol=str(symbol),
                side=str(side),
                entry_price=float(entry) if entry is not None else 0.0,
                stop_price=float(stop) if stop is not None else 0.0,
                notional_usdt=float(notional) if notional is not None else None,
                equity_usdt=float(equity) if equity is not None else None,
                quantity=float(qty) if qty is not None else None,
                min_notional=float(min_not) if min_not is not None else None,
                step_size=float(step_sz) if step_sz is not None else None,
                open_positions=open_pos if isinstance(open_pos, list) else None,
            )
            if not verdict.get("allow", False):
                if raise_on_deny:
                    raise RiskGateDenied(verdict)
                return {"executed": False, "atlas_verdict": verdict}
            return fn(*args, **kwargs)

        _wrapper.atlas_client = client  # type: ignore[attr-defined]
        return _wrapper

    return _decorator
