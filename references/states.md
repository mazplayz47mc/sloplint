# States reference

Rule ids in brackets trace to `rules.merged.jsonl` (238 merged rules).

## Microstates
- Design all six microstates for every interactive element: default, hover, focus, active, disabled, loading (M_019).
- Give every interactive element a real behavior; no placebo controls (M_080, M_112, M_137).
- No export button that only shows a toast; no search box that does not filter (M_137).
- Keep secondary actions (menus, toggles, checkboxes) as separate controls with their own hit areas (M_064).
- Make the whole row or card the primary target in lists and tables (M_063).
- Do not rely on a small "View" or "Edit" icon button as the only way into a row (M_063).
- Do not attach click handlers to plain divs (M_063).
- Keep the whole row keyboard-operable with hover and focus states (M_064).
- Keep disabled controls readable and visibly non-interactive.
- Show loading state on the control that started the work, not only on the page.

## Data views
- Give every data view an empty state, a loading state, and an error state (M_081).
- Treat no-data-yet as different from no-results:
  - No data yet: explain how to add the first item.
  - No results: explain which filter or query removed matches and how to reset it.
  - Error: name what failed and the next action.
- Name the cause and the next action in empty, loading, and error states; never just "No data" (M_119).
- Keep success and error states specific; state the consequence and the way back.
- Add a status badge only when the value actually changes (M_032).
- Delete a badge that is always true; show the other state only when it occurs (M_032).
- Keep badge tones few and consistent; never use color alone for meaning (M_061).
- Never repeat the same status text three or more times in one card (M_033).

## Layout stability
- Never let content jump when data loads, images appear, or text wraps (M_062).
- Reserve space with fixed dimensions, aspect ratios, or stable grid tracks (M_062).
- Use tabular figures for changing numbers (M_062).
- Make skeletons occupy the same footprint as the content they replace (M_062).
- Use one coherent skeleton system across the product (M_066).
- Do not mix shimmer, pulse, and spinners for the same kind of wait (M_066).
- Mirror the layout a skeleton replaces; reuse the existing skeleton primitive (M_066).

## Forms
- Validate inline at field level and keep errors recoverable (M_120).
- Show a success confirmation after submit (M_120).
- Put errors next to the field, say what went wrong, and say what to do (M_060).
- Keep the mobile keyboard from covering the focused input (M_132).
- Show loading on submit and keep the entered values intact on error.

## Overlays
- Never open a modal on top of another modal (M_059).
- Use inline expansion, one modal that swaps content, a separate route, or a drawer instead (M_059).
- Give each dialog one job, one clear title, and an obvious escape (M_059).
- Return focus to the trigger when a dialog closes.

## Motion and resilience
- Animate only with a written UX purpose; no template animation on every element (M_100).
- Keep the UI working in every state, theme, breakpoint, and keyboard-only use (M_114).
- Ship content visible when scripts are off (M_067).
- Keep text resizable to 200% without clipping (M_132).
- Verify real states before delivery: loading, empty, error, long content, narrow viewport, keyboard, focus, contrast (M_071).
