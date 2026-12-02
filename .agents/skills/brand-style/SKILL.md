---
name: brand-style
description: Brand rules for all visuals in this channel - Helvetica and Garamond typography, white/black/gray/orange palette, layout and motion style. Use whenever creating text, diagrams, titles, captions or any visual.
---
# Brand style

## Palette (replace hex values if Amit supplies exact ones)
| Role | Hex |
|---|---|
| White (background) | #f3efe7 |
| Black (text, strokes) | #111111 |
| Dark gray (secondary text) | #293746 |
| Mid gray (lines, boxes) | #718196 |
| Light gray (panels) | #F0F0F0 |
| Orange (single accent) | #e75608 |
| Midnight Blue | #07111b


Orange is an accent only: one highlight per scene (key word, key bar, arrow). No other colors.

## Typography
- **Helvetica** (bold/regular): titles, labels, numbers, diagram text, captions.
- **Source Serif 4**: narrative lines, quotes, subtitles, longer phrases.
- Font files, if present, are in `assets/fonts/`; load with @font-face.
- Fallbacks if files are missing: Helvetica -> "Helvetica Neue", Arial, "Liberation Sans", "Nimbus Sans"; "Source Serif 4" -> "EB Garamond", Garamond, Georgia. Tell Amit which fallback was used.
- Sizes at 1080p: title 96px, scene heading 64px, body 44px, captions 38px. Max ~12 words per on-screen text block.

## Layout and motion
- Lots of white space, left-aligned text, thin black or gray lines, flat shapes (no gradients, no shadows).
- Motion is smooth and short: fade/slide 300-500ms, ease-out. No bounce, spin or flashing.
- Diagrams in SVG/HTML: boxes, arrows, 2x2 matrices, bars, funnels, timelines. Choose the form that fits the argument.
- Optional captions: Helvetica, black on white, orange for the emphasised word.
- Section markers will: Helvetica, white on midnight blue, orange for lines.
