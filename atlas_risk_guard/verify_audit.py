#!/usr/bin/env python3
"""CLI verifier for Atlas Pre-Trade Risk Gate tamper-evident JSONL audit logs."""
import argparse
import json
import sys

from .gate import verify_audit_chain


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Verify Atlas pre_trade_audit.jsonl hash chain integrity.")
    parser.add_argument("path", nargs="?", default="data/pre_trade_audit.jsonl",
                        help="Path to pre_trade_audit.jsonl")
    args = parser.parse_args(argv)
    result = verify_audit_chain(args.path)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result.get("ok") else 1


if __name__ == "__main__":
    sys.exit(main())
