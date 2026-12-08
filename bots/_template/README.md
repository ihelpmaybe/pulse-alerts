# Bot template

Copy this folder to `bots/<name>/` and replace the stub.

## Required

- `README.md` — one-line job, run steps, not financial advice
- `config.example.env` — no secrets
- Dry-run path (`--dry-run` and/or `--once`)
- Windows `START.cmd` when Python
- Soft-fail if Telegram/API is down

## Forbidden

- Tokens or keys in git
- Auto-sign / broadcast as the happy path
- Origin / silent auto-update
