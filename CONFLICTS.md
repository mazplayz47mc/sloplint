# Conflicts

Two kinds of conflicts are tracked: rule polarity conflicts from research, and external
skills that duplicate the same layer as sloplint. Machine-readable registry:
`registry/conflicts.json`.

## External registry
- **duplicate layer**: `hallmark` (`Nutlope/hallmark`), `impeccable` (`pbakaus/impeccable`),
  `miqdadbadjuber` (`miqdadbadjuber/anti-slop`). Do not load both sloplint and these by
  default. Their rules are merged or covered here.
- **different layer (compatible)**: `addyosmani/agent-skills`. It complements sloplint and
  may load beside it.
- **internal registry conflicts**: none in v0.1.

## Rule polarity conflicts from research (14)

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
`rules.jsonl`. No conflict was auto-merged.
