# Install

Install the kit into ONE official harness directory. See `HARNESS.md` for the list.

## Requirements
- Node.js 18 or later for `scripts/detect.mjs`.
- The `kit/` folder from this repository.

## Choose one directory
Replace `<dir>` with one of:
- `.claude/skills` (Claude Code)
- `.opencode/skills` (OpenCode)
- `.agents/skills` (Codex)
- `.cursor/skills` (Cursor)

## Copy the kit
Run from the repository root:
```sh
DIR=.claude/skills

mkdir -p "$DIR/sloplint"
cp kit/skills/sloplint/SKILL.md "$DIR/sloplint/SKILL.md"
cp -r kit/references kit/scripts kit/commands "$DIR/sloplint/"
cp -r kit/skills/sloplint-designer "$DIR/"
cp -r kit/skills/sloplint-coder "$DIR/"
cp -r kit/skills/sloplint-reviewer "$DIR/"
cp -r kit/skills/sloplint-fast "$DIR/"
cp -r kit/skills/sloplint-explorer "$DIR/"
```

## Verify the install
```sh
ls "$DIR/sloplint/SKILL.md" "$DIR/sloplint/scripts/detect.mjs"
node "$DIR/sloplint/scripts/detect.mjs" kit/tests/fixtures/clean.html
# expect exit 0
node "$DIR/sloplint/scripts/detect.mjs" kit/tests/fixtures/slop.html
# expect exit 1
```

## Upgrade
1. Delete the old `sloplint*` folders in `<dir>`.
2. Repeat the copy steps.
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
