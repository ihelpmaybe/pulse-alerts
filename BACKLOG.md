# Pulse Automation — warehouse (mint source)

Agents consume `starters/open/`. This file is for humans + re-mint.

Folded from private `pulsechain-bots` (2026-12-08). Canonical product is this repo.

## Transport

- [ ] Telegram sendMessage helper shared by all bots (retry, 429 backoff)
- [ ] Discord webhook transport (optional twin of Telegram)
- [ ] Matrix/Element webhook optional
- [ ] Local desktop toast / speak.ps1 hook optional (operator PC only)
- [ ] Multi-chat fanout (list of chat ids)

## Packaging

- [x] Shared `bots/_template/` with README + config.example.env + START.cmd + dry-run
- [ ] One zip script: pack one bot folder for sharing
- [x] Secrets gitignore pattern documented in root
- [ ] Windows START.cmd + Linux shell for every bot
- [ ] `--once` and `--dry-run` on every poller

## Swap alerts (shipped baseline)

- [x] Document ownership — this repo is the umbrella (private farm folded)
- [ ] Deduplicate recent-swap memory file path docs
- [ ] Configurable pair allowlist beyond HEX_ONLY
- [ ] Alert message: pair, USD, tx link (PulseScan)
- [ ] Rate-limit Telegram when many swaps burst
- [ ] Optional quiet hours

## Swap / tape bots

- [ ] Whale alert: any PulseX swap ≥ N USD (all pairs)
- [ ] New pair / first-liquidity ping (DexScreener pulsechain)
- [ ] Trending boost alert (DexScreener boosts)
- [ ] Stablecoin depeg watch on Pulse (USDC/DAI vs $1 band)
- [ ] PLS / PLSX / HEX price band alerts (above/below)

## HEX bots

- [ ] Stake end-day approaching (N days) for watched addresses
- [ ] Share rate move alert (threshold)
- [ ] Big stake start/end global subgraph alert
- [ ] Hedron / HSI auction watch alert
- [ ] Good accounting opportunity ping (labeled not advice)

## Bridge / DeFi

- [ ] OmniBridge message ready to claim for watched address
- [ ] Stuck message age alert
- [ ] Large bridge transfer watch ETH↔Pulse
- [ ] Liquid Loans liquidation distance alert for watched vault
- [ ] Phiat health factor alert
- [ ] Powercity CDP risk ping
- [ ] PHUX vault share price move threshold

## Infra / safety

- [ ] Pulse RPC multi-endpoint heartbeat → Telegram when all fail
- [ ] Subgraph / DexScreener 429 storm notice
- [ ] Reorg / tip lag alert if detectable via RPC
- [ ] Watched token transfer in/out (PulseScan API or RPC logs)
- [ ] Watched wallet PLS/HEX balance change ≥ threshold
- [ ] Dust / spam inbound notice optional
- [ ] Gas spike alert (gwei band)
- [ ] Daily summary digest (one message / day)

## Docs / hygiene

- [x] START-HERE for first bot in 5 minutes (root README)
- [x] Root bots index with one-line job status (`bots/README.md`)
- [ ] CONTRIBUTING: how to add a bot folder
- [ ] Every bot README: not financial advice + public data only
- [ ] Malicious config test: empty token fails loud
- [ ] Lookalike address warn when printing addresses in logs
- [ ] No auto-sign / no key import ever (standing ban — keep tested)
- [ ] CI dry-run smoke on swap alerts (`--once --dry-run`)
