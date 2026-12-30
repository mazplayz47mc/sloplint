---
description: Full sloplint review: detector, aspect references, severity triage, and a PASS or FAIL gate.
---
# /sloplint-review

Review UI or code against the sloplint kit and return a scoped verdict.

## Steps
1. Write the scope contract: task restated, files in scope, files out of scope.
2. Run the detector:
   - `node scripts/detect.mjs <paths> --json`
   - For changed work: `node scripts/detect.mjs --diff <ref> --json`
3. Record the exit code before reading any other output.
4. Load `references/review.md` and the reference for each aspect in scope.
5. Walk the reviewer-first checklist in `references/review.md`.
6. Verify real states when the review covers UI: loading, empty, error, long content, narrow viewport, keyboard, focus, contrast (M_071).
7. Run the build or app and exercise each interactive element when the review covers behavior (M_086).
8. Classify each finding: breaks-function, hurts-trust, or matter-of-taste (M_051).
9. Format each finding as `file:line rule-id message` with a concrete fix (M_051).
10. Output the gate:
    - PASS: detector exit 0 and no breaks-function or hurts-trust findings.
    - FAIL: list ordered fixes for every hard ban and trust break.
    - Separate unverified items from verified items.

## Evidence
- Paste the detector command and exit code (M_117).
- Name every check you ran and its output line; mark anything else "not run".
- Never claim a check passed without seeing it pass (M_198).
- Do not invent metrics or claims in the report (M_049, M_087).

## Rules
- The brief wins; the user's design system wins (M_227, M_038).
- Follow `references/evidence.md` for the final report.
- Finish the job completely (M_224).
