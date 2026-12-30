# sloplint

Anti-slop kit for UI and code. Removes the recurring AI tells from screens, copy, and
diffs, and keeps the loaded context small.

## What it is
- A router skill (`skills/sloplint/SKILL.md`) with 10 floor bans and a 5-step process.
- Five role skills: designer, coder, reviewer, fast, explorer.
- Seven aspect references: design, copy, states, a11y, code, review, evidence, plus one
  worked example.
- A deterministic detector: `scripts/detect.mjs` (Node ESM, no network, no LLM).
- Two commands: `/sloplint-check` and `/sloplint-review`.
- 238 merged rules, each with a stable id, provenance, commit, and license.

## Layout
```
kit/
  skills/        sloplint router + 5 role skills
  references/    design, copy, states, a11y, code, review, evidence, example
  scripts/       detect.mjs
  commands/      sloplint-check, sloplint-review
  domains/       _manifest.json + TEMPLATE
  registry/      conflicts.json + README
  docs/          HARNESS, INSTALL, WHY, ANTISCOPE
  tests/         fixtures: slop and clean (HTML, TS)
  README.md
  LICENSE
  ATTRIBUTION.md
  CONFLICTS.md
```

## Quick start
```sh
node kit/scripts/detect.mjs kit/tests/fixtures/clean.html   # exit 0
node kit/scripts/detect.mjs kit/tests/fixtures/slop.html    # exit 1
node kit/scripts/detect.mjs <path> --json
node kit/scripts/detect.mjs --diff <ref>
```

Finding format: `file:line rule-id message`. Exit 1 on findings, 0 when clean, 2 on a
usage or git error.

## Skills
| Skill | for_roles | Loads |
|-------|-----------|-------|
| `sloplint` | main, default | router + floor bans |
| `sloplint-designer` | design | design, copy, states, a11y |
| `sloplint-coder` | coder, build | code, review, evidence |
| `sloplint-reviewer` | review | review, evidence |
| `sloplint-fast` | fast | floor bans only |
| `sloplint-explorer` | explore | search-first protocol |

## Detector rules
Static: default indigo/violet, `rounded-2xl`, `shadow-lg`, `shadow-xl`, `animate-pulse`,
`animate-bounce`, `bg-gradient-to-r`, `backdrop-blur`, Inter/Roboto/Poppins as default
face, copy buzzwords, raw hex outside tokens, arbitrary spacing, `outline: none` without
replacement, missing `focus-visible`, `any` in TS, `console.log` outside tests, empty
`catch`, `.catch(() => {})`.

Diff mode (`--diff <ref>`): test file without a source change, file outside scope, new
file with no caller, added LOC over 2x expected, new dependency, comment density over 25%.

A motivated pattern gets a waiver: add `sloplint-ignore` (or `sloplint-ignore rule-id`)
on the line or the line above.

## Install
See `docs/INSTALL.md`. Use ONE harness directory (`docs/HARNESS.md`).

## Docs
- `docs/WHY.md`: six findings and the re-read tax equation.
- `docs/ANTISCOPE.md`: what v0.1 does not do.
- `docs/HARNESS.md`: supported harnesses.
- `ATTRIBUTION.md`: source repos, commits, licenses.
- `CONFLICTS.md`: conflict log and registry summary.

## License
MIT. See `LICENSE`. Rule provenance is in `ATTRIBUTION.md`.
