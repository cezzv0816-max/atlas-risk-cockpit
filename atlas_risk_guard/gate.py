"""Atlas Risk Guard — Strategy-Agnostic Strict Fail-Closed Local Pre-Trade Risk Gate (v1.6).

Zero order execution, zero strategy logic, zero third-party dependencies (Python 3.10+ stdlib only).

v1.6 Security Hardening Highlights:
  - Strict Fail-Closed defaults across all 8 layers:
      * Missing/non-positive `notional_usdt` or `equity_usdt` DENIES (no silent SKIPPED_NO_NOTIONAL).
      * Missing or stale macro/earnings/news context DENIES when those guards are enabled.
      * Exact `max_loss_per_trade_pct` enforcement (removed hidden 5% tolerance).
      * Real `min_notional` & `step_size` round-up recomputation for risk-% and total leverage.
      * `allow_request_mode_override=False` by default (callers cannot downgrade `enforce` -> `shadow`).
      * `trust_request_positions=False` & `trust_request_equity=False` by default when a server
        `context_provider` is attached (callers cannot spoof positions or inflate equity).
      * Add-on orders respect position & sector caps by default (`allow_addon_bypass_caps=False`),
        `sector == "other"` is capped (`max_other_sector_positions`), and `custom_sectors` is configurable.
  - Append-only (`O_APPEND` + `fsync`) cross-process locked JSONL audit log with `config_sha256`,
    optional `HMAC-SHA256` authentication (`ATLAS_AUDIT_HMAC_KEY`), and strict genesis head verification.
  - Explicit separation of BUSINESS_REJECT vs SYSTEM_ERROR + high-resolution `perf_counter` timing.
  - Zero-dependency Prometheus `/metrics` exposition.
"""
from __future__ import annotations

import contextlib
from dataclasses import dataclass, field
from datetime import datetime, timezone
import hashlib
import hmac
import json
import math
import os
import pathlib
import re
import secrets
import threading
import time
from typing import Any, Callable, Iterator

if os.name == "nt":
    import msvcrt
else:
    import fcntl

from ._version import __version__
from .entry_pause import (
    REASON_ENTRY_PAUSE_ACTIVE,
    REASON_ENTRY_PAUSE_INVALID,
    default_entry_pause_path,
    read_entry_pause,
)

SCHEMA_VERSION = "atlas_pre_trade_check_v1"
RULE_VERSION = "atlas-pretrade-v1.6"
GENESIS_HASH = "0" * 64
VALID_MODES = frozenset(("enforce", "shadow"))
LATENCY_BUCKETS = (0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 1.0)
_FLOAT_EPS = 1e-9

CRYPTO_SYMS = {
    "BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "AVAX", "LINK", "SUI",
    "ADA", "LTC", "ARB", "OP", "NEAR", "TON",
}
METAL_SYMS = {"XAU", "XAG", "PAXG", "GOLD", "SILVER"}
ENERGY_SYMS = {"BZ", "CL", "WTI", "BRENT", "NATGAS", "USO"}
SEMI_SYMS = {"NVDA", "AMD", "AVGO", "INTC", "MU", "MRVL", "TSM", "ARM", "QCOM", "SNDK", "SKHY"}
MEGACAP_SYMS = {"AAPL", "AMZN", "GOOGL", "GOOG", "META", "MSFT", "TSLA", "NFLX", "ORCL"}
AI_SOFT_SYMS = {"PLTR", "MSTR", "NBIS", "CRWV", "ANT", "OPENAI", "COIN", "TEM", "SNOW", "MINIMAX"}
MACRO_KEYWORDS = ("FOMC", "CPI", "NONFARM", "NFP", "FED", "POWELL", "PCE", "BOJ", "ECB", "利率决议", "非农", "通胀")


def normalize_symbol(raw: Any) -> str:
    s = str(raw or "").strip().upper()
    if not s:
        return ""
    s = s.split("/")[0].split(":")[0]
    s = re.sub(r"USDT$", "", s)
    s = re.sub(r"\.(O|N|OQ|NY|US|HK|KS|SS|SZ)$", "", s)
    return s


def sanitize_tenant_id(raw: Any, default: str = "default") -> str:
    s = re.sub(r"[^A-Za-z0-9._-]", "", str(raw or "").strip())
    return s[:48] if s else default


def sector_of(sym: Any, custom_sectors: dict[str, str] | None = None) -> str:
    """Resolve asset sector bucket (configurable `custom_sectors` overrides static defaults)."""
    s = normalize_symbol(sym)
    if custom_sectors and s:
        override = custom_sectors.get(s)
        if override:
            return str(override).strip().lower()
    if s in CRYPTO_SYMS:
        return "crypto"
    if s in METAL_SYMS:
        return "metals"
    if s in ENERGY_SYMS:
        return "energy"
    if s in SEMI_SYMS:
        return "semis"
    if s in MEGACAP_SYMS:
        return "megacap"
    if s in AI_SOFT_SYMS:
        return "ai_software"
    return "other"


def _parse_iso(raw: Any) -> datetime | None:
    if not raw:
        return None
    txt = str(raw).strip()
    if not txt or txt.lower() == "null":
        return None
    try:
        dt = datetime.fromisoformat(txt.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        return None


def _timestamp_age_seconds(raw: Any, now: datetime, *, max_future_skew_s: float = 60.0) -> float | None:
    """Return age in seconds for an ISO-8601 timestamp; rejects future-skewed timestamps (>60s) as stale (`inf`)."""
    dt = _parse_iso(raw)
    if dt is None:
        return None
    delta = (now - dt).total_seconds()
    if delta < -max_future_skew_s:
        return float("inf")
    return max(0.0, delta)


def _check_open_position_stop(row: dict[str, Any]) -> tuple[bool, str]:
    """Validate an open position carries a positive, directionally valid exchange stop-loss."""
    sp = _num(row.get("exchange_stop_price"))
    if sp is None or sp <= 0:
        return False, "missing_or_non_positive_stop"

    raw_dir = str(row.get("direction") or row.get("side") or "").strip().upper()
    direction = "LONG" if raw_dir in ("LONG", "BUY") else ("SHORT" if raw_dir in ("SHORT", "SELL") else "")
    if not direction:
        sq = _num(row.get("signed_quantity"))
        if sq is not None and sq > 0:
            direction = "LONG"
        elif sq is not None and sq < 0:
            direction = "SHORT"

    mark = _num(row.get("mark_price"))
    if direction == "LONG" and mark is not None and mark > 0 and sp >= mark:
        return False, f"long_stop_invalid({sp}>={mark})"
    if direction == "SHORT" and mark is not None and mark > 0 and sp <= mark:
        return False, f"short_stop_invalid({sp}<={mark})"
    return True, "ok"


def _num(val: Any) -> float | None:
    if isinstance(val, bool) or val is None:
        return None
    try:
        v = float(val)
        return v if v == v and abs(v) != float("inf") else None
    except Exception:
        return None


def _canonical_hash(record_without_hash: dict[str, Any]) -> str:
    blob = json.dumps(record_without_hash, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(blob).hexdigest()


def _resolve_hmac_key(hmac_key: str | bytes | None) -> bytes | None:
    if hmac_key is None:
        env_key = os.environ.get("ATLAS_AUDIT_HMAC_KEY")
        if not env_key:
            return None
        return env_key.encode("utf-8")
    if isinstance(hmac_key, bytes):
        return hmac_key if hmac_key else None
    s = str(hmac_key)
    return s.encode("utf-8") if s else None


def _compute_hmac_hex(key_bytes: bytes, entry_hash: str) -> str:
    return hmac.new(key_bytes, entry_hash.encode("ascii"), hashlib.sha256).hexdigest()


@contextlib.contextmanager
def _cross_process_file_lock(lock_path: pathlib.Path, timeout_s: float = 10.0) -> Iterator[None]:
    """Cross-process exclusive lock using OS primitives (msvcrt on Windows, fcntl on POSIX)."""
    lock_path.parent.mkdir(parents=True, exist_ok=True)
    if os.name == "nt":
        fd: int | None = None
        locked = False
        deadline = time.perf_counter() + max(0.1, timeout_s)
        try:
            while True:
                try:
                    if fd is None:
                        fd = os.open(str(lock_path), os.O_CREAT | os.O_RDWR)
                    os.lseek(fd, 0, os.SEEK_SET)
                    msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
                    locked = True
                    break
                except OSError:
                    if time.perf_counter() >= deadline:
                        raise TimeoutError(f"Timed out acquiring audit lock {lock_path}")
                    time.sleep(0.002)
            yield
        finally:
            if fd is not None:
                if locked:
                    try:
                        os.lseek(fd, 0, os.SEEK_SET)
                        msvcrt.locking(fd, msvcrt.LK_UNLCK, 1)
                    except OSError:
                        pass
                try:
                    os.close(fd)
                except OSError:
                    pass
    else:
        handle = lock_path.open("a+b")
        locked = False
        try:
            fcntl.flock(handle.fileno(), fcntl.LOCK_EX)
            locked = True
            yield
        finally:
            if locked:
                try:
                    fcntl.flock(handle.fileno(), fcntl.LOCK_UN)
                except OSError:
                    pass
            handle.close()


def _read_audit_tail(audit_path: pathlib.Path) -> tuple[int, str, str | None]:
    """Read only the last non-empty JSONL line of `audit_path` (O(1) memory, multi-process safe)."""
    if not audit_path.exists():
        return 0, GENESIS_HASH, None
    size = audit_path.stat().st_size
    if size == 0:
        return 0, GENESIS_HASH, None
    with audit_path.open("rb") as fh:
        chunk_size = min(size, 65536)
        while True:
            offset = max(0, size - chunk_size)
            fh.seek(offset)
            data = fh.read(chunk_size)
            lines = [ln for ln in data.splitlines() if ln.strip()]
            # If we started mid-file and only captured one partial line, expand window.
            if offset > 0 and len(lines) < 2 and chunk_size < size:
                chunk_size = min(size, chunk_size * 2)
                continue
            if not lines:
                return 0, GENESIS_HASH, None
            last = json.loads(lines[-1].decode("utf-8"))
            audit = last.get("audit") or {}
            seq = audit.get("seq")
            entry_hash = audit.get("entry_sha256")
            if not isinstance(seq, int) or seq < 1 or not isinstance(entry_hash, str) or len(entry_hash) != 64:
                raise ValueError("Corrupted audit tail metadata")
            return seq, entry_hash, last.get("checked_at")


def _position_notional(row: dict[str, Any]) -> tuple[float, bool]:
    """Extract absolute notional from an open-position dict; returns `(notional, computable)`."""
    for key in ("net_notional", "notional_usdt", "notional"):
        v = _num(row.get(key))
        if v is not None:
            return abs(v), True
    qty = None
    for qk in ("signed_quantity", "quantity", "amount", "qty", "size"):
        qv = _num(row.get(qk))
        if qv is not None:
            qty = abs(qv)
            break
    px = None
    for pk in ("mark_price", "entry_price", "price", "open_rate"):
        pv = _num(row.get(pk))
        if pv is not None and pv > 0:
            px = pv
            break
    if qty is not None and px is not None:
        return qty * px, True
    return 0.0, False


def _apply_exchange_rounding(
    raw_notional: float,
    entry_price: float | None,
    min_notional: float | None,
    step_size: float | None,
) -> tuple[float, float | None, float]:
    """Apply exchange `step_size` and `min_notional` round-up rules to compute true effective notional.

    Returns `(effective_notional, effective_qty, rounding_amplification_ratio)`.
    """
    eff_notional = raw_notional
    eff_qty = (raw_notional / entry_price) if (entry_price is not None and entry_price > 0) else None

    if step_size is not None and step_size > 0 and entry_price is not None and entry_price > 0:
        raw_qty = eff_notional / entry_price
        steps = max(1, math.ceil((raw_qty / step_size) - 1e-12))
        eff_qty = steps * step_size
        eff_notional = eff_qty * entry_price

    if min_notional is not None and min_notional > 0 and eff_notional + _FLOAT_EPS < min_notional:
        if step_size is not None and step_size > 0 and entry_price is not None and entry_price > 0:
            min_steps = max(1, math.ceil(((min_notional / entry_price) / step_size) - 1e-12))
            eff_qty = min_steps * step_size
            eff_notional = eff_qty * entry_price
        else:
            eff_notional = min_notional
            if entry_price is not None and entry_price > 0:
                eff_qty = eff_notional / entry_price

    amp = (eff_notional / raw_notional) if raw_notional > 0 else 1.0
    return eff_notional, eff_qty, amp


@dataclass
class GateConfig:
    mode: str = "enforce"
    allow_request_mode_override: bool = False
    trust_request_positions: bool = False
    trust_request_equity: bool = False
    require_risk_inputs: bool = True
    require_live_context: bool = True
    context_max_age_seconds: float = 600.0
    max_stop_distance_equity_pct: float = 6.0
    max_stop_distance_crypto_pct: float = 8.0
    symbol_max_stop_pct: dict[str, float] = field(default_factory=dict)
    symbol_exchange_filters: dict[str, dict[str, float]] = field(default_factory=dict)
    custom_sectors: dict[str, str] = field(default_factory=dict)
    max_loss_per_trade_pct: float = 1.0
    max_open_positions: int = 5
    max_sector_positions: int = 2
    max_other_sector_positions: int = 2
    allow_addon_bypass_caps: bool = False
    max_total_leverage: float = 3.0
    fail_closed_on_unprotected: bool = True
    fomc_blackout_enabled: bool = True
    fomc_blackout_hours: float = 4.0
    earnings_guard_enabled: bool = True
    news_veto_enabled: bool = True
    news_freshness_hours: float = 24.0
    params_by: dict[str, dict[str, dict[str, Any]]] = field(default_factory=dict)
    config_error: str | None = None

    _OVERRIDE_ALLOWED_KEYS = frozenset((
        "mode",
        "allow_request_mode_override",
        "trust_request_positions",
        "trust_request_equity",
        "require_risk_inputs",
        "require_live_context",
        "context_max_age_seconds",
        "max_stop_distance_equity_pct",
        "max_stop_distance_crypto_pct",
        "symbol_max_stop_pct",
        "symbol_exchange_filters",
        "custom_sectors",
        "max_loss_per_trade_pct",
        "max_open_positions",
        "max_sector_positions",
        "max_other_sector_positions",
        "allow_addon_bypass_caps",
        "max_total_leverage",
        "fail_closed_on_unprotected",
        "fomc_blackout_enabled",
        "fomc_blackout_hours",
        "earnings_guard_enabled",
        "news_veto_enabled",
        "news_freshness_hours",
    ))

    @classmethod
    def standalone_rules_only(cls, **overrides: Any) -> "GateConfig":
        """Explicit opt-in profile for offline / pure-math deployments without macro/news feeds.

        Disables Layers 5–6 (FOMC, Earnings, News VETO) transparently (audit checks record
        `DISABLED_BY_CONFIG`) while keeping Layers 1–4 & 8 strictly Fail-Closed.
        """
        base: dict[str, Any] = {
            "fomc_blackout_enabled": False,
            "earnings_guard_enabled": False,
            "news_veto_enabled": False,
            "require_live_context": False,
        }
        base.update(overrides)
        cfg = cls(**base)
        cfg.validate()
        return cfg

    def canonical_dict(self) -> dict[str, Any]:
        return {
            "rule_version": RULE_VERSION,
            "mode": self.mode,
            "allow_request_mode_override": self.allow_request_mode_override,
            "trust_request_positions": self.trust_request_positions,
            "trust_request_equity": self.trust_request_equity,
            "require_risk_inputs": self.require_risk_inputs,
            "require_live_context": self.require_live_context,
            "context_max_age_seconds": self.context_max_age_seconds,
            "max_stop_distance_equity_pct": self.max_stop_distance_equity_pct,
            "max_stop_distance_crypto_pct": self.max_stop_distance_crypto_pct,
            "symbol_max_stop_pct": dict(sorted(self.symbol_max_stop_pct.items())),
            "symbol_exchange_filters": {
                k: dict(sorted(v.items())) for k, v in sorted(self.symbol_exchange_filters.items())
            },
            "custom_sectors": dict(sorted(self.custom_sectors.items())),
            "max_loss_per_trade_pct": self.max_loss_per_trade_pct,
            "max_open_positions": self.max_open_positions,
            "max_sector_positions": self.max_sector_positions,
            "max_other_sector_positions": self.max_other_sector_positions,
            "allow_addon_bypass_caps": self.allow_addon_bypass_caps,
            "max_total_leverage": self.max_total_leverage,
            "fail_closed_on_unprotected": self.fail_closed_on_unprotected,
            "fomc_blackout_enabled": self.fomc_blackout_enabled,
            "fomc_blackout_hours": self.fomc_blackout_hours,
            "earnings_guard_enabled": self.earnings_guard_enabled,
            "news_veto_enabled": self.news_veto_enabled,
            "news_freshness_hours": self.news_freshness_hours,
        }

    def canonical_sha256(self) -> str:
        return _canonical_hash(self.canonical_dict())

    def validate(self) -> None:
        if self.mode not in VALID_MODES:
            raise ValueError(f"mode must be one of {sorted(VALID_MODES)}, got {self.mode!r}")
        for attr in ("max_stop_distance_equity_pct", "max_stop_distance_crypto_pct",
                     "max_loss_per_trade_pct", "max_total_leverage", "news_freshness_hours"):
            val = _num(getattr(self, attr))
            if val is None or val <= 0:
                raise ValueError(f"{attr} must be a positive number")
        for attr in ("fomc_blackout_hours", "context_max_age_seconds"):
            val = _num(getattr(self, attr))
            if val is None or val < 0:
                raise ValueError(f"{attr} must be >= 0")
        for attr in ("max_open_positions", "max_sector_positions", "max_other_sector_positions"):
            ival = getattr(self, attr)
            if isinstance(ival, bool) or not isinstance(ival, int) or ival < 1:
                raise ValueError(f"{attr} must be an int >= 1")
        for k, v in (self.symbol_max_stop_pct or {}).items():
            nv = _num(v)
            if nv is None or nv <= 0:
                raise ValueError(f"symbol_max_stop_pct[{k!r}] must be positive")
        if not isinstance(self.symbol_exchange_filters, dict):
            raise ValueError("symbol_exchange_filters must be a dict")
        for sk, fdict in self.symbol_exchange_filters.items():
            if not isinstance(fdict, dict):
                raise ValueError(f"symbol_exchange_filters[{sk!r}] must be a dict")
            for fk, fv in fdict.items():
                if fk not in ("min_notional", "step_size"):
                    raise ValueError(f"symbol_exchange_filters[{sk!r}] unknown key {fk!r}")
                nfv = _num(fv)
                if nfv is None or nfv <= 0:
                    raise ValueError(f"symbol_exchange_filters[{sk!r}][{fk!r}] must be positive")
        if not isinstance(self.custom_sectors, dict):
            raise ValueError("custom_sectors must be a dict")
        for sk, sec_name in self.custom_sectors.items():
            if not isinstance(sec_name, str) or not sec_name.strip():
                raise ValueError(f"custom_sectors[{sk!r}] must be a non-empty string")
        if self.params_by:
            if not isinstance(self.params_by, dict):
                raise ValueError("params_by must be a dict")
            for scope, table in self.params_by.items():
                if scope not in ("accounts", "strategies", "symbols"):
                    raise ValueError(f"params_by scope must be accounts|strategies|symbols, got {scope!r}")
                if not isinstance(table, dict):
                    raise ValueError(f"params_by[{scope!r}] must be a dict")
                for target_key, patch in table.items():
                    if not isinstance(patch, dict):
                        raise ValueError(f"params_by[{scope!r}][{target_key!r}] must be a dict")
                    self._apply_patch_validate(patch)

    def _apply_patch_validate(self, patch: dict[str, Any]) -> "GateConfig":
        unknown = [k for k in patch.keys() if k not in self._OVERRIDE_ALLOWED_KEYS]
        if unknown:
            raise ValueError(f"Unknown override key(s): {', '.join(unknown)}")
        merged_sym = dict(self.symbol_max_stop_pct or {})
        if "symbol_max_stop_pct" in patch:
            raw_sym = patch.get("symbol_max_stop_pct")
            if not isinstance(raw_sym, dict):
                raise ValueError("symbol_max_stop_pct override must be a dict")
            for sk, sv in raw_sym.items():
                ns = normalize_symbol(sk)
                if ns:
                    merged_sym[ns] = float(sv)
        merged_filters = {k: dict(v) for k, v in (self.symbol_exchange_filters or {}).items()}
        if "symbol_exchange_filters" in patch:
            raw_flt = patch.get("symbol_exchange_filters")
            if not isinstance(raw_flt, dict):
                raise ValueError("symbol_exchange_filters override must be a dict")
            for sk, fdict in raw_flt.items():
                ns = normalize_symbol(sk)
                if ns:
                    if not isinstance(fdict, dict):
                        raise ValueError(f"symbol_exchange_filters[{sk!r}] must be a dict")
                    merged_filters[ns] = {str(fk): float(fv) for fk, fv in fdict.items()}
        merged_sectors = dict(self.custom_sectors or {})
        if "custom_sectors" in patch:
            raw_sec = patch.get("custom_sectors")
            if not isinstance(raw_sec, dict):
                raise ValueError("custom_sectors override must be a dict")
            for sk, sv in raw_sec.items():
                ns = normalize_symbol(sk)
                if ns:
                    merged_sectors[ns] = str(sv).strip().lower()
        cfg = GateConfig(
            mode=str(patch.get("mode", self.mode)).strip().lower(),
            allow_request_mode_override=bool(patch.get("allow_request_mode_override", self.allow_request_mode_override)),
            trust_request_positions=bool(patch.get("trust_request_positions", self.trust_request_positions)),
            trust_request_equity=bool(patch.get("trust_request_equity", self.trust_request_equity)),
            require_risk_inputs=bool(patch.get("require_risk_inputs", self.require_risk_inputs)),
            require_live_context=bool(patch.get("require_live_context", self.require_live_context)),
            context_max_age_seconds=float(patch.get("context_max_age_seconds", self.context_max_age_seconds)),
            max_stop_distance_equity_pct=float(patch.get("max_stop_distance_equity_pct", self.max_stop_distance_equity_pct)),
            max_stop_distance_crypto_pct=float(patch.get("max_stop_distance_crypto_pct", self.max_stop_distance_crypto_pct)),
            symbol_max_stop_pct=merged_sym,
            symbol_exchange_filters=merged_filters,
            custom_sectors=merged_sectors,
            max_loss_per_trade_pct=float(patch.get("max_loss_per_trade_pct", self.max_loss_per_trade_pct)),
            max_open_positions=int(patch.get("max_open_positions", self.max_open_positions)),
            max_sector_positions=int(patch.get("max_sector_positions", self.max_sector_positions)),
            max_other_sector_positions=int(patch.get("max_other_sector_positions", self.max_other_sector_positions)),
            allow_addon_bypass_caps=bool(patch.get("allow_addon_bypass_caps", self.allow_addon_bypass_caps)),
            max_total_leverage=float(patch.get("max_total_leverage", self.max_total_leverage)),
            fail_closed_on_unprotected=bool(patch.get("fail_closed_on_unprotected", self.fail_closed_on_unprotected)),
            fomc_blackout_enabled=bool(patch.get("fomc_blackout_enabled", self.fomc_blackout_enabled)),
            fomc_blackout_hours=float(patch.get("fomc_blackout_hours", self.fomc_blackout_hours)),
            earnings_guard_enabled=bool(patch.get("earnings_guard_enabled", self.earnings_guard_enabled)),
            news_veto_enabled=bool(patch.get("news_veto_enabled", self.news_veto_enabled)),
            news_freshness_hours=float(patch.get("news_freshness_hours", self.news_freshness_hours)),
            params_by={},
        )
        cfg.validate()
        return cfg

    def resolve_for(self, account_id: str, strategy_id: str, symbol: str) -> tuple["GateConfig", list[str]]:
        """Resolve effective config with deterministic precedence: base < accounts < strategies < symbols."""
        if not self.params_by:
            return self, []
        eff = self
        applied: list[str] = []
        try:
            acct_table = self.params_by.get("accounts") or {}
            if account_id in acct_table:
                eff = eff._apply_patch_validate(acct_table[account_id])
                applied.append(f"account:{account_id}")
            strat_table = self.params_by.get("strategies") or {}
            if strategy_id in strat_table:
                eff = eff._apply_patch_validate(strat_table[strategy_id])
                applied.append(f"strategy:{strategy_id}")
            sym_table = self.params_by.get("symbols") or {}
            norm_sym = normalize_symbol(symbol)
            for raw_k, patch in sym_table.items():
                if normalize_symbol(raw_k) == norm_sym and norm_sym:
                    eff = eff._apply_patch_validate(patch)
                    applied.append(f"symbol:{norm_sym}")
                    break
            return eff, applied
        except Exception as exc:
            return GateConfig(config_error=f"Invalid params_by override: {type(exc).__name__}: {exc}"), applied

    @classmethod
    def from_dict(cls, raw: dict[str, Any]) -> "GateConfig":
        if not isinstance(raw, dict):
            raise ValueError("configuration root must be a JSON object")
        overrides = {
            normalize_symbol(k): float(v)
            for k, v in (raw.get("symbol_max_stop_pct") or {}).items()
            if normalize_symbol(k)
        }
        raw_flt = raw.get("symbol_exchange_filters") or {}
        if not isinstance(raw_flt, dict):
            raise ValueError("symbol_exchange_filters must be a JSON object")
        ex_filters: dict[str, dict[str, float]] = {}
        for sk, fdict in raw_flt.items():
            ns = normalize_symbol(sk)
            if ns:
                if not isinstance(fdict, dict):
                    raise ValueError(f"symbol_exchange_filters[{sk!r}] must be a JSON object")
                ex_filters[ns] = {str(fk): float(fv) for fk, fv in fdict.items()}
        raw_sec = raw.get("custom_sectors") or {}
        if not isinstance(raw_sec, dict):
            raise ValueError("custom_sectors must be a JSON object")
        custom_sectors = {
            normalize_symbol(k): str(v).strip().lower()
            for k, v in raw_sec.items()
            if normalize_symbol(k)
        }
        raw_params_by = raw.get("params_by") or {}
        if not isinstance(raw_params_by, dict):
            raise ValueError("params_by must be a JSON object")
        cfg = cls(
            mode=str(raw.get("mode", "enforce")).strip().lower(),
            allow_request_mode_override=bool(raw.get("allow_request_mode_override", False)),
            trust_request_positions=bool(raw.get("trust_request_positions", False)),
            trust_request_equity=bool(raw.get("trust_request_equity", False)),
            require_risk_inputs=bool(raw.get("require_risk_inputs", True)),
            require_live_context=bool(raw.get("require_live_context", True)),
            context_max_age_seconds=float(raw.get("context_max_age_seconds", 600.0)),
            max_stop_distance_equity_pct=float(raw.get("max_stop_distance_equity_pct", 6.0)),
            max_stop_distance_crypto_pct=float(raw.get("max_stop_distance_crypto_pct", 8.0)),
            symbol_max_stop_pct=overrides,
            symbol_exchange_filters=ex_filters,
            custom_sectors=custom_sectors,
            max_loss_per_trade_pct=float(raw.get("max_loss_per_trade_pct", 1.0)),
            max_open_positions=int(raw.get("max_open_positions", 5)),
            max_sector_positions=int(raw.get("max_sector_positions", 2)),
            max_other_sector_positions=int(raw.get("max_other_sector_positions", 2)),
            allow_addon_bypass_caps=bool(raw.get("allow_addon_bypass_caps", False)),
            max_total_leverage=float(raw.get("max_total_leverage", 3.0)),
            fail_closed_on_unprotected=bool(raw.get("fail_closed_on_unprotected", True)),
            fomc_blackout_enabled=bool(raw.get("fomc_blackout_enabled", True)),
            fomc_blackout_hours=float(raw.get("fomc_blackout_hours", 4.0)),
            earnings_guard_enabled=bool(raw.get("earnings_guard_enabled", True)),
            news_veto_enabled=bool(raw.get("news_veto_enabled", True)),
            news_freshness_hours=float(raw.get("news_freshness_hours", 24.0)),
            params_by=raw_params_by,
        )
        cfg.validate()
        return cfg

    @classmethod
    def from_file_fail_closed(cls, path: pathlib.Path | str) -> "GateConfig":
        """Load JSON config strictly; ANY missing/corrupted/invalid file returns a fail-closed error config."""
        p = pathlib.Path(path)
        try:
            raw = json.loads(p.read_text(encoding="utf-8"))
            return cls.from_dict(raw)
        except Exception as exc:
            return cls(config_error=f"Failed to load gate config {p.name}: {type(exc).__name__}: {exc}")


def verify_audit_chain(
    audit_path: pathlib.Path | str,
    *,
    allow_truncated_head: bool = False,
    hmac_key: str | bytes | None = None,
) -> dict[str, Any]:
    """Verify monotonic seq, genesis head, SHA-256 chain, and optional HMAC-SHA256 signatures.

    Trust model note:
      - Without `hmac_key` (or `ATLAS_AUDIT_HMAC_KEY`), the hash chain detects accidental edits,
        corruption, and head truncation (`allow_truncated_head=False`), NOT a privileged local
        attacker with write access who recomputes the entire file.
      - With an out-of-band `hmac_key` (or external log shipping / anchoring), recomputing valid
        signatures requires possession of the secret key.
    """
    p = pathlib.Path(audit_path)
    key_bytes = _resolve_hmac_key(hmac_key)
    base_res = {
        "ok": True,
        "checked": 0,
        "first_seq": None,
        "last_seq": None,
        "head_sha256": None,
        "hmac_verified": False,
        "trust_model": "HMAC_SHA256_AUTHENTICATED" if key_bytes else "LOCAL_HASH_CHAIN_ONLY",
        "error": None,
    }
    if not p.exists():
        return base_res
    try:
        lines = [ln for ln in p.read_text(encoding="utf-8").splitlines() if ln.strip()]
    except OSError as exc:
        return {**base_res, "ok": False, "error": f"READ_ERROR: {exc}"}

    prev_hash = None
    prev_seq = None
    first_seq = None
    checked = 0
    hmac_signed = 0
    for idx, raw in enumerate(lines, 1):
        try:
            rec = json.loads(raw)
        except ValueError as exc:
            return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "head_sha256": prev_hash, "error": f"LINE_{idx}_INVALID_JSON: {exc}"}
        audit = rec.get("audit")
        if not isinstance(audit, dict):
            return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "head_sha256": prev_hash, "error": f"LINE_{idx}_MISSING_AUDIT_BLOCK"}
        seq = audit.get("seq")
        claimed_prev = audit.get("prev_sha256")
        claimed_hash = audit.get("entry_sha256")
        claimed_hmac = audit.get("hmac_sha256")
        if not isinstance(seq, int) or seq < 1 or not isinstance(claimed_hash, str):
            return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "head_sha256": prev_hash, "error": f"LINE_{idx}_MALFORMED_AUDIT_FIELDS"}
        if first_seq is None:
            first_seq = seq
            if seq != 1 and not allow_truncated_head:
                return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "head_sha256": prev_hash,
                        "error": f"LINE_{idx}_HEAD_TRUNCATED_NOT_GENESIS (first_seq={seq})"}
            if seq == 1 and claimed_prev != GENESIS_HASH:
                return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "head_sha256": prev_hash, "error": f"LINE_{idx}_GENESIS_HASH_MISMATCH"}
        else:
            if seq != prev_seq + 1:
                return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "head_sha256": prev_hash, "error": f"LINE_{idx}_SEQ_GAP: expected {prev_seq + 1}, got {seq}"}
            if claimed_prev != prev_hash:
                return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "head_sha256": prev_hash, "error": f"LINE_{idx}_PREV_HASH_MISMATCH"}

        body = dict(rec)
        body["audit"] = {"seq": seq, "prev_sha256": claimed_prev}
        actual_hash = _canonical_hash(body)
        if actual_hash != claimed_hash:
            return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "head_sha256": prev_hash, "error": f"LINE_{idx}_HASH_TAMPERED (seq={seq})"}

        if key_bytes is not None:
            if not isinstance(claimed_hmac, str) or not hmac.compare_digest(
                _compute_hmac_hex(key_bytes, actual_hash), claimed_hmac
            ):
                return {**base_res, "ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "head_sha256": prev_hash, "error": f"LINE_{idx}_HMAC_INVALID (seq={seq})"}
            hmac_signed += 1
        elif isinstance(claimed_hmac, str):
            hmac_signed += 1

        prev_hash = claimed_hash
        prev_seq = seq
        checked += 1

    return {
        "ok": True,
        "checked": checked,
        "first_seq": first_seq,
        "last_seq": prev_seq,
        "head_sha256": prev_hash,
        "hmac_verified": bool(key_bytes is not None and checked > 0),
        "hmac_signed_records": hmac_signed,
        "trust_model": "HMAC_SHA256_AUTHENTICATED" if (key_bytes is not None and checked > 0) else "LOCAL_HASH_CHAIN_ONLY",
        "error": None,
    }


class PreTradeRiskGate:
    """Evaluates 8 Fail-Closed pre-trade guardrails locally, logs fsynced hash-chained receipts, and exports Prometheus metrics."""

    def __init__(
        self,
        data_dir: pathlib.Path | str = "data",
        config: GateConfig | None = None,
        config_path: pathlib.Path | str | None = None,
        context_provider: Callable[[], tuple[dict[str, Any], dict[str, Any]]] | None = None,
        entry_pause_path: pathlib.Path | str | None = None,
        *,
        hmac_key: str | bytes | None = None,
        fsync_audit: bool = True,
    ):
        self.data_dir = pathlib.Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.audit_path = self.data_dir / "pre_trade_audit.jsonl"
        self.audit_lock_path = self.data_dir / "pre_trade_audit.lock"
        self.entry_pause_path = pathlib.Path(entry_pause_path) if entry_pause_path else default_entry_pause_path(self.data_dir)
        self.canary_path = self.data_dir / "preflight_canary.json"
        self.config_path = pathlib.Path(config_path) if config_path else None
        self._static_config = config or GateConfig()
        self._context_provider = context_provider
        self._hmac_key = _resolve_hmac_key(hmac_key)
        self.fsync_audit = bool(fsync_audit)
        self._lock = threading.Lock()
        self._started_monotonic = time.monotonic()
        self._last_audit_ts: str | None = None
        self._last_canary: dict[str, Any] | None = None
        self._seq = 0
        self._prev_hash = GENESIS_HASH

        # In-memory Prometheus counters & latency histogram (reset on process restart)
        self._req_counts: dict[tuple[str, str, str], int] = {}
        self._reject_counts: dict[tuple[str, str, str], int] = {}
        self._error_counts: dict[tuple[str, str], int] = {}
        self._latency_buckets: dict[float, int] = {b: 0 for b in LATENCY_BUCKETS}
        self._latency_count = 0
        self._latency_sum = 0.0

        self._bootstrap_chain_tail()

    def _bootstrap_chain_tail(self) -> None:
        try:
            seq, prev_hash, last_ts = _read_audit_tail(self.audit_path)
            self._seq = seq
            self._prev_hash = prev_hash
            self._last_audit_ts = last_ts
        except Exception:
            pass

    def active_config(self) -> GateConfig:
        if self.config_path is not None:
            return GateConfig.from_file_fail_closed(self.config_path)
        try:
            self._static_config.validate()
            return self._static_config
        except Exception as exc:
            return GateConfig(config_error=f"Invalid in-memory GateConfig: {exc}")

    def entry_pause_status(self) -> dict[str, Any]:
        return read_entry_pause(path=self.entry_pause_path, data_dir=self.data_dir)

    def cached_canary_status(self) -> dict[str, Any] | None:
        if self._last_canary is not None:
            return self._last_canary
        if self.canary_path.is_file():
            try:
                data = json.loads(self.canary_path.read_text(encoding="utf-8"))
                if isinstance(data, dict):
                    return data
            except Exception:
                return None
        return None

    def set_canary_status(self, report: dict[str, Any]) -> None:
        self._last_canary = report

    def health_snapshot(self) -> dict[str, Any]:
        cfg = self.active_config()
        ep = self.entry_pause_status()
        canary = self.cached_canary_status()
        healthy = cfg.config_error is None and ep.get("status") != "INVALID_FAIL_CLOSED"
        return {
            "ok": healthy,
            "status": "READY" if healthy else "DEGRADED_FAIL_CLOSED",
            "version": __version__,
            "rule_version": RULE_VERSION,
            "mode": cfg.mode,
            "config_healthy": cfg.config_error is None,
            "config_sha256": cfg.canonical_sha256() if cfg.config_error is None else None,
            "config_error": cfg.config_error,
            "has_context_provider": self._context_provider is not None,
            "audit_hmac_enabled": self._hmac_key is not None,
            "entry_pause": ep,
            "preflight_canary": canary,
            "uptime_seconds": round(time.monotonic() - self._started_monotonic, 2),
            "last_audit_ts": self._last_audit_ts,
            "audit_seq": self._seq,
        }

    def _extract_live_context(self) -> tuple[dict[str, Any], dict[str, Any]]:
        if not self._context_provider:
            return {}, {}
        status, news = self._context_provider()
        return (status if isinstance(status, dict) else {}), (news if isinstance(news, dict) else {})

    @staticmethod
    def _live_positions(status: dict[str, Any]) -> list[dict[str, Any]] | None:
        op = status.get("operator_summary")
        if not isinstance(op, dict):
            return None
        pe = op.get("position_exposure")
        if not isinstance(pe, dict):
            return None
        rows = pe.get("rows")
        if not isinstance(rows, list):
            return None
        return [r for r in rows if isinstance(r, dict)]

    @staticmethod
    def _live_equity(status: dict[str, Any]) -> float | None:
        op = status.get("operator_summary") or {}
        bal = op.get("account_balance") or {}
        for asset in (bal.get("assets") or []):
            if isinstance(asset, dict) and str(asset.get("asset") or "").upper() in ("USDT", "USDC", "USD"):
                v = _num(asset.get("marginBalance") or asset.get("walletBalance"))
                if v and v > 0:
                    return v
        return _num(bal.get("total_wallet_balance") or bal.get("equity"))

    @staticmethod
    def _status_age_seconds(status: dict[str, Any], now: datetime) -> float | None:
        """Freshness of account/position/catalyst_veto snapshot (`status` ONLY — never masked by `news`)."""
        for raw in (status.get("captured_at"), status.get("checked_at")):
            age = _timestamp_age_seconds(raw, now)
            if age is not None:
                return age
        return None

    @staticmethod
    def _news_age_seconds(news: dict[str, Any], now: datetime) -> float | None:
        """Freshness of calendar/news events snapshot (`news` ONLY — never masked by `status`)."""
        for raw in (news.get("checked_at"), news.get("captured_at")):
            age = _timestamp_age_seconds(raw, now)
            if age is not None:
                return age
        return None

    @classmethod
    def _context_age_seconds(cls, status: dict[str, Any], news: dict[str, Any], now: datetime) -> float | None:
        """Worst-case freshness across status and news; returns None if timestamps are absent."""
        ages = [a for a in (cls._status_age_seconds(status, now), cls._news_age_seconds(news, now)) if a is not None]
        return max(ages) if ages else None

    def _commit_audit_and_metrics(self, receipt: dict[str, Any], elapsed_s: float) -> dict[str, Any]:
        with self._lock:
            try:
                with _cross_process_file_lock(self.audit_lock_path):
                    tail_seq, tail_hash, _ = _read_audit_tail(self.audit_path)
                    next_seq = tail_seq + 1
                    receipt["audit"] = {"seq": next_seq, "prev_sha256": tail_hash}
                    entry_hash = _canonical_hash(receipt)
                    receipt["audit"]["entry_sha256"] = entry_hash
                    if self._hmac_key is not None:
                        receipt["audit"]["hmac_sha256"] = _compute_hmac_hex(self._hmac_key, entry_hash)

                    line_bytes = (json.dumps(receipt, ensure_ascii=False) + "\n").encode("utf-8")
                    with self.audit_path.open("ab") as af:
                        af.write(line_bytes)
                        af.flush()
                        if self.fsync_audit:
                            os.fsync(af.fileno())

                    self._seq = next_seq
                    self._prev_hash = entry_hash
                    self._last_audit_ts = receipt.get("checked_at")
            except Exception as exc:
                # Fail-Closed: never return ALLOW if the audit receipt cannot be durably persisted.
                err_msg = f"Audit log append failed: {type(exc).__name__}: {exc}"
                receipt["allow"] = False
                receipt["would_block"] = True
                receipt["decision"] = "ERROR"
                receipt["outcome_type"] = "SYSTEM_ERROR"
                receipt["blocked_by"] = ["AUDIT_WRITE_FAILED_FAIL_CLOSED"]
                receipt["shadow_blocked_by"] = []
                receipt.setdefault("violations", []).append({
                    "policy": "SYSTEM_AUDIT",
                    "code": "AUDIT_WRITE_FAILED_FAIL_CLOSED",
                    "reason": err_msg,
                    "details": {"fail_mode": "fail_closed"},
                })

            acct = receipt.get("account_id", "default")
            mode = receipt.get("mode", "enforce")
            dec = receipt.get("decision", "DENY")
            otype = receipt.get("outcome_type", "BUSINESS_REJECT")
            self._req_counts[(mode, dec, acct)] = self._req_counts.get((mode, dec, acct), 0) + 1
            if otype == "SYSTEM_ERROR":
                for code in receipt.get("blocked_by") or ["SYSTEM_ERROR"]:
                    self._error_counts[(code, acct)] = self._error_counts.get((code, acct), 0) + 1
            elif receipt.get("would_block"):
                for code in receipt.get("blocked_by") or receipt.get("shadow_blocked_by") or []:
                    self._reject_counts[(code, otype, acct)] = self._reject_counts.get((code, otype, acct), 0) + 1
            self._latency_count += 1
            self._latency_sum += elapsed_s
            for b in LATENCY_BUCKETS:
                if elapsed_s <= b:
                    self._latency_buckets[b] += 1
        return receipt

    def history(
        self,
        limit: int = 50,
        *,
        account_id: str | None = None,
        strategy_id: str | None = None,
    ) -> list[dict[str, Any]]:
        limit = max(1, min(500, int(limit)))
        with self._lock:
            if not self.audit_path.exists():
                return []
            try:
                lines = [ln for ln in self.audit_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
            except Exception:
                return []
        acct_filter = sanitize_tenant_id(account_id, "") if account_id else ""
        strat_filter = sanitize_tenant_id(strategy_id, "") if strategy_id else ""
        out = []
        for raw in reversed(lines):
            try:
                rec = json.loads(raw)
            except Exception:
                continue
            if acct_filter and rec.get("account_id") != acct_filter:
                continue
            if strat_filter and rec.get("strategy_id") != strat_filter:
                continue
            out.append(rec)
            if len(out) >= limit:
                break
        return out

    def prometheus_metrics(self) -> str:
        """Render Prometheus text exposition metrics (zero third-party deps; in-process counters)."""
        cfg = self.active_config()
        uptime = time.monotonic() - self._started_monotonic
        lines = [
            "# HELP atlas_pre_trade_check_requests_total Total pre-trade risk gate evaluations.",
            "# TYPE atlas_pre_trade_check_requests_total counter",
        ]
        with self._lock:
            for (mode, dec, acct), cnt in sorted(self._req_counts.items()):
                lines.append(
                    f'atlas_pre_trade_check_requests_total{{mode="{mode}",decision="{dec}",account_id="{acct}"}} {cnt}'
                )
            lines.extend([
                "# HELP atlas_pre_trade_check_rejects_total Total business rule rejections (enforce & shadow).",
                "# TYPE atlas_pre_trade_check_rejects_total counter",
            ])
            for (reason, otype, acct), cnt in sorted(self._reject_counts.items()):
                lines.append(
                    f'atlas_pre_trade_check_rejects_total{{reason="{reason}",outcome_type="{otype}",account_id="{acct}"}} {cnt}'
                )
            lines.extend([
                "# HELP atlas_pre_trade_check_errors_total Total system fail-closed errors.",
                "# TYPE atlas_pre_trade_check_errors_total counter",
            ])
            for (code, acct), cnt in sorted(self._error_counts.items()):
                lines.append(
                    f'atlas_pre_trade_check_errors_total{{code="{code}",account_id="{acct}"}} {cnt}'
                )
            lines.extend([
                "# HELP atlas_pre_trade_check_latency_seconds Pre-trade risk gate evaluation latency in seconds.",
                "# TYPE atlas_pre_trade_check_latency_seconds histogram",
            ])
            for b in LATENCY_BUCKETS:
                lines.append(f'atlas_pre_trade_check_latency_seconds_bucket{{le="{b}"}} {self._latency_buckets[b]}')
            lines.append(f'atlas_pre_trade_check_latency_seconds_bucket{{le="+Inf"}} {self._latency_count}')
            lines.append(f"atlas_pre_trade_check_latency_seconds_sum {self._latency_sum:.6f}")
            lines.append(f"atlas_pre_trade_check_latency_seconds_count {self._latency_count}")
        ep = self.entry_pause_status()
        canary = self.cached_canary_status()
        canary_val = 1 if (canary is None or canary.get("status") == "PASS") else 0
        lines.extend([
            "# HELP atlas_gate_uptime_seconds Seconds since Atlas Pre-Trade Risk Gate started.",
            "# TYPE atlas_gate_uptime_seconds gauge",
            f"atlas_gate_uptime_seconds {uptime:.2f}",
            "# HELP atlas_gate_config_healthy 1 if risk gate configuration loaded cleanly, 0 if fail-closed.",
            "# TYPE atlas_gate_config_healthy gauge",
            f"atlas_gate_config_healthy {1 if cfg.config_error is None else 0}",
            "# HELP atlas_entry_pause_active 1 if holiday/thin-market entry pause switch is active, 0 otherwise.",
            "# TYPE atlas_entry_pause_active gauge",
            f"atlas_entry_pause_active {1 if ep.get('active') else 0}",
            "# HELP atlas_preflight_canary_ok 1 if latest read-only Pre-Flight Canary passed, 0 if degraded.",
            "# TYPE atlas_preflight_canary_ok gauge",
            f"atlas_preflight_canary_ok {canary_val}",
        ])
        return "\n".join(lines) + "\n"

    def evaluate(self, payload: dict[str, Any], *, dry_run: bool = False) -> dict[str, Any]:
        t0 = time.perf_counter()
        now = datetime.now(timezone.utc)
        req_id = "ptc_" + secrets.token_hex(6)
        safe_payload = payload if isinstance(payload, dict) else {}
        account_id = sanitize_tenant_id(safe_payload.get("account_id") or safe_payload.get("tenant_id"), "default")
        strategy_id = sanitize_tenant_id(safe_payload.get("strategy_id"), "default")
        sym = normalize_symbol(safe_payload.get("symbol") or safe_payload.get("pair"))
        raw_side = str(safe_payload.get("side") or safe_payload.get("direction") or "").strip().upper()
        side = "LONG" if raw_side in ("BUY", "LONG") else ("SHORT" if raw_side in ("SELL", "SHORT") else raw_side)

        base_cfg = self.active_config()
        cfg, applied_overrides = (base_cfg, []) if base_cfg.config_error is not None else base_cfg.resolve_for(account_id, strategy_id, sym)
        sec = sector_of(sym, cfg.custom_sectors if cfg.config_error is None else None)

        # System Fail-Closed check: corrupted or unreadable config MUST deny every order (even in shadow!)
        if cfg.config_error is not None:
            violation = {
                "policy": "SYSTEM_CONFIG",
                "code": "CONFIG_INVALID_FAIL_CLOSED",
                "reason": cfg.config_error,
                "details": {"fail_mode": "fail_closed"},
            }
            elapsed_s = time.perf_counter() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
                "config_sha256": None,
                "checked_at": now.isoformat(),
                "latency_ms": round(elapsed_s * 1000.0, 3),
                "mode": "enforce",
                "account_id": account_id,
                "strategy_id": strategy_id,
                "symbol": sym,
                "side": side,
                "sector": sec,
                "allow": False,
                "would_block": True,
                "decision": "ERROR",
                "outcome_type": "SYSTEM_ERROR",
                "fail_mode": "fail_closed",
                "blocked_by": ["CONFIG_INVALID_FAIL_CLOSED"],
                "shadow_blocked_by": [],
                "violations": [violation],
                "checks": [{
                    "rule": "SYSTEM_CONFIG", "passed": False,
                    "code": "CONFIG_INVALID_FAIL_CLOSED", "detail": cfg.config_error,
                }],
            }
            return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)

        config_sha256 = cfg.canonical_sha256()

        # Layer 8 System Fail-Closed check: corrupted entry_pause file MUST deny even in shadow!
        ep = self.entry_pause_status()
        if ep.get("status") == "INVALID_FAIL_CLOSED":
            ep_reason = str(ep.get("reason") or REASON_ENTRY_PAUSE_INVALID)
            violation = {
                "policy": "ENTRY_PAUSE",
                "code": REASON_ENTRY_PAUSE_INVALID,
                "reason": ep_reason,
                "details": {"fail_mode": "fail_closed", "path": ep.get("path")},
            }
            elapsed_s = time.perf_counter() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
                "config_sha256": config_sha256,
                "checked_at": now.isoformat(),
                "latency_ms": round(elapsed_s * 1000.0, 3),
                "mode": "enforce",
                "account_id": account_id,
                "strategy_id": strategy_id,
                "symbol": sym,
                "side": side,
                "sector": sec,
                "allow": False,
                "would_block": True,
                "decision": "ERROR",
                "outcome_type": "SYSTEM_ERROR",
                "fail_mode": "fail_closed",
                "blocked_by": [REASON_ENTRY_PAUSE_INVALID],
                "shadow_blocked_by": [],
                "applied_overrides": applied_overrides,
                "violations": [violation],
                "checks": [{
                    "rule": "ENTRY_PAUSE", "passed": False,
                    "code": REASON_ENTRY_PAUSE_INVALID, "detail": ep_reason,
                }],
            }
            return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)

        # Resolve mode: callers CANNOT downgrade `enforce` -> `shadow` unless allow_request_mode_override=True
        req_mode = str(safe_payload.get("mode") or "").strip().lower()
        mode_override_ignored = False
        if req_mode in VALID_MODES:
            if cfg.allow_request_mode_override:
                mode = req_mode
            else:
                mode = cfg.mode
                if req_mode != cfg.mode:
                    mode_override_ignored = True
        else:
            mode = cfg.mode

        try:
            status, news = self._extract_live_context()
        except Exception as exc:
            err_msg = f"Context provider failed: {type(exc).__name__}: {exc}"
            violation = {
                "policy": "SYSTEM_CONTEXT",
                "code": "CONTEXT_PROVIDER_ERROR_FAIL_CLOSED",
                "reason": err_msg,
                "details": {"fail_mode": "fail_closed"},
            }
            elapsed_s = time.perf_counter() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
                "config_sha256": config_sha256,
                "checked_at": now.isoformat(),
                "latency_ms": round(elapsed_s * 1000.0, 3),
                "mode": mode,
                "account_id": account_id,
                "strategy_id": strategy_id,
                "symbol": sym,
                "side": side,
                "sector": sec,
                "allow": False,
                "would_block": True,
                "decision": "ERROR",
                "outcome_type": "SYSTEM_ERROR",
                "fail_mode": "fail_closed",
                "blocked_by": ["CONTEXT_PROVIDER_ERROR_FAIL_CLOSED"],
                "shadow_blocked_by": [],
                "applied_overrides": applied_overrides,
                "violations": [violation],
                "checks": [{
                    "rule": "SYSTEM_CONTEXT", "passed": False,
                    "code": "CONTEXT_PROVIDER_ERROR_FAIL_CLOSED", "detail": err_msg,
                }],
            }
            return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)

        entry = _num(safe_payload.get("entry_price"))
        stop = _num(safe_payload.get("stop_price"))
        raw_notional = _num(safe_payload.get("notional_usdt"))
        raw_qty = _num(safe_payload.get("quantity"))
        if (raw_notional is None or raw_notional <= 0) and raw_qty is not None and raw_qty > 0 and entry is not None and entry > 0:
            raw_notional = abs(raw_qty) * entry

        # Authoritative equity resolution:
        # When context_provider is attached, callers CANNOT inflate equity_usdt unless trust_request_equity=True.
        req_equity = _num(safe_payload.get("equity_usdt"))
        live_equity = self._live_equity(status) if self._context_provider is not None else None
        if self._context_provider is not None and not cfg.trust_request_equity:
            equity = live_equity
        else:
            equity = req_equity if (req_equity is not None and req_equity > 0) else live_equity

        # Exchange rounding filters: callers can NEVER weaken configured symbol_exchange_filters!
        cfg_flt = cfg.symbol_exchange_filters.get(sym, {})
        cfg_min_notional = _num(cfg_flt.get("min_notional"))
        cfg_step_size = _num(cfg_flt.get("step_size"))
        raw_req_min_not = safe_payload.get("min_notional")
        raw_req_step = safe_payload.get("step_size")
        req_min_notional = _num(raw_req_min_not)
        req_step_size = _num(raw_req_step)
        filter_error = (
            (raw_req_min_not is not None and (req_min_notional is None or req_min_notional < 0))
            or (raw_req_step is not None and (req_step_size is None or req_step_size < 0))
        )
        eff_min_notional = max(
            [v for v in (cfg_min_notional, req_min_notional) if v is not None and v > 0],
            default=None,
        )

        # Evaluate rounding under configured step_size AND request step_size separately,
        # picking whichever yields the STRICTER (larger) effective_notional so no caller
        # can ever bypass configured exchange step rounding with a smaller request step_size.
        eff_step_size: float | None = None
        effective_notional: float | None = None
        effective_qty: float | None = None
        rounding_amp = 1.0
        if raw_notional is not None and raw_notional > 0 and not filter_error:
            candidates: list[tuple[float, float | None, float, float | None]] = []
            if cfg_step_size is not None and cfg_step_size > 0:
                c_not, c_qty, c_amp = _apply_exchange_rounding(raw_notional, entry, eff_min_notional, cfg_step_size)
                candidates.append((c_not, c_qty, c_amp, cfg_step_size))
            if req_step_size is not None and req_step_size > 0:
                r_not, r_qty, r_amp = _apply_exchange_rounding(raw_notional, entry, eff_min_notional, req_step_size)
                candidates.append((r_not, r_qty, r_amp, req_step_size))
            if candidates:
                effective_notional, effective_qty, rounding_amp, eff_step_size = max(candidates, key=lambda x: x[0])
            else:
                effective_notional, effective_qty, rounding_amp = _apply_exchange_rounding(
                    raw_notional, entry, eff_min_notional, None
                )

        is_crypto = sec == "crypto"

        checks: list[dict[str, Any]] = []
        violations: list[dict[str, Any]] = []
        failed_codes: list[str] = []

        def record(rule: str, passed: bool, code: str, detail: str, details: dict[str, Any] | None = None) -> None:
            checks.append({"rule": rule, "passed": passed, "code": code, "detail": detail})
            if not passed:
                failed_codes.append(code)
                violations.append({
                    "policy": rule,
                    "code": code,
                    "reason": detail,
                    "details": details or {},
                })

        # 1. Input validity & mandatory structural stop-loss check
        if not sym or side not in ("LONG", "SHORT"):
            record("INPUT_SCHEMA", False, "INVALID_SYMBOL_OR_SIDE",
                   "symbol and side (LONG/SHORT) are required", {"symbol": sym, "side": side})
        elif filter_error:
            record("INPUT_SCHEMA", False, "INVALID_EXCHANGE_FILTER",
                   "min_notional and step_size must be non-negative",
                   {"min_notional": req_min_notional, "step_size": req_step_size})
        else:
            record("INPUT_SCHEMA", True, "OK", f"{sym} {side} (sector={sec})")

        stop_pct = None
        if entry is None or entry <= 0 or stop is None or stop <= 0:
            record("STOP_LOSS_REQUIRED", False, "STOP_PRICE_MISSING",
                   "Fail-Closed: positive entry_price and stop_price required",
                   {"entry_price": entry, "stop_price": stop})
        elif side == "LONG" and stop >= entry:
            record("STOP_LOSS_REQUIRED", False, "STOP_DIRECTION_INVALID",
                   f"LONG requires stop ({stop}) < entry ({entry})",
                   {"side": side, "entry_price": entry, "stop_price": stop})
        elif side == "SHORT" and stop <= entry:
            record("STOP_LOSS_REQUIRED", False, "STOP_DIRECTION_INVALID",
                   f"SHORT requires stop ({stop}) > entry ({entry})",
                   {"side": side, "entry_price": entry, "stop_price": stop})
        else:
            stop_pct = abs(entry - stop) / entry * 100.0
            record("STOP_LOSS_REQUIRED", True, "OK", f"stop distance {stop_pct:.2f}%")

        # 2. Per-asset stop-width ceiling (prevents wide-stop chase entries)
        max_stop_cap = cfg.symbol_max_stop_pct.get(
            sym, cfg.max_stop_distance_crypto_pct if is_crypto else cfg.max_stop_distance_equity_pct
        )
        if stop_pct is not None:
            if stop_pct > max_stop_cap + _FLOAT_EPS:
                record("MAX_STOP_DISTANCE", False, "FINAL_STOP_DISTANCE_INVALID",
                       f"stop width {stop_pct:.2f}% exceeds {max_stop_cap:.2f}% ceiling ({sec})",
                       {"stop_pct": round(stop_pct, 4), "max_stop_pct": max_stop_cap, "sector": sec})
            else:
                record("MAX_STOP_DISTANCE", True, "OK", f"{stop_pct:.2f}% <= {max_stop_cap:.2f}%")

        # 3. Single-trade risk budget check (exact cap — NO 5% tolerance; real MIN_NOTIONAL / step_size round-up)
        if effective_notional is not None and effective_notional > 0 and stop_pct is not None and equity is not None and equity > 0:
            est_loss_pct = (effective_notional * (stop_pct / 100.0)) / equity * 100.0
            risk_details = {
                "projected_loss_pct": round(est_loss_pct, 4),
                "limit_pct": cfg.max_loss_per_trade_pct,
                "raw_notional": round(raw_notional or effective_notional, 4),
                "effective_notional": round(effective_notional, 4),
                "rounding_amplification": round(rounding_amp, 4),
                "min_notional": eff_min_notional,
                "step_size": eff_step_size,
            }
            if est_loss_pct > cfg.max_loss_per_trade_pct + _FLOAT_EPS:
                amp_note = f" (rounded up {rounding_amp:.2f}x from {raw_notional:.2f} -> {effective_notional:.2f})" if rounding_amp > 1.001 else ""
                record("MAX_LOSS_PER_TRADE", False, "TRADE_RISK_EXCEEDS_LIMIT",
                       f"projected loss {est_loss_pct:.2f}% > max_loss_per_trade_pct {cfg.max_loss_per_trade_pct:.2f}%{amp_note}",
                       risk_details)
            else:
                record("MAX_LOSS_PER_TRADE", True, "OK",
                       f"projected loss {est_loss_pct:.2f}% <= {cfg.max_loss_per_trade_pct:.2f}%")
        elif effective_notional is None or effective_notional <= 0 or equity is None or equity <= 0:
            if cfg.require_risk_inputs:
                record("MAX_LOSS_PER_TRADE", False, "RISK_INPUT_MISSING_FAIL_CLOSED",
                       "Fail-Closed: positive notional_usdt (or quantity) and equity_usdt required to enforce max_loss_per_trade_pct",
                       {"notional_usdt": raw_notional, "equity_usdt": equity, "stop_pct": stop_pct})
            else:
                record("MAX_LOSS_PER_TRADE", True, "SKIPPED_BY_CONFIG",
                       "require_risk_inputs=False: notional_usdt or equity_usdt omitted")
        else:
            record("MAX_LOSS_PER_TRADE", False, "RISK_UNCOMPUTABLE_INVALID_STOP",
                   "Fail-Closed: cannot compute projected trade loss without a valid stop_price",
                   {"notional_usdt": raw_notional, "equity_usdt": equity, "stop_pct": stop_pct})

        # 4. Live exposure, leverage, sector slot cap & existing stop coverage
        # Server-authoritative positions when context_provider is attached (unless trust_request_positions=True).
        status_age_s = self._status_age_seconds(status, now) if self._context_provider is not None else None
        news_age_s = self._news_age_seconds(news, now) if self._context_provider is not None else None
        enforce_freshness = cfg.require_live_context and cfg.context_max_age_seconds > 0

        # Independent account snapshot (`status`) freshness check: fresh `news` can NEVER mask stale equity/positions!
        uses_server_account_state = self._context_provider is not None and (
            not cfg.trust_request_positions or not cfg.trust_request_equity
        )
        if uses_server_account_state and enforce_freshness:
            if status_age_s is None:
                record("ACCOUNT_CONTEXT_FRESHNESS", False, "ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED",
                       "Fail-Closed: authoritative status snapshot missing valid captured_at/checked_at timestamp",
                       {"max_age_seconds": cfg.context_max_age_seconds})
            elif status_age_s > cfg.context_max_age_seconds:
                age_detail = "future_clock_skew" if math.isinf(status_age_s) else f"{int(status_age_s)}s"
                record("ACCOUNT_CONTEXT_FRESHNESS", False, "ACCOUNT_CONTEXT_STALE_FAIL_CLOSED",
                       f"Fail-Closed: account status snapshot age {age_detail} > {int(cfg.context_max_age_seconds)}s",
                       {
                           "status_age_seconds": None if math.isinf(status_age_s) else round(status_age_s, 1),
                           "max_age_seconds": cfg.context_max_age_seconds,
                       })
            else:
                record("ACCOUNT_CONTEXT_FRESHNESS", True, "OK",
                       f"status_age={int(status_age_s)}s <= {int(cfg.context_max_age_seconds)}s")

        request_positions_ignored = False
        if self._context_provider is not None:
            if cfg.trust_request_positions and isinstance(safe_payload.get("open_positions"), list):
                live_pos: list[dict[str, Any]] | None = [
                    p for p in safe_payload["open_positions"] if isinstance(p, dict)
                ]
            else:
                if "open_positions" in safe_payload and safe_payload.get("open_positions") is not None:
                    request_positions_ignored = True
                live_pos = self._live_positions(status)
        else:
            raw_pos = safe_payload.get("open_positions")
            if isinstance(raw_pos, list):
                live_pos = [p for p in raw_pos if isinstance(p, dict)]
            else:
                live_pos = None

        if live_pos is None:
            if cfg.require_risk_inputs:
                record("EXISTING_STOP_COVERAGE", False, "POSITION_STATE_MISSING_FAIL_CLOSED",
                       "Fail-Closed: authoritative open_positions list required (pass open_positions=[] or attach context_provider)",
                       {"has_context_provider": self._context_provider is not None})
                record("MAX_OPEN_POSITIONS", False, "POSITION_STATE_MISSING_FAIL_CLOSED",
                       "Fail-Closed: open_positions unavailable for slot check")
                record("SECTOR_SLOT_CAP", False, "POSITION_STATE_MISSING_FAIL_CLOSED",
                       "Fail-Closed: open_positions unavailable for sector check")
                record("TOTAL_LEVERAGE_CAP", False, "POSITION_STATE_MISSING_FAIL_CLOSED",
                       "Fail-Closed: open_positions unavailable for leverage check")
            else:
                live_pos = []

        if live_pos is not None:
            open_syms = [normalize_symbol(p.get("pair") or p.get("symbol")) for p in live_pos]
            same_sec_cnt = sum(1 for s in open_syms if sector_of(s, cfg.custom_sectors) == sec)
            unprotected: list[str] = []
            unprotected_reasons: dict[str, str] = {}
            for p in live_pos:
                psym = normalize_symbol(p.get("pair") or p.get("symbol")) or "UNKNOWN"
                stop_ok, stop_reason = _check_open_position_stop(p)
                if not stop_ok:
                    unprotected.append(psym)
                    unprotected_reasons[psym] = stop_reason

            if cfg.fail_closed_on_unprotected and unprotected:
                record("EXISTING_STOP_COVERAGE", False, "EXISTING_POSITION_UNPROTECTED",
                       f"Fail-Closed: open position(s) missing valid positive exchange stop-loss: {', '.join(unprotected[:5])}",
                       {"unprotected_symbols": unprotected[:10], "reasons": unprotected_reasons})
            else:
                record("EXISTING_STOP_COVERAGE", True, "OK", f"{len(live_pos)} open positions verified")

            is_addon_exempt = cfg.allow_addon_bypass_caps and (sym in open_syms)
            if len(live_pos) >= cfg.max_open_positions and not is_addon_exempt:
                record("MAX_OPEN_POSITIONS", False, "POSITION_SLOT_FULL",
                       f"open {len(live_pos)} >= limit {cfg.max_open_positions}",
                       {"open_count": len(live_pos), "limit": cfg.max_open_positions, "is_addon": sym in open_syms})
            else:
                record("MAX_OPEN_POSITIONS", True, "OK", f"open {len(live_pos)} / {cfg.max_open_positions}")

            sec_limit = cfg.max_other_sector_positions if sec == "other" else cfg.max_sector_positions
            if same_sec_cnt >= sec_limit and not is_addon_exempt:
                record("SECTOR_SLOT_CAP", False, "SECTOR_CORRELATION_CAP",
                       f"sector {sec} has {same_sec_cnt} >= {sec_limit}",
                       {"sector": sec, "sector_open": same_sec_cnt, "limit": sec_limit, "is_addon": sym in open_syms})
            else:
                record("SECTOR_SLOT_CAP", True, "OK", f"sector {sec}: {same_sec_cnt} / {sec_limit}")

            if effective_notional is not None and effective_notional > 0 and equity is not None and equity > 0:
                cur_notional = 0.0
                missing_notional_syms: list[str] = []
                for p in live_pos:
                    p_not, ok_not = _position_notional(p)
                    if not ok_not:
                        missing_notional_syms.append(normalize_symbol(p.get("pair") or p.get("symbol")) or "UNKNOWN")
                    else:
                        cur_notional += p_not
                if missing_notional_syms and cfg.require_risk_inputs:
                    record("TOTAL_LEVERAGE_CAP", False, "POSITION_NOTIONAL_MISSING_FAIL_CLOSED",
                           f"Fail-Closed: open position(s) missing computable notional: {', '.join(missing_notional_syms[:5])}",
                           {"symbols": missing_notional_syms[:10]})
                else:
                    proj_lev = (cur_notional + effective_notional) / equity
                    if proj_lev > cfg.max_total_leverage + _FLOAT_EPS:
                        record("TOTAL_LEVERAGE_CAP", False, "LEVERAGE_EXCEEDS_LIMIT",
                               f"projected {proj_lev:.2f}x > {cfg.max_total_leverage:.2f}x",
                               {
                                   "projected_leverage": round(proj_lev, 3),
                                   "limit": cfg.max_total_leverage,
                                   "current_notional": round(cur_notional, 2),
                                   "effective_order_notional": round(effective_notional, 2),
                               })
                    else:
                        record("TOTAL_LEVERAGE_CAP", True, "OK",
                               f"projected {proj_lev:.2f}x <= {cfg.max_total_leverage:.2f}x")
            elif cfg.require_risk_inputs:
                record("TOTAL_LEVERAGE_CAP", False, "LEVERAGE_INPUT_MISSING_FAIL_CLOSED",
                       "Fail-Closed: positive notional_usdt and equity_usdt required to enforce max_total_leverage",
                       {"notional_usdt": raw_notional, "equity_usdt": equity})
            else:
                record("TOTAL_LEVERAGE_CAP", True, "SKIPPED_BY_CONFIG",
                       "require_risk_inputs=False: notional_usdt or equity_usdt omitted")

        # 5. Macro FOMC blackout & US ±24h earnings guard (independent `news` timestamp freshness enforced!)
        has_calendar = self._context_provider is not None and isinstance(news.get("calendar"), list)
        news_ts_missing = enforce_freshness and news_age_s is None
        news_stale = (
            cfg.context_max_age_seconds > 0
            and news_age_s is not None
            and news_age_s > cfg.context_max_age_seconds
        )
        cal = news.get("calendar") if has_calendar else []

        fomc_hits = []
        earn_hits = []
        for row in cal:
            if not isinstance(row, dict):
                continue
            dt = _parse_iso(row.get("scheduled_at") or row.get("pub_time") or row.get("start_date") or row.get("event_date"))
            if not dt:
                continue
            hrs = (dt - now).total_seconds() / 3600.0
            row_sym = normalize_symbol(row.get("symbol"))
            title = str(row.get("title") or "").strip()
            if cfg.earnings_guard_enabled and row_sym and row_sym == sym and -24.0 <= hrs <= 24.0:
                earn_hits.append(f"{row_sym} earnings in {hrs:+.1f}h")
            elif (cfg.fomc_blackout_enabled and title
                  and any(k in title.upper() for k in MACRO_KEYWORDS)
                  and -1.0 <= hrs <= cfg.fomc_blackout_hours):
                fomc_hits.append(f"{title[:40]} ({hrs:+.1f}h)")

        if not cfg.fomc_blackout_enabled:
            record("MACRO_BLACKOUT", True, "DISABLED_BY_CONFIG", "fomc_blackout_enabled=False")
        elif not has_calendar:
            if cfg.require_live_context:
                record("MACRO_BLACKOUT", False, "MACRO_CONTEXT_UNAVAILABLE_FAIL_CLOSED",
                       "Fail-Closed: fomc_blackout_enabled=True requires live calendar context_provider",
                       {"has_context_provider": self._context_provider is not None})
            else:
                record("MACRO_BLACKOUT", True, "SKIPPED_NO_CONTEXT_BY_CONFIG",
                       "require_live_context=False: calendar context not attached")
        elif news_ts_missing:
            record("MACRO_BLACKOUT", False, "MACRO_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED",
                   "Fail-Closed: calendar news snapshot missing valid checked_at/captured_at timestamp",
                   {"max_age_seconds": cfg.context_max_age_seconds})
        elif news_stale:
            age_txt = "future_clock_skew" if math.isinf(news_age_s or 0.0) else f"{int(news_age_s or 0)}s"
            record("MACRO_BLACKOUT", False, "MACRO_CONTEXT_STALE_FAIL_CLOSED",
                   f"Fail-Closed: calendar context age {age_txt} > {int(cfg.context_max_age_seconds)}s",
                   {"context_age_seconds": None if math.isinf(news_age_s or 0.0) else round(news_age_s or 0.0, 1), "max_age_seconds": cfg.context_max_age_seconds})
        elif fomc_hits:
            record("MACRO_BLACKOUT", False, "FOMC_MACRO_BLACKOUT_ACTIVE", "; ".join(fomc_hits[:2]),
                   {"events": fomc_hits[:2], "window_hours": cfg.fomc_blackout_hours})
        else:
            record("MACRO_BLACKOUT", True, "OK", f"fomc_window={cfg.fomc_blackout_hours:.0f}h clear")

        if not cfg.earnings_guard_enabled:
            record("EARNINGS_GUARD", True, "DISABLED_BY_CONFIG", "earnings_guard_enabled=False")
        elif not has_calendar:
            if cfg.require_live_context:
                record("EARNINGS_GUARD", False, "EARNINGS_CONTEXT_UNAVAILABLE_FAIL_CLOSED",
                       "Fail-Closed: earnings_guard_enabled=True requires live calendar context_provider",
                       {"has_context_provider": self._context_provider is not None})
            else:
                record("EARNINGS_GUARD", True, "SKIPPED_NO_CONTEXT_BY_CONFIG",
                       "require_live_context=False: calendar context not attached")
        elif news_ts_missing:
            record("EARNINGS_GUARD", False, "EARNINGS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED",
                   "Fail-Closed: earnings calendar snapshot missing valid checked_at/captured_at timestamp",
                   {"max_age_seconds": cfg.context_max_age_seconds})
        elif news_stale:
            age_txt = "future_clock_skew" if math.isinf(news_age_s or 0.0) else f"{int(news_age_s or 0)}s"
            record("EARNINGS_GUARD", False, "EARNINGS_CONTEXT_STALE_FAIL_CLOSED",
                   f"Fail-Closed: calendar context age {age_txt} > {int(cfg.context_max_age_seconds)}s",
                   {"context_age_seconds": None if math.isinf(news_age_s or 0.0) else round(news_age_s or 0.0, 1), "max_age_seconds": cfg.context_max_age_seconds})
        elif earn_hits:
            record("EARNINGS_GUARD", False, "EARNINGS_WINDOW_24H_PROTECTION", "; ".join(earn_hits[:2]),
                   {"events": earn_hits[:2]})
        else:
            record("EARNINGS_GUARD", True, "OK", "no ±24h earnings conflict")

        # 6. News Catalyst VETO gate (24h freshness & independent status/news freshness enforced)
        has_catalyst_block = self._context_provider is not None and isinstance(status.get("catalyst_veto"), dict)
        has_events_list = self._context_provider is not None and isinstance(news.get("events"), list)
        has_news_context = has_catalyst_block or has_events_list

        veto_ts_missing = enforce_freshness and (
            (has_events_list and news_age_s is None)
            or (has_catalyst_block and status_age_s is None)
        )
        veto_stale_ages = []
        if cfg.context_max_age_seconds > 0:
            if has_events_list and news_age_s is not None and news_age_s > cfg.context_max_age_seconds:
                veto_stale_ages.append(news_age_s)
            if has_catalyst_block and status_age_s is not None and status_age_s > cfg.context_max_age_seconds:
                veto_stale_ages.append(status_age_s)
        veto_stale = len(veto_stale_ages) > 0

        veto_hits = []
        max_age_sec = cfg.news_freshness_hours * 3600.0
        if cfg.news_veto_enabled and has_news_context and not veto_ts_missing and not veto_stale and sym:
            cv_active = (status.get("catalyst_veto") or {}).get("active") or {}
            if isinstance(cv_active, dict):
                for k, vrow in cv_active.items():
                    if normalize_symbol(k) != sym or not isinstance(vrow, dict):
                        continue
                    until_dt = _parse_iso(vrow.get("until"))
                    if until_dt and until_dt <= now:
                        continue
                    verdict = str(vrow.get("verdict") or "").upper()
                    if (side == "SHORT" and "BULLISH" in verdict) or (side == "LONG" and "BEARISH" in verdict) or not verdict:
                        veto_hits.append(str(vrow.get("summary_zh") or vrow.get("headline") or verdict or "CATALYST_VETO"))
            for ev in (news.get("events") or []):
                if not isinstance(ev, dict):
                    continue
                if "VETO" not in str(ev.get("use_state") or "").upper():
                    continue
                maps = [normalize_symbol(m.get("symbol") or m.get("pair")) for m in (ev.get("mappings") or []) if isinstance(m, dict)]
                if sym not in maps:
                    continue
                rec0 = (ev.get("records") or [{}])[0]
                pub_dt = _parse_iso(rec0.get("published_at") or rec0.get("available_at"))
                if pub_dt and (now - pub_dt).total_seconds() > max_age_sec:
                    continue
                veto_hits.append(str(rec0.get("title") or ev.get("title") or "CATALYST_VETO")[:80])

        if not cfg.news_veto_enabled:
            record("NEWS_CATALYST_VETO", True, "DISABLED_BY_CONFIG", "news_veto_enabled=False")
        elif not has_news_context:
            if cfg.require_live_context:
                record("NEWS_CATALYST_VETO", False, "NEWS_CONTEXT_UNAVAILABLE_FAIL_CLOSED",
                       "Fail-Closed: news_veto_enabled=True requires live news/catalyst context_provider",
                       {"has_context_provider": self._context_provider is not None})
            else:
                record("NEWS_CATALYST_VETO", True, "SKIPPED_NO_CONTEXT_BY_CONFIG",
                       "require_live_context=False: news context not attached")
        elif veto_ts_missing:
            record("NEWS_CATALYST_VETO", False, "NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED",
                   "Fail-Closed: news/catalyst snapshot missing valid checked_at/captured_at timestamp",
                   {"max_age_seconds": cfg.context_max_age_seconds})
        elif veto_stale:
            worst_age = max(veto_stale_ages)
            age_txt = "future_clock_skew" if math.isinf(worst_age) else f"{int(worst_age)}s"
            record("NEWS_CATALYST_VETO", False, "NEWS_CONTEXT_STALE_FAIL_CLOSED",
                   f"Fail-Closed: news/catalyst context age {age_txt} > {int(cfg.context_max_age_seconds)}s",
                   {"context_age_seconds": None if math.isinf(worst_age) else round(worst_age, 1), "max_age_seconds": cfg.context_max_age_seconds})
        elif veto_hits:
            record("NEWS_CATALYST_VETO", False, "CATALYST_VETO_ACTIVE", veto_hits[0],
                   {"headlines": veto_hits[:2]})
        else:
            record("NEWS_CATALYST_VETO", True, "OK", "no active counter-catalyst veto")

        # 8. Holiday / thin-market operational entry_pause switch (blocks brand-new entries only)
        if ep.get("active"):
            ep_detail = str(ep.get("reason") or "Holiday / thin-market entry pause active")
            if ep.get("until"):
                ep_detail += f" (until {ep['until']})"
            record("ENTRY_PAUSE", False, REASON_ENTRY_PAUSE_ACTIVE, ep_detail,
                   {"reason": ep.get("reason"), "until": ep.get("until"), "remaining_minutes": ep.get("remaining_minutes")})
        else:
            record("ENTRY_PAUSE", True, "OK", "entry pause inactive")

        would_block = len(failed_codes) > 0
        if not would_block:
            allow = True
            decision = "ALLOW"
            outcome_type = "PASS"
            blocked_by: list[str] = []
            shadow_blocked_by: list[str] = []
        elif mode == "shadow":
            allow = True
            decision = "SHADOW_ALLOW"
            outcome_type = "BUSINESS_REJECT"
            blocked_by = []
            shadow_blocked_by = list(failed_codes)
        else:
            allow = False
            decision = "DENY"
            outcome_type = "BUSINESS_REJECT"
            blocked_by = list(failed_codes)
            shadow_blocked_by = []

        elapsed_s = time.perf_counter() - t0
        receipt: dict[str, Any] = {
            "schema": SCHEMA_VERSION,
            "request_id": req_id,
            "rule_version": RULE_VERSION,
            "config_sha256": config_sha256,
            "checked_at": now.isoformat(),
            "latency_ms": round(elapsed_s * 1000.0, 3),
            "mode": mode,
            "account_id": account_id,
            "strategy_id": strategy_id,
            "symbol": sym,
            "side": side,
            "sector": sec,
            "allow": allow,
            "would_block": would_block,
            "decision": decision,
            "outcome_type": outcome_type,
            "fail_mode": "fail_closed",
            "blocked_by": blocked_by,
            "shadow_blocked_by": shadow_blocked_by,
            "applied_overrides": applied_overrides,
            "violations": violations,
            "checks": checks,
        }
        if mode_override_ignored:
            receipt["mode_override_ignored"] = True
        if request_positions_ignored:
            receipt["request_positions_ignored"] = True
        return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)
