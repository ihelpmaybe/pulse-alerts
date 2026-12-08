# OSS alert shortlist (Pulse-shaped)

- imported: 2026-12-06
- claim_grade: verified sniff (licenses checked 2026-11-28; re-check before fork)
- source: vault Pulse vertical OSS map (alerts chapter)

Pulse-native Telegram alert OSS is thin. Value is **composing** public feeds + this repo — not inventing engines.

## Preferred compose (rank)

1. **Swap whale (shipped)** — root `alert.py` (big PulseX / HEX swaps).
2. **Stake ladder** — stake maturity / unlock reminders via RPC + same Telegram sender (compose; no new indexer).
3. **Wallet watch** — fork MIT EVM wallet TG tracker **or** extend this repo with address watch via public RPC/logs.
4. **Safety feed** — thin forwarder from OpenPulseChain-style RO APIs → same bot token (optional Discord webhook).
5. **Hedron / HSI niche** — study stale listeners; only if the hub wants that ping type.

**Transport rule:** one config surface (`BOT_TOKEN`, `CHAT_ID`, optional webhook) · multiple **jobs** as modules in this repo — not a second runtime.

## Wrap / fork table

| # | Software | License sniff | Move |
|--:|----------|---------------|------|
| 1 | This repo (swap alerts) | MIT | **keep / extend** |
| 2 | [EVM-Wallet-Tracking-Telegram-Bot-Portfolio](https://github.com/imcrazysteven/EVM-Wallet-Tracking-Telegram-Bot-Portfolio) | MIT (re-check) | **fork or subfolder** — Pulse-first docs; README often expects **Moralis** + pip deps (not stdlib twin) |
| 3 | [openpulsechain/public](https://github.com/openpulsechain/public) | MIT | **glue only** — cite; do not host their indexer |
| 4 | [PLSFusion/Hedron-Bots](https://github.com/PLSFusion/Hedron-Bots) | null / stale | **study** — LICENSE before any mirror |
| 5 | Local portfolio alert builders (sibling apps) | ours | **compose** stake dates into this sender |
| 6 | rhmaxdotorg plswatch / monitor-wallet | null | **study / defer** — do not default to paid Debank paths |
| 7 | vitwit/validator-alertbot | unclear | **study** — TG command UX for node ops only |

## Closed / deep-link only (do not wrap)

HEXwinBot · WhaleHex / WhalePulse orbit · PulseWatch · SellPressure suites · PulseChain Stats paid alert tiers · invite-only snipers.

## Gotchas

- GH search for “pulsechain telegram bot” historically returned almost nothing beyond this kit — do not invent a framework to fill the gap.
- Null LICENSE = study-only until clarified.
