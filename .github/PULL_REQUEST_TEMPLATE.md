## Summary

- What does this PR change and why?

## Invariant Checklist

- [ ] **Zero runtime dependencies**: `atlas_risk_guard/` uses Python 3.10+ stdlib only (`pyproject.toml` `dependencies = []`).
- [ ] **Fail-closed preserved**: invalid config, missing fields, or transport errors still fail closed (`DENY` / `SYSTEM_ERROR`).
- [ ] **No strategy signals / no secrets**: no trading alpha signals, no API keys, and no account balances committed.
- [ ] **Tests pass locally**:
  - `python -m unittest discover -s tests -v`
  - `python examples/ablation_stop_ceiling.py --json` (SHA-256 unchanged unless intentionally documented)
