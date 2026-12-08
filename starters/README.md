# Starter files = the queue

Each open file under `open/` is one bot / automation job for **Pulse Automation**. Instructions live in the file.

| Folder | Role |
|--------|------|
| `open/` | Active jobs |
| `_done/` | Finished (keep files) |

Warehouse / re-mint source: root `BACKLOG.md`.

```powershell
powershell -NoProfile -File scripts/mint-starters.ps1
```

Folded from private `pulsechain-bots` (2026-12-08). New work ships in this repo only.
