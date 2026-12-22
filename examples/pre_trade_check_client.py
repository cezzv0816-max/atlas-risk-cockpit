#!/usr/bin/env python3
"""Minimal client example: query Atlas Local Pre-Trade Risk Gate before opening a trade.

Works with any Freqtrade, CCXT, or AI-generated Python strategy (zero third-party deps).
Your strategy stays 100% private on your own machine; Atlas only evaluates strategy-agnostic
risk guardrails (stop width, risk %, open-position stop coverage, sector caps, FOMC/earnings,
and news catalyst veto) on localhost.
"""
import json
import os
import urllib.request

ATLAS_URL = os.environ.get('ATLAS_URL', 'http://127.0.0.1:8899').rstrip('/')


def pre_trade_check(symbol: str, side: str, entry_price: float, stop_price: float,
                    notional_usdt: float, equity_usdt: float | None = None) -> dict:
    payload = {
        'symbol': symbol,
        'side': side,
        'entry_price': entry_price,
        'stop_price': stop_price,
        'notional_usdt': notional_usdt,
    }
    if equity_usdt is not None:
        payload['equity_usdt'] = equity_usdt
    req = urllib.request.Request(
        f'{ATLAS_URL}/api/v1/pre-trade-check',
        data=json.dumps(payload).encode('utf-8'),
        headers={'Content-Type': 'application/json'},
        method='POST',
    )
    with urllib.request.urlopen(req, timeout=4.0) as resp:
        return json.loads(resp.read().decode('utf-8'))


if __name__ == '__main__':
    verdict = pre_trade_check(
        symbol='NVDA/USDT:USDT',
        side='LONG',
        entry_price=135.20,
        stop_price=129.80,
        notional_usdt=250.0,
        equity_usdt=1000.0,
    )
    print(json.dumps(verdict, ensure_ascii=False, indent=2))
    if not verdict.get('allow'):
        print('BLOCKED BY ATLAS RISK GATE:', verdict.get('blocked_by'))
