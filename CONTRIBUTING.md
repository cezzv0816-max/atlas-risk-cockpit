# Contributing to Atlas Risk Cockpit & `atlas-risk-guard`

Thank you for helping harden pre-trade risk engineering for live trading bots!  
欢迎参与共建开源风控防火墙与多资产观测台（支持中英文 Issue / PR）。

---

## Core Design Principles (Please Read First)

Every PR to `atlas_risk_guard/` must preserve these four invariants:

1. **Zero Runtime Dependencies (`dependencies = []`)**: Core SDK & gate code must use **Python 3.10+ standard library only**. No `requests`, `pydantic`, `numpy`, or third-party runtime packages in `atlas_risk_guard/`.
2. **Fail-Closed by Default**: Missing/corrupted configs, invalid thresholds, unreadable state files, or transport timeouts must return `DENY` / `SYSTEM_ERROR` — never silently degrade to `ALLOW`.
3. **Zero Strategy Signals & Zero Order Execution**: This repository is strictly a local pre-trade risk gate, audit trail, and read-only console. Do not add entry/exit alpha signals, profitability claims, or exchange order-signing keys.
4. **Loopback Isolation**: Default server binding stays strictly on `127.0.0.1:8899` with zero phone-home telemetry.

---

## Local Development & Verification

No virtual environment or `pip install` is required to run the full test suite:

```bash
# 1. Run all unit & HTTP integration tests (Python 3.10+ stdlib only)
python -m unittest discover -s tests -v

# 2. Verify bit-for-bit deterministic ablation study hash
python examples/ablation_stop_ceiling.py --json

# 3. Check Python syntax across all modules
python -m py_compile adapter/demo_server.py atlas_risk_guard/*.py examples/*.py tests/*.py
```

If you edit frontend files under `web/`, `demo/`, `landing/`, or `verify/`, also run:

```bash
node --check web/app.js web/i18n-ui.js demo/app.js landing/landing.js
```

---

## High-Value Contributions Welcome

- **New Pre-Trade Risk Rules (Layer 9+)**: e.g., max slippage guard, funding-rate veto, partial-fill reconciliation, exchange maintenance window blackout, or daily loss circuit breaker.
- **Framework Adapters**: Clean zero-dep mixins/wrappers for Jesse, Hummingbot, Backtrader, VectorBT, or NautilusTrader.
- **Shadow Mode False-Positive Reports**: Real edge cases found while running `mode="shadow"` on live bots.
- **Documentation & Translations**: Clearer docs, Grafana alert templates, or example configs.

---

## Security Issues

Please do **not** open a public Issue for security vulnerabilities. Follow [`SECURITY.md`](SECURITY.md) and report via GitHub Private Security Advisories.
