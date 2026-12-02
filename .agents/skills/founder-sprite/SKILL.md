---
name: founder-sprite
description: Use the frozen 8-bit startup founder character (the only pixel-art element) from assets/character/founder.json. Use when placing, posing or animating the character in any scene.
---
# Founder sprite (FROZEN - do not redesign)

The character design is approved and final. Never redraw, recolor or restyle him. Reuse the same sprite in every video.

## Look
50 x 83 pixel grid (`defaultScale: 6` = 300 x 498 px at 1080p, or pass `targetHeight={512}`). Short dark hair with slight gray at temples, no glasses, navy jacket, white shirt, khaki/tan pants, brown belt, white sneakers. His colors intentionally extend beyond the brand palette; do not change them.

## Files
- `assets/character/frames/`: source transparent PNGs named `<pose>_<index>.png` (0-indexed, feet anchored on the bottom row).
- `assets/character/poses.json`: animation config per pose (`fps`, `loop`, `pingPong`, `bobIfHeld`).
- `assets/character/import_sprite.py`: sprite compiler. Run `./.venv/bin/python assets/character/import_sprite.py` (needs Pillow in `.venv`) whenever `frames/` or `poses.json` changes. It rewrites `founder.json`, `founder-sheet.png`, and `founder-hero.png`.
- `assets/character/founder.json`: compiled sprite manifest (`grid`, `defaultScale`, `renderMode`, `poses`, and either `images` base64 PNGs or `palette` + `frames`).
- `assets/character/founder-sheet.png`: visual contact sheet of all 37 frames.
- `assets/character/gen_founder48.py`: legacy 48x64 procedural generator (kept for reference only).

## Poses & Frames (13 poses, 37 frames)
- `idle` (`idle_0`..`idle_3`): 2.5 fps loop
- `talk` (`talk_0`..`talk_3`): 6 fps loop while narration is active; return to `idle` in pauses
- `walk_left` (`walk_left_0`..`walk_left_3`): 7 fps loop while translating left
- `walk_right` (`walk_right_0`..`walk_right_3`): 7 fps loop while translating right
- `enter` (`enter_0`), `exit` (`exit_0`): single-frame entry/exit strides
- `gesture_right` (`gesture_right_0`..`gesture_right_2`): 4 fps one-shot then holds with 1px bob after 2s; use `flipX={true}` to gesture left at a diagram
- `gesture_both` (`gesture_both_0`..`gesture_both_2`): 4 fps one-shot then holds with 1px bob after 2s for open-hands emphasis/comparison
- `emphasize` (`emphasize_0`..`emphasize_2`): 3 fps one-shot (lapels -> raised finger -> open hands) then holds with 1px bob after 2s
- `think` (`think_0`..`think_2`): 1.5 fps ping-pong for questions/reflection
- `nod` (`nod_0`..`nod_2`): 4 fps ping-pong agreement
- `shake` (`shake_0`..`shake_2`): 4 fps ping-pong disagreement/contrast
- `bow` (`bow_0`): single-frame closing bow

## Rendering rules
- Always render at an integer pixel scale (`targetHeight={512}` or explicit integer `scale`, e.g. `6`). In `FounderSprite.tsx`, `"image"` mode uses `imageRendering: "pixelated"` on embedded native PNG data-URIs and `"grid"` mode uses SVG `shapeRendering="crispEdges"`. Never use fractional scaling or blur.
- The character keeps his dark outline; place him directly on the brand background, optionally with a thin gray ground line (`showGroundLine`).
- Position him beside the content (usually bottom-left or bottom-right). Never cover text or diagrams.
