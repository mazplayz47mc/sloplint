---
description: Run the sloplint detector and report findings without changing code unless asked.
---
# /sloplint-check

Run the deterministic detector on the requested paths or diff.

## Steps
1. Restate the scope in one sentence: what to check and what stays out.
2. Choose the mode:
   - Files or folders: `node scripts/detect.mjs <paths> --json`
   - Changed work: `node scripts/detect.mjs --diff <ref> --json`
3. Use `--scope a,b` and `--expected-loc N` when reviewing a scoped task.
4. Read the exit code: 1 means findings, 0 means clean, 2 means a usage or git error.
5. Print every finding as `file:line rule-id message`.
6. Group findings by severity: floor bans first, then by file and line.
7. Do not edit files unless the user asked for fixes.
8. Fix only when asked: make the smallest change per finding, then re-run the same command.

## Evidence
- Paste each command you ran and its exit code.
- State which findings are waived with `sloplint-ignore` and why.
- Do not claim clean unless the detector printed no findings for the same paths.

## Rules
- The brief wins over the kit (M_227).
- Flag repetition, not a motivated pattern.
- Never weaken a rule or silence a check to make the run pass (M_186).
- Finish completely: fix every FAIL or list why it stays (M_224).
