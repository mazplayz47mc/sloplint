# Install

Install the kit into ONE official harness directory. See `HARNESS.md` for the list.

## Requirements
- Node.js 18 or later for `scripts/detect.mjs`.
- The `skills/` folder from this repository.

## Install with the skills CLI (recommended)
```sh
npx skills add mazplayz47mc/sloplint -a opencode
```
The skills CLI writes all six skills into `.agents/skills/`. OpenCode, Codex and
most harnesses read that folder. Use another `-a <agent>` value for a different
harness, for example `-a claude-code` writes to `.claude/skills/`.

`.opencode/skills/` is OpenCode's native path; `.agents/skills/` is the shared
compatibility path that the skills CLI writes to. Do not use both at once.

Known OpenCode issue: global `~/.agents/skills` skills may need an OpenCode reload to
appear; project-level is unaffected.

## Choose one directory (manual copy)
Replace `<dir>` with one of:
- `.claude/skills` (Claude Code)
- `.agents/skills` (OpenCode shared path and Codex — what the skills CLI uses)
- `.opencode/skills` (OpenCode native path)
- `.cursor/skills` (Cursor)

## Copy the kit
Run from the repository root:
```sh
DIR=.agents/skills          # or .claude/skills etc — ONE only
cp -r skills/sloplint "$DIR/"
cp -r skills/sloplint-designer skills/sloplint-coder skills/sloplint-reviewer skills/sloplint-fast skills/sloplint-explorer "$DIR/"
```

## Verify the install
```sh
node "$DIR/sloplint/scripts/detect.mjs" tests/fixtures/clean.html   # exit 0
node "$DIR/sloplint/scripts/detect.mjs" tests/fixtures/slop.html    # exit 1
```

## Upgrade
1. Delete the old `sloplint*` folders in `<dir>`.
2. Repeat the copy steps, or run the skills CLI command again.
3. Re-run the two fixture checks above.

## Do not
- Do not install into two harness directories at once; use ONE location only.
- Do not copy the kit into a framework app bundle.
- Do not install Cline or Aider packs; they are documented only (see `HARNESS.md`).

## Use
- The router skill `sloplint` picks the role skills by task.
- Role skills: `sloplint-designer`, `sloplint-coder`, `sloplint-reviewer`,
  `sloplint-fast`, `sloplint-explorer`.
- Commands: `/sloplint-check` and `/sloplint-review` when your harness supports commands.
