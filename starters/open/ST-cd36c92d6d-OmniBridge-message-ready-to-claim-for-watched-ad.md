---
id: ST-cd36c92d6d
sev: P2
lane: bots
section: Bridge / exit
hours: 1-3
status: empty
---

# JOB
OmniBridge message ready-to-claim for watched address

# CONTEXT
Pulse Automation umbrella. Prefer new folder under `bots/` from `_template/`, or improve root `alert.py`.
Public pipes only. No keys in git.

# DONE WHEN
- Smallest shippable slice (code or honest docs/smoke)
- `--dry-run` / `--once` where a poller exists
- No secrets committed
- Move this file to `starters/_done/`

# TOUCH
- `bots/` (new or existing)
- Root README bot index if adding a new bot

# BANS
- No auto-sign / no seed import
- No Origin; no mainnet nag
- One starter per turn unless told to loop
