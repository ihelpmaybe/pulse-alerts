# Mint starters/open from BACKLOG.md open checkboxes. Idempotent.
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
)
$backlog = Join-Path $RepoRoot "BACKLOG.md"
$outDir = Join-Path $RepoRoot "starters\open"
$doneDir = Join-Path $RepoRoot "starters\_done"
New-Item -ItemType Directory -Force -Path $outDir, $doneDir | Out-Null
$sha = [Security.Cryptography.SHA256]::Create()
$existing = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
Get-ChildItem $outDir, $doneDir -Filter "ST-*.md" -File -EA SilentlyContinue | ForEach-Object {
  if ($_.BaseName -match '^(ST-[a-f0-9]+)') { [void]$existing.Add($matches[1]) }
}
$section = "bots"
$n = 0
Get-Content $backlog | ForEach-Object {
  if ($_ -match '^## (.+)$') { $section = $matches[1].Trim(); return }
  if ($_ -notmatch '^- \[ \] (.+)$') { return }
  $title = $matches[1].Trim()
  $hash = [BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes(($section + "|" + $title).ToLowerInvariant()))).Replace("-","").Substring(0,10).ToLowerInvariant()
  $fid = "ST-$hash"
  if ($existing.Contains($fid)) { return }
  $sev = "P2"
  if ($section -match 'Safety|Packaging|pulse-alerts|Transport') { $sev = "P1" }
  if ($title -match 'template|Secrets|No auto-sign|START-HERE|shared.*Telegram|dry-run') { $sev = "P0" }
  if ($title -match 'Whale|Stake end|RPC multi|price band|liquidation') { $sev = "P1" }
  $safe = ($title -replace '[^\w\-]+','-').Trim('-')
  if ($safe.Length -gt 48) { $safe = $safe.Substring(0,48).TrimEnd('-') }
  $path = Join-Path $outDir "$fid-$safe.md"
@"
---
id: $fid
sev: $sev
lane: bots
section: $section
hours: 1-3
status: empty
---

# JOB
$title

# CONTEXT
Pulse Automation umbrella. Prefer new folder under ``bots/`` from ``bots/_template/``, or improve root ``alert.py``.
Public pipes only. No keys in git.

# DONE WHEN
- Smallest shippable slice (code or honest docs/smoke)
- ``--dry-run`` / ``--once`` where a poller exists
- No secrets committed
- Move this file to ``starters/_done/``

# TOUCH
- ``bots/`` (new or existing)
- Root README bot index if adding a new bot

# BANS
- No auto-sign / no seed import
- No Origin; no mainnet nag
- One starter per turn unless told to loop
"@ | Set-Content -LiteralPath $path -Encoding UTF8
  [void]$existing.Add($fid)
  $n++
}
Write-Output "minted=$n open=$((@(Get-ChildItem $outDir -Filter *.md).Count))"
