"""Atlas Terminal — Interactive Web UI Demo Server (SYNTHETIC DEMO DATA ONLY).

WARNING: This server feeds 100% synthetic demo positions (XAU/MRVL/AMZN), synthetic
equity ($10,120), and synthetic news/VETO data for the interactive browser UI preview.
NEVER attach live trading bots to `adapter/demo_server.py`.
For real trading / self-hosted production enforcement, run:
    atlas-gate-server   (or: python -m atlas_risk_guard.server)

Run local interactive UI preview:
    python adapter/demo_server.py
Open:
    http://127.0.0.1:8899/          (Galaxy Portal)
    http://127.0.0.1:8899/#console  (Main Terminal Console)
"""
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit
import copy
import json
import os
import pathlib
import random
import sys
import threading
import time

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from atlas_risk_guard import (
    GateConfig,
    PreTradeRiskGate,
    __version__,
    build_audit_report,
    read_entry_pause,
    render_html_report,
    render_markdown_report,
    run_preflight_canary,
    verify_audit_chain,
    write_entry_pause,
)
from atlas_risk_guard.server import (
    check_bearer_token,
    check_origin_header,
    is_json_content_type,
    is_loopback_host,
    parse_host_header,
)

WEB_DIR = ROOT / 'web'
BRANDING_PATH = ROOT / 'config' / 'branding.json'

STATIC_MIME_TYPES: dict[str, str] = {
    '.html': 'text/html; charset=utf-8',
    '.htm': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.pdf': 'application/pdf',
}


def _lookup_allowed_static_file(base_dir: pathlib.Path, rel_posix: str) -> pathlib.Path | None:
    """Resolve `rel_posix` strictly via a filesystem-derived allowlist inside `base_dir`."""
    base_resolved = base_dir.resolve()
    if not base_resolved.is_dir():
        return None
    for item in base_resolved.rglob('*'):
        if item.is_file():
            try:
                resolved = item.resolve()
                if resolved.relative_to(base_resolved).as_posix() == rel_posix:
                    return resolved
            except ValueError:
                continue
    return None


def _lookup_allowed_child_file(base_dir: pathlib.Path, filename: str) -> pathlib.Path | None:
    """Resolve a direct child file inside `base_dir` strictly via directory listing allowlist."""
    base_resolved = base_dir.resolve()
    if not base_resolved.is_dir():
        return None
    for item in base_resolved.iterdir():
        if item.is_file() and item.name == filename:
            try:
                resolved = item.resolve()
                resolved.relative_to(base_resolved)
            except ValueError:
                return None
            return resolved
    return None

DEMO_PAIRS = [
    ('BTC/USDT:USDT', 94200.0, 91800.0, 'WATCH_LONG'),
    ('ETH/USDT:USDT', 3240.0, 3310.0, 'WATCH_SHORT'),
    ('SOL/USDT:USDT', 198.5, 196.2, 'COOLING'),
    ('XAU/USDT:USDT', 2745.0, 2690.0, 'HOLDING'),
    ('XAG/USDT:USDT', 31.8, 31.5, 'COOLING'),
    ('CL/USDT:USDT', 71.2, 72.1, 'EMA200_BLOCKED'),
    ('BZ/USDT:USDT', 74.8, 75.4, 'EMA200_BLOCKED'),
    ('NATGAS/USDT:USDT', 3.42, 3.38, 'COOLING'),
    ('NVDA/USDT:USDT', 142.6, 138.4, 'WATCH_LONG'),
    ('AVGO/USDT:USDT', 228.4, 214.0, 'WATCH_LONG'),
    ('AMD/USDT:USDT', 146.2, 148.0, 'COOLING'),
    ('MU/USDT:USDT', 108.4, 111.2, 'WATCH_SHORT'),
    ('SKHY/USDT:USDT', 136.0, 134.5, 'COOLING'),
    ('SNDK/USDT:USDT', 88.5, 96.0, 'WATCH_SHORT'),
    ('INTC/USDT:USDT', 24.8, 25.1, 'COOLING'),
    ('MRVL/USDT:USDT', 112.4, 109.8, 'HOLDING'),
    ('CRWV/USDT:USDT', 68.4, 64.2, 'WATCH_LONG'),
    ('NBIS/USDT:USDT', 84.88, 88.40, 'WATCH_SHORT'),
    ('ORCL/USDT:USDT', 176.5, 171.2, 'COOLING'),
    ('MINIMAX/USDT:USDT', 42.6, 40.8, 'COOLING'),
    ('AAPL/USDT:USDT', 238.5, 232.0, 'WATCH_LONG'),
    ('GOOGL/USDT:USDT', 184.2, 181.5, 'COOLING'),
    ('AMZN/USDT:USDT', 224.8, 226.0, 'HOLDING'),
    ('META/USDT:USDT', 612.0, 598.0, 'WATCH_LONG'),
    ('TSLA/USDT:USDT', 392.0, 368.0, 'WATCH_LONG'),
    ('PLTR/USDT:USDT', 74.2, 68.5, 'WATCH_LONG'),
    ('TEM/USDT:USDT', 54.6, 55.2, 'COOLING'),
    ('MSTR/USDT:USDT', 385.0, 390.0, 'COOLING'),
    ('TENCENT/USDT:USDT', 54.2, 53.8, 'COOLING'),
    ('QQQ/USDT:USDT', 524.0, 506.8, 'STANDBY'),
    ('SPY/USDT:USDT', 606.0, 588.5, 'STANDBY'),
]

DEMO_CLUSTER_META = {
    'BTC': ('crypto', 1.15, 1.0), 'ETH': ('crypto', 1.28, 1.0), 'SOL': ('crypto', 1.42, 1.0), 'MSTR': ('crypto', 1.75, 0.75),
    'CL': ('energy', 0.48, 1.0), 'BZ': ('energy', 0.46, 1.0), 'NATGAS': ('energy', 0.55, 1.0),
    'XAU': ('metals', 0.22, 1.0), 'XAG': ('metals', 0.44, 1.0),
    'NVDA': ('ai_semis', 1.68, 0.75), 'AVGO': ('ai_semis', 1.54, 0.75), 'AMD': ('ai_semis', 1.62, 0.75),
    'MU': ('ai_semis', 1.58, 0.75), 'MRVL': ('ai_semis', 1.49, 0.75), 'INTC': ('ai_semis', 1.18, 0.75),
    'SNDK': ('ai_semis', 1.52, 0.75), 'SKHY': ('ai_semis', 1.44, 0.75),
    'CRWV': ('ai_cloud', 1.88, 0.75), 'NBIS': ('ai_cloud', 2.18, 0.75), 'ORCL': ('ai_cloud', 1.16, 0.75), 'MINIMAX': ('ai_cloud', 1.72, 0.5),
    'AAPL': ('megacap', 1.08, 0.75), 'AMZN': ('megacap', 1.24, 0.75), 'META': ('megacap', 1.32, 0.75), 'GOOGL': ('megacap', 1.14, 0.75),
    'TSLA': ('high_beta', 1.92, 0.75), 'PLTR': ('high_beta', 1.84, 0.75),
    'TEM': ('ai_frontier', 1.66, 0.5), 'TENCENT': ('ai_frontier', 0.96, 0.75),
    'QQQ': ('index_bench', 1.0, 0.0), 'SPY': ('index_bench', 0.85, 0.0),
}


def _build_derivatives_payload() -> tuple[dict, dict]:
    """Build 100% synthetic, desensitized 31-contract derivatives telemetry & anomaly radar."""
    presets = {
        'ETH': {
            'top_position_ratio': 1.84, 'pos_ratio_change_4h_pct': 14.2,
            'top_account_ratio': 1.52, 'acct_ratio_change_4h_pct': 8.4,
            'oi_change_4h_pct': -6.8, 'funding_rate_pct': -0.042,
            'gate_enforced': True, 'short_gate_reason': 'CRYPTO_FUNDING_CROWDED_SHORT_BLOCKED',
            'anomaly_level': 'BLOCK', 'anomaly_score': 94, 'anomaly_tag': '负费拥挤·拦空',
            'anomaly_detail': '8h 资金费率 -0.042% 且 4h OI 骤降 -6.8%，空头拥挤触发加密硬门禁拦空',
            'flags': ['CRYPTO_GATE', 'NEG_FUNDING', 'OI_FLUSH'],
        },
        'BTC': {
            'top_position_ratio': 1.62, 'pos_ratio_change_4h_pct': 8.5,
            'top_account_ratio': 1.38, 'acct_ratio_change_4h_pct': 4.1,
            'oi_change_4h_pct': 5.4, 'funding_rate_pct': 0.036,
            'gate_enforced': True, 'anomaly_level': 'WARN', 'anomaly_score': 78,
            'anomaly_tag': '费率偏热 · OI增仓',
            'anomaly_detail': '资金费率升至 +0.036%（年化 +39%），4h 持仓量同步增加 +5.4%',
            'flags': ['HIGH_FUNDING', 'OI_SURGE'],
        },
        'SOL': {
            'top_position_ratio': 2.08, 'pos_ratio_change_4h_pct': 12.4,
            'top_account_ratio': 1.74, 'acct_ratio_change_4h_pct': 9.2,
            'oi_change_4h_pct': 7.1, 'funding_rate_pct': 0.022,
            'gate_enforced': True, 'anomaly_level': 'WARN', 'anomaly_score': 74,
            'anomaly_tag': '大户多头聚集',
            'anomaly_detail': '大户资金比达 2.08 (+12.4%/4h)，关注短线多头拥挤度',
            'flags': ['CROWD_LONG', 'OI_SURGE'],
        },
        'NVDA': {
            'top_position_ratio': 1.48, 'pos_ratio_change_4h_pct': 6.1,
            'top_account_ratio': 1.29, 'acct_ratio_change_4h_pct': 3.4,
            'oi_change_4h_pct': 6.3, 'funding_rate_pct': 0.018,
            'gate_enforced': False, 'anomaly_level': 'WARN', 'anomaly_score': 66,
            'anomaly_tag': 'OI 放量异动',
            'anomaly_detail': '4h 合约持仓量放大 +6.3%，叠加半导体板块共振波动',
            'flags': ['OI_SURGE', 'WATCH_WHALE'],
        },
        'NBIS': {
            'top_position_ratio': 0.72, 'pos_ratio_change_4h_pct': -11.4,
            'top_account_ratio': 0.84, 'acct_ratio_change_4h_pct': -6.2,
            'oi_change_4h_pct': 9.2, 'funding_rate_pct': -0.026,
            'gate_enforced': False, 'anomaly_level': 'WARN', 'anomaly_score': 69,
            'anomaly_tag': '空头增仓 · 高波',
            'anomaly_detail': '高 Beta 标的 4h OI 飙升 +9.2% 且资金比下探 0.72，门禁严控止损上限',
            'flags': ['CROWD_SHORT', 'WATCH_OI', 'WATCH_FUNDING'],
        },
        'AAPL': {
            'top_position_ratio': 1.76, 'pos_ratio_change_4h_pct': 9.4,
            'top_account_ratio': 1.42, 'acct_ratio_change_4h_pct': 4.8,
            'oi_change_4h_pct': 3.8, 'funding_rate_pct': 0.011,
            'gate_enforced': False, 'anomaly_level': 'WATCH', 'anomaly_score': 52,
            'anomaly_tag': '大户多头吸筹',
            'anomaly_detail': '大户资金比 4h 抬升 +9.4%，与新闻催化利多 VETO 方向一致',
            'flags': ['WATCH_WHALE'],
        },
        'XAU': {
            'top_position_ratio': 1.54, 'pos_ratio_change_4h_pct': 4.3,
            'top_account_ratio': 1.24, 'acct_ratio_change_4h_pct': 2.1,
            'oi_change_4h_pct': 2.9, 'funding_rate_pct': 0.010,
            'gate_enforced': False, 'anomaly_level': 'WATCH', 'anomaly_score': 44,
            'anomaly_tag': '避险资金流入',
            'anomaly_detail': '黄金期货多空资金比稳定在 1.54，OI 温和抬升',
            'flags': ['WATCH_OI'],
        },
        'TSLA': {
            'top_position_ratio': 1.31, 'pos_ratio_change_4h_pct': 5.2,
            'top_account_ratio': 0.94, 'acct_ratio_change_4h_pct': -3.1,
            'oi_change_4h_pct': 4.1, 'funding_rate_pct': 0.019,
            'gate_enforced': False, 'anomaly_level': 'WATCH', 'anomaly_score': 48,
            'anomaly_tag': '多空分歧放大',
            'anomaly_detail': '大户资金偏多 (1.31) 但账户人数比回落 (0.94)',
            'flags': ['WATCH_FUNDING', 'WATCH_WHALE'],
        },
    }
    dmap = {}
    anomalies = []
    block_cnt = 0
    warn_cnt = 0
    watch_cnt = 0
    for idx, (pair, _px, _ema, _stg) in enumerate(DEMO_PAIRS):
        sym = pair.split('/')[0]
        rng = random.Random(3100 + idx)
        p = presets.get(sym)
        if p:
            row = dict(p)
        else:
            pos_r = round(rng.uniform(0.86, 1.38), 2)
            acct_r = round(max(0.75, pos_r + rng.uniform(-0.18, 0.16)), 2)
            fr = round(rng.uniform(-0.008, 0.012), 4)
            oi4 = round(rng.uniform(-2.2, 2.6), 1)
            row = {
                'top_position_ratio': pos_r,
                'pos_ratio_change_4h_pct': round(rng.uniform(-3.2, 3.6), 1),
                'top_account_ratio': acct_r,
                'acct_ratio_change_4h_pct': round(rng.uniform(-2.8, 3.0), 1),
                'oi_change_4h_pct': oi4,
                'funding_rate_pct': fr,
                'gate_enforced': sym in ('BTC', 'ETH', 'SOL'),
                'anomaly_level': 'NORMAL',
                'anomaly_score': int(abs(oi4) * 5 + abs(fr) * 400),
                'anomaly_tag': '均衡',
                'anomaly_detail': '资金费率、持仓量与大户多空比均处于常态区间',
                'flags': [],
            }
        row['pair'] = pair
        row['symbol'] = sym
        row['annual_funding_pct'] = round(float(row['funding_rate_pct']) * 3.0 * 365.0, 1)
        dmap[pair] = row
        lv = row['anomaly_level']
        if lv == 'BLOCK':
            block_cnt += 1
            anomalies.append(row)
        elif lv == 'WARN':
            warn_cnt += 1
            anomalies.append(row)
        elif lv == 'WATCH':
            watch_cnt += 1
            anomalies.append(row)
    anomalies.sort(key=lambda r: (-int(r.get('anomaly_score') or 0), r['symbol']))
    radar = {
        'total_pairs': len(dmap),
        'block_count': block_cnt,
        'warn_count': warn_cnt,
        'watch_count': watch_cnt,
        'anomalies': anomalies,
    }
    return dmap, radar


def _build_portfolio_governance() -> dict:
    """Build desensitized portfolio-level risk governance metadata (regime, beta caps, stability watch)."""
    symbol_betas = {}
    for pair, _px, _ema, _stg in DEMO_PAIRS:
        sym = pair.split('/')[0]
        cluster, beta, risk_u = DEMO_CLUSTER_META.get(sym, ('other', 1.1, 0.75))
        beta_single_u = round(risk_u * beta, 2)
        symbol_betas[pair] = {
            'symbol': sym,
            'cluster': cluster,
            'beta': beta,
            'risk_u': risk_u,
            'beta_single_u': beta_single_u,
            'beta_over_cap': beta_single_u > 2.0,
        }
    return {
        'benchmark_regime': {
            'symbol': 'QQQ',
            'regime': 'BULL',
            'close': 524.0,
            'sma100': 506.8,
            'distance_pct': 3.39,
            'days_in_regime': 18,
            'policy_summary': '顺势多头放行 · 逆势空单收紧',
        },
        'exposure_caps': {
            'equity_slots_used': 2,
            'equity_slots_max': 2,
            'total_slots_used': 3,
            'total_slots_max': 5,
            'beta_cap_u': 2.0,
            'directional_cap_u': 3.0,
        },
        'stability_watch': {
            'overall_light': 'NORMAL',
            'passed_lights': 3,
            'total_lights': 3,
            'sample_trades': 34,
            'target_trades': 50,
            'checks': ['胜率分布稳态', '回撤斜率合规', '滑点损耗受控'],
        },
        'symbol_betas': symbol_betas,
    }


def _make_bars(base_price: float, n: int = 96, step_min: int = 15, seed: int = 42) -> list[list[float]]:
    rng = random.Random(seed)
    now = datetime.now(timezone.utc).replace(second=0, microsecond=0)
    out = []
    px = base_price * 0.985
    for i in range(n):
        ts = int((now - timedelta(minutes=(n - i) * step_min)).timestamp() * 1000)
        drift = (base_price - px) * 0.045
        vol = base_price * 0.0042
        o = px
        c = max(0.01, o + drift + rng.uniform(-vol, vol))
        h = max(o, c) + rng.uniform(0, vol * 0.65)
        l = max(0.01, min(o, c) - rng.uniform(0, vol * 0.65))
        out.append([ts, round(o, 4), round(h, 4), round(l, 4), round(c, 4), round(rng.uniform(120, 950), 2)])
        px = c
    if out:
        last = out[-1]
        last[4] = round(base_price, 4)
        last[2] = round(max(last[2], base_price), 4)
        last[3] = round(min(last[3], base_price), 4)
    return out


def build_indicator_observation(frames: dict, now_iso: str) -> dict:
    obs_frames = {}
    for tf in ('5m', '15m', '1h', '4h'):
        pts = ((frames.get(tf) or {}).get('points')) or []
        if len(pts) < 14:
            continue
        window = pts[-14:]
        hi = max(b[2] for b in window)
        lo = min(b[3] for b in window)
        c_now = window[-1][4]
        c_prev = window[0][4]
        span = max(1e-9, hi - lo)
        osc = max(0.05, min(0.95, (c_now - lo) / span))
        chg_pct = (c_now - c_prev) / max(1e-9, c_prev) * 100.0
        dom = 'UP' if chg_pct > 0.22 else ('DOWN' if chg_pct < -0.22 else 'FLAT')
        obs_frames[tf] = {
            'status': 'OBSERVED',
            'values': {
                'momentum_bias': {'status': 'OBSERVED', 'dominant': dom},
                'two_pole': {'status': 'OBSERVED', 'oscillator': round(osc, 3)},
            },
        }
    return {'as_of': now_iso, 'frames': obs_frames}


def filter_workspace_status(st: dict, pair: str | None) -> dict:
    if not pair:
        return st
    rows = (st.get('market_series') or {}).get('rows') or []
    matched = [r for r in rows if r.get('pair') == pair]
    if not matched:
        return st
    out = dict(st)
    row_copy = copy.copy(matched[0])
    row_copy['history_loaded'] = True
    out['market_series'] = {'rows': [row_copy]}
    return out


def _normalize_custom_symbol(raw: str) -> str:
    import re as _re
    s = str(raw or '').strip().upper()
    s = _re.sub(r'/USDT:USDT$|/USDT$|-USDT$|USDT$', '', s)
    s = _re.sub(r'[^A-Z0-9]', '', s)
    if len(s) < 2 or len(s) > 20:
        return ''
    return s


def _read_custom_watchlist(data_dir: pathlib.Path | None) -> list[dict]:
    if not data_dir:
        return []
    p = data_dir / 'custom_watchlist.json'
    if not p.is_file():
        return []
    try:
        raw = json.loads(p.read_text(encoding='utf-8'))
        rows = raw.get('items') if isinstance(raw, dict) else (raw if isinstance(raw, list) else [])
        out, seen = [], set()
        for it in rows:
            sym = _normalize_custom_symbol(it.get('sym') if isinstance(it, dict) else it)
            if not sym or sym in seen:
                continue
            seen.add(sym)
            px = float(it.get('price') or 0.0) if isinstance(it, dict) else 0.0
            out.append({'sym': sym, 'pair': f'{sym}/USDT:USDT', 'price': px if px > 0 else 0.0})
        return out[:30]
    except Exception:
        return []


def _write_custom_watchlist(data_dir: pathlib.Path, items: list[dict]) -> list[dict]:
    data_dir.mkdir(parents=True, exist_ok=True)
    p = data_dir / 'custom_watchlist.json'
    clean = items[:30]
    tmp = data_dir / 'custom_watchlist.json.tmp'
    tmp.write_text(json.dumps({'schema': 'atlas_custom_watchlist_v1', 'items': clean}, ensure_ascii=False, indent=2), encoding='utf-8')
    tmp.replace(p)
    return clean


def _build_status(pair_filter: str | None = None, custom_watchlist: list[dict] | None = None):
    now = datetime.now(timezone.utc)
    now_iso = now.isoformat()
    ms_rows, an_rows = [], []
    base_pairs = {p for p, _, _, _ in DEMO_PAIRS}
    all_specs = [(pair, px, ema200, stg, False) for pair, px, ema200, stg in DEMO_PAIRS]
    for ci, item in enumerate(custom_watchlist or []):
        cpair = item.get('pair') or ''
        if not cpair or cpair in base_pairs:
            continue
        base_pairs.add(cpair)
        cpx = float(item.get('price') or 0.0)
        if cpx <= 0:
            cpx = round(1.5 + (ci * 0.73) % 45.0, 4)
        cema = round(cpx * 0.986, 6)
        all_specs.append((cpair, cpx, cema, 'WATCH_LONG', True))
    for idx, (pair, px, ema200, stg, is_custom) in enumerate(all_specs):
        bars5m = _make_bars(px, 220, 5, seed=50 + idx)
        bars15 = _make_bars(px, 220, 15, seed=100 + idx)
        bars1h = _make_bars(px, 220, 60, seed=150 + idx)
        bars4h = _make_bars(px, 220, 240, seed=200 + idx)
        atr = round(px * 0.014, 4)
        gap_pct = [0.0032, 0.0068, 0.029, 0.012, 0.036, 0.014, 0.022, 0.044, 0.0046, 0.031, 0.0085, 0.025, 0.0115, 0.039, 0.016, 0.0054, 0.027, 0.019, 0.0028, 0.0092, 0.0138, 0.033, 0.041, 0.048, 0.021, 0.018][idx % 26]
        trig_l = round(px * (1.0 + gap_pct), 4)
        trig_s = round(px * (1.0 - gap_pct), 4)
        frames = {
            '5m': {'latest_point': {'close': px, 'ts': bars5m[-1][0]}, 'points': bars5m, 'bars': bars5m},
            '15m': {'latest_point': {'close': px, 'ts': bars15[-1][0]}, 'points': bars15, 'bars': bars15},
            '1h': {'latest_point': {'close': px, 'ts': bars1h[-1][0]}, 'points': bars1h, 'bars': bars1h},
            '4h': {'latest_point': {'close': px, 'ts': bars4h[-1][0], 'ema60': ema200}, 'points': bars4h, 'bars': bars4h},
        }
        ms_rows.append(dict(
            pair=pair,
            custom_watchlist=is_custom,
            frames=frames,
            indicator_observation=build_indicator_observation(frames, now_iso),
            news={'state': 'PASS'},
        ))
        an_rows.append(dict(
            pair=pair,
            custom_watchlist=is_custom,
            status='OBSERVED',
            direction='long' if px >= ema200 else 'short',
            reason_code='CUSTOM_WATCHLIST_OBSERVED' if is_custom else ('MODEL_HOLD_NO_PYRAMIDING' if stg == 'HOLDING' else 'NO_NEW_PERSISTED_EVENT'),
            levels=[
                {'kind': 'TREND', 'label': 'ema50', 'timeframe': '4h', 'price': str(round((px + ema200) / 2, 4))},
                {'kind': 'TREND', 'label': 'ema200', 'timeframe': '4h', 'price': str(ema200)},
            ],
            strategy_context={
                'model_context': {'atr14': str(atr), 'trend_direction': 'long' if px >= ema200 else 'short'},
                'active_routes': {
                    'donchian_4h': {
                        'stage': stg, 'close_4h': str(px), 'ema200': str(ema200),
                        'trigger_long': str(trig_l), 'trigger_short': str(trig_s),
                        'hi': str(round(px * 1.015, 4)), 'lo': str(round(px * 0.985, 4)),
                        'buffer_atr': '0.08',
                    }
                },
            },
        ))

    total_n = len(all_specs)
    deriv_map, deriv_radar = _build_derivatives_payload()
    for pair, _px, _ema, _stg, is_custom in all_specs:
        if is_custom and pair not in deriv_map:
            deriv_map[pair] = {
                'funding_rate_pct': 0.005,
                'top_position_ratio': 1.08,
                'pos_ratio_change_4h_pct': 0.0,
                'top_account_ratio': 1.12,
                'acct_ratio_change_4h_pct': 0.0,
            }
    portfolio_gov = _build_portfolio_governance()
    payload = dict(
        schema='atlas_next_console_v1',
        captured_at=now_iso,
        mode='DEMO',
        display_only=True,
        release={'release': f'atlas-risk-cockpit-v{__version__}', 'release_tag': f'v{__version__}'},
        service={'ActiveState': 'active', 'SubState': 'running', 'MainPID': 'DEMO', 'NRestarts': 0},
        collection_timing={
            'total_ms': 420.0,
            'recent_loop_ms': [410, 435, 398, 420, 445, 412, 405, 430, 418, 422, 409, 420],
        },
        commission_coverage={
            'status': 'COMPLETE', 'complete': True,
            'covered': total_n, 'requested': total_n, 'total': total_n,
            'completed_at': now_iso,
        },
        engine={
            'open_trades': [
                {'pair': 'XAU/USDT:USDT', 'side': 'long', 'count': 1},
                {'pair': 'MRVL/USDT:USDT', 'side': 'long', 'count': 1},
                {'pair': 'AMZN/USDT:USDT', 'side': 'short', 'count': 1},
            ],
            'open_orders': [],
            'stored_unresolved_submission_count': 0,
            'recent_decision_trail': {
                'rows': [
                    {'pair': 'ETH/USDT:USDT', 'state': 'BLOCKED', 'reason': 'ENTRY_STOP_TOO_WIDE_CHASE_GUARD', 'at': (now - timedelta(hours=1)).isoformat()},
                    {'pair': 'SOL/USDT:USDT', 'state': 'SKIPPED', 'reason': 'EMA200_ENTANGLED_COOLDOWN', 'at': (now - timedelta(hours=2)).isoformat()},
                    {'pair': 'XAU/USDT:USDT', 'state': 'ADOPTED', 'price': 2710.0, 'stop': 2665.0, 'at': (now - timedelta(hours=6)).isoformat()},
                ]
            },
        },
        operator_summary={
            'position_exposure': {
                'status': 'COMPLETE', 'position_count': 3, 'flat': False,
                'rows': [
                    {'pair': 'XAU/USDT:USDT', 'symbol': 'XAUUSDT', 'direction': 'LONG', 'signed_quantity': '0.05', 'mark_price': '2745.0', 'net_notional': '137.25', 'exchange_stop_price': '2665.0'},
                    {'pair': 'MRVL/USDT:USDT', 'symbol': 'MRVLUSDT', 'direction': 'LONG', 'signed_quantity': '1.0', 'mark_price': '112.4', 'net_notional': '112.40', 'exchange_stop_price': '106.8'},
                    {'pair': 'AMZN/USDT:USDT', 'symbol': 'AMZNUSDT', 'direction': 'SHORT', 'signed_quantity': '-0.5', 'mark_price': '224.8', 'net_notional': '112.40', 'exchange_stop_price': '232.0'},
                ],
            },
            'account_balance': {'assets': [{'asset': 'USDT', 'walletBalance': '10000.00', 'availableBalance': '8450.00', 'marginBalance': '10120.00'}]},
        },
        health_alerts={
            'checks': [{'id': 'market', 'state': 'normal', 'code': 'HEALTHY', 'checked_at': now_iso}],
            'events': [],
            'protection_observation': {
                'rows': [
                    {'pair': 'XAU/USDT:USDT', 'hard_parent': {'trigger_price': '2665.0', 'status': 'VERIFIED'}},
                    {'pair': 'MRVL/USDT:USDT', 'hard_parent': {'trigger_price': '106.8', 'status': 'VERIFIED'}},
                    {'pair': 'AMZN/USDT:USDT', 'hard_parent': {'trigger_price': '232.0', 'status': 'VERIFIED'}},
                ]
            },
        },
        host_metrics={'cpu_cores': 4, 'cpu_total_pct': 24.5, 'cpu_per_core_pct': [22, 28, 21, 27], 'owner_cpu_pct': 14.2, 'worker_cpu_pct': 4.1, 'mem_used_gb': 1.4, 'mem_total_gb': 8.0, 'mem_used_pct': 17.5},
        catalyst_veto={
            'active': {
                'AAPL/USDT:USDT': {
                    'verdict': 'MAJOR_CATALYST_BULLISH',
                    'until': (now + timedelta(hours=10)).isoformat(),
                    'summary_zh': '半导体供应链 85 亿美元本土协议落地 · 自动拦截逆新闻做空',
                    'summary_en': '$8.5B domestic semiconductor supply pact signed · Auto-blocking counter-trend shorts',
                    'headline': 'Semiconductor supply pact lifts Apple hardware outlook',
                }
            }
        },
        anomaly_explainer={
            'updated_at': (now - timedelta(minutes=5)).isoformat(),
            'items': [
                {'sym': 'NVDA', 'pair': 'NVDA/USDT:USDT', 'sentiment': 'BEAR', 'category': '宏观板块联动', 'category_en': 'Macro Sector', 'move_4h_pct': -2.14, 'move_1h_pct': -0.92, 'move_24h_pct': -3.45, 'matched_news_count': 4, 'reason_zh': '算力电力瓶颈报道引发 AI 基建板块共振回调，4h 跌破短期均线支撑', 'reason_en': 'AI power-grid bottleneck report sparks infrastructure pullback; 4h broke short-term support', 'updated_at': (now - timedelta(minutes=8)).isoformat()},
                {'sym': 'AAPL', 'pair': 'AAPL/USDT:USDT', 'sentiment': 'BULL', 'category': '个股利好', 'category_en': 'Stock Bullish', 'move_4h_pct': 1.86, 'move_1h_pct': 0.74, 'move_24h_pct': 2.41, 'matched_news_count': 3, 'reason_zh': '本土芯片供应链合作协议超预期，催化门禁自动触发逆新闻空单否决', 'reason_en': 'Domestic chip supply pact beats expectations; Catalyst Gate auto-vetoed counter-trend shorts', 'updated_at': (now - timedelta(minutes=18)).isoformat()},
                {'sym': 'MU', 'pair': 'MU/USDT:USDT', 'sentiment': 'BEAR', 'category': '财报催化', 'category_en': 'Earnings', 'move_4h_pct': -1.62, 'move_1h_pct': -0.48, 'move_24h_pct': -2.88, 'matched_news_count': 2, 'reason_zh': '财报窗口 ±24h 临近叠加出口管制预期，资金提前降低敞口', 'reason_en': 'Earnings ±24h window approaching alongside export-control headlines; desks trim exposure', 'updated_at': (now - timedelta(minutes=32)).isoformat()},
                {'sym': 'XAU', 'pair': 'XAU/USDT:USDT', 'sentiment': 'BULL', 'category': '宏观板块联动', 'category_en': 'Macro Sector', 'move_4h_pct': 0.94, 'move_1h_pct': 0.35, 'move_24h_pct': 1.42, 'matched_news_count': 3, 'reason_zh': '美债收益率回落推动现货黄金守稳 4h EMA200 顺势带', 'reason_en': 'Lower Treasury yields lift spot Gold steadily above the 4h EMA200 trend band', 'updated_at': (now - timedelta(minutes=48)).isoformat()},
            ],
        },
        market_series={'rows': ms_rows},
        analysis={'rows': an_rows},
        crypto_derivatives=deriv_map,
        derivatives_radar=deriv_radar,
        portfolio_governance=portfolio_gov,
        entry_pause={'schema': 'atlas_entry_pause_v1', 'active': False, 'status': 'INACTIVE', 'reason': None, 'until': None, 'remaining_minutes': None},
        preflight_canary={'schema': 'atlas_preflight_canary_v1', 'checked_at': now.isoformat(), 'status': 'PASS', 'failure_count': 0, 'failures': [], 'tracks': {'crypto_4h': 'READY', 'commodities_4h': 'READY', 'equity_1h': 'READY'}},
        holding_exit_policies={'XAU/USDT:USDT': 'net-postfill-structure-v1', 'BTC/USDT:USDT': 'native-quote-target-v1'},
    )
    return filter_workspace_status(payload, pair_filter)


def _build_analytics():
    now = datetime.now(timezone.utc)
    samples = [
        (101, 'BTC/USDT:USDT', 'LONG', -0.85, -1.70, '交易所硬止损', 'TRIAL_COST', '试错成本 (Trial Cost)', 'BTC tests 4h breakout into macro resistance'),
        (102, 'NVDA/USDT:USDT', 'LONG', -0.92, -1.85, '假破位提前离场', 'TRIAL_COST', '试错成本 (Trial Cost)', None),
        (103, 'TSLA/USDT:USDT', 'LONG', +6.40, +11.20, '移动止盈', 'TREND_CAPTURED', '单边捕获 (Trend Captured)', 'Tesla FSD rollout accelerates institutional flow'),
        (104, 'XAU/USDT:USDT', 'LONG', +3.85, +6.40, '移动止盈', 'TREND_CAPTURED', '单边捕获 (Trend Captured)', 'Gold breaks 40-bar channel ahead of CPI print'),
        (105, 'ETH/USDT:USDT', 'SHORT', -1.10, -2.10, '假破位提前离场', 'TRIAL_COST', '试错成本 (Trial Cost)', None),
        (106, 'PLTR/USDT:USDT', 'LONG', +5.20, +9.10, '移动止盈', 'TREND_CAPTURED', '单边捕获 (Trend Captured)', 'Enterprise AI contract expansion boosts momentum'),
        (107, 'CL/USDT:USDT', 'LONG', +1.15, +2.05, '策略自动离场', 'SMALL_WIN', '波段小盈 (Small Gain)', None),
        (108, 'META/USDT:USDT', 'LONG', -0.78, -1.55, '交易所硬止损', 'TRIAL_COST', '试错成本 (Trial Cost)', None),
        (109, 'BTC/USDT:USDT', 'LONG', +7.10, +12.80, '移动止盈', 'TREND_CAPTURED', '单边捕获 (Trend Captured)', 'BTC reclaims prior breakout level on high volume'),
    ]
    curve = [{'t': (now - timedelta(days=18)).isoformat(), 'pct': 0.0, 'dd_pct': 0.0, 'trade_id': 0, 'sym': 'INIT'}]
    cum = 0.0
    peak = 0.0
    max_dd = 0.0
    closed_out = []
    for idx, (tid, pair, side, acct_pct, price_pct, ex_lbl, tag, elbl, news) in enumerate(samples):
        cum = round(cum + acct_pct, 2)
        if cum > peak:
            peak = cum
        dd = round(peak - cum, 2)
        if dd > max_dd:
            max_dd = dd
        dt = now - timedelta(days=(len(samples) - idx) * 2)
        sym = pair.split('/')[0]
        curve.append({'t': dt.isoformat(), 'pct': cum, 'dd_pct': -dd, 'trade_id': tid, 'sym': sym})
        closed_out.append(dict(
            id=tid, pair=pair, sym=sym, side=side,
            open_date=(dt - timedelta(hours=18)).isoformat(), close_date=dt.isoformat(), hold_hours=18.0,
            price_pct=price_pct, acct_pct=acct_pct, exit_reason='demo', exit_label=ex_lbl,
            expectation_tag=tag, expectation_label=elbl, news_hint=news,
        ))
    return dict(
        schema='atlas_console_analytics_v1',
        checked_at=now.isoformat(),
        display_only=True,
        metrics=dict(
            cum_return_pct=cum, max_drawdown_pct=-max_dd, win_rate_pct=55.6,
            payoff_ratio=5.19, profit_factor=6.49, fee_cost_pct=0.82,
            total_closed=len(samples), trend_captured_count=4, small_win_count=1, trial_cost_count=4,
        ),
        equity_curve=curve,
        closed_trades=list(reversed(closed_out)),
        open_positions=[
            {'id': 110, 'pair': 'XAU/USDT:USDT', 'sym': 'XAU', 'side': 'LONG', 'amount': 0.05, 'open_rate': 2710.0, 'stop_loss': 2665.0},
            {'id': 111, 'pair': 'MRVL/USDT:USDT', 'sym': 'MRVL', 'side': 'LONG', 'amount': 1.0, 'open_rate': 110.2, 'stop_loss': 106.8},
            {'id': 112, 'pair': 'AMZN/USDT:USDT', 'sym': 'AMZN', 'side': 'SHORT', 'amount': 0.5, 'open_rate': 227.4, 'stop_loss': 232.0},
        ],
    )


def _build_news():
    now = datetime.now(timezone.utc)
    return dict(
        schema='atlas_news_workbench_v1',
        status='AVAILABLE',
        checked_at=now.isoformat(),
        display_only=True,
        counts={'pass_': 12, 'watch': 2, 'veto': 1, 'confirmed': 10, 'partial': 2},
        events=[
            {
                'event_id': 'demo-fomc-1',
                'use_state': 'CURRENT_RESEARCH_CANDIDATE',
                'title': '[Macro Gate] FOMC Rate Decision in 24h — Pre-meeting entry blackout armed',
                'records': [{'source': 'us_fed_official_news', 'title': '【宏观风控预警】FOMC 利率决议临近，系统已启动会前新开仓黑窗保护', 'published_at': (now - timedelta(minutes=25)).isoformat(), 'status': 'confirmed'}],
                'mappings': [{'symbol': 'SPY', 'pair': 'SPY/USDT:USDT'}, {'symbol': 'BTC', 'pair': 'BTC/USDT:USDT'}],
            },
            {
                'event_id': 'demo-earn-2',
                'use_state': 'CURRENT_RESEARCH_CANDIDATE',
                'title': '[Earnings Gate] Major Semiconductor Earnings Window ±24h Active',
                'records': [{'source': 'yahoo_finance_ticker_rss', 'title': '【财报门禁预警】半导体龙头财报窗口 ±24h 生效，相关标的自动暂停新开仓', 'published_at': (now - timedelta(hours=2)).isoformat(), 'status': 'confirmed'}],
                'mappings': [{'symbol': 'MU', 'pair': 'MU/USDT:USDT'}, {'symbol': 'NVDA', 'pair': 'NVDA/USDT:USDT'}],
            },
        ],
        calendar=[
            {'title': 'FOMC Interest Rate Decision', 'pub_time': (now + timedelta(hours=24)).isoformat(), 'star': 5},
            {'event_type': 'earnings_release_schedule', 'symbol': 'MUUSDT', 'start_date': (now + timedelta(days=9)).isoformat()},
        ],
    )


WALLPAPER_PRESETS = {
    'anime': {'preset': 'anime', 'kind': 'video', 'url': '/media/portal-wallpaper-anime.mp4?v=hd1', 'poster': '/media/portal-poster.jpg?v=hd1'},
    'seaside': {'preset': 'seaside', 'kind': 'video', 'url': '/media/console-wallpaper-seaside.mp4', 'poster': '/media/console-poster.jpg'},
    'chris': {'preset': 'chris', 'kind': 'image', 'url': '/media/atlas-chris-wallpaper.jpg', 'poster': ''},
    'obsidian': {'preset': 'obsidian', 'kind': 'obsidian', 'url': '', 'poster': ''},
}
WALLPAPER_EXTS = {
    '.jpg': ('image', 'image/jpeg'),
    '.jpeg': ('image', 'image/jpeg'),
    '.png': ('image', 'image/png'),
    '.webp': ('image', 'image/webp'),
    '.mp4': ('video', 'video/mp4'),
    '.webm': ('video', 'video/webm'),
}
MAX_WALLPAPER_BYTES = 64 * 1024 * 1024


def _verify_media_magic(ext: str, blob: bytes) -> bool:
    """Validate uploaded wallpaper file magic bytes (defense against spoofed extensions)."""
    if not blob or len(blob) < 12:
        return False
    if ext == '.png':
        return blob.startswith(b'\x89PNG\r\n\x1a\n')
    if ext in ('.jpg', '.jpeg'):
        return blob.startswith(b'\xff\xd8\xff')
    if ext == '.webp':
        return blob[:4] == b'RIFF' and blob[8:12] == b'WEBP'
    if ext == '.mp4':
        return blob[4:8] == b'ftyp'
    if ext == '.webm':
        return blob.startswith(b'\x1a\x45\xdf\xa3')
    return False


class DemoHandler(BaseHTTPRequestHandler):
    gate: PreTradeRiskGate = None  # attached by create_server()
    api_token: str | None = None
    bound_loopback: bool = True

    def _enforce_security_boundary(self, *, require_auth: bool) -> bool:
        if self.bound_loopback:
            req_host = parse_host_header(self.headers.get('Host'))
            if req_host and not is_loopback_host(req_host):
                self._send_json({'ok': False, 'error': 'INVALID_HOST_HEADER'}, code=403)
                return False
        if not check_origin_header(self.headers.get('Origin'), allow_loopback_origin=True):
            self._send_json({'ok': False, 'error': 'CROSS_ORIGIN_FORBIDDEN'}, code=403)
            return False
        if require_auth and not check_bearer_token(self.headers.get('Authorization'), self.api_token):
            self._send_json({'ok': False, 'error': 'UNAUTHORIZED_BEARER_TOKEN_REQUIRED'}, code=401)
            return False
        return True

    def _wp_dir(self) -> pathlib.Path:
        return self.gate.data_dir / 'wallpapers'

    def _wp_prefs_path(self) -> pathlib.Path:
        return self.gate.data_dir / 'wallpaper_prefs.json'

    def _read_wp_prefs(self) -> dict:
        prefs = {
            'schema': 'atlas_wallpaper_prefs_v1',
            'portal': dict(WALLPAPER_PRESETS['anime']),
            'console': dict(WALLPAPER_PRESETS['seaside']),
        }
        p = self._wp_prefs_path()
        if p.is_file():
            try:
                raw = json.loads(p.read_text(encoding='utf-8'))
                for k in ('portal', 'console'):
                    if isinstance(raw.get(k), dict):
                        it = dict(raw[k])
                        if it.get('preset') == 'custom':
                            fn = pathlib.Path(str(it.get('file') or '')).name
                            if not fn or not (self._wp_dir() / fn).is_file():
                                continue
                        prefs[k] = it
            except Exception:
                pass
        return prefs

    def _write_wp_prefs(self, prefs: dict) -> dict:
        self.gate.data_dir.mkdir(parents=True, exist_ok=True)
        self._wp_prefs_path().write_text(json.dumps(prefs, ensure_ascii=False, indent=2), encoding='utf-8')
        return prefs

    def _send_file(self, target: pathlib.Path, cache_control: str = 'public, max-age=300'):
        size = target.stat().st_size
        ext = target.suffix.lower()
        ctype = STATIC_MIME_TYPES.get(ext) or WALLPAPER_EXTS.get(ext, ('', 'application/octet-stream'))[1]
        safe_cache = 'no-cache' if cache_control == 'no-cache' else 'public, max-age=300'
        range_hdr = self.headers.get('Range') or ''
        import re as _re
        m = _re.match(r'^bytes=(\d*)-(\d*)$', range_hdr.strip())
        if m:
            s_raw, e_raw = m.group(1), m.group(2)
            start = int(s_raw) if s_raw else max(0, size - int(e_raw or '0'))
            end = int(e_raw) if (s_raw and e_raw) else (size - 1)
            start = max(0, min(start, max(0, size - 1)))
            end = max(start, min(end, max(0, size - 1)))
            length = max(0, end - start + 1)
            with target.open('rb') as f:
                f.seek(start)
                chunk = f.read(length)
            self.send_response(206)
            self.send_header('Content-Type', ctype)
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.send_header('Content-Length', str(len(chunk)))
            self.send_header('Cache-Control', safe_cache)
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.end_headers()
            self.wfile.write(chunk)
            return
        data = target.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', safe_cache)
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, fmt, *args):
        pass

    def _send_json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _send_text(self, text: str, ctype: str = 'text/plain; charset=utf-8', code: int = 200):
        body = text.encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if not self._enforce_security_boundary(require_auth=True):
            return
        sp = urlsplit(self.path)
        qs = parse_qs(sp.query)
        if sp.path == '/api/settings/wallpaper/upload':
            raw_tgt = str((qs.get('target') or ['portal'])[0]).strip().lower()
            tgt = {'portal': 'portal', 'console': 'console'}.get(raw_tgt)
            if tgt is None:
                return self._send_json({'ok': False, 'error': 'INVALID_TARGET'}, code=400)
            raw_ext = str((qs.get('ext') or [''])[0]).strip().lower()
            if not raw_ext.startswith('.'):
                raw_ext = '.' + raw_ext
            safe_ext = {k: k for k in WALLPAPER_EXTS}.get(raw_ext)
            if safe_ext is None:
                return self._send_json({'ok': False, 'error': 'UNSUPPORTED_FORMAT'}, code=400)
            try:
                length = int(self.headers.get('Content-Length') or '0')
            except ValueError:
                return self._send_json({'ok': False, 'error': 'INVALID_CONTENT_LENGTH'}, code=400)
            if length <= 0 or length > MAX_WALLPAPER_BYTES:
                return self._send_json({'ok': False, 'error': 'FILE_SIZE_INVALID'}, code=400)
            blob = self.rfile.read(length)
            if not _verify_media_magic(safe_ext, blob):
                return self._send_json({'ok': False, 'error': 'INVALID_FILE_MAGIC_BYTES'}, code=400)
            wp_dir = self._wp_dir()
            wp_dir.mkdir(parents=True, exist_ok=True)
            for old in wp_dir.glob(f'custom_{tgt}.*'):
                try:
                    old.unlink()
                except OSError:
                    pass
            fname = f'custom_{tgt}{safe_ext}'
            (wp_dir / fname).write_bytes(blob)
            disp = str((qs.get('name') or [fname])[0]).strip()[:80] or fname
            prefs = self._read_wp_prefs()
            prefs[tgt] = {
                'preset': 'custom',
                'kind': WALLPAPER_EXTS[safe_ext][0],
                'file': fname,
                'name': disp,
                'url': f'/api/wallpapers/{fname}?t={int(datetime.now(timezone.utc).timestamp())}',
                'poster': '',
            }
            self._write_wp_prefs(prefs)
            return self._send_json({'ok': True, 'target': tgt, 'spec': prefs[tgt], 'prefs': prefs}, code=200)
        if sp.path not in ('/api/v1/pre-trade-check', '/api/v1/entry-pause', '/api/v1/preflight-canary', '/api/settings/wallpaper', '/api/settings/watchlist'):
            return self._send_json({'ok': False, 'error': 'NOT_FOUND'}, code=404)
        try:
            length = int(self.headers.get('Content-Length') or '0')
        except ValueError:
            return self._send_json({'ok': False, 'error': 'INVALID_CONTENT_LENGTH'}, code=400)
        if sp.path == '/api/v1/preflight-canary' and length == 0:
            rep = run_preflight_canary(self.gate, output_path=self.gate.canary_path)
            self.gate.set_canary_status(rep)
            return self._send_json(rep, code=200 if rep.get('status') == 'PASS' else 503)
        if not is_json_content_type(self.headers.get('Content-Type')):
            return self._send_json({'ok': False, 'error': 'UNSUPPORTED_MEDIA_TYPE_JSON_REQUIRED'}, code=415)
        if length <= 0 or length > 65536:
            return self._send_json({'ok': False, 'error': 'PAYLOAD_SIZE_OUT_OF_RANGE'}, code=400)
        try:
            payload = json.loads(self.rfile.read(length).decode('utf-8'))
        except Exception as exc:
            return self._send_json({'ok': False, 'error': f'INVALID_JSON: {exc}'}, code=400)
        if not isinstance(payload, dict):
            return self._send_json({'ok': False, 'error': 'JSON_OBJECT_REQUIRED'}, code=400)
        if sp.path == '/api/settings/watchlist':
            act = str(payload.get('action') or 'add').strip().lower()
            items = _read_custom_watchlist(self.gate.data_dir)
            if act == 'reset':
                _write_custom_watchlist(self.gate.data_dir, [])
                return self._send_json({'ok': True, 'symbols': []}, code=200)
            sym = _normalize_custom_symbol(payload.get('symbol') or '')
            if not sym:
                return self._send_json({'ok': False, 'error': 'INVALID_SYMBOL'}, code=400)
            if act == 'remove':
                nxt = [x for x in items if x['sym'] != sym]
                _write_custom_watchlist(self.gate.data_dir, nxt)
                return self._send_json({'ok': True, 'removed': f'{sym}/USDT:USDT', 'symbols': [x['pair'] for x in nxt]}, code=200)
            pair = f'{sym}/USDT:USDT'
            if all(x['sym'] != sym for x in items):
                if len(items) >= 30:
                    return self._send_json({'ok': False, 'error': 'WATCHLIST_LIMIT_30'}, code=400)
                live_px = 0.0
                try:
                    import urllib.request as _ureq
                    req = _ureq.Request(f'https://fapi.binance.com/fapi/v1/ticker/price?symbol={sym}USDT', headers={'User-Agent': 'atlas-risk-cockpit'})
                    with _ureq.urlopen(req, timeout=2.5) as resp:
                        j = json.loads(resp.read().decode('utf-8'))
                        live_px = float(j.get('price') or 0.0)
                except Exception:
                    live_px = 0.0
                items.append({'sym': sym, 'pair': pair, 'price': live_px})
                _write_custom_watchlist(self.gate.data_dir, items)
            return self._send_json({'ok': True, 'added': pair, 'sym': sym, 'symbols': [x['pair'] for x in items]}, code=200)
        if sp.path == '/api/settings/wallpaper':
            tgt = str(payload.get('target') or 'portal').strip().lower()
            preset = str(payload.get('preset') or 'default').strip().lower()
            if tgt not in ('portal', 'console'):
                return self._send_json({'ok': False, 'error': 'INVALID_TARGET'}, code=400)
            if preset == 'default':
                preset = 'anime' if tgt == 'portal' else 'seaside'
            if preset not in WALLPAPER_PRESETS:
                return self._send_json({'ok': False, 'error': 'INVALID_PRESET'}, code=400)
            prefs = self._read_wp_prefs()
            prefs[tgt] = dict(WALLPAPER_PRESETS[preset])
            self._write_wp_prefs(prefs)
            return self._send_json({'ok': True, 'target': tgt, 'spec': prefs[tgt], 'prefs': prefs}, code=200)
        if sp.path == '/api/v1/entry-pause':
            try:
                paused = bool(payload.get('paused'))
                hrs = payload.get('hours')
                hrs_val = float(hrs) if (hrs is not None and str(hrs).strip() != '') else None
                st = write_entry_pause(
                    paused=paused,
                    reason=payload.get('reason'),
                    until=payload.get('until'),
                    hours=hrs_val,
                    path=self.gate.entry_pause_path,
                    data_dir=self.gate.data_dir,
                    operator=str(payload.get('operator') or 'http'),
                )
                return self._send_json(st, code=200)
            except ValueError as exc:
                return self._send_json({'ok': False, 'error': str(exc)}, code=400)
        if sp.path == '/api/v1/preflight-canary':
            rep = run_preflight_canary(self.gate, output_path=self.gate.canary_path)
            self.gate.set_canary_status(rep)
            return self._send_json(rep, code=200 if rep.get('status') == 'PASS' else 503)
        verdict = self.gate.evaluate(payload)
        http_code = 503 if verdict.get('outcome_type') == 'SYSTEM_ERROR' else 200
        resp_body = dict(verdict)
        resp_body['demo_synthetic_context'] = True
        return self._send_json(resp_body, code=http_code)

    def do_GET(self):
        sp = urlsplit(self.path)
        path = sp.path
        qs = parse_qs(sp.query)
        if path in ('/health', '/status', '/api/health'):
            if not self._enforce_security_boundary(require_auth=False):
                return
            snap = self.gate.health_snapshot()
            snap['mode_env'] = 'DEMO'
            snap['display_only'] = True
            snap['deployment_role'] = 'interactive_ui_demo'
            snap['demo_synthetic_context'] = True
            return self._send_json(snap, code=200 if snap.get('ok') else 503)
        if path == '/metrics' or path.startswith('/api/'):
            if not self._enforce_security_boundary(require_auth=True):
                return
        if path == '/metrics':
            return self._send_text(
                self.gate.prometheus_metrics(),
                ctype='text/plain; version=0.0.4; charset=utf-8',
                code=200,
            )
        if path == '/api/v1/pre-trade-check/history':
            try:
                lim = int((qs.get('limit') or ['50'])[0])
            except ValueError:
                lim = 50
            acct = (qs.get('account_id') or qs.get('tenant_id') or [None])[0]
            strat = (qs.get('strategy_id') or [None])[0]
            rows = self.gate.history(lim, account_id=acct, strategy_id=strat)
            return self._send_json({
                'schema': 'atlas_pre_trade_history_v1',
                'count': len(rows),
                'account_id': acct,
                'strategy_id': strat,
                'rows': rows,
            })
        if path == '/api/v1/pre-trade-check/verify':
            res = verify_audit_chain(self.gate.audit_path)
            return self._send_json(res, code=200 if res.get('ok') else 409)
        if path == '/api/v1/pre-trade-check/report':
            acct = (qs.get('account_id') or qs.get('tenant_id') or [None])[0]
            strat = (qs.get('strategy_id') or [None])[0]
            fmt = ((qs.get('format') or ['json'])[0] or 'json').strip().lower()
            rep = build_audit_report(self.gate.audit_path, account_id=acct, strategy_id=strat)
            code = 200 if rep['chain'].get('ok') else 409
            if fmt == 'md':
                return self._send_text(render_markdown_report(rep), ctype='text/markdown; charset=utf-8', code=code)
            if fmt == 'html':
                return self._send_text(render_html_report(rep), ctype='text/html; charset=utf-8', code=code)
            return self._send_json(rep, code=code)
        if path == '/api/v1/entry-pause':
            st = read_entry_pause(path=self.gate.entry_pause_path, data_dir=self.gate.data_dir)
            return self._send_json(st, code=200 if st.get('status') != 'INVALID_FAIL_CLOSED' else 503)
        if path == '/api/v1/preflight-canary':
            refresh = ((qs.get('refresh') or ['0'])[0] or '0').strip().lower() in ('1', 'true', 'yes')
            rep = self.gate.cached_canary_status()
            if refresh or rep is None:
                rep = run_preflight_canary(self.gate, output_path=self.gate.canary_path)
                self.gate.set_canary_status(rep)
            return self._send_json(rep, code=200 if rep.get('status') == 'PASS' else 503)
        if path == '/api/settings/watchlist':
            items = _read_custom_watchlist(self.gate.data_dir)
            return self._send_json({'ok': True, 'symbols': [x['pair'] for x in items]})
        if path == '/api/settings/wallpaper':
            return self._send_json(self._read_wp_prefs())
        if path.startswith('/api/wallpapers/'):
            import re as _re
            fname = path[len('/api/wallpapers/'):].strip('/')
            if not _re.match(r'^[A-Za-z0-9_.-]+$', fname):
                self.send_error(400)
                return
            wp_file = _lookup_allowed_child_file(self._wp_dir(), fname)
            if wp_file is None:
                self.send_error(404)
                return
            return self._send_file(wp_file, cache_control='no-cache')
        if path == '/api/branding':
            return self._send_json(json.loads(BRANDING_PATH.read_text(encoding='utf-8')))
        if path == '/api/status':
            pair_q = (qs.get('pair') or [None])[0] if (qs.get('view') or [''])[0] == 'workspace' else None
            custom_wl = _read_custom_watchlist(self.gate.data_dir)
            st = _build_status(pair_q, custom_watchlist=custom_wl)
            st['entry_pause'] = read_entry_pause(path=self.gate.entry_pause_path, data_dir=self.gate.data_dir)
            canary = self.gate.cached_canary_status()
            if canary is None:
                canary = run_preflight_canary(self.gate, output_path=self.gate.canary_path)
                self.gate.set_canary_status(canary)
            st['preflight_canary'] = canary
            return self._send_json(st)
        if path == '/api/analytics':
            return self._send_json(_build_analytics())
        if path == '/api/news-workbench':
            return self._send_json(_build_news())
        if path == '/api/commission-coverage':
            n = len(DEMO_PAIRS)
            return self._send_json({'commission_coverage': {'status': 'COMPLETE', 'complete': True, 'covered': n, 'requested': n, 'total': n, 'completed_at': datetime.now(timezone.utc).isoformat()}})

        rel = 'index.html' if path == '/' else path.lstrip('/')
        target = _lookup_allowed_static_file(WEB_DIR, rel)
        if target is None:
            self.send_error(404)
            return
        return self._send_file(target, cache_control='no-cache' if target.suffix.lower() in ('.html', '.js', '.css') else 'public, max-age=300')


def create_server(
    host: str | None = None,
    port: int | None = None,
    *,
    data_dir: pathlib.Path | str | None = None,
    config: GateConfig | None = None,
    config_path: pathlib.Path | str | None = None,
    api_token: str | None = None,
) -> ThreadingHTTPServer:
    eff_host = host if host is not None else os.environ.get('ATLAS_HOST', '127.0.0.1')
    eff_port = port if port is not None else int(os.environ.get('ATLAS_PORT', '8899'))
    eff_data = pathlib.Path(data_dir or os.environ.get('ATLAS_DATA_DIR') or (ROOT / 'data'))
    eff_cfg_path = config_path or os.environ.get('ATLAS_CONFIG_PATH') or None
    tok_raw = api_token if api_token is not None else os.environ.get('ATLAS_API_TOKEN')
    eff_token = tok_raw.strip() if isinstance(tok_raw, str) and tok_raw.strip() else None
    eff_cfg = config
    if eff_cfg is None and eff_cfg_path is None:
        env_mode = os.environ.get('ATLAS_GATE_MODE', 'enforce').strip().lower()
        # Demo UI tester explicitly allows shadow/enforce switching & custom equity tests.
        # Production `atlas-gate-server` keeps allow_request_mode_override=False & trust_request_equity=False.
        eff_cfg = GateConfig(
            mode=env_mode if env_mode in ('enforce', 'shadow') else 'enforce',
            allow_request_mode_override=True,
            trust_request_equity=True,
        )

    ctx_lock = threading.Lock()
    ctx_cache: dict[str, object] = {'ts': 0.0, 'val': None}

    def _cached_gate_context():
        now_m = time.monotonic()
        cached = ctx_cache['val']
        if cached is not None and (now_m - float(ctx_cache['ts'])) < 2.0:
            return cached
        with ctx_lock:
            now_m = time.monotonic()
            cached = ctx_cache['val']
            if cached is not None and (now_m - float(ctx_cache['ts'])) < 2.0:
                return cached
            val = (_build_status(), _build_news())
            ctx_cache['ts'] = now_m
            ctx_cache['val'] = val
            return val

    gate = PreTradeRiskGate(
        data_dir=eff_data,
        config=eff_cfg,
        config_path=eff_cfg_path,
        context_provider=_cached_gate_context,
    )

    class _BoundHandler(DemoHandler):
        pass

    _BoundHandler.gate = gate
    _BoundHandler.api_token = eff_token
    _BoundHandler.bound_loopback = is_loopback_host(eff_host)
    srv = ThreadingHTTPServer((eff_host, eff_port), _BoundHandler)
    srv.gate = gate  # type: ignore[attr-defined]
    return srv


if __name__ == '__main__':
    srv = create_server()
    addr, bound_port = srv.server_address[:2]
    mode = srv.gate.active_config().mode
    print(
        f'Atlas Risk Cockpit v{__version__} INTERACTIVE DEMO UI (synthetic account data ONLY) '
        f'at http://{addr}:{bound_port}/ (gate_mode={mode}, #console for main view)\n'
        f'WARNING: Do NOT point live trading bots at demo_server.py; use `atlas-gate-server` instead.'
    )
    srv.serve_forever()
