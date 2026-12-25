"""Comprehensive adversarial stdlib unittest suite for Atlas Risk Guard v1.6.

Covers every Fail-Closed invariant, exchange filter rounding, anti-bypass protections,
cross-process append-only audit chain + HMAC + head-truncation verification,
authenticated production server boundaries, and hardened interactive demo server.
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import json
import pathlib
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from adapter.demo_server import create_server
from atlas_risk_guard import (
    AtlasGuardClient,
    AtlasGuardMixin,
    GateConfig,
    PreTradeRiskGate,
    RiskGateDenied,
    __version__,
    atlas_guard,
    build_audit_report,
    create_production_server,
    read_entry_pause,
    render_html_report,
    render_markdown_report,
    run_preflight_canary,
    verify_audit_chain,
    write_entry_pause,
)


def _fresh_clean_context(equity: float = 1000.0, positions: list[dict] | None = None):
    def _provider():
        now = datetime.now(timezone.utc)
        st = {
            "captured_at": now.isoformat(),
            "operator_summary": {
                "position_exposure": {"rows": list(positions or [])},
                "account_balance": {"equity": equity},
            },
            "catalyst_veto": {"active": {}},
        }
        nw = {"checked_at": now.isoformat(), "calendar": [], "events": []}
        return st, nw
    return _provider


def _http_call(
    url: str,
    *,
    method: str = "GET",
    body: bytes | None = None,
    headers: dict[str, str] | None = None,
) -> tuple[int, dict]:
    req = urllib.request.Request(url, data=body, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=3.0) as resp:
            raw = resp.read().decode("utf-8")
            try:
                return resp.status, json.loads(raw)
            except ValueError:
                return resp.status, {"raw": raw}
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8")
        try:
            return exc.code, json.loads(raw)
        except ValueError:
            return exc.code, {"raw": raw}


class TestPreTradeRiskGateCore(unittest.TestCase):
    def test_01_allow_and_structured_deny_violations(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(mode="enforce"),
            )
            ok = gate.evaluate({
                "account_id": "acct-alpha",
                "strategy_id": "donchian-4h",
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 90500.0,
                "notional_usdt": 200.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertTrue(ok["allow"])
            self.assertEqual(ok["decision"], "ALLOW")
            self.assertEqual(ok["outcome_type"], "PASS")
            self.assertEqual(ok["account_id"], "acct-alpha")
            self.assertEqual(ok["audit"]["seq"], 1)
            self.assertIsNotNone(ok["config_sha256"])

            # Wide-stop equity rejection (NBIS 8.22% > 6.0%)
            denied = gate.evaluate({
                "account_id": "acct-beta",
                "strategy_id": "ai-breakout",
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 84.88,
                "stop_price": 91.86,
                "notional_usdt": 120.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertFalse(denied["allow"])
            self.assertTrue(denied["would_block"])
            self.assertEqual(denied["decision"], "DENY")
            self.assertEqual(denied["outcome_type"], "BUSINESS_REJECT")
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", denied["blocked_by"])
            v0 = denied["violations"][0]
            self.assertEqual(v0["policy"], "MAX_STOP_DISTANCE")
            self.assertEqual(v0["code"], "FINAL_STOP_DISTANCE_INVALID")
            self.assertIn("stop_pct", v0["details"])
            self.assertEqual(denied["audit"]["seq"], 2)

            # Tenant-filtered history & hash chain verification
            only_alpha = gate.history(account_id="acct-alpha")
            self.assertEqual(len(only_alpha), 1)
            self.assertEqual(only_alpha[0]["symbol"], "BTC")
            chain = verify_audit_chain(gate.audit_path)
            self.assertTrue(chain["ok"])
            self.assertEqual(chain["checked"], 2)
            self.assertEqual(chain["trust_model"], "LOCAL_HASH_CHAIN_ONLY")

            # Tamper a single character in audit log -> verify_audit_chain MUST detect it
            raw = gate.audit_path.read_text(encoding="utf-8")
            gate.audit_path.write_text(raw.replace("acct-beta", "acct-hack"), encoding="utf-8")
            tampered = verify_audit_chain(gate.audit_path)
            self.assertFalse(tampered["ok"])
            self.assertIn("HASH_TAMPERED", tampered["error"])

    def test_02_fail_closed_when_notional_or_equity_missing(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="enforce"))
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 91000.0,
                "open_positions": [],
            })
            self.assertFalse(res["allow"])
            self.assertIn("RISK_INPUT_MISSING_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("LEVERAGE_INPUT_MISSING_FAIL_CLOSED", res["blocked_by"])

            # Zero equity also fails closed
            res_zero = gate.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 91000.0,
                "notional_usdt": 100.0,
                "equity_usdt": 0.0,
                "open_positions": [],
            })
            self.assertFalse(res_zero["allow"])
            self.assertIn("RISK_INPUT_MISSING_FAIL_CLOSED", res_zero["blocked_by"])

    def test_03_fail_closed_when_open_positions_missing_without_context_provider(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="enforce"))
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 91000.0,
                "notional_usdt": 150.0,
                "equity_usdt": 1000.0,
                # Intentionally omits open_positions!
            })
            self.assertFalse(res["allow"])
            self.assertIn("POSITION_STATE_MISSING_FAIL_CLOSED", res["blocked_by"])

    def test_04_fail_closed_when_macro_earnings_news_context_missing_or_stale(self):
        with tempfile.TemporaryDirectory() as td:
            # Default GateConfig() enables FOMC + Earnings + News with require_live_context=True
            gate_no_ctx = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            res = gate_no_ctx.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 91000.0,
                "notional_usdt": 150.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertFalse(res["allow"])
            self.assertIn("MACRO_CONTEXT_UNAVAILABLE_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("EARNINGS_CONTEXT_UNAVAILABLE_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("NEWS_CONTEXT_UNAVAILABLE_FAIL_CLOSED", res["blocked_by"])

            # Stale context (> 600s old) MUST fail closed
            old_ts = (datetime.now(timezone.utc) - timedelta(minutes=25)).isoformat()
            stale_provider = lambda: (
                {
                    "captured_at": old_ts,
                    "operator_summary": {
                        "position_exposure": {"rows": []},
                        "account_balance": {"equity": 1000.0},
                    },
                    "catalyst_veto": {"active": {}},
                },
                {"checked_at": old_ts, "calendar": [], "events": []},
            )
            gate_stale = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"), context_provider=stale_provider)
            res_stale = gate_stale.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 91000.0,
                "notional_usdt": 150.0,
            })
            self.assertFalse(res_stale["allow"])
            self.assertIn("MACRO_CONTEXT_STALE_FAIL_CLOSED", res_stale["blocked_by"])
            self.assertIn("EARNINGS_CONTEXT_STALE_FAIL_CLOSED", res_stale["blocked_by"])
            self.assertIn("NEWS_CONTEXT_STALE_FAIL_CLOSED", res_stale["blocked_by"])

    def test_05_exact_risk_cap_no_five_percent_tolerance(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(mode="enforce", max_loss_per_trade_pct=1.0),
            )
            # Exact 1.00% projected loss -> ALLOW
            ok = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 95.0,  # 5.00% stop
                "notional_usdt": 200.0, "equity_usdt": 1000.0,  # 200 * 5% / 1000 = 1.00%
                "open_positions": [],
            })
            self.assertTrue(ok["allow"])

            # 1.01% projected loss (previously passed under hidden 1.05x tolerance!) -> MUST DENY
            denied = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 95.0,  # 5.00% stop
                "notional_usdt": 202.0, "equity_usdt": 1000.0,  # 202 * 5% / 1000 = 1.01%
                "open_positions": [],
            })
            self.assertFalse(denied["allow"])
            self.assertIn("TRADE_RISK_EXCEEDS_LIMIT", denied["blocked_by"])

    def test_06_min_notional_and_step_size_round_up_recomputes_risk_and_leverage(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(
                    mode="enforce",
                    max_loss_per_trade_pct=1.0,
                    max_total_leverage=1.0,
                    symbol_exchange_filters={"NVDA": {"min_notional": 100.0, "step_size": 0.1}},
                ),
            )
            # Raw notional $56 on $350 account at 5% stop looks like 0.80% risk,
            # but MIN_NOTIONAL=$100 + step_size=0.1 rounds up to $100 -> 1.43% risk -> MUST DENY!
            res = gate.evaluate({
                "symbol": "NVDA/USDT:USDT",
                "side": "LONG",
                "entry_price": 100.0,
                "stop_price": 95.0,
                "notional_usdt": 56.0,
                "equity_usdt": 350.0,
                "open_positions": [],
            })
            self.assertFalse(res["allow"])
            self.assertIn("TRADE_RISK_EXCEEDS_LIMIT", res["blocked_by"])
            v = [x for x in res["violations"] if x["code"] == "TRADE_RISK_EXCEEDS_LIMIT"][0]
            self.assertGreater(v["details"]["rounding_amplification"], 1.75)
            self.assertAlmostEqual(v["details"]["effective_notional"], 100.0, places=2)

            # Request-supplied step_size can also bump a $95 order on $100 equity above 1.0x leverage
            res_lev = gate.evaluate({
                "symbol": "ETH",
                "side": "LONG",
                "entry_price": 100.0,
                "stop_price": 99.5,  # 0.5% stop
                "notional_usdt": 95.0,
                "equity_usdt": 100.0,
                "step_size": 0.2,  # ceil(0.95 / 0.2) * 0.2 = 1.0 qty -> $100; test 1.2 qty -> $120 > 1.0x
                "min_notional": 110.0,
                "open_positions": [],
            })
            self.assertFalse(res_lev["allow"])
            self.assertIn("LEVERAGE_EXCEEDS_LIMIT", res_lev["blocked_by"])

    def test_07_caller_cannot_downgrade_enforce_to_shadow_by_default(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(mode="enforce"),
            )
            res = gate.evaluate({
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 84.88,
                "stop_price": 91.86,
                "notional_usdt": 120.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
                "mode": "shadow",  # Malicious caller attempts downgrade!
            })
            self.assertFalse(res["allow"])
            self.assertEqual(res["mode"], "enforce")
            self.assertEqual(res["decision"], "DENY")
            self.assertTrue(res.get("mode_override_ignored"))

    def test_08_caller_cannot_spoof_open_positions_or_inflate_equity(self):
        unprotected_ctx = _fresh_clean_context(
            equity=1000.0,
            positions=[{"pair": "XAU/USDT:USDT", "exchange_stop_price": None, "net_notional": "500.0"}],
        )
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig(mode="enforce", max_loss_per_trade_pct=1.0),
                context_provider=unprotected_ctx,
            )
            # Caller spoofs open_positions=[] and inflates equity_usdt=1_000_000 -> MUST BE IGNORED!
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 100.0,
                "stop_price": 95.0,
                "notional_usdt": 400.0,  # 2.0% loss on real $1000 equity (> 1.0%)
                "equity_usdt": 1_000_000.0,  # Fake equity attempt
                "open_positions": [],  # Fake empty positions attempt
            })
            self.assertFalse(res["allow"])
            self.assertTrue(res.get("request_positions_ignored"))
            self.assertIn("EXISTING_POSITION_UNPROTECTED", res["blocked_by"])
            self.assertIn("TRADE_RISK_EXCEEDS_LIMIT", res["blocked_by"])

    def test_09_addon_respects_caps_other_sector_capped_and_custom_sectors(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(
                    mode="enforce",
                    max_open_positions=2,
                    max_sector_positions=1,
                    max_other_sector_positions=1,
                    custom_sectors={"EURUSD": "fx_g10", "GBPUSD": "fx_g10"},
                ),
            )
            # Add-on to already-held BTC when crypto sector already at 1/1 -> MUST DENY by default!
            addon = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 98.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0,
                "open_positions": [{"symbol": "BTC", "net_notional": 100.0, "exchange_stop_price": 97.0}],
            })
            self.assertFalse(addon["allow"])
            self.assertIn("SECTOR_CORRELATION_CAP", addon["blocked_by"])

            # Unlisted `other` sector symbol is capped by max_other_sector_positions=1
            other_res = gate.evaluate({
                "symbol": "NEWSMALLCOIN", "side": "LONG",
                "entry_price": 10.0, "stop_price": 9.8,
                "notional_usdt": 100.0, "equity_usdt": 1000.0,
                "open_positions": [{"symbol": "ANOTHERCOIN", "net_notional": 100.0, "exchange_stop_price": 9.0}],
            })
            self.assertFalse(other_res["allow"])
            self.assertIn("SECTOR_CORRELATION_CAP", other_res["blocked_by"])

            # Custom sector grouping blocks 2nd fx_g10 pair (GBPUSD when EURUSD open)
            fx_res = gate.evaluate({
                "symbol": "GBPUSD", "side": "LONG",
                "entry_price": 1.27, "stop_price": 1.265,
                "notional_usdt": 100.0, "equity_usdt": 1000.0,
                "open_positions": [{"symbol": "EURUSD", "net_notional": 100.0, "exchange_stop_price": 1.07}],
            })
            self.assertFalse(fx_res["allow"])
            self.assertEqual(fx_res["sector"], "fx_g10")
            self.assertIn("SECTOR_CORRELATION_CAP", fx_res["blocked_by"])

    def test_10_position_notional_from_qty_mark_and_missing_notional_fail_closed(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(mode="enforce", max_total_leverage=2.0),
            )
            # Existing position lacks net_notional but provides signed_quantity * mark_price = 1800
            # Plus new order 300 = 2100 / 1000 = 2.1x > 2.0x -> MUST DENY!
            res = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 99.0,
                "notional_usdt": 300.0, "equity_usdt": 1000.0,
                "open_positions": [{"symbol": "XAU", "signed_quantity": "18", "mark_price": "100.0", "exchange_stop_price": "95.0"}],
            })
            self.assertFalse(res["allow"])
            self.assertIn("LEVERAGE_EXCEEDS_LIMIT", res["blocked_by"])

            # Existing position has NO computable notional -> MUST FAIL CLOSED!
            res_missing = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 99.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0,
                "open_positions": [{"symbol": "XAU", "exchange_stop_price": "95.0"}],
            })
            self.assertFalse(res_missing["allow"])
            self.assertIn("POSITION_NOTIONAL_MISSING_FAIL_CLOSED", res_missing["blocked_by"])

    def test_11_shadow_mode_records_without_blocking(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="shadow"))
            res = gate.evaluate({
                "account_id": "shadow-user",
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 84.88,
                "stop_price": 91.86,
                "notional_usdt": 120.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertTrue(res["allow"])
            self.assertTrue(res["would_block"])
            self.assertEqual(res["decision"], "SHADOW_ALLOW")
            self.assertEqual(res["blocked_by"], [])
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", res["shadow_blocked_by"])

    def test_12_corrupted_config_fails_closed(self):
        with tempfile.TemporaryDirectory() as td:
            bad_cfg = pathlib.Path(td) / "bad_gate.json"
            bad_cfg.write_text("{not valid json", encoding="utf-8")
            gate = PreTradeRiskGate(data_dir=td, config_path=bad_cfg)
            self.assertFalse(gate.health_snapshot()["ok"])
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 90000.0,
                "stop_price": 88000.0,
                "mode": "shadow",
            })
            self.assertFalse(res["allow"])
            self.assertEqual(res["decision"], "ERROR")
            self.assertEqual(res["outcome_type"], "SYSTEM_ERROR")
            self.assertIn("CONFIG_INVALID_FAIL_CLOSED", res["blocked_by"])

    def test_13_unprotected_position_and_catalyst_and_fomc_veto(self):
        now = datetime.now(timezone.utc)
        fake_status = {
            "captured_at": now.isoformat(),
            "operator_summary": {
                "position_exposure": {
                    "rows": [{"pair": "XAU/USDT:USDT", "exchange_stop_price": None, "net_notional": "100"}]
                },
                "account_balance": {"equity": 1000.0},
            },
            "catalyst_veto": {
                "active": {
                    "AAPL/USDT:USDT": {
                        "verdict": "MAJOR_CATALYST_BULLISH",
                        "until": (now + timedelta(hours=5)).isoformat(),
                        "headline": "$8.5B US supply deal",
                    }
                }
            },
        }
        fake_news = {
            "checked_at": now.isoformat(),
            "events": [],
            "calendar": [{"title": "FOMC Rate Decision", "pub_time": (now + timedelta(hours=2)).isoformat()}],
        }
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, context_provider=lambda: (fake_status, fake_news))
            res = gate.evaluate({
                "symbol": "AAPL/USDT:USDT",
                "side": "SHORT",
                "entry_price": 238.0,
                "stop_price": 245.0,
                "notional_usdt": 100.0,
            })
            self.assertFalse(res["allow"])
            self.assertIn("EXISTING_POSITION_UNPROTECTED", res["blocked_by"])
            self.assertIn("FOMC_MACRO_BLACKOUT_ACTIVE", res["blocked_by"])
            self.assertIn("CATALYST_VETO_ACTIVE", res["blocked_by"])

    def test_14_params_by_precedence_and_fail_closed_override(self):
        cfg = GateConfig.from_dict({
            "mode": "enforce",
            "fomc_blackout_enabled": False,
            "earnings_guard_enabled": False,
            "news_veto_enabled": False,
            "require_live_context": False,
            "max_stop_distance_equity_pct": 6.0,
            "max_loss_per_trade_pct": 1.0,
            "params_by": {
                "accounts": {
                    "tight-desk": {"max_stop_distance_equity_pct": 5.0, "max_loss_per_trade_pct": 0.5},
                    "shadow-desk": {"mode": "shadow"},
                },
                "strategies": {
                    "breakout-15m": {"max_stop_distance_equity_pct": 4.0},
                },
                "symbols": {
                    "NBIS": {"max_stop_distance_equity_pct": 3.5},
                },
            },
        })
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=cfg)
            r_nbis = gate.evaluate({
                "account_id": "tight-desk",
                "strategy_id": "breakout-15m",
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 100.0,
                "stop_price": 104.2,
                "notional_usdt": 80.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertFalse(r_nbis["allow"])
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", r_nbis["blocked_by"])
            self.assertEqual(r_nbis["applied_overrides"], ["account:tight-desk", "strategy:breakout-15m", "symbol:NBIS"])

            r_sh = gate.evaluate({
                "account_id": "shadow-desk",
                "symbol": "AAPL/USDT:USDT",
                "side": "LONG",
                "entry_price": 100.0,
                "stop_price": 92.0,
                "notional_usdt": 100.0,
                "equity_usdt": 1000.0,
                "open_positions": [],
            })
            self.assertTrue(r_sh["allow"])
            self.assertTrue(r_sh["would_block"])
            self.assertEqual(r_sh["decision"], "SHADOW_ALLOW")

            with self.assertRaises(ValueError):
                GateConfig.from_dict({"params_by": {"accounts": {"bad": {"nonexistent_key": 99}}}})

    def test_15_audit_report_builder_and_renderers(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(mode="enforce", allow_request_mode_override=True),
            )
            gate.evaluate({
                "account_id": "desk-a", "strategy_id": "s1", "symbol": "BTC/USDT:USDT",
                "side": "LONG", "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            gate.evaluate({
                "account_id": "desk-a", "strategy_id": "s1", "symbol": "NBIS/USDT:USDT",
                "side": "SHORT", "entry_price": 84.88, "stop_price": 91.86,
                "notional_usdt": 120.0, "equity_usdt": 1000.0, "open_positions": [], "mode": "shadow",
            })
            rep = build_audit_report(gate.audit_path, account_id="desk-a")
            self.assertTrue(rep["chain"]["ok"])
            self.assertEqual(rep["summary"]["total_checks"], 2)
            self.assertEqual(rep["summary"]["shadow_allow_count"], 1)
            self.assertEqual(rep["summary"]["would_block_count"], 1)
            self.assertEqual(rep["top_wide_stops"][0]["symbol"], "NBIS")
            md = render_markdown_report(rep)
            self.assertIn("Pre-Trade & Shadow Risk Audit Report", md)
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", md)
            html_doc = render_html_report(rep)
            self.assertIn("<!doctype html>", html_doc)
            self.assertIn("NBIS", html_doc)

    def test_16_entry_pause_lifecycle_auto_expiry_and_fail_closed(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="enforce"))
            ok = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertTrue(ok["allow"])

            st = write_entry_pause(paused=True, reason="Holiday thin liquidity", hours=24.0, data_dir=td, operator="test")
            self.assertTrue(st["active"])
            self.assertEqual(st["status"], "ACTIVE")

            blocked = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertFalse(blocked["allow"])
            self.assertEqual(blocked["outcome_type"], "BUSINESS_REJECT")
            self.assertIn("ENTRY_PAUSE_ACTIVE", blocked["blocked_by"])

            past = (datetime.now(timezone.utc) - timedelta(minutes=5)).isoformat()
            st_exp = write_entry_pause(paused=True, reason="Expired holiday", until=past, data_dir=td)
            self.assertFalse(st_exp["active"])
            self.assertEqual(st_exp["status"], "EXPIRED")
            ok_after = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertTrue(ok_after["allow"])

            gate.entry_pause_path.write_text("{corrupt json", encoding="utf-8")
            corrupt = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "open_positions": [], "mode": "shadow",
            })
            self.assertFalse(corrupt["allow"])
            self.assertEqual(corrupt["outcome_type"], "SYSTEM_ERROR")
            self.assertIn("ENTRY_PAUSE_FILE_INVALID", corrupt["blocked_by"])
            self.assertFalse(gate.health_snapshot()["ok"])

    def test_17_preflight_canary_read_only_and_missing_context_detection(self):
        with tempfile.TemporaryDirectory() as td:
            # Default GateConfig() without context_provider MUST fail canary context check!
            gate_missing = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            rep_missing = run_preflight_canary(gate_missing)
            self.assertEqual(rep_missing["status"], "FAIL")
            self.assertIn("CONTEXT_PROVIDER_MISSING_FAIL_CLOSED", rep_missing["failures"])

            # Standalone profile passes cleanly with ZERO audit writes
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="enforce"))
            rep = run_preflight_canary(gate, output_path=gate.canary_path)
            self.assertEqual(rep["status"], "PASS")
            self.assertEqual(rep["failure_count"], 0)
            self.assertEqual(rep["tracks"]["crypto_4h"], "READY")
            self.assertFalse(gate.audit_path.exists())

            write_entry_pause(paused=True, reason="Christmas half-day", hours=12.0, data_dir=td)
            rep_paused = run_preflight_canary(gate)
            self.assertEqual(rep_paused["status"], "PASS")
            self.assertEqual(rep_paused["tracks"]["equity_1h"], "PAUSED_INFO")

            gate.entry_pause_path.write_text("not-json", encoding="utf-8")
            rep_fail = run_preflight_canary(gate)
            self.assertEqual(rep_fail["status"], "FAIL")
            self.assertTrue(any("ENTRY_PAUSE_INVALID" in f for f in rep_fail["failures"]))

    def test_18_audit_chain_head_truncation_rejected_by_default(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only())
            for _ in range(3):
                gate.evaluate({
                    "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                    "notional_usdt": 100.0, "equity_usdt": 1000.0, "open_positions": [],
                })
            lines = [ln for ln in gate.audit_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
            self.assertEqual(len(lines), 3)
            # Delete record #1 from head -> MUST FAIL default verification!
            gate.audit_path.write_text("\n".join(lines[1:]) + "\n", encoding="utf-8")
            strict = verify_audit_chain(gate.audit_path)
            self.assertFalse(strict["ok"])
            self.assertIn("HEAD_TRUNCATED_NOT_GENESIS", strict["error"])
            # Explicit rotated-segment opt-in still validates remaining links
            rotated = verify_audit_chain(gate.audit_path, allow_truncated_head=True)
            self.assertTrue(rotated["ok"])
            self.assertEqual(rotated["first_seq"], 2)
            self.assertEqual(rotated["checked"], 2)

    def test_19_audit_chain_hmac_signing_and_wrong_key_detection(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(),
                hmac_key="atlas-super-secret-hmac-key",
            )
            r = gate.evaluate({
                "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertIn("hmac_sha256", r["audit"])
            ok = verify_audit_chain(gate.audit_path, hmac_key="atlas-super-secret-hmac-key")
            self.assertTrue(ok["ok"])
            self.assertTrue(ok["hmac_verified"])
            self.assertEqual(ok["trust_model"], "HMAC_SHA256_AUTHENTICATED")

            bad = verify_audit_chain(gate.audit_path, hmac_key="wrong-key")
            self.assertFalse(bad["ok"])
            self.assertIn("HMAC_INVALID", bad["error"])

    def test_20_audit_chain_multiprocess_concurrent_append_integrity(self):
        worker_code = (
            "import sys\n"
            "sys.path.insert(0, sys.argv[1])\n"
            "from atlas_risk_guard import GateConfig, PreTradeRiskGate\n"
            "g = PreTradeRiskGate(data_dir=sys.argv[2], config=GateConfig.standalone_rules_only(), fsync_audit=False)\n"
            "wid = sys.argv[3]\n"
            "for i in range(15):\n"
            "    g.evaluate({'account_id': f'w-{wid}', 'symbol': 'BTC', 'side': 'LONG', "
            "'entry_price': 100.0, 'stop_price': 98.0, 'notional_usdt': 100.0, "
            "'equity_usdt': 1000.0, 'open_positions': []})\n"
        )
        with tempfile.TemporaryDirectory() as td:
            procs = [
                subprocess.Popen([sys.executable, "-c", worker_code, str(ROOT), td, str(w)])
                for w in range(4)
            ]
            for p in procs:
                self.assertEqual(p.wait(timeout=30), 0)
            chain = verify_audit_chain(pathlib.Path(td) / "pre_trade_audit.jsonl")
            self.assertTrue(chain["ok"], chain)
            self.assertEqual(chain["first_seq"], 1)
            self.assertEqual(chain["last_seq"], 60)
            self.assertEqual(chain["checked"], 60)

    def test_21_corrupted_audit_tail_fails_closed(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only())
            gate.audit_path.write_text("{corrupt-tail-json\n", encoding="utf-8")
            res = gate.evaluate({
                "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertFalse(res["allow"])
            self.assertEqual(res["outcome_type"], "SYSTEM_ERROR")
            self.assertIn("AUDIT_WRITE_FAILED_FAIL_CLOSED", res["blocked_by"])

    def test_22_version_synchronized_and_high_res_latency_and_validation(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only())
            self.assertEqual(gate.health_snapshot()["version"], __version__)
            self.assertEqual(__version__, "1.6.1")
            r = gate.evaluate({
                "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0, "open_positions": [],
            })
            self.assertGreater(r["latency_ms"], 0.0)
            self.assertEqual(len(r["config_sha256"]), 64)

            # Negative exchange filter in request fails closed
            bad_flt = gate.evaluate({
                "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                "notional_usdt": 100.0, "equity_usdt": 1000.0, "min_notional": -5.0, "open_positions": [],
            })
            self.assertFalse(bad_flt["allow"])
            self.assertIn("INVALID_EXCHANGE_FILTER", bad_flt["blocked_by"])

            # Invalid GateConfig values rejected
            with self.assertRaises(ValueError):
                GateConfig(max_other_sector_positions=0).validate()
            with self.assertRaises(ValueError):
                GateConfig(symbol_exchange_filters={"BTC": {"min_notional": -10}}).validate()

    def test_29_caller_step_size_cannot_weaken_configured_exchange_filter(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig.standalone_rules_only(
                    mode="enforce",
                    max_loss_per_trade_pct=1.0,
                    symbol_exchange_filters={"BTC": {"step_size": 10.0}},
                ),
            )
            # Without request step_size: 10050 / 100 = 100.5 -> rounded up to 110 qty ($11000) -> 1.09% > 1.00% DENY
            r_cfg = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 99.0,  # 1.0% stop
                "notional_usdt": 10050.0, "equity_usdt": 10100.0,
                "open_positions": [],
            })
            self.assertFalse(r_cfg["allow"])
            self.assertIn("TRADE_RISK_EXCEEDS_LIMIT", r_cfg["blocked_by"])

            # Caller attempts to weaken configured step_size=10.0 by passing step_size=0.5 -> MUST STILL DENY!
            r_bypass = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 99.0,
                "notional_usdt": 10050.0, "equity_usdt": 10100.0,
                "step_size": 0.5,
                "open_positions": [],
            })
            self.assertFalse(r_bypass["allow"], r_bypass)
            self.assertIn("TRADE_RISK_EXCEEDS_LIMIT", r_bypass["blocked_by"])
            v = [x for x in r_bypass["violations"] if x["code"] == "TRADE_RISK_EXCEEDS_LIMIT"][0]
            self.assertAlmostEqual(v["details"]["effective_notional"], 11000.0, places=2)

            # Non-numeric malformed step_size/min_notional fails closed as INVALID_EXCHANGE_FILTER
            r_mal = gate.evaluate({
                "symbol": "BTC", "side": "LONG",
                "entry_price": 100.0, "stop_price": 99.0,
                "notional_usdt": 100.0, "equity_usdt": 10100.0,
                "step_size": "not-a-number",
                "open_positions": [],
            })
            self.assertFalse(r_mal["allow"])
            self.assertIn("INVALID_EXCHANGE_FILTER", r_mal["blocked_by"])

    def test_30_context_without_timestamps_fails_closed(self):
        # Structurally complete status & news WITHOUT captured_at/checked_at -> MUST FAIL CLOSED!
        undated_provider = lambda: (
            {
                "operator_summary": {
                    "position_exposure": {"rows": []},
                    "account_balance": {"equity": 1000.0},
                },
                "catalyst_veto": {"active": {}},
            },
            {"calendar": [], "events": []},
        )
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(
                data_dir=td,
                config=GateConfig(mode="enforce"),
                context_provider=undated_provider,
            )
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 100.0, "stop_price": 98.0, "notional_usdt": 100.0,
            })
            self.assertFalse(res["allow"], res)
            self.assertIn("ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("MACRO_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("EARNINGS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED", res["blocked_by"])

            # Pre-flight canary must also fail on undated context feeds
            can = run_preflight_canary(gate)
            self.assertEqual(can["status"], "FAIL")
            self.assertIn("ACCOUNT_CONTEXT_TIMESTAMP_MISSING", can["failures"])
            self.assertIn("NEWS_CONTEXT_TIMESTAMP_MISSING", can["failures"])

    def test_31_fresh_news_cannot_mask_stale_account_status_and_future_skew_rejected(self):
        now = datetime.now(timezone.utc)
        # Fresh news (now) + 1-day-old account status -> MUST DENY on stale status!
        mixed_provider = lambda: (
            {
                "captured_at": (now - timedelta(days=1)).isoformat(),
                "operator_summary": {
                    "position_exposure": {"rows": []},
                    "account_balance": {"equity": 1000.0},
                },
                "catalyst_veto": {"active": {}},
            },
            {"checked_at": now.isoformat(), "calendar": [], "events": []},
        )
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"), context_provider=mixed_provider)
            res = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 100.0, "stop_price": 98.0, "notional_usdt": 100.0,
            })
            self.assertFalse(res["allow"], res)
            self.assertIn("ACCOUNT_CONTEXT_STALE_FAIL_CLOSED", res["blocked_by"])
            self.assertIn("NEWS_CONTEXT_STALE_FAIL_CLOSED", res["blocked_by"])

            # Future-dated timestamps (> 60s clock skew spoof) MUST ALSO FAIL CLOSED!
            future_provider = lambda: (
                {
                    "captured_at": (now + timedelta(days=365)).isoformat(),
                    "operator_summary": {
                        "position_exposure": {"rows": []},
                        "account_balance": {"equity": 1000.0},
                    },
                    "catalyst_veto": {"active": {}},
                },
                {"checked_at": (now + timedelta(days=365)).isoformat(), "calendar": [], "events": []},
            )
            gate_fut = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"), context_provider=future_provider)
            res_fut = gate_fut.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 100.0, "stop_price": 98.0, "notional_usdt": 100.0,
            })
            self.assertFalse(res_fut["allow"], res_fut)
            self.assertIn("ACCOUNT_CONTEXT_STALE_FAIL_CLOSED", res_fut["blocked_by"])
            self.assertIn("MACRO_CONTEXT_STALE_FAIL_CLOSED", res_fut["blocked_by"])

    def test_32_negative_zero_and_inverted_existing_stop_prices_fail_closed(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(mode="enforce"))
            for bad_pos in (
                {"pair": "XAU/USDT:USDT", "direction": "LONG", "mark_price": "2700", "net_notional": "100", "exchange_stop_price": "-1"},
                {"pair": "XAU/USDT:USDT", "direction": "LONG", "mark_price": "2700", "net_notional": "100", "exchange_stop_price": "0"},
                {"pair": "XAU/USDT:USDT", "direction": "LONG", "mark_price": "2700", "net_notional": "100", "exchange_stop_price": "2750"},
                {"pair": "AMZN/USDT:USDT", "direction": "SHORT", "mark_price": "225", "net_notional": "100", "exchange_stop_price": "220"},
            ):
                res = gate.evaluate({
                    "symbol": "BTC/USDT:USDT", "side": "LONG",
                    "entry_price": 100.0, "stop_price": 98.0,
                    "notional_usdt": 100.0, "equity_usdt": 1000.0,
                    "open_positions": [bad_pos],
                })
                self.assertFalse(res["allow"], f"Expected DENY for bad open stop {bad_pos}")
                self.assertIn("EXISTING_POSITION_UNPROTECTED", res["blocked_by"])

    def test_33_audit_report_html_escapes_malicious_fields(self):
        with tempfile.TemporaryDirectory() as td:
            p = pathlib.Path(td) / "pre_trade_audit.jsonl"
            fake_rec = {
                "checked_at": datetime.now(timezone.utc).isoformat(),
                "decision": "DENY",
                "outcome_type": "BUSINESS_REJECT",
                "would_block": True,
                "symbol": "<script>alert(1)</script>",
                "side": "LONG",
                "violations": [{
                    "policy": "MAX_STOP_DISTANCE",
                    "code": "FINAL_STOP_DISTANCE_INVALID",
                    "details": {"stop_pct": 9.5, "max_stop_pct": 6.0},
                }],
                "audit": {"seq": "<img src=x onerror=alert(2)>", "prev_sha256": "0" * 64, "entry_sha256": "a" * 64},
            }
            p.write_text(json.dumps(fake_rec) + "\n", encoding="utf-8")
            rep = build_audit_report(p)
            html_out = render_html_report(rep)
            self.assertNotIn("<script>alert(1)</script>", html_out)
            self.assertNotIn("<img src=x onerror=alert(2)>", html_out)
            self.assertIn("&lt;script&gt;alert(1)&lt;/script&gt;", html_out)

    def test_34_hmac_verify_exposes_head_anchor_for_tail_truncation_auditing(self):
        with tempfile.TemporaryDirectory() as td:
            key = "anchor-hmac-secret"
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig.standalone_rules_only(), hmac_key=key)
            for _ in range(3):
                gate.evaluate({
                    "symbol": "BTC", "side": "LONG", "entry_price": 100.0, "stop_price": 98.0,
                    "notional_usdt": 100.0, "equity_usdt": 1000.0, "open_positions": [],
                })
            full = verify_audit_chain(gate.audit_path, hmac_key=key)
            self.assertTrue(full["ok"])
            self.assertEqual(full["last_seq"], 3)
            self.assertEqual(len(full["head_sha256"]), 64)
            # If last record is dropped (tail truncation), local last_seq & head_sha256 diverge from external anchor!
            lines = [ln for ln in gate.audit_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
            gate.audit_path.write_text("\n".join(lines[:2]) + "\n", encoding="utf-8")
            after_tail_drop = verify_audit_chain(gate.audit_path, hmac_key=key)
            self.assertNotEqual(after_tail_drop["head_sha256"], full["head_sha256"])
            self.assertEqual(after_tail_drop["last_seq"], 2)


class TestProductionServerSecurity(unittest.TestCase):
    def test_22_non_loopback_bind_and_http_entry_pause_require_token(self):
        with tempfile.TemporaryDirectory() as td:
            with self.assertRaises(RuntimeError):
                create_production_server(host="0.0.0.0", port=0, data_dir=td)
            with self.assertRaises(RuntimeError):
                create_production_server(host="0.0.0.0", port=0, data_dir=td, allow_non_loopback=True)
            with self.assertRaises(RuntimeError):
                create_production_server(host="127.0.0.1", port=0, data_dir=td, allow_http_entry_pause=True)

    def test_23_production_server_auth_csrf_host_readonly_pause_and_context_file(self):
        with tempfile.TemporaryDirectory() as td:
            ctx_path = pathlib.Path(td) / "broker_context.json"
            now_iso = datetime.now(timezone.utc).isoformat()
            ctx_path.write_text(json.dumps({
                "status": {
                    "captured_at": now_iso,
                    "operator_summary": {
                        "position_exposure": {"rows": []},
                        "account_balance": {"equity": 5000.0},
                    },
                    "catalyst_veto": {"active": {}},
                },
                "news": {"checked_at": now_iso, "calendar": [], "events": []},
            }), encoding="utf-8")

            token = "prod-secret-token-xyz"
            srv = create_production_server(
                host="127.0.0.1",
                port=0,
                data_dir=td,
                context_file=ctx_path,
                api_token=token,
            )
            port = srv.server_address[1]
            base = f"http://127.0.0.1:{port}"
            th = threading.Thread(target=srv.serve_forever, daemon=True)
            th.start()
            try:
                # 1) Unauthenticated /health returns minimal liveness, zero fake context
                st_h, body_h = _http_call(f"{base}/health")
                self.assertEqual(st_h, 200)
                self.assertEqual(body_h["deployment_role"], "production_gate")
                self.assertFalse(body_h["demo_synthetic_context"])
                self.assertTrue(body_h["auth_required"])

                # 2) Unauthenticated /api/* & /metrics rejected with 401
                st_unauth, _ = _http_call(f"{base}/metrics")
                self.assertEqual(st_unauth, 401)
                st_post_unauth, _ = _http_call(
                    f"{base}/api/v1/pre-trade-check",
                    method="POST",
                    body=b"{}",
                    headers={"Content-Type": "application/json"},
                )
                self.assertEqual(st_post_unauth, 401)

                auth_hdr = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

                # 3) Browser CSRF via Content-Type: text/plain rejected with 415!
                st_csrf, body_csrf = _http_call(
                    f"{base}/api/v1/pre-trade-check",
                    method="POST",
                    body=json.dumps({"symbol": "BTC", "side": "LONG"}).encode("utf-8"),
                    headers={"Authorization": f"Bearer {token}", "Content-Type": "text/plain"},
                )
                self.assertEqual(st_csrf, 415)
                self.assertEqual(body_csrf["error"], "UNSUPPORTED_MEDIA_TYPE_JSON_REQUIRED")

                # 4) Cross-origin browser Origin rejected with 403!
                st_orig, _ = _http_call(
                    f"{base}/api/v1/pre-trade-check",
                    method="POST",
                    body=b"{}",
                    headers={**auth_hdr, "Origin": "https://evil.example"},
                )
                self.assertEqual(st_orig, 403)

                # 5) Invalid Host header (DNS rebinding) rejected with 403!
                st_host, _ = _http_call(f"{base}/health", headers={"Host": "evil.example:8899"})
                self.assertEqual(st_host, 403)

                # 6) POST /api/v1/entry-pause blocked (403) by default on production server!
                st_ep, body_ep = _http_call(
                    f"{base}/api/v1/entry-pause",
                    method="POST",
                    body=json.dumps({"paused": True}).encode("utf-8"),
                    headers=auth_hdr,
                )
                self.assertEqual(st_ep, 403)
                self.assertEqual(body_ep["error"], "ENTRY_PAUSE_HTTP_MUTATION_DISABLED")

                # 7) AAPL SHORT is ALLOWED here (proves ZERO fake AAPL VETO from demo_server!)
                client = AtlasGuardClient(base_url=base, api_token=token, account_id="live-1")
                v_aapl = client.check(
                    symbol="AAPL", side="SHORT", entry_price=230.0, stop_price=236.0, notional_usdt=400.0
                )
                self.assertTrue(v_aapl["allow"], v_aapl)
                self.assertFalse(v_aapl.get("demo_synthetic_context", False))

                # 8) Deleting broker context file triggers Fail-Closed 503 SYSTEM_ERROR!
                ctx_path.unlink()
                v_gone = client.check(
                    symbol="AAPL", side="SHORT", entry_price=230.0, stop_price=236.0, notional_usdt=400.0
                )
                self.assertFalse(v_gone["allow"])
                self.assertEqual(v_gone["outcome_type"], "SYSTEM_ERROR")
                self.assertIn("CONTEXT_PROVIDER_ERROR_FAIL_CLOSED", v_gone["blocked_by"])
            finally:
                srv.shutdown()
                srv.server_close()

    def test_24_production_server_standalone_rules_only_and_mixin_missing_equity(self):
        with tempfile.TemporaryDirectory() as td:
            srv = create_production_server(
                host="127.0.0.1",
                port=0,
                data_dir=td,
                standalone_rules_only=True,
            )
            port = srv.server_address[1]
            base = f"http://127.0.0.1:{port}"
            th = threading.Thread(target=srv.serve_forever, daemon=True)
            th.start()
            try:
                st, h = _http_call(f"{base}/health")
                self.assertEqual(st, 200)
                self.assertTrue(h["standalone_rules_only"])
                self.assertFalse(h["demo_synthetic_context"])

                # Freqtrade Mixin without wallets (equity=None) MUST FAIL CLOSED (never silent skip!)
                class _NoWalletsStrat(AtlasGuardMixin):
                    atlas_guard_url = base
                    stoploss = -0.03

                    def atlas_resolve_open_positions(self):
                        return []

                strat = _NoWalletsStrat()
                allowed = strat.confirm_trade_entry("BTC/USDT:USDT", "limit", 0.002, 94000.0, "GTC", None, "t", "long")
                self.assertFalse(allowed)
                self.assertIn("RISK_INPUT_MISSING_FAIL_CLOSED", strat.last_atlas_verdict["blocked_by"])
            finally:
                srv.shutdown()
                srv.server_close()


    def test_25_production_server_explicit_http_entry_pause_with_token(self):
        with tempfile.TemporaryDirectory() as td:
            tok = "ep-secret-token"
            srv = create_production_server(
                host="127.0.0.1",
                port=0,
                data_dir=td,
                standalone_rules_only=True,
                api_token=tok,
                allow_http_entry_pause=True,
            )
            port = srv.server_address[1]
            base = f"http://127.0.0.1:{port}"
            th = threading.Thread(target=srv.serve_forever, daemon=True)
            th.start()
            try:
                st_on, body_on = _http_call(
                    f"{base}/api/v1/entry-pause",
                    method="POST",
                    body=json.dumps({"paused": True, "reason": "Authed holiday pause", "hours": 4}).encode("utf-8"),
                    headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"},
                )
                self.assertEqual(st_on, 200)
                self.assertTrue(body_on["active"])
                st_off, body_off = _http_call(
                    f"{base}/api/v1/entry-pause",
                    method="POST",
                    body=json.dumps({"paused": False}).encode("utf-8"),
                    headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"},
                )
                self.assertEqual(st_off, 200)
                self.assertFalse(body_off["active"])
            finally:
                srv.shutdown()
                srv.server_close()


class TestDemoServerMixinAndClient(unittest.TestCase):
    def setUp(self):
        self._td = tempfile.TemporaryDirectory()
        self.srv = create_server(host="127.0.0.1", port=0, data_dir=self._td.name)
        self.port = self.srv.server_address[1]
        self.base_url = f"http://127.0.0.1:{self.port}"
        self._thread = threading.Thread(target=self.srv.serve_forever, daemon=True)
        self._thread.start()

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()
        self._td.cleanup()

    def test_25_demo_http_endpoints_metrics_and_net_notional(self):
        client = AtlasGuardClient(base_url=self.base_url, timeout=1.0, account_id="desk-1", strategy_id="s1")
        h = client.health()
        self.assertTrue(h["ok"])
        self.assertEqual(h["version"], __version__)
        self.assertEqual(h["deployment_role"], "interactive_ui_demo")
        self.assertTrue(h["demo_synthetic_context"])

        # Verify demo positions expose net_notional so leverage is never undercounted
        st_s, status_body = _http_call(f"{self.base_url}/api/status")
        self.assertEqual(st_s, 200)
        for row in status_body["operator_summary"]["position_exposure"]["rows"]:
            self.assertIn("net_notional", row)
            self.assertGreater(float(row["net_notional"]), 0.0)

        v_ok = client.check(symbol="BTC/USDT:USDT", side="LONG", entry_price=94200, stop_price=90500, notional_usdt=200, equity_usdt=1000)
        self.assertTrue(v_ok["allow"])
        self.assertTrue(v_ok["demo_synthetic_context"])

        v_deny = client.check(symbol="NBIS/USDT:USDT", side="SHORT", entry_price=84.88, stop_price=91.86, notional_usdt=120, equity_usdt=1000)
        self.assertFalse(v_deny["allow"])
        self.assertIn("FINAL_STOP_DISTANCE_INVALID", v_deny["blocked_by"])

        with urllib.request.urlopen(f"{self.base_url}/api/v1/pre-trade-check/history?account_id=desk-1", timeout=2) as r:
            hist = json.loads(r.read())
        self.assertEqual(hist["count"], 2)

        with urllib.request.urlopen(f"{self.base_url}/api/v1/pre-trade-check/verify", timeout=2) as r:
            ver = json.loads(r.read())
        self.assertTrue(ver["ok"])
        self.assertEqual(ver["checked"], 2)

        with urllib.request.urlopen(f"{self.base_url}/api/v1/pre-trade-check/report?format=json&account_id=desk-1", timeout=2) as r:
            rep = json.loads(r.read())
        self.assertTrue(rep["chain"]["ok"])
        self.assertEqual(rep["summary"]["total_checks"], 2)
        self.assertEqual(rep["summary"]["deny_count"], 1)

        with urllib.request.urlopen(f"{self.base_url}/api/v1/pre-trade-check/report?format=md", timeout=2) as r:
            md_txt = r.read().decode("utf-8")
        self.assertIn("Atlas Risk Guard", md_txt)

        with urllib.request.urlopen(f"{self.base_url}/metrics", timeout=2) as r:
            metrics = r.read().decode("utf-8")
        self.assertIn("atlas_pre_trade_check_requests_total", metrics)
        self.assertIn('reason="FINAL_STOP_DISTANCE_INVALID"', metrics)
        self.assertIn("atlas_pre_trade_check_latency_seconds_bucket", metrics)
        self.assertIn("atlas_gate_config_healthy 1", metrics)
        self.assertIn("atlas_entry_pause_active 0", metrics)
        self.assertIn("atlas_preflight_canary_ok 1", metrics)

        # Demo UI still allows interactive entry-pause toggle via JSON Content-Type
        st_on, ep_on = _http_call(
            f"{self.base_url}/api/v1/entry-pause",
            method="POST",
            body=json.dumps({"paused": True, "reason": "Holiday thin market", "hours": 12}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        self.assertEqual(st_on, 200)
        self.assertTrue(ep_on["active"])

        v_paused = client.check(symbol="BTC/USDT:USDT", side="LONG", entry_price=94200, stop_price=90500, notional_usdt=200, equity_usdt=1000)
        self.assertFalse(v_paused["allow"])
        self.assertIn("ENTRY_PAUSE_ACTIVE", v_paused["blocked_by"])

        with urllib.request.urlopen(f"{self.base_url}/api/v1/preflight-canary?refresh=1", timeout=2) as r:
            can = json.loads(r.read())
        self.assertEqual(can["status"], "PASS")
        self.assertEqual(can["tracks"]["crypto_4h"], "PAUSED_INFO")

        st_off, ep_off = _http_call(
            f"{self.base_url}/api/v1/entry-pause",
            method="POST",
            body=json.dumps({"paused": False}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        self.assertEqual(st_off, 200)
        self.assertFalse(ep_off["active"])

    def test_26_demo_server_csrf_origin_and_wallpaper_magic_bytes(self):
        # text/plain POST blocked with 415
        st_txt, _ = _http_call(
            f"{self.base_url}/api/v1/entry-pause",
            method="POST",
            body=json.dumps({"paused": False}).encode("utf-8"),
            headers={"Content-Type": "text/plain"},
        )
        self.assertEqual(st_txt, 415)

        # Cross-origin Origin blocked with 403
        st_org, _ = _http_call(
            f"{self.base_url}/api/v1/entry-pause",
            method="POST",
            body=json.dumps({"paused": False}).encode("utf-8"),
            headers={"Content-Type": "application/json", "Origin": "https://attacker.example"},
        )
        self.assertEqual(st_org, 403)

        # Spoofed .png upload with HTML payload rejected with 400 INVALID_FILE_MAGIC_BYTES
        st_bad_png, body_bad = _http_call(
            f"{self.base_url}/api/settings/wallpaper/upload?target=portal&ext=.png",
            method="POST",
            body=b"<html><body>not a png</body></html>",
            headers={"Content-Type": "application/octet-stream"},
        )
        self.assertEqual(st_bad_png, 400)
        self.assertEqual(body_bad["error"], "INVALID_FILE_MAGIC_BYTES")

        # Valid PNG magic bytes accepted
        st_good_png, body_good = _http_call(
            f"{self.base_url}/api/settings/wallpaper/upload?target=portal&ext=.png",
            method="POST",
            body=b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00",
            headers={"Content-Type": "image/png"},
        )
        self.assertEqual(st_good_png, 200)
        self.assertTrue(body_good["ok"])

    def test_27_mixin_enforces_without_super_call(self):
        url = self.base_url
        user_body_called = []

        class _StrategyWithoutSuper(AtlasGuardMixin):
            atlas_guard_url = url
            atlas_guard_account_id = "ft-bot"
            stoploss = -0.09  # 9% equity stop > 6% ceiling -> MUST be denied!

            def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                                    current_time, entry_tag, side, **kwargs):
                user_body_called.append(pair)
                return True

        strat = _StrategyWithoutSuper()
        allowed = strat.confirm_trade_entry("NVDA/USDT:USDT", "limit", 1.0, 140.0, "GTC", None, "ai", "long")
        self.assertFalse(allowed)
        self.assertEqual(user_body_called, [])
        self.assertIn("FINAL_STOP_DISTANCE_INVALID", strat.last_atlas_verdict["blocked_by"])

    def test_28_decorator_rounding_and_client_fail_closed_vs_fail_open(self):
        executed = []

        @atlas_guard(url=self.base_url, account_id="dec-1", raise_on_deny=True)
        def submit(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=1000.0, min_notional=None):
            executed.append(symbol)
            return {"ok": True}

        with self.assertRaises(RiskGateDenied):
            submit("NBIS/USDT:USDT", "SHORT", 84.88, 91.86, 120.0)
        self.assertEqual(executed, [])

        # min_notional passed through decorator bumps risk over 1.0% -> RiskGateDenied
        with self.assertRaises(RiskGateDenied):
            submit("BTC/USDT:USDT", "LONG", 100.0, 95.0, 50.0, equity_usdt=500.0, min_notional=150.0)
        self.assertEqual(executed, [])

        res = submit("BTC/USDT:USDT", "LONG", 94200.0, 90500.0, 200.0)
        self.assertEqual(res, {"ok": True})
        self.assertEqual(executed, ["BTC/USDT:USDT"])

        dead_closed = AtlasGuardClient(base_url="http://127.0.0.1:1", timeout=0.1, fail_closed=True)
        vc = dead_closed.check(symbol="BTC", side="LONG", entry_price=100, stop_price=98)
        self.assertFalse(vc["allow"])
        self.assertEqual(vc["outcome_type"], "SYSTEM_ERROR")
        self.assertIn("GATE_UNREACHABLE_FAIL_CLOSED", vc["blocked_by"])

        dead_open = AtlasGuardClient(base_url="http://127.0.0.1:1", timeout=0.1, fail_closed=False)
        vo = dead_open.check(symbol="BTC", side="LONG", entry_price=100, stop_price=98)
        self.assertTrue(vo["allow"])
        self.assertEqual(vo["fail_mode"], "fail_open")


if __name__ == "__main__":
    unittest.main()
