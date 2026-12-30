# Antiscope: what v0.1 does not do

sloplint v0.1 stays small on purpose. The following are out of scope.

## Not covered in v0.1
- **Backend, database, docs, and marketing**: no schema review, migration checks, API
  contract checks, docs style, or campaign copy. v0.1 covers UI and front-end code only.
- **Per-framework detectors**: no React, Vue, Svelte, Next.js, Tailwind plugin, or
  native-app specific parser. `detect.mjs` is a text scanner with optional diff checks.
- **Lighthouse and runtime audits**: no performance score, Core Web Vitals, bundle size,
  or browser automation. Performance rules stay as code review guidance.
- **Localization**: no translation checks, no pseudo-localization, no word-budget per
  language. Only the direction attribute rule is carried from the merged set.
- **CI workflows**: no GitHub Action, pre-commit hook, or hosted check in v0.1. Run
  `node scripts/detect.mjs` yourself or wrap it in your own workflow.
- **Cline and Aider official support**: no skill folder or install path. They are
  documented only in `HARNESS.md`.
- **Other harnesses**: only Claude Code, OpenCode, Codex, and Cursor have official
  install locations in v0.1.
- **Rule authoring UI**: no editor, no web playground, no rule marketplace.
- **Model calls**: `detect.mjs` uses no network and no LLM. All judgment stays with the
  agent that loads the references.
- **Auto-fix**: the detector reports findings only. It never rewrites files.

## Near-term candidates (not promised)
- A single `--fix` pass for the floor bans.
- Per-framework detectors behind a flag.
- CI wrapper examples.
- Additional domains from `domains/TEMPLATE`.

## Still in scope
- The ten floor bans in the router skill.
- Seven aspect references: design, copy, states, a11y, code, review, evidence.
- Five role skills and two commands.
- The static and `--diff` detector, with JSON output.
- Fixtures, registry, conflicts, attribution, and install docs.
