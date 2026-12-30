# Conflicts

Two kinds of conflicts are tracked: external skills that duplicate the same
layer as sloplint, and rule polarity conflicts inside the kit. Machine-readable
registry: `registry/conflicts.json`. Research evidence for every row:
`research/OVERLAP.md`.

## Do not install alongside sloplint

Same layer, same job. Loading both repeats rules and adds re-read cost. Pick ONE
entry per layer.

| name | repo | why | pick-one |
|------|------|-----|----------|
| hallmark | `Nutlope/hallmark` | Duplicate direction layer: design direction for new pages with an AI-default floor. | Keep sloplint, or use hallmark alone. |
| impeccable | `pbakaus/impeccable` | Duplicate direction layer: design direction, critique and a 63-rule slop detector. | Keep sloplint, or use impeccable alone. |
| unslop | `heydamir/unslop` | Duplicate direction layer: unslops UI and sets a product visual direction. | Keep sloplint, or use unslop alone. |
| unslop-ui | `bintangazhar/unslop-ui` | Duplicate direction layer: UI design, build and review rules for the same AI tells. | Keep sloplint, or use unslop-ui alone. |
| unslop-design | `marcosnovo/unslop-design` | Duplicate direction layer: UI review, design system and 72 slop fixes with a score. | Keep sloplint, or use unslop-design alone. |
| no-slop-ui | `LeoStehlik/no-slop-ui` | Duplicate direction layer: frontend design and review rules for operational UI. | Keep sloplint, or use no-slop-ui alone. |
| anti-slop | `miqdadbadjuber/anti-slop` | Duplicate filter layer: UI, copy and code rules already merged into sloplint. | Load sloplint instead. |
| anti-ai-slop | `muris11/anti-ai-slop` | Duplicate filter layer: same core anti-slop filter family as miqdadbadjuber. | Load sloplint instead. |
| frontend-slop-guard | `airtaxi/frontend-slop-guard` | Duplicate filter layer: mandatory UI-quality rules for the same ten AI tells. | Keep sloplint, or use the guard alone. |
| ai-design-tells | `hankimis/ai-design-tells` | Duplicate filter layer: measurable AI design tell taxonomy and detector. | Keep sloplint, or use the tells alone. |
| agentic-awesome-skills | `sickn33/agentic-awesome-skills` | Duplicate filter layer: bundles anti-slop-design, unslop-ui and anti-ui-slop. | Keep sloplint, or use that bundle alone. |
| antislop-combination | `GlitchWorlds/antislop-combination` | Duplicate filter layer: merged copy of miqdadbadjuber, unslopping-ui-ux, no-slop-ui and impeccable. | Keep sloplint, or use the combination alone. |
| unslopping-ui-ux | `rey-molina/unslopping-ui-ux` | Duplicate filter layer: delete-first 66-rule UI cleanup playbook with a scanner. | Keep sloplint, or use it alone. |
| unslop-skill | `0design/unslop-skill` | Duplicate filter layer: read-only slop audit with a deterministic detector. | Keep the sloplint detector, or use unslop alone. |
| deslop | `bojanstef/deslop` | Duplicate filter layer: UI slop rules with a rendered-page scanner. | Keep sloplint, or use deslop alone. |
| unslop-ui | `felipebasurto/unslop-ui` | Duplicate filter layer: numbered UI copy, decoration and layout bans. | Keep sloplint, or use this unslop-ui alone. |
| stop-slop | `hardikpandya/stop-slop` | Duplicate copy layer: removes AI writing patterns from prose. | Keep sloplint copy rules, or use stop-slop alone. |
| anti-ai-slop | `llegomark/anti-ai-slop` | Duplicate copy layer: anti-AI writing rules for prose and docs. | Keep sloplint copy rules, or use it alone. |
| de-slop | `isatimur/de-slop` | Duplicate copy layer: de-slops AI prose and scores it. | Keep sloplint copy rules, or use de-slop alone. |
| anti-slop | `dmmulroy/anti-slop` | Duplicate code layer: Oxlint plugin rules for AI code patterns. | Keep sloplint code checks, or use the plugin alone. |
| slopocop | `LBognanni/slopocop` | Duplicate code layer: standalone TypeScript/JSX slop linter. | Keep the sloplint detector, or use slopocop alone. |
| agent-skills (code-slop, test-slop) | `AsyrafHussin/agent-skills` | Duplicate code layer: code-slop and test-slop rule sets for AI code. | Keep sloplint code rules, or use those two skills alone. |

## Safe to install alongside

Different layer or different job. No rule overlap with the sloplint floor bans
or aspect references.

| name | repo | why |
|------|------|-----|
| agent-skills | `addyosmani/agent-skills` | Process and review workflow skills; the one UI skill does not replace sloplint rules. |
| anti-slop-index | `Davmunrey/anti-slop-index` | Hosted AI pull-request reviewer; runs on the review path, not a rule pack. |
| skills (grill-me) | `mattpocock/skills` | Planning and interview process skills with no anti-slop rules. |
| skills (find-skills) | `vercel-labs/skills` | Skill discovery tool on the meta layer. |
| hyperframes | `heygen-com/hyperframes` | HTML-to-video production skills on a different domain. |
| dashboard-design-skill | `abdiraimov-otabek/dashboard-design-skill` | Dashboard layout and data-display domain skill; complements copy and code rules. |

Skipped in research and not in the registry: `anthropics/skills` and
`carllosnc/anti-slop-design` (no license), `ForgePlan/marketplace` (no license),
`Techknowmadlabs/cortex-research-suite` (archived), `openclaw/skills` (404).
See `research/OVERLAP.md`.

## Internal conflicts (14 polarity pairs from research)

All 14 paired rules came from canonical-key or fuzzy opposite-polarity matching. Policy:
keep both records, never silently merge, and resolve in this order: the task wins, then
the user's explicit design system, then the kit's strictest compatible reading.

| # | Rule A (source) | Rule B (source) | Topic | Resolution |
|---|-----------------|-----------------|-------|------------|
| 1 | A_003 (`hankimis/ai-design-tells`) | NUT_001 (`Nutlope/hallmark`) | semantic tokens vs root tokens only | Kept both; use tokens at `:root`, then semantic aliases. |
| 2 | A_003 (`hankimis/ai-design-tells`) | ADD_009 (`addyosmani/agent-skills`) | semantic tokens vs tokens + contrast | Kept both; tokens plus contrast and no color-only meaning. |
| 3 | A_004 (`hankimis/ai-design-tells`) | A_033 (`airtaxi/frontend-slop-guard`) | status families limit vs 70-30-10 palette | Kept both; both can hold at once. |
| 4 | A_004 (`hankimis/ai-design-tells`) | A_034 (`airtaxi/frontend-slop-guard`) | status families limit vs every color has a role | Kept both; fewer status hues, each explained. |
| 5 | A_004 (`hankimis/ai-design-tells`) | A_083 (`bintangazhar/unslop-ui`) | status families limit vs neutral + 1 accent | Kept both; one accent, status as the only other color. |
| 6 | A_013 (`hankimis/ai-design-tells`) | ADD_007 (`addyosmani/agent-skills`) | spacing varies vs spacing on scale | Kept both; vary on-scale spacing by grouping. |
| 7 | A_017 (`hankimis/ai-design-tells`) | muris11-HUMAN-FOCUS-OUTLINE (`muris11/anti-ai-slop`) | focus ring presence vs outline replacement | Kept both; visible `:focus-visible` ring, never bare `outline: none`. |
| 8 | A_038 (`airtaxi/frontend-slop-guard`) | A_039 (`airtaxi/frontend-slop-guard`) | one-sided border ban vs accent rail ban | Kept both; no colored one-sided accent rail over 1px. |
| 9 | A_070 (`bintangazhar/unslop-ui`) | HARD_001 (`hardikpandya/stop-slop`) | no redundant copy vs no filler phrases | Kept both; cut both. |
| 10 | A_087 (`bintangazhar/unslop-ui`) | miqdad-HUMAN-ICON-NAME (`miqdadbadjuber/anti-slop`) | icon button name + tooltip vs name + hidden text | Kept both; accessible name plus tooltip. |
| 11 | miqdad-UI-UNSIZED-MEDIA (`miqdadbadjuber/anti-slop`) | miqdad-UI-RENDER-BLOCKING (`miqdadbadjuber/anti-slop`) | unsized media vs blocking scripts | Kept both; independent rules, no clash in practice. |
| 12 | miqdad-HUMAN-DIV-CONTROL (`miqdadbadjuber/anti-slop`) | A11Y_005 (`saurabhdaware/check-fix-accessibility`) | button vs link semantics | Kept both; native `<button>` and `<a href>` by job. |
| 13 | miqdad-HUMAN-DIV-CONTROL (`miqdadbadjuber/anti-slop`) | A11Y_017 (`saurabhdaware/check-fix-accessibility`) | div control vs native semantics first | Kept both; native elements first. |
| 14 | miqdad-HUMAN-LABEL (`miqdadbadjuber/anti-slop`) | A11Y_010 (`saurabhdaware/check-fix-accessibility`) | visible label tied to input vs labeled controls | Kept both; visible label on every field. |

Opposite-polarity pairs detected: 14. Different-threshold pairs: 0.
Merged rule ids for these concepts live in `rules.merged.jsonl`; raw ids come from
`rules.jsonl`. No conflict was auto-merged. Internal registry conflicts: none.
