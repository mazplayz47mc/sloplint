# Design reference

Rule ids in brackets trace to `rules.merged.jsonl` (238 merged rules).

## Direction first
- Set the direction before writing implementation code; get the visual-direction pick first (M_225).
- Label an undirected draft as a draft (M_088).
- The brief wins: honor pinned aesthetics, eras, fonts, and palettes (M_227).
- Follow the user's explicit design system or brand guide (M_038).
- Inspect and match existing tokens, primitives, type scale, spacing, colors, and interaction patterns (M_053).
- Name the UI job and use its proven pattern instead of inventing a layout for a standard task (M_054).
- Refinement preserves incumbent identity and scope; a redesign replaces the look (M_228).
- Write one reason for each major design decision (M_110, M_111).
- Set the three dials explicitly: energy, rhythm, motion (M_116).
- Treat design as a functional tool, not a landing page (M_052).
- Avoid the AI aesthetic: no purple-everything, excessive gradients, rounded-everything, stock card grids, shadow-heavy design (M_236).

## Tokens
- Declare every color and font as a token at `:root` or a theme block; use no literal value past the token block (M_189).
- Define semantic custom properties such as `--color-action` and `--color-danger`; do not scatter raw ramp utilities (M_002).
- Use a consistent spacing scale; never invent off-scale values like 13px or 2.3rem (M_237).
- Use a 4-6 step modular type scale (M_005).
- Explain each color's role in one sentence; remove any color without a role (M_031).

## Typography
- Do not default to Inter, Roboto, or the system stack as display face; pick a distinctive display face plus a readable body face (M_004).
- Do not set the hero in an oversized italic serif unless the surface is genuinely editorial (M_037).
- Never put an italic word inside a roman heading (M_191).
- Never use an eyebrow label or tracked capitals/small caps; labels use body face, one step smaller, untracked (M_046).
- Set a 12px floor for real labels and 13-14px body; build hierarchy with weight and color, not shrinking (M_007).
- Apply negative optical tracking to large display headings (M_006).

## Color
- Do not default to an indigo or violet palette; derive a ramp from the brand hue in a perceptual space (M_001).
- Limit the palette to 2-3 core colors plus one accent (M_108).
- Default to neutral surfaces and text with one accent for primary action and selection (M_068).
- Follow the 70-30-10 rule: 70% neutral, 30% secondary, 10% accent (M_030).
- Limit status colors to one or two families; lean on weight and a single dot (M_003).
- Use a gradient at most once per screen on one focal point (M_029).
- Do not use color or gradients as a default without a stated purpose (M_090).

## Layout
- Let content dictate structure; do not use the hero, three feature cards, CTA template (M_008).
- Vary section shape, asymmetry, and emphasis; avoid AI template layouts (M_102, M_113).
- Do not center every block; use a grid and left-align long-form text (M_009).
- Vary padding and gaps by grouping and importance (M_012).
- Modulate section vertical padding; give the hero and key moments more air (M_013).
- Align every element to a grid or flex baseline; put icons in fixed-size boxes (M_036).
- Number sections only when the sequence is information the reader needs (M_047).
- Keep backgrounds plain; no decorative grid, blueprint, or dot patterns (M_048, M_093).
- Make mobile layout perfect, not an afterthought (M_074).
- Make the hero headline, one sentence, and primary action visible at 1280x800 (M_194).
- Cap and center the container; let gutters grow at 1920 while measure and grids stay fixed (M_196).
- Set `overflow-x: clip` on `html` and `body`; never use `hidden` or `100vw` (M_192).
- Image-bearing grid tracks use `minmax(0,1fr)`; display heads carry `overflow-wrap: break-word` and `min-width: 0` (M_193).
- Use real navigation that reflects real information architecture; no links to places that do not exist (M_078, M_122).

## Components
- Never nest a card inside a card (M_017).
- Do not apply a diffuse drop shadow to every card; use contained shadows, layering, or hairlines (M_014).
- Use shadows selectively as elevation markers, not on every component (M_097).
- Choose one design language; restrict glass to overlapping surfaces and at most 1-2 elements (M_015, M_096).
- Never put a colored border thicker than 1px on one side of a card (M_034).
- Use background tone, borders, icons, or heading typography for emphasis, not an accent bar (M_035).
- Do not stack an icon tile above every heading (M_043).
- Vary feature sections: no grid of identical icon-heading-text cards (M_044, M_099).
- No capsule, pill, or chip badge anywhere; no eyebrow pill above the H1 (M_010, M_095, M_136).
- Do not use colored glows, zero-offset colored shadows, or radial halos behind sections (M_045, M_098).
- Give shadows a vertical offset and soft neutral blur (M_045).

## Icons, motion, themes
- No sparkles glyph anywhere in the UI (M_024).
- No emoji as iconography in headings and feature cards (M_011).
- Use a relevant icon set; no generic AI icons chosen for library look (M_091).
- Do not build pictorial scenes from primitive SVG shapes; use real artwork or a marked slot (M_050).
- Animate only changes the user needs to notice; no bounce, elastic, marquee, or fake cursor (M_018).
- Never use `transition: all`; never animate width, height, top, or left (M_190).
- Define a small motion system with curves and durations, about 150ms hover and 300ms state change (M_020).
- Make every shipped theme work in both light and dark modes (M_085).
- Choose the theme from brand identity; ship a working toggle when no fixed theme is required (M_107).
