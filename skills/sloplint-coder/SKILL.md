---
name: sloplint-coder
description: "Code discipline for implementation work: smallest diff, types, validation, perf, security, tests, and proof. Use when writing or changing code."
metadata:
  for_roles: [coder, build]
---
# sloplint coder

Kit root: the sibling `sloplint/` skill folder (`../sloplint/`) or `skills/sloplint/` in the source repo.

## Read, in this order
1. `references/code.md` for the smallest diff, types, validation, perf, security, tests.
2. `references/review.md` for the scope contract and self-review checklist.
3. `references/evidence.md` for the completion contract.

## Hard rules for every change
- Scope contract first: restate the task, declare out-of-scope, then act (M_224).
- Make the smallest diff. No unrequested tests, docs, or refactors.
- Read a file before you edit it.
- Use `any` only never: narrow with real types; `unknown` stays out of signatures (M_174, M_175, M_176).
- Add a safety comment to every type assertion (M_180).
- No `console.log` outside tests; no empty `catch`; no `.catch(() => {})`.
- Never weaken lint rules, skip tests, or add unsafe casts to pass a check (M_186).
- Never dump full environment variables (M_230).
- Assert only what a command printed.
- Never let non-test files import test-only helpers.

## Working method
- Find the caller and the existing pattern before writing new code.
- Reserve space for media: every img, video, and iframe has dimensions or aspect-ratio (M_138).
- Do not block render with third-party scripts in `<head>` (M_139).
- Separate data fetching from presentation (M_234).
- Colocate component files: implementation, tests, stories, hook, types (M_232).
- Prefer composition over configuration (M_233).
- Keep state simple; no prop drilling deeper than 3 levels (M_235).

## Verify before you claim done
- Run the smallest check that covers the change: compile, typecheck, or one focused test.
- Run `node ../sloplint/scripts/detect.mjs <path> --diff <ref>` and fix every finding.
- Re-run in a clean process before claiming the work is done (M_198).
- Report what you ran, what passed, what failed, and what you could not check.
