#!/usr/bin/env python3
"""Atlas Risk Guard — Read-Only Shadow & Pre-Trade Audit Diagnostic Report Generator.

Zero third-party dependencies (Python 3.10+ stdlib only).
Reads a tamper-evident `pre_trade_audit.jsonl` file, verifies SHA-256 hash-chain integrity,
and exports an operational risk diagnostic report in Markdown, standalone HTML, or JSON.

Disclaimer: Reports operational risk checks and rule interceptions ONLY — never a profitability claim.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import html
import json
import pathlib
import sys
from typing import Any

from .gate import sanitize_tenant_id, verify_audit_chain

REPORT_SCHEMA = "atlas_audit_report_v1"


def _parse_iso(raw: Any) -> datetime | None:
    if not raw:
        return None
    try:
        dt = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
        return dt.astimezone(timezone.utc) if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
    except Exception:
        return None


def _percentile(sorted_vals: list[float], pct: float) -> float:
    if not sorted_vals:
        return 0.0
    idx = min(len(sorted_vals) - 1, max(0, int(round((pct / 100.0) * (len(sorted_vals) - 1)))))
    return sorted_vals[idx]


def build_audit_report(
    audit_path: pathlib.Path | str,
    *,
    account_id: str | None = None,
    strategy_id: str | None = None,
    allow_truncated_head: bool = False,
    hmac_key: str | bytes | None = None,
) -> dict[str, Any]:
    """Build a structured, deterministic risk-audit report from pre_trade_audit.jsonl."""
    p = pathlib.Path(audit_path)
    chain = verify_audit_chain(p, allow_truncated_head=allow_truncated_head, hmac_key=hmac_key)

    acct_filter = sanitize_tenant_id(account_id, "") if account_id else ""
    strat_filter = sanitize_tenant_id(strategy_id, "") if strategy_id else ""

    rows: list[dict[str, Any]] = []
    if p.exists():
        for raw in p.read_text(encoding="utf-8", errors="replace").splitlines():
            raw = raw.strip()
            if not raw:
                continue
            try:
                rec = json.loads(raw)
            except ValueError:
                continue
            if acct_filter and rec.get("account_id") != acct_filter:
                continue
            if strat_filter and rec.get("strategy_id") != strat_filter:
                continue
            rows.append(rec)

    total = len(rows)
    allow_cnt = 0
    deny_cnt = 0
    shadow_allow_cnt = 0
    sys_err_cnt = 0
    would_block_cnt = 0

    latencies: list[float] = []
    timestamps: list[datetime] = []
    accounts: set[str] = set()
    strategies: set[str] = set()
    symbols: set[str] = set()
    modes: dict[str, int] = {}

    policy_counts: dict[tuple[str, str], int] = {}
    symbol_stats: dict[str, dict[str, Any]] = {}
    wide_stops: list[dict[str, Any]] = []
    catalyst_hits: list[dict[str, Any]] = []

    for rec in rows:
        dec = str(rec.get("decision") or "")
        otype = str(rec.get("outcome_type") or "")
        mode = str(rec.get("mode") or "enforce")
        modes[mode] = modes.get(mode, 0) + 1

        if otype == "SYSTEM_ERROR" or dec == "ERROR":
            sys_err_cnt += 1
        elif dec == "ALLOW":
            allow_cnt += 1
        elif dec == "SHADOW_ALLOW":
            shadow_allow_cnt += 1
        else:
            deny_cnt += 1

        wb = bool(rec.get("would_block"))
        if wb:
            would_block_cnt += 1

        lat = rec.get("latency_ms")
        if isinstance(lat, (int, float)):
            latencies.append(float(lat))

        dt = _parse_iso(rec.get("checked_at"))
        if dt:
            timestamps.append(dt)

        acct = str(rec.get("account_id") or "default")
        strat = str(rec.get("strategy_id") or "default")
        sym = str(rec.get("symbol") or "UNKNOWN")
        accounts.add(acct)
        strategies.add(strat)
        symbols.add(sym)

        st = symbol_stats.setdefault(sym, {"symbol": sym, "total": 0, "would_block": 0, "codes": {}})
        st["total"] += 1
        if wb:
            st["would_block"] += 1

        for v in (rec.get("violations") or []):
            if not isinstance(v, dict):
                continue
            pol = str(v.get("policy") or "UNKNOWN")
            code = str(v.get("code") or "UNKNOWN")
            policy_counts[(pol, code)] = policy_counts.get((pol, code), 0) + 1
            st["codes"][code] = st["codes"].get(code, 0) + 1

            det = v.get("details") if isinstance(v.get("details"), dict) else {}
            if code == "FINAL_STOP_DISTANCE_INVALID" and isinstance(det.get("stop_pct"), (int, float)):
                wide_stops.append({
                    "seq": (rec.get("audit") or {}).get("seq"),
                    "checked_at": rec.get("checked_at"),
                    "account_id": acct,
                    "strategy_id": strat,
                    "symbol": sym,
                    "side": rec.get("side"),
                    "stop_pct": round(float(det["stop_pct"]), 2),
                    "max_stop_pct": round(float(det.get("max_stop_pct", 0.0)), 2),
                    "decision": dec,
                })
            elif code == "CATALYST_VETO_ACTIVE":
                catalyst_hits.append({
                    "seq": (rec.get("audit") or {}).get("seq"),
                    "checked_at": rec.get("checked_at"),
                    "symbol": sym,
                    "side": rec.get("side"),
                    "decision": dec,
                    "reason": str(v.get("reason") or "")[:120],
                })

    latencies.sort()
    timestamps.sort()
    first_ts = timestamps[0].isoformat() if timestamps else None
    last_ts = timestamps[-1].isoformat() if timestamps else None
    span_hours = round((timestamps[-1] - timestamps[0]).total_seconds() / 3600.0, 2) if len(timestamps) >= 2 else 0.0

    total_violations = sum(policy_counts.values())
    by_policy = [
        {
            "policy": pol,
            "code": code,
            "count": cnt,
            "share_pct": round((cnt / total_violations) * 100.0, 1) if total_violations else 0.0,
        }
        for (pol, code), cnt in sorted(policy_counts.items(), key=lambda kv: (-kv[1], kv[0][0], kv[0][1]))
    ]

    by_symbol = []
    for sym, st in sorted(symbol_stats.items(), key=lambda kv: (-kv[1]["would_block"], -kv[1]["total"], kv[0])):
        top_code = max(st["codes"].items(), key=lambda x: x[1])[0] if st["codes"] else "PASS"
        by_symbol.append({
            "symbol": sym,
            "total": st["total"],
            "would_block": st["would_block"],
            "block_rate_pct": round((st["would_block"] / st["total"]) * 100.0, 1) if st["total"] else 0.0,
            "top_code": top_code,
        })

    wide_stops.sort(key=lambda x: (-x["stop_pct"], x.get("seq") or 0))

    core_payload = {
        "schema": REPORT_SCHEMA,
        "filters": {"account_id": acct_filter or None, "strategy_id": strat_filter or None},
        "chain": chain,
        "window": {"first_ts": first_ts, "last_ts": last_ts, "span_hours": span_hours},
        "summary": {
            "total_checks": total,
            "allow_count": allow_cnt,
            "deny_count": deny_cnt,
            "shadow_allow_count": shadow_allow_cnt,
            "system_error_count": sys_err_cnt,
            "would_block_count": would_block_cnt,
            "would_block_rate_pct": round((would_block_cnt / total) * 100.0, 2) if total else 0.0,
            "avg_latency_ms": round(sum(latencies) / len(latencies), 3) if latencies else 0.0,
            "p95_latency_ms": round(_percentile(latencies, 95.0), 3) if latencies else 0.0,
            "modes": modes,
            "accounts": sorted(accounts),
            "strategies": sorted(strategies),
            "symbols_touched": len(symbols),
        },
        "by_policy": by_policy,
        "by_symbol": by_symbol[:20],
        "top_wide_stops": wide_stops[:5],
        "catalyst_veto_hits": catalyst_hits[-5:],
    }
    digest = hashlib.sha256(
        json.dumps(core_payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    ).hexdigest()
    core_payload["report_sha256"] = digest
    return core_payload


def render_markdown_report(report: dict[str, Any]) -> str:
    """Render a clean, shareable Markdown Pre-Trade & Shadow Risk Audit Report."""
    ch = report["chain"]
    sm = report["summary"]
    win = report["window"]
    trust = ch.get("trust_model", "LOCAL_HASH_CHAIN_ONLY")
    chain_badge = f"VERIFIED ({ch['checked']} entries, seq {ch['first_seq']}..{ch['last_seq']}, {trust})" if ch["ok"] else f"FAILED ({ch['error']})"

    lines = [
        "# Atlas Risk Guard — Pre-Trade & Shadow Risk Audit Report",
        "",
        f"> **SHA-256 Chain Integrity**: `{chain_badge}`  ",
        f"> **Report Fingerprint**: `{report['report_sha256'][:16]}` · **Window**: `{win['first_ts'] or 'N/A'}` → `{win['last_ts'] or 'N/A'}` ({win['span_hours']}h)  ",
        "> **Disclosure**: Operational pre-trade risk telemetry & rule interception summary only — **not a profitability or return claim**.",
        "",
        "## 1. Executive Telemetry Summary",
        "",
        "| Metric | Value |",
        "|---|---:|",
        f"| Total Evaluations | `{sm['total_checks']}` |",
        f"| Clean Passes (`ALLOW`) | `{sm['allow_count']}` |",
        f"| Hard Blocks (`DENY`) | `{sm['deny_count']}` |",
        f"| Shadow Would-Blocks (`SHADOW_ALLOW`) | `{sm['shadow_allow_count']}` |",
        f"| Fail-Closed System Errors (`SYSTEM_ERROR`) | `{sm['system_error_count']}` |",
        f"| Combined Interception / Would-Block Rate | `{sm['would_block_rate_pct']}%` ({sm['would_block_count']}/{sm['total_checks']}) |",
        f"| Gate Latency (Avg / P95) | `{sm['avg_latency_ms']} ms` / `{sm['p95_latency_ms']} ms` |",
        f"| Tenants / Strategies / Symbols | `{len(sm['accounts'])}` / `{len(sm['strategies'])}` / `{sm['symbols_touched']}` |",
        "",
    ]

    lines.append("## 2. Rule Interception Breakdown (Enforce + Shadow)")
    lines.append("")
    if report["by_policy"]:
        lines.append("| Policy | Code | Hits | Share |")
        lines.append("|---|---|---:|---:|")
        for row in report["by_policy"]:
            lines.append(f"| `{row['policy']}` | `{row['code']}` | {row['count']} | {row['share_pct']}% |")
    else:
        lines.append("_No rule violations recorded in this audit window._")
    lines.append("")

    if report["top_wide_stops"]:
        lines.append("## 3. Top Wide-Stop Entries Flagged (`FINAL_STOP_DISTANCE_INVALID`)")
        lines.append("")
        lines.append("| Seq | Symbol | Side | Stop Width | Ceiling | Decision | Account / Strategy |")
        lines.append("|---:|---|---|---:|---:|---|---|")
        for w in report["top_wide_stops"]:
            lines.append(
                f"| #{w['seq']} | `{w['symbol']}` | {w['side']} | **{w['stop_pct']}%** | {w['max_stop_pct']}% | `{w['decision']}` | `{w['account_id']}` / `{w['strategy_id']}` |"
            )
        lines.append("")

    if report["catalyst_veto_hits"]:
        lines.append("## 4. Recent News Catalyst VETO Interceptions")
        lines.append("")
        for hit in report["catalyst_veto_hits"]:
            lines.append(f"- **#{hit['seq']} `{hit['symbol']}` {hit['side']}** (`{hit['decision']}`): {hit['reason']}")
        lines.append("")

    if report["by_symbol"]:
        lines.append("## 5. Symbol Exposure & Interception Distribution")
        lines.append("")
        lines.append("| Symbol | Checks | Would-Block | Block Rate | Primary Rule |")
        lines.append("|---|---:|---:|---:|---|")
        for s in report["by_symbol"][:12]:
            lines.append(f"| `{s['symbol']}` | {s['total']} | {s['would_block']} | {s['block_rate_pct']}% | `{s['top_code']}` |")
        lines.append("")

    return "\n".join(lines)


def render_html_report(report: dict[str, Any]) -> str:
    """Render a self-contained Obsidian-dark standalone HTML diagnostic report (zero CDN/scripts)."""
    ch = report["chain"]
    sm = report["summary"]
    win = report["window"]
    ok_cls = "ok" if ch["ok"] else "bad"
    chain_txt = (
        f"VERIFIED · {ch['checked']} entries (seq {ch['first_seq']}..{ch['last_seq']})"
        if ch["ok"]
        else f"TAMPERED / FAILED · {ch['error']}"
    )

    pol_rows = "".join(
        f"<tr><td><code>{html.escape(r['policy'])}</code></td><td><code>{html.escape(r['code'])}</code></td>"
        f"<td class='num'>{r['count']}</td><td class='num'>{r['share_pct']}%</td></tr>"
        for r in report["by_policy"]
    ) or "<tr><td colspan='4' class='muted'>No rule violations recorded in this window.</td></tr>"

    sym_rows = "".join(
        f"<tr><td><code>{html.escape(s['symbol'])}</code></td><td class='num'>{s['total']}</td>"
        f"<td class='num'>{s['would_block']}</td><td class='num'>{s['block_rate_pct']}%</td>"
        f"<td><code>{html.escape(s['top_code'])}</code></td></tr>"
        for s in report["by_symbol"][:12]
    ) or "<tr><td colspan='5' class='muted'>No records found.</td></tr>"

    ws_rows = "".join(
        f"<tr><td class='num'>#{html.escape(str(w.get('seq')))}</td><td><code>{html.escape(str(w['symbol']))}</code></td>"
        f"<td>{html.escape(str(w['side']))}</td><td class='num hot'>{w['stop_pct']}%</td>"
        f"<td class='num'>{w['max_stop_pct']}%</td><td><code>{html.escape(str(w['decision']))}</code></td></tr>"
        for w in report["top_wide_stops"]
    ) or "<tr><td colspan='6' class='muted'>No wide-stop violations recorded.</td></tr>"

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Atlas Risk Guard — Shadow &amp; Pre-Trade Audit Report</title>
<style>
*{{box-sizing:border-box}}
body{{margin:0;padding:28px 18px;background:#070a10;color:#e6edf7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.55}}
.wrap{{max-width:980px;margin:0 auto}}
.head{{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;padding-bottom:16px;border-bottom:1px solid rgba(186,204,230,.14)}}
h1{{margin:0;font-size:22px;color:#fff}}
.sub{{margin:5px 0 0;font-size:12.5px;color:#8fa3be}}
.badge{{font-family:ui-monospace,Consolas,monospace;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:6px}}
.badge.ok{{background:rgba(108,224,194,.12);color:#6ce0c2;border:1px solid rgba(108,224,194,.38)}}
.badge.bad{{background:rgba(232,121,103,.14);color:#ff9e92;border:1px solid rgba(232,121,103,.42)}}
.kpis{{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}}
.kpi{{background:#0d131f;border:1px solid rgba(186,204,230,.12);border-radius:10px;padding:12px 14px}}
.kpi small{{display:block;font-size:11px;color:#8fa3be;margin-bottom:4px}}
.kpi strong{{font-family:ui-monospace,Consolas,monospace;font-size:20px;color:#f4f8ff}}
.kpi strong.gold{{color:#e6c989}}
.kpi strong.hot{{color:#ff9e92}}
.card{{background:#0d131f;border:1px solid rgba(186,204,230,.12);border-radius:10px;padding:14px 16px;margin-bottom:14px}}
h2{{margin:0 0 10px;font-size:14.5px;color:#e6c989;letter-spacing:.2px}}
table{{width:100%;border-collapse:collapse;font-size:12.5px}}
th,td{{padding:7px 8px;border-bottom:1px solid rgba(186,204,230,.08);text-align:left}}
th{{color:#8fa3be;font-weight:600;font-size:11.5px}}
td.num,th.num{{text-align:right;font-family:ui-monospace,Consolas,monospace}}
td.hot{{color:#ff9e92;font-weight:700}}
.muted{{color:#7e93af}}
code{{font-family:ui-monospace,Consolas,monospace;font-size:11.8px;background:rgba(255,255,255,.05);padding:1px 5px;border-radius:4px;color:#cde4f7}}
.foot{{margin-top:16px;font-size:11.5px;color:#7e93af}}
@media(max-width:720px){{.kpis{{grid-template-columns:repeat(2,1fr)}}}}
</style>
</head>
<body>
<div class="wrap">
  <div class="head">
    <div>
      <h1>Atlas Risk Guard — Pre-Trade &amp; Shadow Audit Report</h1>
      <p class="sub">Window: {html.escape(str(win['first_ts'] or 'N/A'))} → {html.escape(str(win['last_ts'] or 'N/A'))} ({win['span_hours']}h) · Report SHA-256: <code>{report['report_sha256'][:16]}</code></p>
    </div>
    <span class="badge {ok_cls}">{html.escape(chain_txt)}</span>
  </div>

  <div class="kpis">
    <div class="kpi"><small>Total Evaluations</small><strong>{sm['total_checks']}</strong></div>
    <div class="kpi"><small>Would-Block / Denied</small><strong class="hot">{sm['would_block_count']} ({sm['would_block_rate_pct']}%)</strong></div>
    <div class="kpi"><small>Shadow Dry-Runs</small><strong class="gold">{sm['shadow_allow_count']}</strong></div>
    <div class="kpi"><small>Gate Latency (Avg / P95)</small><strong>{sm['avg_latency_ms']} / {sm['p95_latency_ms']} ms</strong></div>
  </div>

  <div class="card">
    <h2>Rule Interception Breakdown (Enforce + Shadow)</h2>
    <table><thead><tr><th>Policy</th><th>Code</th><th class="num">Hits</th><th class="num">Share</th></tr></thead><tbody>{pol_rows}</tbody></table>
  </div>

  <div class="card">
    <h2>Top Wide-Stop Entries Flagged</h2>
    <table><thead><tr><th class="num">Seq</th><th>Symbol</th><th>Side</th><th class="num">Stop Width</th><th class="num">Ceiling</th><th>Decision</th></tr></thead><tbody>{ws_rows}</tbody></table>
  </div>

  <div class="card">
    <h2>Symbol Exposure &amp; Interception Distribution</h2>
    <table><thead><tr><th>Symbol</th><th class="num">Checks</th><th class="num">Would-Block</th><th class="num">Block Rate</th><th>Primary Rule</th></tr></thead><tbody>{sym_rows}</tbody></table>
  </div>

  <p class="foot">Operational risk telemetry &amp; rule interception summary only — not investment advice or a profitability claim. Generated by <code>atlas-audit-report</code>.</p>
</div>
</body>
</html>
"""


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Generate a read-only Markdown/HTML/JSON risk audit report from pre_trade_audit.jsonl."
    )
    parser.add_argument("path", nargs="?", default="data/pre_trade_audit.jsonl", help="Path to pre_trade_audit.jsonl")
    parser.add_argument("--format", choices=("md", "html", "json"), default="md", help="Output format (default: md)")
    parser.add_argument("--out", default="", help="Optional output file path (prints to stdout if omitted)")
    parser.add_argument("--account-id", default=None, help="Filter report by account_id")
    parser.add_argument("--strategy-id", default=None, help="Filter report by strategy_id")
    parser.add_argument("--allow-truncated-head", action="store_true", help="Allow rotated log starting at seq > 1")
    parser.add_argument("--hmac-key", default=None, help="Optional HMAC-SHA256 secret (falls back to ATLAS_AUDIT_HMAC_KEY)")
    args = parser.parse_args(argv)

    report = build_audit_report(
        args.path,
        account_id=args.account_id,
        strategy_id=args.strategy_id,
        allow_truncated_head=args.allow_truncated_head,
        hmac_key=args.hmac_key,
    )
    if args.format == "json":
        rendered = json.dumps(report, ensure_ascii=False, indent=2)
    elif args.format == "html":
        rendered = render_html_report(report)
    else:
        rendered = render_markdown_report(report)

    if args.out:
        out_path = pathlib.Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(rendered, encoding="utf-8")
        print(f"Wrote {args.format.upper()} audit report -> {out_path} (chain_ok={report['chain']['ok']}, sha256={report['report_sha256'][:12]})")
    else:
        print(rendered)
    return 0 if report["chain"].get("ok") else 1


if __name__ == "__main__":
    sys.exit(main())
