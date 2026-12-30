# Attribution

Rules in `rules.merged.jsonl` derive from 12 licensed repositories. Each source was
cloned read-only with `--depth 1`; commit SHA and license were verified on 2026-12-29.
Licenses were checked with the GitHub LICENSE API, never inferred from README text.

Rule records carry `source`, `sources`, `source_ref`, `source_refs`, `license`,
`commit`, and `last_verified` fields for per-rule traceability.

## Licensed sources (12)

| Source | URL | Commit SHA | License | Stars | Last commit (UTC) |
|--------|-----|------------|---------|------:|-------------------|
| muris11/anti-ai-slop | https://github.com/muris11/anti-ai-slop | `5768372bf3272c7d59c354cec3a16f5c39d036bc` | MIT | 14 | 2026-09-30T14:58:18+07:00 |
| miqdadbadjuber/anti-slop | https://github.com/miqdadbadjuber/anti-slop | `52d3fb00f8a7b66d34e0fdafd381920914e59c41` | MIT | 12,064 | 2026-12-28T08:49:01+07:00 |
| hankimis/ai-design-tells | https://github.com/hankimis/ai-design-tells | `e14e9c1bb6ad8fb428d86b5decbb901f1bf87797` | MIT | 2 | 2026-06-03T01:34:02+09:00 |
| airtaxi/frontend-slop-guard | https://github.com/airtaxi/frontend-slop-guard | `7bbcd0a6402e063d0aaf18a496a871c23aa28cdd` | MIT | 2 | 2026-10-19T21:07:48+09:00 |
| bintangazhar/unslop-ui | https://github.com/bintangazhar/unslop-ui | `dbe7880bed08fda576500b4cfaad08698f34774f` | MIT | 0 | 2026-12-25T17:35:28+07:00 |
| dmmulroy/anti-slop | https://github.com/dmmulroy/anti-slop | `63dbb09f73438e550a6991dc6d778f979ffbf183` | MIT | 6,852 | 2026-11-20T08:21:42-05:00 |
| Nutlope/hallmark | https://github.com/Nutlope/hallmark | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT | 73,653 | 2026-11-11T11:56:04Z |
| hardikpandya/stop-slop | https://github.com/hardikpandya/stop-slop | `8da1f030185bdfe8471220585162991eaeb970e9` | MIT | 19,887 | 2026-03-18T00:20:36+05:30 |
| saurabhdaware/check-fix-accessibility | https://github.com/saurabhdaware/check-fix-accessibility | `ad09d33c6cc83cf6eea931686ad7ac8636f816f8` | MIT | 0 | 2026-03-01T16:14:44Z |
| pbakaus/impeccable | https://github.com/pbakaus/impeccable | `98b3a9d307d5e2477bac5fba66b557c8728bf3ad` | Apache-2.0 | 132,974 | 2026-12-29T23:03:04+08:00 |
| garrytan/gstack | https://github.com/garrytan/gstack | `0cd790c05f5d86b836857ddab3f9f20052fcf32e` | MIT | 146,406 | 2026-12-29T20:44:54Z |
| addyosmani/agent-skills | https://github.com/addyosmani/agent-skills | `702dac3bb2282d8c88c003acb15070e21331cd08` | MIT | 127,424 | 2026-12-22T14:03:08-08:00 |

All licenses are permissive (MIT or Apache-2.0). Apache-2.0 source: pbakaus/impeccable.

## Skipped sources (2)

Cloned for license verification only. The GitHub LICENSE API returned `null`, so no
rules, text, or code from these repositories appear in the kit.

| Source | URL | Commit SHA | License | Reason |
|--------|-----|------------|---------|--------|
| carllosnc/anti-slop-design | https://github.com/carllosnc/anti-slop-design | `bf7ea01b4fda66deba3ecf26163b13a1c6dbe4c8` | null | No LICENSE file; API 404/null |
| anthropics/skills | https://github.com/anthropics/skills | `719bc4d770751e89b8937629f83a2f87bcdef070` | null | No LICENSE file; only THIRD_PARTY_NOTICES.md |

## Merge summary
- Raw rules: 363. Merged rules: 238. Reduction: 34.4%.
- Multi-source clusters: 73. Conflict pairs logged: 14.
- Sources: 12 licensed, 2 skipped. Verification date: 2026-12-29.
- Per-source details are retained in the research notes (`SOURCES.md`, `SKIPPED.md`).
