---
name: sloplint-fast
description: The floor bans only, with no references. Use for small edits when context is tight.
metadata:
  for_roles: [fast]
---
# sloplint fast

Floor: 10 bans. Never ship any of them. No reference load.

1. Invented facts: no fake testimonials, metrics, logos, or names (M_049, M_075, M_076, M_087).
2. Shipped placeholders: no lorem, no TODO copy, no forms that post nowhere (M_023, M_080).
3. Contrast under WCAG 2.2 AA: 4.5:1 text, 3:1 large text (M_079).
4. No `outline: none` without a visible `:focus-visible` replacement (M_016, M_130).
5. Motion has a `prefers-reduced-motion: reduce` fallback (M_067).
6. No horizontal scroll or clipped content at 320px wide (M_074).
7. Inputs have labels; buttons have names; images have alt text (M_153, M_154, M_205, M_209).
8. No silenced checks: no skipped tests, no `.skip`, no disabled lints, no `--no-verify` (M_186).
9. No `any` in TypeScript; narrow to real types (M_174).
10. No `console.log` outside tests; no empty `catch`; no `.catch(() => {})`.

## Check
- Scope contract: state what you change and what stays out (M_224).
- Read the file before you edit it. Make the smallest diff.
- Run `node ../sloplint/scripts/detect.mjs <path>` before you answer.
- Flag repetition, not patterns. A motivated pattern gets a `sloplint-ignore` waiver, not a ban.
- If the task conflicts with a ban, the task wins. Never override the user (M_227).
- Never claim a check passed unless you ran it and saw it pass (M_117).
- Report what you ran and what you did not check.
