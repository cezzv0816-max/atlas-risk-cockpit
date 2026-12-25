#!/usr/bin/env python3
"""Zero-dependency reproducible latency, throughput & concurrency benchmark for Atlas Risk Guard.

Runs three independent suites against temporary directories (zero mutation of project data):
  1. In-process 8-layer PreTradeRiskGate evaluation + SHA-256 JSONL audit append
  2. Loopback HTTP POST /api/v1/pre-trade-check (single-client end-to-end)
  3. Concurrent loopback HTTP stress (multi-worker thread safety + SHA-256 chain integrity)

Usage:
  python examples/benchmark_gate.py
  python examples/benchmark_gate.py --inproc 5000 --http 500 --workers 4 --json
"""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
import json
import os
import pathlib
import platform
import sys
import tempfile
import threading
import time
import tracemalloc
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from atlas_risk_guard import GateConfig, PreTradeRiskGate, create_production_server, verify_audit_chain


def _percentile(sorted_vals: list[float], pct: float) -> float:
    if not sorted_vals:
        return 0.0
    idx = min(len(sorted_vals) - 1, max(0, int(round((pct / 100.0) * (len(sorted_vals) - 1)))))
    return sorted_vals[idx]


def _summarize(latencies_ms: list[float], elapsed_s: float) -> dict[str, float]:
    s = sorted(latencies_ms)
    n = len(s)
    return {
        "count": n,
        "elapsed_s": round(elapsed_s, 4),
        "ops_per_sec": round(n / elapsed_s, 1) if elapsed_s > 0 else 0.0,
        "p50_ms": round(_percentile(s, 50.0), 3),
        "p95_ms": round(_percentile(s, 95.0), 3),
        "p99_ms": round(_percentile(s, 99.0), 3),
        "max_ms": round(s[-1], 3) if s else 0.0,
    }


def _sample_payloads() -> list[dict]:
    return [
        {
            "account_id": "bench-main",
            "strategy_id": "donchian-4h",
            "symbol": "BTC/USDT:USDT",
            "side": "LONG",
            "entry_price": 94200.0,
            "stop_price": 90500.0,
            "notional_usdt": 200.0,
            "equity_usdt": 1000.0,
            "mode": "enforce",
        },
        {
            "account_id": "bench-main",
            "strategy_id": "ai-breakout",
            "symbol": "NBIS/USDT:USDT",
            "side": "SHORT",
            "entry_price": 84.88,
            "stop_price": 91.86,
            "notional_usdt": 120.0,
            "equity_usdt": 1000.0,
            "mode": "enforce",
        },
        {
            "account_id": "bench-shadow",
            "strategy_id": "ai-breakout",
            "symbol": "AAPL/USDT:USDT",
            "side": "SHORT",
            "entry_price": 238.0,
            "stop_price": 244.0,
            "notional_usdt": 150.0,
            "equity_usdt": 1000.0,
            "mode": "shadow",
        },
    ]


def _context_provider():
    now = datetime.now(timezone.utc)
    status = {
        "captured_at": now.isoformat(),
        "operator_summary": {
            "position_exposure": {
                "rows": [
                    {"pair": "XAU/USDT:USDT", "exchange_stop_price": "3620.0", "net_notional": "180"},
                    {"pair": "MRVL/USDT:USDT", "exchange_stop_price": "101.2", "net_notional": "140"},
                ]
            },
            "account_balance": {"equity": 1000.0},
        },
        "catalyst_veto": {
            "active": {
                "AAPL/USDT:USDT": {
                    "verdict": "MAJOR_CATALYST_BULLISH",
                    "until": (now + timedelta(hours=6)).isoformat(),
                    "headline": "Supply chain catalyst active",
                }
            }
        },
    }
    news = {
        "checked_at": now.isoformat(),
        "events": [],
        "calendar": [
            {"title": "FOMC Rate Decision", "pub_time": (now + timedelta(hours=72)).isoformat()},
            {"event_type": "earnings_release_schedule", "symbol": "MUUSDT", "start_date": (now + timedelta(hours=96)).isoformat()},
        ],
    }
    return status, news


def bench_in_process(iterations: int) -> dict:
    payloads = _sample_payloads()
    with tempfile.TemporaryDirectory() as td:
        gate = PreTradeRiskGate(
            data_dir=td,
            config=GateConfig(mode="enforce", allow_request_mode_override=True),
            context_provider=_context_provider,
            fsync_audit=True,
        )
        # Warm-up
        for i in range(20):
            gate.evaluate(payloads[i % len(payloads)])

        # Pure latency pass (without tracemalloc overhead)
        lat_ms: list[float] = []
        rule_ms: list[float] = []
        counts = {"ALLOW": 0, "DENY": 0, "SHADOW_ALLOW": 0}
        t_start = time.perf_counter()
        for i in range(iterations):
            p = payloads[i % len(payloads)]
            t0 = time.perf_counter()
            res = gate.evaluate(p)
            lat_ms.append((time.perf_counter() - t0) * 1000.0)
            if isinstance(res.get("latency_ms"), (int, float)):
                rule_ms.append(float(res["latency_ms"]))
            dec = res["decision"]
            counts[dec] = counts.get(dec, 0) + 1
        elapsed = time.perf_counter() - t_start

        # Separate memory pass so heap measurement never skews latency
        tracemalloc.start()
        for i in range(50):
            gate.evaluate(payloads[i % len(payloads)])
        _, peak_bytes = tracemalloc.get_traced_memory()
        tracemalloc.stop()

        chain = verify_audit_chain(gate.audit_path)
        assert chain["ok"] and chain["checked"] == iterations + 70, chain

        out = _summarize(lat_ms, elapsed)
        r_sorted = sorted(rule_ms)
        out["rule_eval_p50_ms"] = round(_percentile(r_sorted, 50.0), 3)
        out["rule_eval_p95_ms"] = round(_percentile(r_sorted, 95.0), 3)
        out["rule_eval_p99_ms"] = round(_percentile(r_sorted, 99.0), 3)
        out["decisions"] = counts
        out["peak_heap_kb"] = round(peak_bytes / 1024.0, 1)
        out["audit_chain_verified"] = bool(chain["ok"])
        out["audit_records_verified"] = int(chain["checked"])
        return out


def _post_check(url: str, body_bytes: bytes) -> tuple[float, str]:
    req = urllib.request.Request(
        url,
        data=body_bytes,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    t0 = time.perf_counter()
    with urllib.request.urlopen(req, timeout=5.0) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return (time.perf_counter() - t0) * 1000.0, data["decision"]


def bench_http(single_iters: int, concurrent_iters: int, workers: int) -> tuple[dict, dict]:
    payloads = [json.dumps(p).encode("utf-8") for p in _sample_payloads()]
    with tempfile.TemporaryDirectory() as td:
        srv = create_production_server(
            host="127.0.0.1",
            port=0,
            data_dir=td,
            config=GateConfig(mode="enforce", allow_request_mode_override=True),
            context_provider=_context_provider,
        )
        port = srv.server_address[1]
        url = f"http://127.0.0.1:{port}/api/v1/pre-trade-check"
        thread = threading.Thread(target=srv.serve_forever, daemon=True)
        thread.start()
        try:
            # Warm-up
            for i in range(10):
                _post_check(url, payloads[i % len(payloads)])

            # 1) Single-thread loopback HTTP
            lat_single: list[float] = []
            t_start = time.perf_counter()
            for i in range(single_iters):
                ms, _ = _post_check(url, payloads[i % len(payloads)])
                lat_single.append(ms)
            single_res = _summarize(lat_single, time.perf_counter() - t_start)

            # 2) Multi-worker concurrent loopback HTTP
            lat_conc: list[float] = []
            t_c0 = time.perf_counter()
            with ThreadPoolExecutor(max_workers=workers) as pool:
                futs = [pool.submit(_post_check, url, payloads[i % len(payloads)]) for i in range(concurrent_iters)]
                for f in futs:
                    ms, _ = f.result()
                    lat_conc.append(ms)
            conc_res = _summarize(lat_conc, time.perf_counter() - t_c0)
            conc_res["workers"] = workers

            # Verify full monotonic SHA-256 chain across all serial + concurrent writes
            audit_file = pathlib.Path(td) / "pre_trade_audit.jsonl"
            chain = verify_audit_chain(audit_file)
            expected = 10 + single_iters + concurrent_iters
            assert chain["ok"] and chain["checked"] == expected, chain
            conc_res["audit_chain_verified"] = bool(chain["ok"])
            conc_res["audit_records_verified"] = int(chain["checked"])
            return single_res, conc_res
        finally:
            srv.shutdown()
            srv.server_close()


def main() -> int:
    ap = argparse.ArgumentParser(description="Atlas Risk Guard zero-dependency reproducible benchmark")
    ap.add_argument("--inproc", type=int, default=1000, help="In-process gate evaluations (default: 1000)")
    ap.add_argument("--http", type=int, default=200, help="Loopback HTTP sequential requests (default: 200)")
    ap.add_argument("--concurrent", type=int, default=200, help="Loopback HTTP concurrent requests (default: 200)")
    ap.add_argument("--workers", type=int, default=4, help="Concurrent HTTP worker threads (default: 4)")
    ap.add_argument("--json", action="store_true", help="Output structured JSON only")
    args = ap.parse_args()

    inproc = bench_in_process(max(10, args.inproc))
    http_seq, http_conc = bench_http(max(10, args.http), max(10, args.concurrent), max(2, args.workers))

    report = {
        "schema": "atlas_gate_benchmark_v1",
        "environment": {
            "python": platform.python_version(),
            "platform": f"{platform.system()} {platform.release()} ({platform.machine()})",
            "cpu_count": os.cpu_count() or 1,
        },
        "in_process_with_sha256_audit": inproc,
        "loopback_http_sequential": http_seq,
        "loopback_http_concurrent": http_conc,
    }

    if args.json:
        print(json.dumps(report, indent=2))
        return 0

    env = report["environment"]
    print("=" * 72)
    print("Atlas Risk Guard — Reproducible Pre-Trade Gate Benchmark (Zero Deps)")
    print(f"Environment: Python {env['python']} | {env['platform']} | {env['cpu_count']} CPUs")
    print("=" * 72)
    print(
        f"[1] In-Process 8-Layer Gate + O_APPEND fsync SHA-256 Audit ({inproc['count']} evals)\n"
        f"    Rule Eval Only  : P50={inproc['rule_eval_p50_ms']:.3f}ms  P95={inproc['rule_eval_p95_ms']:.3f}ms  P99={inproc['rule_eval_p99_ms']:.3f}ms\n"
        f"    End-to-End fsync: P50={inproc['p50_ms']:.3f}ms  P95={inproc['p95_ms']:.3f}ms  "
        f"P99={inproc['p99_ms']:.3f}ms  Max={inproc['max_ms']:.3f}ms  "
        f"Throughput={inproc['ops_per_sec']:.0f} ops/s\n"
        f"    Peak Python Heap={inproc['peak_heap_kb']:.1f} KB | "
        f"SHA-256 Chain={inproc['audit_records_verified']} records VERIFIED"
    )
    print(
        f"[2] Loopback HTTP POST /api/v1/pre-trade-check ({http_seq['count']} reqs, 1 thread)\n"
        f"    P50={http_seq['p50_ms']:.3f}ms  P95={http_seq['p95_ms']:.3f}ms  "
        f"P99={http_seq['p99_ms']:.3f}ms  Max={http_seq['max_ms']:.3f}ms  "
        f"Throughput={http_seq['ops_per_sec']:.0f} req/s"
    )
    print(
        f"[3] Concurrent Loopback HTTP Stress ({http_conc['count']} reqs, {http_conc['workers']} threads)\n"
        f"    P50={http_conc['p50_ms']:.3f}ms  P95={http_conc['p95_ms']:.3f}ms  "
        f"P99={http_conc['p99_ms']:.3f}ms  Max={http_conc['max_ms']:.3f}ms  "
        f"Throughput={http_conc['ops_per_sec']:.0f} req/s\n"
        f"    Concurrent SHA-256 Chain={http_conc['audit_records_verified']} records VERIFIED (zero sequence gaps)"
    )
    print("=" * 72)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
