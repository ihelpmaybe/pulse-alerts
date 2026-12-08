# Agents — Pulse Automation

**Repo:** `ihelpmaybe/pulse-alerts` (everyday name **Pulse Automation**)  
**Queue:** `starters/open/*.md` (not the giant `BACKLOG.md` table)

Private `pulsechain-bots` is **folded** — do not ship product there. Burn here only.

## Loop

1. Prefer open starters with `sev: P0`, then `P1`, then oldest.
2. One starter per turn unless human says keep looping.
3. Implement under `bots/<name>/` from `_template/` with `README.md`, `config.example.env`, dry-run flag, Windows `START.cmd` when Python — or improve root `alert.py` when the job is the swap baseline.
4. Never commit secrets. Never invent a second desk or second alert product.
5. Done = acceptance in the starter + move file to `starters/_done/`.

## Product north star

Bots a stranger can copy: BotFather → config → start → useful PulseChain signal. Equal public pipes. Soft-fail if Telegram down.

## Re-mint

```powershell
powershell -NoProfile -File scripts/mint-starters.ps1
```
