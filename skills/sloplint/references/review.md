# Review reference

Rule ids in brackets trace to `rules.merged.jsonl` (238 merged rules).

## Scope contract first
- Restate the task in one sentence.
- List the files in scope and the files out of scope.
- Ask at most one question, and only when it changes scope.
- Review only the requested output; never produce extra artifacts (M_156).
- Route to the right skill or workflow for the request; answer directly for scoped edits (M_231).
- Finish the job completely; hedge only on assets the user must supply (M_224).

## Reviewer-first checklist
1. Run the detector: `node scripts/detect.mjs <paths> --json`.
2. For a diff, run `node scripts/detect.mjs --diff <ref>`.
3. Confirm the change matches the stated scope; flag scope creep.
4. Check the floor bans in the router skill before style notes.
5. Load the reference for each aspect the diff touches.
6. Check the user's design system or brand guide first (M_038).
7. Check existing patterns and tokens before suggesting new ones (M_053).
8. Name the UI job and confirm it uses its proven pattern (M_054).
9. Treat the first render as a draft and ask what can be deleted (M_056).
10. Check for the AI aesthetic: default purple, gradients, rounded-everything, stock card grids, shadow-heavy design (M_236).
11. Run a slop pass over the final UI and fix every failure (M_071).
12. Verify real states: loading, empty, error, long content, narrow viewport, keyboard, focus, contrast (M_071).
13. For a reference or clone, do not apply the kit mid-copy; offer the audit after the gate passes (M_162).
14. Run the Step 0 readiness check before heavy automation (M_157).
15. Run the build or app and exercise every interactive element before delivery (M_086).

## Findings format
- Report every finding as `file:line rule-id message` (M_051).
- Pair each finding with a concrete fix (M_051).
- Classify severity: breaks-function, hurts-trust, or matter-of-taste (M_051).
- Leave matter-of-taste findings as suggestions, not blockers (M_051).
- Order findings by severity, then by file and line.
- Separate verified findings from unverified risks.
- Do not report a finding without locating it (file and line).

## Rules the reviewer upholds
- Read this kit's relevant reference before reviewing a visual interface (M_028).
- Read the craft-floor reference immediately before any UI edit, and route through the right command (M_229).
- Follow the user's explicit design system or brand guide (M_038).
- The brief wins over saturated-pattern warnings (M_227).
- Keep the UI a functional tool, not a landing page (M_052).
- Prefer proven patterns from mature products; copy the interaction model, not assets (M_065).
- Check AI-result flows: apply results directly and rely on undo, not preview ceremony (M_026).
- Write one line of reason for each major design decision (M_110).
- Write one line of reason for each visual and copy decision (M_111).

## Self-review before you deliver
- Run the sloplint script before handing back; fix every FAIL (M_198).
- Do not suppress lint rules or weaken checks to make a review pass (M_186).
- Re-run the check in a clean process before claiming PASS.
- Report a PASS or FAIL delivery gate with the evidence line for each check (M_117).
- Mark unverified items as unverified; never claim a check you did not run (M_117).
