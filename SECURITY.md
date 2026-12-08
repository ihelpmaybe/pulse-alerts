# Security

Pulse Automation is a local alerts / bots kit. It stores `BOT_TOKEN` and `CHAT_ID` in `config.env` (gitignored).

## Do

- Use a dedicated bot token; revoke it in BotFather if it leaks.
- Keep `config.env` off git and off shared screenshots.
- Prefer dry-run (`python alert.py --dry-run --once`) before live Telegram.

## Do not

- Commit secrets, seeds, or private keys.
- Ask strangers to import a key or auto-sign.
- Treat alert thresholds as financial advice.
