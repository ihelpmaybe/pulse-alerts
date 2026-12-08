# Compose jobs — one repo, many watchers

- imported: 2026-12-06
- claim_grade: inferred (from OSS shortlist + ideas/)
- status: acting roadmap

## Config surface (shared today)

```text
BOT_TOKEN=
CHAT_ID=
MIN_USD=1000
HEX_ONLY=1
POLL_SEC=30
# DISCORD_WEBHOOK=   # NOT implemented yet — do not teach as shipped
```

## Jobs

| Job | Status | Home |
|-----|--------|------|
| Swap size ≥ MIN_USD (HEX_ONLY default on) | **shipped** | root `alert.py` |
| Bot template / dry-run stub | **shipped** | `bots/_template/` |
| Desk UI lanes | **boilerplate stubs** | `desk/` — not live TG status |
| Whale any-pair | idea | `ideas/` → `bots/whale-alerts/` |
| Price band PLS/PLSX/HEX | idea | `ideas/` |
| RPC heartbeat | idea | `ideas/` |
| Stake end approaching | idea | compose from stake list + notify |
| Wallet watch | idea | fork MIT tracker (often Moralis) or extend |
| OPC safety forwarder | idea | glue script + cite — not coded |
| n8n big-swap recipe | idea | `recipes/` README only — no JSON yet |
| Freqtrade dry-run / plot | lab idea | desk Backtest empty — engine not installed |

## Rule

Extend **Pulse Automation** with jobs and recipes. Do not mint a second stranger product for each ping type.
