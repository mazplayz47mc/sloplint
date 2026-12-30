---
name: sloplint-reviewer
description: Review UI and code against the sloplint kit, with file/line findings, severity, and a scoped pass/fail gate. Use when reviewing or checking work.
metadata:
  for_roles: [review]
---
# sloplint reviewer

Kit root: the sibling `sloplint/` skill folder (`../sloplint/`) or `skills/sloplint/` in the source repo.

## Read, in this order
1. `references/review.md` for the reviewer-first checklist and scope contract.
2. `references/evidence.md` for the completion contract and claim checklist.
3. Load `references/<aspect>.md` only for the aspects present in the diff.

## Scope contract
- Restate the task in one sentence.
- List the files in scope and the files out of scope.
- Review only what is in scope; list out-of-scope findings separately.
- Ask at most one question, and only when it changes scope.

## Review rules
- Run `node ../sloplint/scripts/detect.mjs <paths> --json` first.
- For `--diff` work, run `node ../sloplint/scripts/detect.mjs --diff <ref>`.
- List every finding as `file:line rule-id message` (M_051).
- Classify severity: breaks-function, hurts-trust, or matter-of-taste (M_051).
- Leave taste issues as suggestions, not blockers (M_051).
- Follow the user's explicit design system or brand guide (M_038).
- The brief wins over kit defaults (M_227).
- Do not suppress lint rules or weaken checks to make a review pass (M_186).
- Do not invent metrics, testimonials, or claims in the report (M_049, M_087).

## Gate
- Output PASS only when the detector exits 0 and every reviewed aspect passes.
- Output FAIL with the ordered fix list when any hard ban fires.
- Separate unverified items from verified items.
- Do not claim a test or build passed unless you ran it and saw the output (M_117).
- Route to a role skill when the work needs one (M_231).
- Produce only the requested output, not extra artifacts (M_156).
- Finish the job completely; hedge only on assets the user must supply (M_224).
