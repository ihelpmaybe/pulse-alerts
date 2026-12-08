#!/usr/bin/env python3
"""Pulse Automation bot stub — stdlib only. Replace JOB with real logic."""

from __future__ import annotations

import argparse
import os
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def load_env(path: Path) -> dict[str, str]:
    out: dict[str, str] = {}
    if not path.is_file():
        return out
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Pulse Automation bot stub")
    ap.add_argument("--dry-run", action="store_true", help="Print; do not call Telegram")
    ap.add_argument("--once", action="store_true", help="Single pass then exit")
    args = ap.parse_args()

    cfg = load_env(ROOT / "config.env")
    dry = args.dry_run or cfg.get("DRY_RUN") == "1"
    print("JOB: replace this stub with real Pulse watch logic.")
    print(f"dry_run={dry} once={args.once}")
    if not dry and not (cfg.get("BOT_TOKEN") and cfg.get("CHAT_ID")):
        print("Missing BOT_TOKEN/CHAT_ID in config.env", file=sys.stderr)
        return 2
    if args.once:
        return 0
    while True:
        time.sleep(float(cfg.get("POLL_SECONDS") or 60))
        print("(loop) still a stub — implement poll body")
        if args.once:
            break
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
