# Worked example: slop landing page to fixed

One page. One pass. Rule ids trace to `rules.merged.jsonl`.

## Before (slop)

```html
<link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet">
<section class="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-[13px]">
  <span class="rounded-full bg-purple-500 px-3 py-1">New</span> <!-- M_010, M_095 -->
  <h1 class="font-sans">Elevate your workflow</h1> <!-- M_021, M_105, M_004 -->
  <p>Seamlessly unlock the future of work.</p> <!-- M_105, M_021 -->
  <button style="outline:none" class="bg-indigo-600">Get Started</button> <!-- M_130, M_104 -->
  <div class="flex"><div class="animate-pulse">Trusted by 10,000 teams</div> <!-- M_049, M_029 -->
</section>
```

Findings: default indigo palette, gradient, shadow-xl, rounded-2xl, capsule badge, Inter display default, buzzword headline and copy, `outline:none` with no `:focus-visible`, generic CTA, pulsing invented proof.

## After (fixed)

```html
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600&display=swap" rel="stylesheet">
<style>
  :root { --bg: #fbfaf7; --ink: #1f2933; --muted: #52606d; --accent: #b45309; } /* M_189 */
  body { margin: 0; background: var(--bg); color: var(--ink);
         font-family: Georgia, "Times New Roman", serif; font-size: 16px; } /* M_004 */
  h1 { font-family: Sora, sans-serif; font-size: clamp(2rem, 6vw, 4rem);
       letter-spacing: -0.02em; margin: 0 0 12px; } /* M_006, M_005 */
  .cta { background: var(--accent); color: var(--bg); padding: 12px 20px;
         border: 0; border-radius: 8px; font-size: 16px; } /* M_237, M_108 */
  .cta:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; } /* M_016 */
</style>
<section class="hero">
  <h1>Track every invoice in one place</h1> <!-- M_021 -->
  <p>Import your bank feed, match payments, and see what is overdue today.</p> <!-- M_057, M_195 -->
  <button class="cta" type="button">Import bank feed</button> <!-- M_060, M_022 -->
</section>
```

What changed:
- Direction and tokens: one brand-neutral surface, one accent, tokens in `:root` (M_001, M_189, M_108, M_237).
- Type: Sora display face over a readable serif body, explicit scale and tracking (M_004, M_005, M_006).
- Color and surfaces: solid background, no gradient, no glow, no shadow (M_029, M_045).
- Components: no capsule badge; the claim moved into real copy (M_010, M_082).
- Copy: a specific claim, a concrete action label, no invented numbers (M_021, M_022, M_049, M_104, M_105).
- Focus: instant `:focus-visible` ring replaces the removed outline (M_016, M_130).
- States: loading, empty, and error panels ship beside the hero, with no layout jump (M_081, M_062, M_119).
- Mobile: single column, 16px fields, 44px targets (M_074, M_150, M_216).

## Verify

```sh
node scripts/detect.mjs page.html
# exit 0, no findings
```

The example is a compressed illustration. The full rule list lives in `design.md`, `copy.md`, `states.md`, and `a11y.md`.
