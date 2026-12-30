---
name: sloplint-domain-template
description: Template for adding a sloplint domain pack. Copy this folder to domains/<your-domain>/ and replace the placeholders.
metadata:
  for_roles: [design, coder, build]
---
# sloplint domain: <domain>

Kit root: the sibling `sloplint/` skill folder (`../sloplint/`) or `skills/sloplint/` in the source repo.

## When to load this domain
- Load this domain when the task touches <surface or problem area>.
- Do not load it for unrelated tasks; keep context small.

## What good looks like
- <One prescriptive sentence per rule. Start with "Do X." or "Never X.">
- <Each bullet ends with its rule id, for example (D_001).>

## Deterministic checks
- List every finding that `scripts/detect.mjs` can prove.
- Keep one `file:line rule-id message` line per finding.

## Judgment checks
- List findings that need a reader or a screenshot.
- Mark each one as breaks-function, hurts-trust, or matter-of-taste.

## Evidence
- State the command that proves each check.
- Never claim a domain check passed without running it.

## Source
- Record the rule provenance in `ATTRIBUTION.md`.
- Every rule text needs a source, commit, license, and last_verified date.
