# Software catalog — Pulse Automation

Stacks you wrap before inventing. Prefer battle-tested + MIT/Apache when possible.

| Name | License sniff | Role | Pulse note | Wrap? |
|------|---------------|------|------------|-------|
| **Telegram Bot API** (HTTP) | Telegram ToS | Send/receive messages | What `alert.py` uses (stdlib) | **Default** for thin alerts |
| **n8n** | Fair-code / Sustainable Use | Visual workflows → Telegram | Schedule + HTTP to DexScreener / subgraph / RPC | **Preferred** for many alert types without new Python |
| **aiogram** | MIT | Full Telegram bot framework | Overkill for one-way pings; OK for interactive bots | Wrap when you need routers/FSM |
| **python-telegram-bot** | LGPL | Another TG framework | Same niche as aiogram | Study / wrap if already known |
| **grammy** / **telegraf** | MIT | JS/TS Telegram | If the bot is Node-first | Wrap |
| **Freqtrade** | GPLv3 | CEX dry-run, backtest, plots | Weak Pulse DEX fit; lab only | Lab chapter later — not v1 face |
| **Jesse** | MIT | Research backtests | Same CEX bias | Lab only |
| **DexScreener API** | Public API ToS | Pairs / boosts / prices | Good Pulse pair discovery | HTTP glue |
| **PulseX subgraph** | The Graph | Swaps / pairs | What swap alerts poll today | Keep |
| **OpenPulseChain APIs** | MIT (their stack) | Whales / safety / smart money | Feed for richer alerts | Wrap reads; no pretend we host it |
| **Discord webhooks** | Discord ToS | Alternate ping transport | Optional second channel | Thin glue |

## Decision cheatsheet

- **One ping on a threshold** → stdlib Telegram (`alert.py` pattern) or n8n Telegram node  
- **Many recipes, little code** → n8n  
- **Interactive /commands bot** → aiogram or grammy  
- **Charts + backtests** → Freqtrade/Jesse lab (separate from alert face)  
- **Never** → closed Telegram snipers, key-gated zips, mempool snipers as v1

## Add a row

When you adopt a stack: name · license · one-line job · Pulse seam · wrap|fork|study-only.
