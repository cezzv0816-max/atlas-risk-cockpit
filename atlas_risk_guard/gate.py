"""Atlas Risk Guard — Strategy-Agnostic Fail-Closed Local Pre-Trade Risk Gate (v1.4).

Zero order execution, zero strategy logic, zero third-party dependencies.
Features:
  - 7 Fail-Closed risk checks with structured violation objects (policy/code/reason/details).
  - Global or per-request `enforce` | `shadow` mode (shadow records would-be blocks without blocking).
  - Multi-tenant / multi-strategy tagging (`account_id`, `strategy_id`) with filtered audit queries.
  - Tamper-evident JSONL audit log (`seq`, `prev_sha256`, `entry_sha256`) + chain verifier.
  - Explicit separation of BUSINESS_REJECT vs SYSTEM_ERROR (corrupted config fails closed!).
  - Zero-dependency Prometheus `/metrics` exposition.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
import hashlib
import json
import pathlib
import re
import secrets
import threading
import time
from typing import Any, Callable

from .entry_pause import (
    REASON_ENTRY_PAUSE_ACTIVE,
    REASON_ENTRY_PAUSE_INVALID,
    default_entry_pause_path,
    read_entry_pause,
)

SCHEMA_VERSION = "atlas_pre_trade_check_v1"
RULE_VERSION = "atlas-pretrade-v1.5"
MAX_AUDIT_LINES = 5000
GENESIS_HASH = "0" * 64
VALID_MODES = frozenset(("enforce", "shadow"))
LATENCY_BUCKETS = (0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 1.0)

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


def sector_of(sym: Any) -> str:
    s = normalize_symbol(sym)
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


@dataclass
class GateConfig:
    mode: str = "enforce"
    allow_request_mode_override: bool = True
    max_stop_distance_equity_pct: float = 6.0
    max_stop_distance_crypto_pct: float = 8.0
    symbol_max_stop_pct: dict[str, float] = field(default_factory=dict)
    max_loss_per_trade_pct: float = 1.0
    max_open_positions: int = 5
    max_sector_positions: int = 2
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
        "max_stop_distance_equity_pct",
        "max_stop_distance_crypto_pct",
        "symbol_max_stop_pct",
        "max_loss_per_trade_pct",
        "max_open_positions",
        "max_sector_positions",
        "max_total_leverage",
        "fail_closed_on_unprotected",
        "fomc_blackout_enabled",
        "fomc_blackout_hours",
        "earnings_guard_enabled",
        "news_veto_enabled",
        "news_freshness_hours",
    ))

    def validate(self) -> None:
        if self.mode not in VALID_MODES:
            raise ValueError(f"mode must be one of {sorted(VALID_MODES)}, got {self.mode!r}")
        for attr in ("max_stop_distance_equity_pct", "max_stop_distance_crypto_pct",
                     "max_loss_per_trade_pct", "max_total_leverage", "news_freshness_hours"):
            val = _num(getattr(self, attr))
            if val is None or val <= 0:
                raise ValueError(f"{attr} must be a positive number")
        if self.fomc_blackout_hours < 0:
            raise ValueError("fomc_blackout_hours must be >= 0")
        if not isinstance(self.max_open_positions, int) or self.max_open_positions < 1:
            raise ValueError("max_open_positions must be an int >= 1")
        if not isinstance(self.max_sector_positions, int) or self.max_sector_positions < 1:
            raise ValueError("max_sector_positions must be an int >= 1")
        for k, v in (self.symbol_max_stop_pct or {}).items():
            nv = _num(v)
            if nv is None or nv <= 0:
                raise ValueError(f"symbol_max_stop_pct[{k!r}] must be positive")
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
        cfg = GateConfig(
            mode=str(patch.get("mode", self.mode)).strip().lower(),
            allow_request_mode_override=bool(patch.get("allow_request_mode_override", self.allow_request_mode_override)),
            max_stop_distance_equity_pct=float(patch.get("max_stop_distance_equity_pct", self.max_stop_distance_equity_pct)),
            max_stop_distance_crypto_pct=float(patch.get("max_stop_distance_crypto_pct", self.max_stop_distance_crypto_pct)),
            symbol_max_stop_pct=merged_sym,
            max_loss_per_trade_pct=float(patch.get("max_loss_per_trade_pct", self.max_loss_per_trade_pct)),
            max_open_positions=int(patch.get("max_open_positions", self.max_open_positions)),
            max_sector_positions=int(patch.get("max_sector_positions", self.max_sector_positions)),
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
        raw_params_by = raw.get("params_by") or {}
        if not isinstance(raw_params_by, dict):
            raise ValueError("params_by must be a JSON object")
        cfg = cls(
            mode=str(raw.get("mode", "enforce")).strip().lower(),
            allow_request_mode_override=bool(raw.get("allow_request_mode_override", True)),
            max_stop_distance_equity_pct=float(raw.get("max_stop_distance_equity_pct", 6.0)),
            max_stop_distance_crypto_pct=float(raw.get("max_stop_distance_crypto_pct", 8.0)),
            symbol_max_stop_pct=overrides,
            max_loss_per_trade_pct=float(raw.get("max_loss_per_trade_pct", 1.0)),
            max_open_positions=int(raw.get("max_open_positions", 5)),
            max_sector_positions=int(raw.get("max_sector_positions", 2)),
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


def verify_audit_chain(audit_path: pathlib.Path | str) -> dict[str, Any]:
    """Verify tamper-evident monotonic seq & SHA-256 hash chain on pre_trade_audit.jsonl."""
    p = pathlib.Path(audit_path)
    if not p.exists():
        return {"ok": True, "checked": 0, "first_seq": None, "last_seq": None, "error": None}
    try:
        lines = [ln for ln in p.read_text(encoding="utf-8").splitlines() if ln.strip()]
    except OSError as exc:
        return {"ok": False, "checked": 0, "first_seq": None, "last_seq": None, "error": f"READ_ERROR: {exc}"}

    prev_hash = None
    prev_seq = None
    first_seq = None
    checked = 0
    for idx, raw in enumerate(lines, 1):
        try:
            rec = json.loads(raw)
        except ValueError as exc:
            return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "error": f"LINE_{idx}_INVALID_JSON: {exc}"}
        audit = rec.get("audit")
        if not isinstance(audit, dict):
            return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "error": f"LINE_{idx}_MISSING_AUDIT_BLOCK"}
        seq = audit.get("seq")
        claimed_prev = audit.get("prev_sha256")
        claimed_hash = audit.get("entry_sha256")
        if not isinstance(seq, int) or seq < 1 or not isinstance(claimed_hash, str):
            return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "error": f"LINE_{idx}_MALFORMED_AUDIT_FIELDS"}
        if first_seq is None:
            first_seq = seq
            if seq == 1 and claimed_prev != GENESIS_HASH:
                return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "error": f"LINE_{idx}_GENESIS_HASH_MISMATCH"}
        else:
            if seq != prev_seq + 1:
                return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "error": f"LINE_{idx}_SEQ_GAP: expected {prev_seq + 1}, got {seq}"}
            if claimed_prev != prev_hash:
                return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                        "error": f"LINE_{idx}_PREV_HASH_MISMATCH"}
        body = dict(rec)
        body["audit"] = {"seq": seq, "prev_sha256": claimed_prev}
        actual_hash = _canonical_hash(body)
        if actual_hash != claimed_hash:
            return {"ok": False, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq,
                    "error": f"LINE_{idx}_HASH_TAMPERED (seq={seq})"}
        prev_hash = claimed_hash
        prev_seq = seq
        checked += 1
    return {"ok": True, "checked": checked, "first_seq": first_seq, "last_seq": prev_seq, "error": None}


class PreTradeRiskGate:
    """Evaluates 7 Fail-Closed pre-trade guardrails locally, logs hash-chained receipts, and exports Prometheus metrics."""

    def __init__(
        self,
        data_dir: pathlib.Path | str = "data",
        config: GateConfig | None = None,
        config_path: pathlib.Path | str | None = None,
        context_provider: Callable[[], tuple[dict[str, Any], dict[str, Any]]] | None = None,
        entry_pause_path: pathlib.Path | str | None = None,
    ):
        self.data_dir = pathlib.Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.audit_path = self.data_dir / "pre_trade_audit.jsonl"
        self.entry_pause_path = pathlib.Path(entry_pause_path) if entry_pause_path else default_entry_pause_path(self.data_dir)
        self.canary_path = self.data_dir / "preflight_canary.json"
        self.config_path = pathlib.Path(config_path) if config_path else None
        self._static_config = config or GateConfig()
        self._context_provider = context_provider
        self._lock = threading.Lock()
        self._started_monotonic = time.monotonic()
        self._last_audit_ts: str | None = None
        self._last_canary: dict[str, Any] | None = None
        self._seq = 0
        self._prev_hash = GENESIS_HASH

        # In-memory Prometheus counters & latency histogram
        self._req_counts: dict[tuple[str, str, str], int] = {}
        self._reject_counts: dict[tuple[str, str, str], int] = {}
        self._error_counts: dict[tuple[str, str], int] = {}
        self._latency_buckets: dict[float, int] = {b: 0 for b in LATENCY_BUCKETS}
        self._latency_count = 0
        self._latency_sum = 0.0

        self._bootstrap_chain_tail()

    def _bootstrap_chain_tail(self) -> None:
        if not self.audit_path.exists():
            return
        try:
            lines = [ln for ln in self.audit_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
            if not lines:
                return
            last = json.loads(lines[-1])
            audit = last.get("audit") or {}
            if isinstance(audit.get("seq"), int) and isinstance(audit.get("entry_sha256"), str):
                self._seq = audit["seq"]
                self._prev_hash = audit["entry_sha256"]
                self._last_audit_ts = last.get("checked_at")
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
            "version": "1.5.1",
            "rule_version": RULE_VERSION,
            "mode": cfg.mode,
            "config_healthy": cfg.config_error is None,
            "config_error": cfg.config_error,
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
    def _live_positions(status: dict[str, Any]) -> list[dict[str, Any]]:
        op = status.get("operator_summary") or {}
        pe = op.get("position_exposure") or {}
        rows = pe.get("rows") or []
        return [r for r in rows if isinstance(r, dict)]

    @staticmethod
    def _live_equity(status: dict[str, Any]) -> float | None:
        op = status.get("operator_summary") or {}
        bal = op.get("account_balance") or {}
        for asset in (bal.get("assets") or []):
            if isinstance(asset, dict) and str(asset.get("asset") or "").upper() == "USDT":
                v = _num(asset.get("marginBalance") or asset.get("walletBalance"))
                if v and v > 0:
                    return v
        return _num(bal.get("total_wallet_balance"))

    def _commit_audit_and_metrics(self, receipt: dict[str, Any], elapsed_s: float) -> dict[str, Any]:
        with self._lock:
            self._seq += 1
            receipt["audit"] = {"seq": self._seq, "prev_sha256": self._prev_hash}
            entry_hash = _canonical_hash(receipt)
            receipt["audit"]["entry_sha256"] = entry_hash
            self._prev_hash = entry_hash
            self._last_audit_ts = receipt.get("checked_at")

            line = json.dumps(receipt, ensure_ascii=False)
            lines = []
            if self.audit_path.exists():
                try:
                    lines = [ln for ln in self.audit_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
                except Exception:
                    lines = []
            lines.append(line)
            if len(lines) > MAX_AUDIT_LINES:
                lines = lines[-MAX_AUDIT_LINES:]
            self.audit_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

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
        """Render Prometheus text exposition metrics (zero third-party deps)."""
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
        t0 = time.monotonic()
        now = datetime.now(timezone.utc)
        req_id = "ptc_" + secrets.token_hex(6)
        safe_payload = payload if isinstance(payload, dict) else {}
        account_id = sanitize_tenant_id(safe_payload.get("account_id") or safe_payload.get("tenant_id"), "default")
        strategy_id = sanitize_tenant_id(safe_payload.get("strategy_id"), "default")
        sym = normalize_symbol(safe_payload.get("symbol") or safe_payload.get("pair"))
        raw_side = str(safe_payload.get("side") or safe_payload.get("direction") or "").strip().upper()
        side = "LONG" if raw_side in ("BUY", "LONG") else ("SHORT" if raw_side in ("SELL", "SHORT") else raw_side)
        sec = sector_of(sym)

        base_cfg = self.active_config()
        cfg, applied_overrides = (base_cfg, []) if base_cfg.config_error is not None else base_cfg.resolve_for(account_id, strategy_id, sym)
        # System Fail-Closed check: corrupted or unreadable config MUST deny every order (even in shadow!)
        if cfg.config_error is not None:
            violation = {
                "policy": "SYSTEM_CONFIG",
                "code": "CONFIG_INVALID_FAIL_CLOSED",
                "reason": cfg.config_error,
                "details": {"fail_mode": "fail_closed"},
            }
            elapsed_s = time.monotonic() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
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
            elapsed_s = time.monotonic() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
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

        # Resolve mode (global or per-request shadow/enforce override)
        req_mode = str(safe_payload.get("mode") or "").strip().lower()
        mode = req_mode if (cfg.allow_request_mode_override and req_mode in VALID_MODES) else cfg.mode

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
            elapsed_s = time.monotonic() - t0
            receipt = {
                "schema": SCHEMA_VERSION,
                "request_id": req_id,
                "rule_version": RULE_VERSION,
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
                "violations": [violation],
                "checks": [{
                    "rule": "SYSTEM_CONTEXT", "passed": False,
                    "code": "CONTEXT_PROVIDER_ERROR_FAIL_CLOSED", "detail": err_msg,
                }],
            }
            return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)

        entry = _num(safe_payload.get("entry_price"))
        stop = _num(safe_payload.get("stop_price"))
        notional = _num(safe_payload.get("notional_usdt"))
        equity = _num(safe_payload.get("equity_usdt")) or self._live_equity(status)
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
            if stop_pct > max_stop_cap:
                record("MAX_STOP_DISTANCE", False, "FINAL_STOP_DISTANCE_INVALID",
                       f"stop width {stop_pct:.2f}% exceeds {max_stop_cap:.2f}% ceiling ({sec})",
                       {"stop_pct": round(stop_pct, 4), "max_stop_pct": max_stop_cap, "sector": sec})
            else:
                record("MAX_STOP_DISTANCE", True, "OK", f"{stop_pct:.2f}% <= {max_stop_cap:.2f}%")

        # 3. Single-trade risk budget check
        if notional is not None and notional > 0 and stop_pct is not None and equity and equity > 0:
            est_loss_pct = (notional * (stop_pct / 100.0)) / equity * 100.0
            if est_loss_pct > cfg.max_loss_per_trade_pct * 1.05:
                record("MAX_LOSS_PER_TRADE", False, "TRADE_RISK_EXCEEDS_LIMIT",
                       f"projected loss {est_loss_pct:.2f}% > max_loss_per_trade_pct {cfg.max_loss_per_trade_pct:.2f}%",
                       {"projected_loss_pct": round(est_loss_pct, 4), "limit_pct": cfg.max_loss_per_trade_pct})
            else:
                record("MAX_LOSS_PER_TRADE", True, "OK",
                       f"projected loss {est_loss_pct:.2f}% <= {cfg.max_loss_per_trade_pct:.2f}%")
        else:
            record("MAX_LOSS_PER_TRADE", True, "SKIPPED_NO_NOTIONAL",
                   "provide notional_usdt & equity_usdt to enforce risk-% cap")

        # 4. Live exposure, leverage, sector slot cap & existing stop coverage
        live_pos = safe_payload.get("open_positions")
        if not isinstance(live_pos, list):
            live_pos = self._live_positions(status)
        open_syms = [normalize_symbol(p.get("pair") or p.get("symbol")) for p in live_pos if isinstance(p, dict)]
        same_sec_cnt = sum(1 for s in open_syms if sector_of(s) == sec)
        unprotected = [
            normalize_symbol(p.get("pair") or p.get("symbol"))
            for p in live_pos
            if isinstance(p, dict) and not _num(p.get("exchange_stop_price"))
        ]

        if cfg.fail_closed_on_unprotected and unprotected:
            record("EXISTING_STOP_COVERAGE", False, "EXISTING_POSITION_UNPROTECTED",
                   f"Fail-Closed: open position(s) missing exchange stop-loss: {', '.join(unprotected[:5])}",
                   {"unprotected_symbols": unprotected[:10]})
        else:
            record("EXISTING_STOP_COVERAGE", True, "OK", f"{len(live_pos)} open positions verified")

        if len(live_pos) >= cfg.max_open_positions and sym not in open_syms:
            record("MAX_OPEN_POSITIONS", False, "POSITION_SLOT_FULL",
                   f"open {len(live_pos)} >= limit {cfg.max_open_positions}",
                   {"open_count": len(live_pos), "limit": cfg.max_open_positions})
        else:
            record("MAX_OPEN_POSITIONS", True, "OK", f"open {len(live_pos)} / {cfg.max_open_positions}")

        if sec != "other" and same_sec_cnt >= cfg.max_sector_positions and sym not in open_syms:
            record("SECTOR_SLOT_CAP", False, "SECTOR_CORRELATION_CAP",
                   f"sector {sec} has {same_sec_cnt} >= {cfg.max_sector_positions}",
                   {"sector": sec, "sector_open": same_sec_cnt, "limit": cfg.max_sector_positions})
        else:
            record("SECTOR_SLOT_CAP", True, "OK", f"sector {sec}: {same_sec_cnt} / {cfg.max_sector_positions}")

        if notional is not None and notional > 0 and equity and equity > 0:
            cur_notional = sum(
                abs(_num(p.get("net_notional")) or 0.0)
                for p in live_pos if isinstance(p, dict)
            )
            proj_lev = (cur_notional + notional) / equity
            if proj_lev > cfg.max_total_leverage:
                record("TOTAL_LEVERAGE_CAP", False, "LEVERAGE_EXCEEDS_LIMIT",
                       f"projected {proj_lev:.2f}x > {cfg.max_total_leverage:.2f}x",
                       {"projected_leverage": round(proj_lev, 3), "limit": cfg.max_total_leverage})
            else:
                record("TOTAL_LEVERAGE_CAP", True, "OK",
                       f"projected {proj_lev:.2f}x <= {cfg.max_total_leverage:.2f}x")

        # 5. Macro FOMC blackout & US ±24h earnings guard
        cal = news.get("calendar") or []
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

        if fomc_hits:
            record("MACRO_BLACKOUT", False, "FOMC_MACRO_BLACKOUT_ACTIVE", "; ".join(fomc_hits[:2]),
                   {"events": fomc_hits[:2], "window_hours": cfg.fomc_blackout_hours})
        else:
            record("MACRO_BLACKOUT", True, "OK", f"fomc_window={cfg.fomc_blackout_hours:.0f}h clear")

        if earn_hits:
            record("EARNINGS_GUARD", False, "EARNINGS_WINDOW_24H_PROTECTION", "; ".join(earn_hits[:2]),
                   {"events": earn_hits[:2]})
        else:
            record("EARNINGS_GUARD", True, "OK", "no ±24h earnings conflict")

        # 6. News Catalyst VETO gate (24h freshness enforced)
        veto_hits = []
        max_age_sec = cfg.news_freshness_hours * 3600.0
        if cfg.news_veto_enabled and sym:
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

        if veto_hits:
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

        elapsed_s = time.monotonic() - t0
        receipt = {
            "schema": SCHEMA_VERSION,
            "request_id": req_id,
            "rule_version": RULE_VERSION,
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
        return receipt if dry_run else self._commit_audit_and_metrics(receipt, elapsed_s)
