---
name: build-scenes
description: Build the animated video as a single deterministic HTML/SVG/JS page from timeline.json, using the brand style and founder sprite. Use after read-script and before rendering.
---
# Build scenes

## Output
`scenes/<slug>/index.html` (+ `style.css`, `main.js`, assets). Self-contained, 1920x1080 stage, white background.

## Requirements
1. **Deterministic timeline**: expose `window.seek(t)` that sets every animation to its exact state at `t` seconds, plus `window.DURATION`. No reliance on real-time playback, `Date.now()` or unseeded randomness. (GSAP or similar is fine if driven by `seek`.)
2. One block per scene, matching timeline.json times. Overlap transitions by ~0.3s.
3. For each scene design a visual that explains that scene idea (framework diagram, comparison, flow, bar chart of numbers given in the script). Follow the VISUAL brief; improve it only if it clearly reads better.
4. Emphasise key words in orange as they are spoken, using word timestamps.
5. Add the founder via `founder-sprite`, pose matched to the scene (point at a diagram, think during a question, celebrate at the takeaway).
6. Opening: title card with the video title (about 2s). Closing: one-line takeaway plus channel name placeholder `[CHANNEL NAME]`.
7. Follow `brand-style` strictly.
8. Open the page in a browser, step through `seek()` at each scene start/middle/end, and fix overlaps, text overflow and clipping before moving on.
