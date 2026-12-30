# Evidence reference

Rule ids in brackets trace to `rules.merged.jsonl` (238 merged rules).

## Completion contract
- No claim without command output. If you did not run it, say you did not run it.
- Paste the command, the exit code, and the key output line.
- Run the sloplint script before handing back; fix every FAIL (M_198).
- Run or build the app and exercise every interactive element before delivery (M_086).
- Run the slop pass over the final UI and verify real states before claiming done (M_071).
- Finish the job completely; no hedging and no shortcuts, except assets the user must supply (M_224).
- Produce a PASS or FAIL delivery gate with the evidence line for each check (M_117).
- Run the Step 0 readiness check before heavy automation (M_157).

## Claim checklist
Before you write a claim, answer every line:
1. Which command did I run? Paste the exact command.
2. What did it print? Paste the exit code and the key output line.
3. Did the command actually test the changed behavior? If not, say so.
4. Did the check pass before my last edit? If yes, run it again.
5. Did I modify only files in scope? If no, name the others.
6. Did I see the UI, or only infer it from code? State "not viewed" if not viewed.
7. Is any number, metric, or performance claim measured? If not, remove it.

## Evidence rules
- Present facts only when they are real and verifiable (M_115).
- Never invent a metric, testimonial, logo wall, or case-study count (M_049).
- No numbers or statistics without a real source (M_075).
- No fictional testimonials, AI avatars, random names, titles, or fake reviews (M_076).
- No fabricated security, compliance, or performance claims (M_087).
- Give every dashboard metric a source, a period, and a decision it drives (M_121).
- Build every element from real information or an explicitly labeled placeholder (M_089).
- Ask before creating visual assets, or use clear placeholders (M_077).
- Stay inside measured reference values where the brand gives no reason to deviate: button radius about 8px, h1 about 64px, body 16px, max width about 1200px (M_027).

## Clean re-run
- Re-run the detector in a clean process after the last edit (M_198).
- Run the smallest check that covers the change: compile, typecheck, or one focused test.
- Keep the exit status; never pipe a check through a formatter that hides it.
- A build passing is not proof of behavior; say what it proves.
- A test against your own mock is not a test of the service; say which one ran.
- If a check fails, fix the cause. Never weaken the assertion or hide the error (M_186).
- If you cannot run a check, write "not run" and the reason.

## Final report
- Start with what changed.
- List each check run, what it printed, and the exit code.
- List what failed and what you could not check.
- List every unverified item, especially UI you did not view.
- Keep the report short: conclusions first, evidence second.
