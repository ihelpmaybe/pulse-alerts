# Pulse alerts

MIT · Python 3 · **no pip install**. Your own Telegram pings on big PulseX / HEX swaps.

**Repo:** https://github.com/ihelpmaybe/pulse-alerts  
Hub: [ihelpmaybe.github.io](https://ihelpmaybe.github.io/)

## Copy & run

```text
1. Clone or download this repo.
2. Double-click SETUP.cmd   (Windows)  — or follow Linux/mac below.
3. Edit config.env → BOT_TOKEN=… and CHAT_ID=…
4. Double-click START.cmd
```

### Token + chat (once)

| Step | What |
|------|------|
| A | Telegram → `@BotFather` → `/newbot` → `BOT_TOKEN=` |
| B | Message your new bot once |
| C | `python alert.py --chat-id` → paste into `CHAT_ID=` |

### Prove feed works (no Telegram)

```bat
python alert.py --dry-run --once
```

### Linux / mac

```bash
cp config.example.env config.env
# edit config.env
python3 alert.py --dry-run --once
python3 alert.py
```

## Knobs (`config.env`)

See `config.example.env` for thresholds and poll interval.
