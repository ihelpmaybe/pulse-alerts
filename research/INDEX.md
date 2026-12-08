# Research — Pulse Automation

Curated imports for alerts, bots, automation, and (later) trade/backtest labs.  
Sources are vault notes + public directories. **Not financial advice.**  
**Recency:** shelf built 2026-12-06; OSS/license sniffs ~2026-11-28; closed directory from plstart capture — re-verify before acting.

| Doc | What | Grade |
|-----|------|-------|
| [doctrine-smoke-oss.md](./doctrine-smoke-oss.md) | How we smoke / OSS bots (no keys, no closed snipers) | known |
| [oss-alert-shortlist.md](./oss-alert-shortlist.md) | Wrap/fork targets for Pulse Automation | verified sniff 2026-11-28 |
| [closed-pulse-directory.md](./closed-pulse-directory.md) | Closed TG/web bots from public Pulse start page — study only | known capture |
| [money-models.md](./money-models.md) | How alert/automation bots make money (park trading SaaS) | research |
| [n8n-spine.md](./n8n-spine.md) | Why n8n is the automation glue preference | B |
| [compose-jobs.md](./compose-jobs.md) | Preferred job stack inside this repo | inferred → act |

## Import rules

1. Copy **keepers** here — do not dump the whole vault.
2. Public voice only (no operator diary / process medal words).
3. Claim grade on every import.
4. Closed bots = deep-link / IA only — never relicense or mirror binaries.

## Knowledge deck

All-encompassing class slides: `teach/Pulse-Automation-knowledge.pptx`  
Rebuild: `presentations/build_pulse_automation_deck.py`  
Speech: `teach/SPEECH.md` · `presentations/speeches/pulse-automation-knowledge.md`

## Vault provenance (agents)

Private originals may live under `memory/crypto/`, `memory/plays/`, `memory/money/`, `plstart/`. This folder is the product-facing shelf.
