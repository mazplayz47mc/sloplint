# Harness support

sloplint ships as plain Agent Skills folders. Install it in exactly ONE location per
machine or project. Two copies cause duplicate skills and extra context reads.

## Official locations

| Harness | Skills directory | Status |
|---------|------------------|--------|
| Claude Code | `.claude/skills/` | Official |
| OpenCode | `.opencode/skills/` (native) or `.agents/skills/` (shared) | Official |
| Codex | `.agents/skills/` | Official |
| Cursor | `.cursor/skills/` | Official |

`npx skills add mazplayz47mc/sloplint -a opencode` writes to `.agents/skills/`.
`.opencode/skills/` is OpenCode's native path; `.agents/skills/` is the shared
compatibility path that the skills CLI writes to.

Known OpenCode issue: global `~/.agents/skills` skills may need an OpenCode reload to
appear; project-level is unaffected.

Use the project-level directory shown above, or the user-level equivalent
(`~/.claude/skills/`, `~/.agents/skills/`, `~/.cursor/skills/`).
Pick one. Do not install to both a project and a user directory for the same harness.

## Documented only

These tools have no official Agent Skills directory in v0.1. Keep them as documented
notes only; do not install skill files for them until upstream support exists.

- **Cline**: documented only. No official skills directory.
- **Aider**: documented only. No official skills directory.

## One location only
- Choose one harness and one directory.
- Copy the kit once. Never mirror it into a second harness on the same machine.
- Remove old copies before you upgrade.
- Check for duplicates: `find . -path '*skills/sloplint*' -name SKILL.md`.

## Layout after install
```
<skills-dir>/
  sloplint/
    SKILL.md            router
    references/
    scripts/detect.mjs
    commands/
  sloplint-designer/SKILL.md
  sloplint-coder/SKILL.md
  sloplint-reviewer/SKILL.md
  sloplint-fast/SKILL.md
  sloplint-explorer/SKILL.md
```

See `INSTALL.md` for the copy commands.
