---
id: ST-f8debf70c5
sev: P1
lane: bots
section: pulse-alerts (shipped baseline)
hours: 1-3
status: empty
---

# JOB
Configurable pair allowlist beyond HEX_ONLY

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
