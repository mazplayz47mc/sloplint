# OVERLAP — external skills compared with sloplint

Date: 2026-12-30. Method: every row below was verified by reading the listed
`SKILL.md` or `README.md` from a read-only clone (`git clone --depth 1`), never
from a search snippet. Licenses were checked with the GitHub LICENSE API.
Repos were cloned under `~/work/sloplint/repos/` and `~/work/sloplint/repos2/`.

Layers: direction = what good looks like | filter = rule bans and detectors |
copy = prose de-slop | code = code slop | process = workflow | meta = skill
discovery | domain = one product domain.

Overlap: high = same layer and same job | med = partial | low/none = different job.

## Candidate table

| name | repo/URL | layer | overlap | evidence | verdict |
|------|----------|-------|---------|----------|---------|
| frontend-design | https://github.com/anthropics/skills | direction | high | `skills/frontend-design/SKILL.md:3` "Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one." | skip — no LICENSE file (API null; only THIRD_PARTY_NOTICES.md) |
| hallmark | https://github.com/Nutlope/hallmark | direction | high | `skills/hallmark/SKILL.md:3` "Design skill for websites and new pages that look designed, not generated." | conflict |
| impeccable | https://github.com/pbakaus/impeccable | direction | high | `plugin/skills/impeccable/SKILL.md:3` "Use to design, redesign, critique, audit, polish or animate a frontend"; README: "A slop detector. 63 deterministic rules" | conflict |
| unslop | https://github.com/heydamir/unslop | direction | high | `skills/unslop/SKILL.md:3` "Turns vibecoded, AI-looking UI into a designed interface with its own character." | conflict (CC-BY-4.0) |
| anti-slop | https://github.com/miqdadbadjuber/anti-slop | filter | high | `skills/antislop/SKILL.md:1-3` "Rules for AI Coding Agents. The core filter." | conflict |
| anti-ai-slop | https://github.com/muris11/anti-ai-slop | filter | high | `skills/antislop/SKILL.md:3` "Anti Slop: Rules for AI Coding Agents. The core filter." | conflict |
| frontend-slop-guard | https://github.com/airtaxi/frontend-slop-guard | filter | high | `SKILL.md:4` "Mandatory UI-quality rules to read before any frontend work." | conflict |
| unslop-ui | https://github.com/bintangazhar/unslop-ui | direction | high | `skills/unslop-ui/SKILL.md:3-8` "Design, build, refactor, and review user-facing interfaces that feel deliberate and human-made instead of generic 'AI slop.'" | conflict |
| anti-slop-index | https://github.com/Davmunrey/anti-slop-index | code | med | `README.md:12` "A free code reviewer for pull requests written with AI, measured in public." | compatible |
| unslop-ui | https://github.com/felipebasurto/unslop-ui | filter | high | `skills/unslop-ui/SKILL.md:3` "Strip the AI look from web pages, apps, dashboards and charts: filler UI copy, decoration..." | conflict |
| anti-slop-design | https://github.com/carllosnc/anti-slop-design | direction | high | `skills/anti-slop-design/SKILL.md:3` "Enforces anti-slop design guardrails... to avoid the clichéd AI-generated aesthetic" | skip — no LICENSE file (API null) |
| ai-design-tells | https://github.com/hankimis/ai-design-tells | filter | high | `README.md:2` "A measurable taxonomy of the AI-generated design look, and a harness to escape it." | conflict |
| agentic-awesome-skills | https://github.com/sickn33/agentic-awesome-skills | filter | high | `plugins/agentic-awesome-skills/skills/anti-slop-design/SKILL.md:3` "Cures vibe-coded software from AI frontend slop using curated token archetypes and 7-axis quality gating." (also vendors unslop-ui and anti-ui-slop) | conflict |
| skills (openclaw) | https://github.com/openclaw/skills | — | — | `gh api repos/openclaw/skills` returned 404 Not Found on 2026-12-30 | skip — repository not found |
| marketplace (slop-humanizer, slop-humanizer-ru, slopocop) | https://github.com/ForgePlan/marketplace | copy | high | `plugins/slopocop/skills/slop-humanizer/SKILL.md:3` "Remove AI slop from English text and write like a human." | skip — no license (API null) |
| de-slop | https://github.com/isatimur/de-slop | copy | high | `skills/de-slop/SKILL.md:3-8` "Use when prose reads like AI — to remove 'AI slop'..." | conflict |
| stop-slop | https://github.com/hardikpandya/stop-slop | copy | high | `SKILL.md:3` "Remove AI writing patterns from prose." | conflict |
| anti-ai-slop | https://github.com/llegomark/anti-ai-slop | copy | high | `skills/anti-ai-slop/SKILL.md:3-4` "Identifies and eliminates AI 'slop' writing tropes to produce authentic, direct prose." | conflict |
| cortex-research-suite (de-slop) | https://github.com/Techknowmadlabs/cortex-research-suite | copy | high | `skills/de-slop/SKILL.md:3-5` "Detect and flag AI-generated writing patterns in markdown and documentation." | skip — archived (API `archived=true`) |
| anti-slop | https://github.com/dmmulroy/anti-slop | code | high | `skills/install-anti-slop/SKILL.md:3` "Install, configure, update, or upgrade vendored anti-slop Oxlint plugins." | conflict |
| slopocop | https://github.com/LBognanni/slopocop | code | high | `SKILL.md:3` "Check TypeScript and JSX code for slop signals with the standalone slopocop CLI and fix actionable findings." | conflict |
| agent-skills (code-slop, test-slop) | https://github.com/AsyrafHussin/agent-skills | code | high | `skills/code-slop/SKILL.md:3` "Detect AI-generated code patterns ('slop') in PHP/Laravel and TypeScript/React source." | conflict |
| agent-skills (code-review, code-simplification) | https://github.com/addyosmani/agent-skills | process | med | `skills/frontend-ui-engineering/SKILL.md:3` "Builds production-quality, accessible, responsive user-facing UIs... rather than AI-generated." | compatible |
| skills | https://github.com/mattpocock/skills | process | none | `skills/productivity/grill-me/SKILL.md:3` "A relentless interview to sharpen a plan or design." | compatible |
| hyperframes | https://github.com/heygen-com/hyperframes | domain | none | `docs/skill.md:2` "Find answers in the HyperFrames documentation (HTML rendered to video)." | compatible |
| skills (find-skills) | https://github.com/vercel-labs/skills | meta | none | `skills/find-skills/SKILL.md:3` "Helps users discover and install agent skills." | compatible |
| antislop-combination | https://github.com/GlitchWorlds/antislop-combination | filter | high | `README.md:3` "One merged agent skill that unslops vibe-coded interfaces and builds dashboards that look designed, not generated." (merges miqdadbadjuber, unslopping-ui-ux, dashboard-design, no-slop-ui, impeccable) | conflict |
| unslopping-ui-ux | https://github.com/rey-molina/unslopping-ui-ux | filter | high | `SKILL.md:2` "Use when a web UI looks AI-generated, vibecoded, generic or cluttered... asked to unslop, clean up, polish, declutter or review the UI/UX" | conflict |
| dashboard-design-skill | https://github.com/abdiraimov-otabek/dashboard-design-skill | domain | med | `README.md:18` "Dashboard Design gives your coding agent the judgment of a senior product designer for data screens." | compatible |
| no-slop-ui | https://github.com/LeoStehlik/no-slop-ui | direction | high | `SKILL.md:3` "Frontend design and UI review for coding agents... Avoid generic AI slop while respecting the existing design system." | conflict |
| unslop-skill | https://github.com/0design/unslop-skill | filter | high | `skills/audit/SKILL.md:3` "Audit a project for 'slop'... with the bundled deterministic detector... and the UNSLOP rule canon read over MCP." | conflict (MIT code, CC-BY-4.0 rule text) |
| deslop | https://github.com/bojanstef/deslop | filter | high | `skills/deslop/SKILL.md:3` "Keep web and UI design from looking AI-made... ships a scanner that checks the rendered page." | conflict |
| unslop-design | https://github.com/marcosnovo/unslop-design | direction | high | `SKILL.md:3` "Review and redesign an app or website UI to strip out the 'slop'... with scripts that scan the code, measure the rendered page and score it from 0 to 100." | conflict |

## Found by search (not in the seed list)

`GlitchWorlds/antislop-combination`, `rey-molina/unslopping-ui-ux`,
`abdiraimov-otabek/dashboard-design-skill`, `LeoStehlik/no-slop-ui`,
`0design/unslop-skill`, `bojanstef/deslop`, and `marcosnovo/unslop-design` were
found with a GitHub and web search for "anti-slop skill SKILL.md" and are in the
table above. `openclaw/skills` was in the seed list but the repo does not exist.

## Registry mapping (one entry per repo)

- conflict → `registry/conflicts.json` `external` (22 repos)
- compatible → `registry/conflicts.json` `compatible` (6 repos)
- skip → not in the registry; listed in this file only (5 repos: anthropics/skills,
  carllosnc/anti-slop-design, ForgePlan/marketplace, Techknowmadlabs/cortex-research-suite,
  openclaw/skills)
