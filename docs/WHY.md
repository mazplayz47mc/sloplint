# Why sloplint

sloplint exists because AI coding agents repeat the same UI and code tells, and most
anti-slop kits are too large to reread on every turn. The design comes from research on
12 licensed seed repositories, 363 raw rules, and 238 merged rules.

## Six findings

1. **Rule sets overlap heavily.** 363 raw rules merged to 238, a 34.4% reduction. Seven
   multi-source clusters (including verify_build, status_badge_dot, reduced_motion, and
   keyboard_focus) appeared in 4 sources each. Loading several kits mostly repeats rules.

2. **Rule volume is a re-read tax.** The largest seed skills run from about 9 KB to about
   56 KB in a single SKILL.md. A rule that sits in a 56 KB file is expensive to load and
   hard to apply per turn. sloplint splits judgment by aspect and keeps each reference at
   50-80 lines.

3. **Conditional advice is not enforceable.** Many seed rules say "consider" or "if Y".
   sloplint rewrites the floor as prescriptive "Do X" and "Never X" statements with stable
   rule ids, so a reviewer can cite the exact rule and the exact line.

4. **Some rules directly conflict.** The research found 14 opposite-polarity conflict
   pairs. sloplint keeps both records, logs each pair in `CONFLICTS.md`, and resolves the
   clash by a fixed order: the task wins, then the user's design system, then the kit.

5. **Detectors only catch what a machine can prove.** Ten floor bans cover what is
   checkable in text: classes, copy terms, raw hex, `any`, `console.log`, empty catches.
   Everything else stays as judgment in aspect references. The deterministic detector
   runs in one process with no network and no model call.

6. **Duplicate layers add cost without adding rules.** Mature kits such as hallmark,
   impeccable, and miqdadbadjuber/anti-slop cover the same layer as sloplint. The registry
   records them as duplicate-layer so an agent loads one, not all.

## The re-read tax equation

A kit costs attention every turn it stays loaded. Model the cost as:

```
R = B * T * (1 + C) + D
```

Where:
- `R` = re-read cost in token work across a task.
- `B` = bytes the agent must reload per turn (router plus references used).
- `T` = turns from first load to the last UI edit.
- `C` = conflict or duplicate ratio: overlapping rules divided by total loaded rules.
- `D` = detector cost in one process (fixed, small).

The equation is a model, not a measurement. It shows the design choices:
- Keep the router small so `B` stays small on turns that do not need a reference.
- Load an aspect reference only for the aspect in progress, so `B` drops per turn.
- Merge duplicates so `C` is near zero and `B` does not double.
- Move mechanical bans into `scripts/detect.mjs`, so `D` replaces attention on those rules.

## What follows from this
- Router about 30 lines, role skills 30-50 lines, references 50-80 lines.
- Rule ids in every reference so findings trace to `rules.merged.jsonl`.
- A detector with `--diff` checks so scope and evidence stay cheap.
- Conflicts logged, never silently merged.
