"""Atlas Risk Guard — Fail-Closed local Pre-Trade Risk Gate & strategy integration SDK.

Zero third-party runtime dependencies (Python 3.10+ stdlib only).
"""
from ._version import __version__
from .audit_report import build_audit_report, render_html_report, render_markdown_report
from .client import AtlasGuardClient, RiskGateDenied
from .entry_pause import (
    ENTRY_PAUSE_SCHEMA,
    REASON_ENTRY_PAUSE_ACTIVE,
    REASON_ENTRY_PAUSE_INVALID,
    read_entry_pause,
    write_entry_pause,
)
from .gate import (
    GateConfig,
    PreTradeRiskGate,
    RULE_VERSION,
    SCHEMA_VERSION,
    normalize_symbol,
    sector_of,
    verify_audit_chain,
)
from .mixin import AtlasGuardMixin, atlas_guard
from .preflight_canary import CANARY_SCHEMA, run_preflight_canary
from .server import create_production_server, make_json_file_context_provider

__all__ = [
    "__version__",
    "RULE_VERSION",
    "SCHEMA_VERSION",
    "ENTRY_PAUSE_SCHEMA",
    "CANARY_SCHEMA",
    "REASON_ENTRY_PAUSE_ACTIVE",
    "REASON_ENTRY_PAUSE_INVALID",
    "GateConfig",
    "PreTradeRiskGate",
    "AtlasGuardClient",
    "AtlasGuardMixin",
    "RiskGateDenied",
    "atlas_guard",
    "normalize_symbol",
    "sector_of",
    "verify_audit_chain",
    "build_audit_report",
    "render_markdown_report",
    "render_html_report",
    "read_entry_pause",
    "write_entry_pause",
    "run_preflight_canary",
    "create_production_server",
    "make_json_file_context_provider",
]
