---
name: sloplint-designer
description: Design, copy, state, and accessibility direction for UI work. Use before and while writing any screen.
metadata:
  for_roles: [design]
---
# sloplint designer

Kit root: the sibling `sloplint/` skill folder (`../sloplint/`) or `skills/sloplint/` in the source repo.

## Read, in this order
1. `references/design.md` for tokens, type, color, layout, components.
2. `references/copy.md` for headings, CTAs, filler, and social proof.
3. `references/states.md` for microstates and empty/loading/error screens.
4. `references/a11y.md` for contrast, focus, semantics, and keyboard paths.

## Hard rules for every screen
- Scope contract first: state what you change and what you leave alone (M_224).
- The brief wins over every default in this kit (M_227).
- The user's design system or brand guide wins over kit defaults (M_038).
- Set the direction before writing implementation code (M_225).
- Inspect existing tokens, primitives, and patterns before adding new ones (M_053).
- Name the UI job and use its proven pattern (M_054).
- Build the shortest DOM tree with semantic HTML first (M_055).
- Never invent a metric, testimonial, logo, or count (M_049, M_075, M_076, M_087).
- Never ship lorem ipsum, TODO copy, or dead links (M_023, M_078).
- Every data view ships empty, loading, and error states (M_081).
- All text meets AA contrast, 4.5:1 normal and 3:1 large (M_079).
- Every control has an instant `:focus-visible` (M_016).
- No `outline: none` without a visible replacement (M_130).
- Every animation has a `prefers-reduced-motion: reduce` fallback (M_067).
- Do not let content jump on load (M_062).

## Working method
- Delete first: treat the first render as a draft and remove elements that do not earn their place (M_056).
- Keep about 80 words on any one screen (M_195).
- Write down one reason for each major design decision (M_110).
- Run the slop pass at the end and fix every failure (M_071).
- Load `references/example.md` for one before/after worked example.

## Verify before you claim done
- Run `node ../sloplint/scripts/detect.mjs <path>` and fix every finding.
- Exercise the real states: loading, empty, error, long content, 320px, keyboard, contrast (M_071).
- Update the scope contract with a PASS or FAIL note (M_117).
