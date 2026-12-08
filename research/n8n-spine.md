# n8n — automation spine

- imported: 2026-12-06
- claim_grade: known preference
- source: vault PREFERRED-INFRA + n8n link note
- upstream: https://github.com/n8n-io/n8n

## What it is

Self-hosted visual workflows (Schedule → HTTP → IF → Telegram). Preferred glue when Pulse Automation needs many alert types without a new Python framework each time.

## Why here

- Already the vault’s default workflow tool.
- Matches recipes/ lane: export proven workflows as JSON.
- BotFather token once → Telegram credential → reuse across recipes.

## Gotchas

- Sustainable Use License — check commercial terms before selling hosted n8n as a service.
- Still need a Telegram bot token (BotFather) for the Telegram node.
- Deduplicate / cooldown alerts or scheduled runs will spam.

## Next

Ship one recipe under `recipes/` (big-swap or price-band) after local proof. Desk Automation lane links here.
