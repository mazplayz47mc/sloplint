# Code reference

Rule ids in brackets trace to `rules.merged.jsonl` (238 merged rules).

## Read before write
- Restate the task, declare what is out of scope, then act (M_224).
- Read the file and find its caller before you edit it.
- Make the smallest diff. No unrequested tests, docs, or refactors.
- Inspect existing patterns and tokens before adding new ones (M_053).
- Treat the user's explicit conventions and brief as the winner (M_038, M_227).
- Keep intermediate or debug files out of the target; use a scratch folder (M_158).
- Keep comments that explain business logic, architecture, security, workarounds, edge cases, and licensing (M_129).

## Types and errors
- Never use `any` in TypeScript; annotate with a real type or a precise interface.
- Do not take object-typed parameters where a precise type is possible (M_169).
- Do not use `unknown` for function parameters or return types (M_174, M_175).
- Do not alias a type to `unknown` (M_176).
- Do not widen a known literal to a broader type, then assert it back (M_167, M_178).
- Do not use chained type assertions (M_165).
- Require a safety comment for every type assertion (M_180).
- Do not use runtime `typeof` checks for typing (M_172).
- Do not conditionally spread an empty object (M_166).
- Do not use `Reflect.apply` or `Reflect.get` (M_170, M_171).
- Keep lines `catch` blocks non-empty; name the failure and handle or rethrow.
- Never swallow a rejection with `.catch(() => {})`.
- Prefer typed error results over thrown strings; use the repository's error model.
- With Effect, use the Effect error model, not manual tags or comparisons (M_181, M_182, M_183).
- Do not import Effect service constructors directly; use `Effect.match` over manual branching (M_184, M_185).

## Validation and security
- Validate input at the boundary and return a typed, actionable error.
- Do not put error text next to nothing; attach the message to the field and say what to do (M_060, M_120).
- Never dump full environment variables or process arguments (M_230).
- Check individual environment values only (M_230).
- Keep secrets out of source, logs, and test fixtures.
- Do not add UI features by patching source or CSS with external scripts (M_084).

## Performance
- Give every img, video, and iframe `width`/`height` or an aspect ratio (M_138).
- Reserve space for late content so layout never shifts (M_062, M_135).
- Never put a render-blocking third-party script in `<head>` (M_139).
- Set the hero image to high fetch priority; size all media (M_135).
- Do not add unmeasured performance claims (M_135).
- Keep the shortest DOM tree and semantic HTML (M_055, M_160).
- Use `minmax(0,1fr)` for image-bearing grid tracks (M_193).

## Structure and style
- Do not chain array `.filter().map()`; use one `flatMap` or `reduce` with reviewed semantics (M_163).
- Do not copy the reduce accumulator; mutate a fresh local accumulator (M_164).
- Do not use unsafe dictionary types (M_177).
- Do not encode shape or type in symbol names (M_173).
- Prefer composition over configuration; keep components focused on one thing (M_233).
- Colocate implementation, tests, stories, hooks, and types (M_232).
- Separate data fetching from presentation (M_234).
- Choose the simplest working state approach; avoid prop drilling deeper than 3 levels (M_235).
- Keep readable spacing in code (M_179).
- Never suppress lint rules, weaken severity, or add unsafe casts to pass a check (M_186).
- Do not broadly ignore dot-directories; add specific tooling dirs only (M_188).

## Comments and tests
- No decorative emoji, separator banners, ALL CAPS, or box-drawn headers (M_123, M_124).
- No comments restating the obvious line, signature, or declaration (M_125, M_128).
- No step-by-step workflow narration comments (M_126).
- No empty labels, vague TODOs, or end markers (M_127).
- Keep comments that carry non-obvious decisions (M_129).
- Do not mock modules in tests (M_168).
- Do not silence tests or checks (M_186).
- Run the smallest check that covers the change, then report real output.
