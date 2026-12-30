# Domain template

Add a domain pack in four steps. v0.1 ships two domains: `design` and `code`.

## 1. Copy the template
```sh
cp -r domains/TEMPLATE domains/<your-domain>
```

## 2. Write the rules
- Put one rule record per line in `domains/<your-domain>/rules.jsonl`.
- Validate each record against `rules.schema.json`.
- Use a unique id prefix for your domain, for example `D_001`.
- Use only the enums in the schema: aspect, bucket, tier, polarity.
- Cite only rules that exist in your domain rules file from a reference.
- Do not invent a rule that you cannot trace to a licensed source.

## 3. Fill in the skill
- Replace every placeholder in `SKILL.md`.
- Set `for_roles` to the roles that load this domain.
- Keep `SKILL.md` between 30 and 50 lines.
- Keep each reference between 50 and 80 lines.
- Make every rule prescriptive: "Do X", never "if Y, consider X".

## 4. Register the domain
- Add the domain name to `domains/_manifest.json`.
- Add a reference file under `references/` if the domain needs one.
- Add provenance to `ATTRIBUTION.md`: repo, commit, license, last_verified.
- Log any polarity conflicts in `CONFLICTS.md` and `registry/conflicts.json`.
- Run the detector on the fixtures and report the real exit codes.

## Quality bar
- Flag repetition, not a motivated pattern.
- No hard ban on a pattern that is legitimate when motivated.
- No secrets, no fabricated sources, no unverified test claims.
- Every finding uses the format `file:line rule-id message`.
