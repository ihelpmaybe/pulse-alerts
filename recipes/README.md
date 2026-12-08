# Recipes — Pulse Automation

Glue playbooks (especially **n8n**). Export JSON here when a workflow is proven locally.

## Planned

| Recipe | Trigger | Data | Out |
|--------|---------|------|-----|
| Big-swap ping | Schedule | PulseX subgraph / DexScreener | Telegram |
| Price band | Schedule | DexScreener or CoinGecko (if listed) | Telegram |
| RPC down | Schedule | eth_blockNumber on 2+ Pulse RPCs | Telegram |

## Pattern

1. BotFather token once → n8n Telegram credential  
2. HTTP Request → public Pulse feed  
3. IF threshold → Telegram  
4. Cooldown / dedupe so the same alert does not spam  

Add a folder per recipe: `recipes/<name>/README.md` + optional `workflow.json`.
