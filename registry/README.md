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

## Current entries
| Layer | Name | Verdict |
|-------|------|---------|
| external | hallmark (`Nutlope/hallmark`) | duplicate layer |
| external | impeccable (`pbakaus/impeccable`) | duplicate layer |
| external | miqdadbadjuber (`miqdadbadjuber/anti-slop`) | duplicate layer |
| compatible | addyosmani/agent-skills | different layer |
