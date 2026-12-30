---
name: sloplint
description: Removes AI slop from UI and code. Use when writing or changing UI, copy, or code, and before claiming work is done.
metadata:
  for_roles: [main, default]
---
# sloplint

Layers: Direction (what good looks like) | Filter (deterministic bans) | Process (build, inspect, critique, revise).

When to use: any task that writes UI, copy, or code.

## Floor: 10 bans, never ship
Flag repetition, not patterns; never ban a motivated pattern.
1. Invented facts: no fake testimonials, metrics, or names.
2. Shipped placeholders: lorem, TODO, forms that post nowhere.
3. Contrast under WCAG 2.2 AA: 4.5:1 text, 3:1 large text.
4. `outline: none` without a visible `:focus-visible`.
5. Motion without a `prefers-reduced-motion: reduce` fallback.
6. No reflow at 320px wide: horizontal scroll or clipped content.
7. Unlabelled inputs, unnamed buttons, images without alt text.
8. Silenced checks: skipped tests, `.skip`, disabled lints, `--no-verify`.
9. `any` in TypeScript; narrow `unknown` instead.
10. `console.log` outside tests, empty `catch`, `.catch(() => {})`.
Provenance per ban (source, license, last_verified 2026-12-30): ATTRIBUTION.md

## Process
1. Scope contract: restate the task, declare out-of-scope, then act. At most one question, and only if it changes scope.
2. Load `references/<aspect>.md` for the aspect you are in.
3. Build the smallest diff. No unrequested tests, docs, or refactors.
4. Verify: `node scripts/detect.mjs <path> --diff` must exit 0.
5. Re-run in a clean process before claiming done.

If a task conflicts with a kit rule, the task wins. Never override the user.
