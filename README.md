# Pulse Automation

MIT · PulseChain **alerts, bots, and automation** in one kit.

**Repo:** https://github.com/ihelpmaybe/pulse-alerts  
*(product name: Pulse Automation — GitHub path may still say `pulse-alerts` until renamed)*  
**Live:** https://ihelpmaybe.github.io/pulse-alerts/  
Hub: [ihelpmaybe.github.io](https://ihelpmaybe.github.io/)

Not financial advice. No hosted bots. You run what you copy.

## What’s in here

| Path | What |
|------|------|
| `alert.py` + `SETUP.cmd` / `START.cmd` | First runnable bot — big PulseX / HEX swap Telegram pings |
| `desk/` | Vite UI boilerplate — Overview / Alerts / Automation / Trades / Backtest |
| `bots/` | More cloneable bots (start from `_template/`) |
| `starters/` | Burn queue — one open MD = one bot job (`AGENTS.md`) |
| `catalog/` | Bot software & stacks (when to wrap what) |
| `ideas/` | Ranked bot / automation ideas (summary face) |
| `recipes/` | n8n and other glue playbooks |
| `teach/` | Class — knowledge deck PPTX, course, speech, Google Slides path |
| `research/` | Imported keepers — OSS shortlist, doctrine, money models, closed-bot map |
| `index.html` | Static dark landing (optional; desk is the growing UI) |

Private **PulseChain Bots** farm is folded here (2026-12-08). This repo is the umbrella.

### Desk UI

```bat
cd desk
npm install
npm run dev
```

→ `http://127.0.0.1:5188/` — side lanes, stub panels. Trades = plan-only. Backtest = empty lab slot.

## Quick start (swap alerts)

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

## Ban list

- No seed phrases / bot tokens in git (`config.env` local only)
- No auto-sign / key import
- No mainnet “try a tiny swap” homework
- Trading / backtest lab is optional later — not the face of this repo
