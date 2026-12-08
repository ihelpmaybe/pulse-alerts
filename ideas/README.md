# Ideas — Pulse Automation

Ranked bot / automation ideas. Ship one at a time under `bots/<name>/` from `_template/`.

Status: `idea` · `building` · `shipped` · `killed`

| Priority | Idea | Status | Notes |
|----------|------|--------|-------|
| P0 | Swap size alerts (HEX / PulseX) | **shipped** | Root `alert.py` |
| P0 | Bot `_template/` + catalog | **shipped** | This pass |
| P0 | Hub index of bots (one-line job each) | idea | Face for strangers |
| P1 | Whale — any PulseX swap ≥ MIN_USD | idea | From pulsechain-bots farm |
| P1 | PLS / PLSX / HEX price band | idea | Above / below |
| P1 | RPC multi-endpoint heartbeat → Telegram | idea | Soft-fail |
| P1 | HEX stake end day approaching | idea | Watched address |
| P1 | Bridge claim ready (OmniBridge) | idea | Watched address |
| P2 | Gas spike (gwei band) | idea | |
| P2 | Daily digest (one message / day) | idea | |
| P2 | Quiet hours | idea | |
| P2 | DexScreener boost / new pair ping | idea | |
| P2 | Liquid Loans / Phiat health factor | idea | |
| Lab | Freqtrade dry-run + backtest + plot | idea | CEX first; not the product face |

Detailed burn queue lives in `starters/open/` (folded from private `pulsechain-bots` 2026-12-08). This table is the short public idea DB.

Research shelf: `research/INDEX.md` (OSS shortlist, doctrine, closed directory, compose jobs).
