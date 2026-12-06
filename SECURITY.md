# Security

Pulse alerts is a local Telegram notifier. It stores `BOT_TOKEN` and `CHAT_ID` in `config.env` (gitignored).

## Do

- Keep `config.env` off git and out of screenshots.
- Use a dedicated bot token; revoke it in BotFather if it leaks.
- Prefer `--dry-run` when testing thresholds.

## Don’t

- Commit real tokens, chat IDs, or `.alert-state.json` with private traffic.
- Paste seeds or wallet keys into this tool (it does not need them).

Report issues privately to the repo operator.
