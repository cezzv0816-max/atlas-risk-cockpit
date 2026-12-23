"""Atlas Risk Guard — Fail-Closed local Pre-Trade Risk Gate & strategy integration SDK.

Zero third-party runtime dependencies (Python 3.10+ stdlib only).
"""
from .audit_report import build_audit_report, render_html_report, render_markdown_report
from .client import AtlasGuardClient, RiskGateDenied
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

__version__ = "1.4.0"
__all__ = [
    "__version__",
    "RULE_VERSION",
    "SCHEMA_VERSION",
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
]
