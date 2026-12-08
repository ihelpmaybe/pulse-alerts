---
id: ST-5f1149be58
sev: P0
lane: bots
section: Hub / docs
hours: 1-3
status: empty
---

# JOB
START-HERE for first bot in <5 minutes

# CONTEXT
PulseChain bots hub. Prefer new folder under `bots/` or improve `bots/pulse-alerts/`.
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
