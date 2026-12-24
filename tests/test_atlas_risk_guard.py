"""Comprehensive stdlib unittest suite for Atlas Risk Guard v1.4 & HTTP adapter."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import json
import pathlib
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
    atlas_guard,
    build_audit_report,
    read_entry_pause,
    render_html_report,
    render_markdown_report,
    run_preflight_canary,
    verify_audit_chain,
    write_entry_pause,
)


class TestPreTradeRiskGate(unittest.TestCase):
    def test_allow_and_structured_deny_violations(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            ok = gate.evaluate({
                "account_id": "acct-alpha",
                "strategy_id": "donchian-4h",
                "symbol": "BTC/USDT:USDT",
                "side": "LONG",
                "entry_price": 94000.0,
                "stop_price": 90500.0,
                "notional_usdt": 200.0,
                "equity_usdt": 1000.0,
            })
            self.assertTrue(ok["allow"])
            self.assertEqual(ok["decision"], "ALLOW")
            self.assertEqual(ok["outcome_type"], "PASS")
            self.assertEqual(ok["account_id"], "acct-alpha")
            self.assertEqual(ok["audit"]["seq"], 1)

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

            # Tamper a single character in audit log -> verify_audit_chain MUST detect it
            raw = gate.audit_path.read_text(encoding="utf-8")
            gate.audit_path.write_text(raw.replace("acct-beta", "acct-hack"), encoding="utf-8")
            tampered = verify_audit_chain(gate.audit_path)
            self.assertFalse(tampered["ok"])
            self.assertIn("HASH_TAMPERED", tampered["error"])

    def test_shadow_mode_records_without_blocking(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="shadow"))
            res = gate.evaluate({
                "account_id": "shadow-user",
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 84.88,
                "stop_price": 91.86,
                "notional_usdt": 120.0,
                "equity_usdt": 1000.0,
            })
            self.assertTrue(res["allow"])
            self.assertTrue(res["would_block"])
            self.assertEqual(res["decision"], "SHADOW_ALLOW")
            self.assertEqual(res["blocked_by"], [])
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", res["shadow_blocked_by"])

    def test_corrupted_config_fails_closed(self):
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
                "mode": "shadow",  # Even shadow cannot override corrupted config!
            })
            self.assertFalse(res["allow"])
            self.assertEqual(res["decision"], "ERROR")
            self.assertEqual(res["outcome_type"], "SYSTEM_ERROR")
            self.assertIn("CONFIG_INVALID_FAIL_CLOSED", res["blocked_by"])

    def test_unprotected_position_and_catalyst_and_fomc_veto(self):
        now = datetime.now(timezone.utc)
        fake_status = {
            "operator_summary": {
                "position_exposure": {
                    "rows": [{"pair": "XAU/USDT:USDT", "exchange_stop_price": None, "net_notional": "100"}]
                }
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
            "calendar": [{"title": "FOMC Rate Decision", "pub_time": (now + timedelta(hours=2)).isoformat()}]
        }
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, context_provider=lambda: (fake_status, fake_news))
            res = gate.evaluate({
                "symbol": "AAPL/USDT:USDT",
                "side": "SHORT",
                "entry_price": 238.0,
                "stop_price": 245.0,
                "notional_usdt": 100.0,
                "equity_usdt": 1000.0,
            })
            self.assertFalse(res["allow"])
            self.assertIn("EXISTING_POSITION_UNPROTECTED", res["blocked_by"])
            self.assertIn("FOMC_MACRO_BLACKOUT_ACTIVE", res["blocked_by"])
            self.assertIn("CATALYST_VETO_ACTIVE", res["blocked_by"])

    def test_params_by_precedence_and_fail_closed_override(self):
        cfg = GateConfig.from_dict({
            "mode": "enforce",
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
            # 4.2% stop passes base (6.0%) for default account, but fails NBIS symbol override (3.5%)
            r_nbis = gate.evaluate({
                "account_id": "tight-desk",
                "strategy_id": "breakout-15m",
                "symbol": "NBIS/USDT:USDT",
                "side": "SHORT",
                "entry_price": 100.0,
                "stop_price": 104.2,
                "notional_usdt": 80.0,
                "equity_usdt": 1000.0,
            })
            self.assertFalse(r_nbis["allow"])
            self.assertIn("FINAL_STOP_DISTANCE_INVALID", r_nbis["blocked_by"])
            self.assertEqual(r_nbis["applied_overrides"], ["account:tight-desk", "strategy:breakout-15m", "symbol:NBIS"])

            # shadow-desk account override puts checks into shadow mode automatically
            r_sh = gate.evaluate({
                "account_id": "shadow-desk",
                "symbol": "AAPL/USDT:USDT",
                "side": "LONG",
                "entry_price": 100.0,
                "stop_price": 92.0,
                "notional_usdt": 100.0,
                "equity_usdt": 1000.0,
            })
            self.assertTrue(r_sh["allow"])
            self.assertTrue(r_sh["would_block"])
            self.assertEqual(r_sh["decision"], "SHADOW_ALLOW")

            # Unknown override key must raise ValueError / fail closed
            with self.assertRaises(ValueError):
                GateConfig.from_dict({"params_by": {"accounts": {"bad": {"nonexistent_key": 99}}}})

    def test_audit_report_builder_and_renderers(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            gate.evaluate({
                "account_id": "desk-a", "strategy_id": "s1", "symbol": "BTC/USDT:USDT",
                "side": "LONG", "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0,
            })
            gate.evaluate({
                "account_id": "desk-a", "strategy_id": "s1", "symbol": "NBIS/USDT:USDT",
                "side": "SHORT", "entry_price": 84.88, "stop_price": 91.86,
                "notional_usdt": 120.0, "equity_usdt": 1000.0, "mode": "shadow",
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

    def test_entry_pause_lifecycle_auto_expiry_and_fail_closed(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            # Inactive by default -> BTC allowed
            ok = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0,
            })
            self.assertTrue(ok["allow"])

            # Turn on holiday entry_pause with 24h auto-resume
            st = write_entry_pause(paused=True, reason="Holiday thin liquidity", hours=24.0, data_dir=td, operator="test")
            self.assertTrue(st["active"])
            self.assertEqual(st["status"], "ACTIVE")

            blocked = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0,
            })
            self.assertFalse(blocked["allow"])
            self.assertEqual(blocked["outcome_type"], "BUSINESS_REJECT")
            self.assertIn("ENTRY_PAUSE_ACTIVE", blocked["blocked_by"])

            # Expired timestamp auto-resumes cleanly
            past = (datetime.now(timezone.utc) - timedelta(minutes=5)).isoformat()
            st_exp = write_entry_pause(paused=True, reason="Expired holiday", until=past, data_dir=td)
            self.assertFalse(st_exp["active"])
            self.assertEqual(st_exp["status"], "EXPIRED")
            ok_after = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "notional_usdt": 150.0, "equity_usdt": 1000.0,
            })
            self.assertTrue(ok_after["allow"])

            # Corrupt entry_pause.json -> FAIL CLOSED as SYSTEM_ERROR even in shadow!
            gate.entry_pause_path.write_text("{corrupt json", encoding="utf-8")
            corrupt = gate.evaluate({
                "symbol": "BTC/USDT:USDT", "side": "LONG",
                "entry_price": 94000.0, "stop_price": 91000.0,
                "mode": "shadow",
            })
            self.assertFalse(corrupt["allow"])
            self.assertEqual(corrupt["outcome_type"], "SYSTEM_ERROR")
            self.assertIn("ENTRY_PAUSE_FILE_INVALID", corrupt["blocked_by"])
            self.assertFalse(gate.health_snapshot()["ok"])

    def test_preflight_canary_read_only_and_degraded_detection(self):
        with tempfile.TemporaryDirectory() as td:
            gate = PreTradeRiskGate(data_dir=td, config=GateConfig(mode="enforce"))
            rep = run_preflight_canary(gate, output_path=gate.canary_path)
            self.assertEqual(rep["status"], "PASS")
            self.assertEqual(rep["failure_count"], 0)
            self.assertEqual(rep["tracks"]["crypto_4h"], "READY")
            # Must NOT write to pre_trade_audit.jsonl!
            self.assertFalse(gate.audit_path.exists())

            # Intentional entry_pause is INFO (status stays PASS, tracks report PAUSED_INFO)
            write_entry_pause(paused=True, reason="Christmas half-day", hours=12.0, data_dir=td)
            rep_paused = run_preflight_canary(gate)
            self.assertEqual(rep_paused["status"], "PASS")
            self.assertEqual(rep_paused["tracks"]["equity_1h"], "PAUSED_INFO")

            # Corrupt entry_pause file triggers canary FAIL
            gate.entry_pause_path.write_text("not-json", encoding="utf-8")
            rep_fail = run_preflight_canary(gate)
            self.assertEqual(rep_fail["status"], "FAIL")
            self.assertTrue(any("ENTRY_PAUSE_INVALID" in f for f in rep_fail["failures"]))


class TestHttpServerMixinAndClient(unittest.TestCase):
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

    def test_http_endpoints_and_prometheus_metrics(self):
        client = AtlasGuardClient(base_url=self.base_url, timeout=1.0, account_id="desk-1", strategy_id="s1")
        h = client.health()
        self.assertTrue(h["ok"])
        self.assertEqual(h["version"], "1.5.0")

        v_ok = client.check(symbol="BTC/USDT:USDT", side="LONG", entry_price=94200, stop_price=90500, notional_usdt=200, equity_usdt=1000)
        self.assertTrue(v_ok["allow"])

        v_deny = client.check(symbol="NBIS/USDT:USDT", side="SHORT", entry_price=84.88, stop_price=91.86, notional_usdt=120, equity_usdt=1000)
        self.assertFalse(v_deny["allow"])
        self.assertIn("FINAL_STOP_DISTANCE_INVALID", v_deny["blocked_by"])

        # History filtering + chain verify endpoints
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

        # Prometheus /metrics check
        with urllib.request.urlopen(f"{self.base_url}/metrics", timeout=2) as r:
            metrics = r.read().decode("utf-8")
        self.assertIn("atlas_pre_trade_check_requests_total", metrics)
        self.assertIn('reason="FINAL_STOP_DISTANCE_INVALID"', metrics)
        self.assertIn("atlas_pre_trade_check_latency_seconds_bucket", metrics)
        self.assertIn("atlas_gate_config_healthy 1", metrics)
        self.assertIn("atlas_entry_pause_active 0", metrics)
        self.assertIn("atlas_preflight_canary_ok 1", metrics)

        # HTTP entry-pause toggle + gate block + preflight-canary check
        req_on = urllib.request.Request(
            f"{self.base_url}/api/v1/entry-pause",
            data=json.dumps({"paused": True, "reason": "Holiday thin market", "hours": 12}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req_on, timeout=2) as r:
            ep_on = json.loads(r.read())
        self.assertTrue(ep_on["active"])

        v_paused = client.check(symbol="BTC/USDT:USDT", side="LONG", entry_price=94200, stop_price=90500, notional_usdt=200, equity_usdt=1000)
        self.assertFalse(v_paused["allow"])
        self.assertIn("ENTRY_PAUSE_ACTIVE", v_paused["blocked_by"])

        with urllib.request.urlopen(f"{self.base_url}/api/v1/preflight-canary?refresh=1", timeout=2) as r:
            can = json.loads(r.read())
        self.assertEqual(can["status"], "PASS")
        self.assertEqual(can["tracks"]["crypto_4h"], "PAUSED_INFO")

        req_off = urllib.request.Request(
            f"{self.base_url}/api/v1/entry-pause",
            data=json.dumps({"paused": False}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req_off, timeout=2) as r:
            ep_off = json.loads(r.read())
        self.assertFalse(ep_off["active"])

    def test_mixin_enforces_without_super_call(self):
        url = self.base_url
        user_body_called = []

        class _StrategyWithoutSuper(AtlasGuardMixin):
            atlas_guard_url = url
            atlas_guard_account_id = "ft-bot"
            stoploss = -0.09  # 9% equity stop > 6% ceiling -> MUST be denied!

            def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                                    current_time, entry_tag, side, **kwargs):
                user_body_called.append(pair)
                return True  # Deliberately omits super()!

        strat = _StrategyWithoutSuper()
        allowed = strat.confirm_trade_entry("NVDA/USDT:USDT", "limit", 1.0, 140.0, "GTC", None, "ai", "long")
        self.assertFalse(allowed)
        self.assertEqual(user_body_called, [])  # Blocked BEFORE user callback ran!
        self.assertIn("FINAL_STOP_DISTANCE_INVALID", strat.last_atlas_verdict["blocked_by"])

    def test_decorator_and_client_fail_closed_vs_fail_open(self):
        executed = []

        @atlas_guard(url=self.base_url, account_id="dec-1", raise_on_deny=True)
        def submit(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=1000.0):
            executed.append(symbol)
            return {"ok": True}

        with self.assertRaises(RiskGateDenied):
            submit("NBIS/USDT:USDT", "SHORT", 84.88, 91.86, 120.0)
        self.assertEqual(executed, [])

        res = submit("BTC/USDT:USDT", "LONG", 94200.0, 90500.0, 200.0)
        self.assertEqual(res, {"ok": True})
        self.assertEqual(executed, ["BTC/USDT:USDT"])

        # Unreachable port -> fail_closed=True denies, fail_closed=False explicitly allows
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
