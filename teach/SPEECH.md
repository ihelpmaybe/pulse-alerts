# Pulse alerts — speech

## Slide 1 — What it is

Pulse alerts watches public PulseX / HEX swap size and pings your Telegram when a move clears your floor. It runs on your PC. There is no shared hosted desk.

## Slide 2 — Setup

Clone the repo. Run SETUP. Make a bot with BotFather. Put `BOT_TOKEN` and `CHAT_ID` in `config.env`. Prove the feed with `python alert.py --dry-run --once` before you turn Telegram on.

## Slide 3 — Run and teach others

Double-click START when you want the loop. Tune dollars and pair filters in `config.example.env`. When you teach someone: dry-run first, never share tokens, and say clearly this is not financial advice.
