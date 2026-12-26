#!/usr/bin/env python3
"""Atlas Risk Cockpit V5.2 — Portable Desktop Launcher (MIT Open-Source Interactive UI & Gate Sandbox).

Starts the local MIT open-source V5.2 Obsidian console (`adapter/demo_server.py`) on loopback
(`127.0.0.1`), opens the default browser automatically, and stores runtime sandbox state inside a
writable per-user data directory so the packaged `.exe` works from any folder (Downloads, Desktop, etc.).

NOTE: This open-source desktop package runs synthetic demo positions & interactive Pre-Trade Gate
testing only — zero exchange trading keys, zero Pro Ops commercial modules. For real live bots,
install the standalone zero-dependency kernel: `pip install atlas-risk-guard`.
"""
from __future__ import annotations

import argparse
import json
import os
import pathlib
import socket
import sys
import tempfile
import threading
import time
import urllib.request
import webbrowser

_BOOT_ROOT = pathlib.Path(getattr(sys, "_MEIPASS", pathlib.Path(__file__).resolve().parent.parent))
if str(_BOOT_ROOT) not in sys.path:
    sys.path.insert(0, str(_BOOT_ROOT))

import atlas_risk_guard  # noqa: E402,F401 - ensure PyInstaller bundles package


def _load_demo_server(bundle_root: pathlib.Path):
    for p in (bundle_root, bundle_root / "adapter"):
        sp = str(p)
        if sp not in sys.path:
            sys.path.insert(0, sp)
    try:
        import demo_server as ds  # type: ignore[import-not-found]
    except ImportError:
        import adapter.demo_server as ds  # type: ignore[import-not-found]
    ds.ROOT = bundle_root
    ds.WEB_DIR = bundle_root / "web"
    ds.BRANDING_PATH = bundle_root / "config" / "branding.json"
    return ds


def _bundle_root() -> pathlib.Path:
    meipass = getattr(sys, "_MEIPASS", None)
    if meipass:
        return pathlib.Path(meipass)
    return pathlib.Path(__file__).resolve().parent.parent


def _default_data_dir() -> pathlib.Path:
    override = os.environ.get("ATLAS_DATA_DIR", "").strip()
    if override:
        return pathlib.Path(override)
    if os.name == "nt":
        base = os.environ.get("LOCALAPPDATA") or str(pathlib.Path.home())
        return pathlib.Path(base) / "AtlasRiskCockpit" / "data"
    return pathlib.Path.home() / ".atlas-risk-cockpit" / "data"


def _pick_loopback_port(preferred: int) -> int:
    for candidate in (preferred, 0):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind(("127.0.0.1", candidate))
                return int(sock.getsockname()[1])
            except OSError:
                continue
    return 0


def _run_self_test(bundle_root: pathlib.Path) -> int:
    ds = _load_demo_server(bundle_root)

    with tempfile.TemporaryDirectory() as td:
        srv = ds.create_server(host="127.0.0.1", port=0, data_dir=td)
        host, port = srv.server_address[:2]
        t = threading.Thread(target=srv.serve_forever, daemon=True)
        t.start()
        try:
            with urllib.request.urlopen(f"http://{host}:{port}/health", timeout=5) as r:
                assert r.status == 200
                health = json.loads(r.read().decode("utf-8"))
                assert health.get("ok") is True
            with urllib.request.urlopen(f"http://{host}:{port}/api/status", timeout=5) as r:
                assert r.status == 200
                status = json.loads(r.read().decode("utf-8"))
                assert "pairs" in status or "operator_summary" in status
            with urllib.request.urlopen(f"http://{host}:{port}/", timeout=5) as r:
                assert r.status == 200
                html = r.read().decode("utf-8", errors="ignore")
                assert "ATLAS" in html.upper()
            print(
                json.dumps(
                    {
                        "ok": True,
                        "launcher": "atlas-risk-cockpit-desktop",
                        "port": port,
                        "web_dir": str(ds.WEB_DIR),
                        "health_ok": health.get("ok"),
                    },
                    ensure_ascii=False,
                )
            )
        finally:
            srv.shutdown()
            srv.server_close()
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Atlas Risk Cockpit V5.2 Portable Desktop Launcher (MIT Interactive UI & Gate Sandbox)."
    )
    parser.add_argument("--port", type=int, default=8899, help="Preferred loopback port (default: 8899)")
    parser.add_argument("--no-browser", action="store_true", help="Do not automatically open the browser")
    parser.add_argument("--self-test", action="store_true", help="Run offline binary smoke test and exit")
    args = parser.parse_args(argv)

    bundle_root = _bundle_root()
    if args.self_test:
        return _run_self_test(bundle_root)

    ds = _load_demo_server(bundle_root)

    data_dir = _default_data_dir()
    data_dir.mkdir(parents=True, exist_ok=True)
    port = _pick_loopback_port(args.port)
    srv = ds.create_server(host="127.0.0.1", port=port, data_dir=data_dir)
    host, bound_port = srv.server_address[:2]
    url = f"http://{host}:{bound_port}/"

    print("=" * 72)
    print(f"  ATLAS RISK COCKPIT V5.2 — Open-Source Desktop Sandbox (MIT)")
    print(f"  Console URL : {url}")
    print(f"  Main Desk   : {url}#console")
    print(f"  Data Dir    : {data_dir}")
    print("  NOTE: Uses synthetic demo account data only. For live trading bots,")
    print("        install the standalone kernel: pip install atlas-risk-guard")
    print("  Press Ctrl+C (or close this window) to stop the local console.")
    print("=" * 72)

    if not args.no_browser:
        def _open_soon() -> None:
            time.sleep(0.7)
            try:
                webbrowser.open(url)
            except Exception:
                pass

        threading.Thread(target=_open_soon, daemon=True).start()

    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Atlas Risk Cockpit...")
    finally:
        srv.shutdown()
        srv.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
