# Registry

`conflicts.json` lists skills and skill collections that touch the same surface as sloplint.

## Sections
- `internal`: conflicts between rules inside sloplint. Empty in v0.1. The 14 polarity conflicts kept from research are logged in root `CONFLICTS.md`.
- `external`: skills that cover the same layer as sloplint. Loading both adds duplicate rules and re-read cost. Load one.
- `compatible`: skills on a different layer that can load beside sloplint.

## Verdicts
- `duplicate layer`: same job as sloplint. Do not load both by default.
- `different layer`: complementary job. Loading both is fine.

## Policy
- Keep conflicts as separate records; never silently merge opposite-polarity rules.
- When an external skill duplicates sloplint, point the user to one skill and say why.
- Update this file when you add or remove a rule pack.
- Cite the repository as `owner/repo`.
- Re-verify entries when you change the kit version.

## Current entries (v0.1.1)

Verified evidence for every row: `research/OVERLAP.md`.
Skipped in research and not listed here: `anthropics/skills`, `carllosnc/anti-slop-design`,
`ForgePlan/marketplace` (no license), `Techknowmadlabs/cortex-research-suite` (archived),
`openclaw/skills` (404).

| Layer | Name | Repo | Verdict |
|-------|------|------|---------|
| external | hallmark | `Nutlope/hallmark` | duplicate layer |
| external | impeccable | `pbakaus/impeccable` | duplicate layer |
| external | unslop | `heydamir/unslop` | duplicate layer |
| external | unslop-ui | `bintangazhar/unslop-ui` | duplicate layer |
| external | unslop-design | `marcosnovo/unslop-design` | duplicate layer |
| external | no-slop-ui | `LeoStehlik/no-slop-ui` | duplicate layer |
| external | anti-slop | `miqdadbadjuber/anti-slop` | duplicate layer |
| external | anti-ai-slop | `muris11/anti-ai-slop` | duplicate layer |
| external | frontend-slop-guard | `airtaxi/frontend-slop-guard` | duplicate layer |
| external | ai-design-tells | `hankimis/ai-design-tells` | duplicate layer |
| external | agentic-awesome-skills | `sickn33/agentic-awesome-skills` | duplicate layer |
| external | antislop-combination | `GlitchWorlds/antislop-combination` | duplicate layer |
| external | unslopping-ui-ux | `rey-molina/unslopping-ui-ux` | duplicate layer |
| external | unslop-skill | `0design/unslop-skill` | duplicate layer |
| external | deslop | `bojanstef/deslop` | duplicate layer |
| external | unslop-ui | `felipebasurto/unslop-ui` | duplicate layer |
| external | stop-slop | `hardikpandya/stop-slop` | duplicate layer |
| external | anti-ai-slop | `llegomark/anti-ai-slop` | duplicate layer |
| external | de-slop | `isatimur/de-slop` | duplicate layer |
| external | anti-slop | `dmmulroy/anti-slop` | duplicate layer |
| external | slopocop | `LBognanni/slopocop` | duplicate layer |
| external | agent-skills (code-slop, test-slop) | `AsyrafHussin/agent-skills` | duplicate layer |
| compatible | agent-skills | `addyosmani/agent-skills` | different layer |
| compatible | anti-slop-index | `Davmunrey/anti-slop-index` | different job |
| compatible | skills (grill-me) | `mattpocock/skills` | different layer |
| compatible | skills (find-skills) | `vercel-labs/skills` | different layer |
| compatible | hyperframes | `heygen-com/hyperframes` | different layer |
| compatible | dashboard-design-skill | `abdiraimov-otabek/dashboard-design-skill` | different job |
