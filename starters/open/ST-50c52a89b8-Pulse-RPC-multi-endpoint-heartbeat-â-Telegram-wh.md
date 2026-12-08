---
id: ST-50c52a89b8
sev: P1
lane: bots
section: Network / ops
hours: 1-3
status: empty
---

# JOB
Pulse RPC multi-endpoint heartbeat â†’ Telegram when chain ok / gateways flake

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
