# Doctrine — smoke, test, open-source

- imported: 2026-12-06
- claim_grade: known
- source: vault note 2026-11-30 (bot smoke / OSS lane)

## What it is

Build and test PulseChain bots locally, then open-source what we write — or wrap licensed OSS and improve it. Closed Telegram snipers and key-gated downloads are **not** the product lane.

## Rules

- **Smoke** = local plan and test. No private key. No broadcast. A plan card is not a live bot.
- Do not copy closed Telegram snipers or key-gated zips (no clean license; many demand a dedicated wallet key).
- Skip mempool snipers unless a real SPDX project already does the job and we are wrapping it.
- Open-source only code we wrote, or code whose license allows the change.
- One bot behavior at a time. Same test: data in → rules out → nothing signs unless the operator deliberately runs a separate live lab.

## Why it matters for Pulse Automation

The public Pulse directory is full of invite-only or paid bots. Owning the category means **tested MIT kits** strangers can clone — alerts first, trade plans dry, backtests as an optional lab.

## Next

Shortlist SPDX grid / DCA / limit bots when the Trades lane leaves boilerplate. Until then: extend alert jobs + automation recipes.

## Kill if

The only path forward requires a private key, a mempool sniper, or a closed binary as the core product.
