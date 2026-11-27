---
name: founder-sprite
description: Use the frozen 8-bit startup founder character (the only pixel-art element) from assets/character/founder.json. Use when placing, posing or animating the character in any scene.
---
# Founder sprite (FROZEN - do not redesign)

The character design is approved and final. Never redraw, recolor or restyle him. Reuse the same sprite in every video.

## Look
48 x 64 pixel grid. Short dark hair (no fringe, slight gray at temples), no glasses, dark brown jacket, white shirt, blue jeans, orange sneakers. His colors intentionally extend beyond the brand palette; do not change them.

## Files
- `assets/character/founder.json`: `{ grid:[48,64], palette:{char:hex|null}, frames:{name:[64 strings of 48 chars]} }`. `.` is transparent; every other character is a key into `palette`.
- `assets/character/founder-sheet.png`: visual reference of all frames.
- `assets/character/gen_founder48.py`: generator. To add a pose, edit it and run `python3 gen_founder48.py` inside `assets/character/` (needs Pillow). It rewrites founder.json and the sheet.

## Frames
idle_0, idle_1, talk_0, talk_1, walk_0, walk_1, walk_2, walk_3, point_0, think_0, shrug_0, celebrate_0, celebrate_1, hold_laptop_0

## Rendering rules
- Draw each pixel as an integer-scaled square (6x to 10x; 8x = 384x512 px at 1080p). Use a canvas with `imageSmoothingEnabled = false` or SVG rects with `shape-rendering: crispEdges`. Never use fractional scaling or blur.
- The character keeps his dark outline; place him directly on the white background, optionally with a thin gray ground line.

## Animation
- Step sprite frames at 6-8 fps while everything else animates smoothly at 30 fps.
- idle: alternate idle_0 / idle_1 about every 0.5s.
- talk: alternate talk_0 / talk_1 about every 0.15s while narration is active in the scene; return to idle in pauses.
- walk: cycle walk_0, walk_1, walk_2, walk_3 while translating across the screen. Flip horizontally to face left.
- point_0, think_0, shrug_0, hold_laptop_0: hold the pose for the beat; add a 1px bob if it stays more than 2s.
- celebrate: alternate celebrate_0 / celebrate_1 (jump) at about 3 fps for the takeaway.
- Position him beside the content (usually bottom-left or bottom-right). Never cover text or diagrams.
