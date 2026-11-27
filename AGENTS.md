# Product & Startup Strategy YouTube Channel — Agent Rules

## What this project is
Faceless YouTube channel on **product management and startup strategy**, by Amit Sharma (fractional product operator, 18+ years in fintech/insurtech/wealthtech). Each video is ~2 minutes, built from one of his blog posts.

## Workflow (per video)
1. Inputs arrive in `inputs/`: `script/<slug>.md` (written by Claude), `audio/<slug>.wav|mp3|m4a` (Amit voice), optional `blog/<slug>.md`.
2. Use skills in order: `read-script` -> `build-scenes` -> `render-video`. Use `brand-style` and `founder-sprite` whenever you draw anything.
3. Write all work to `scenes/<slug>/` and the final video to `output/<slug>.mp4`.
4. Render a low-res preview first (`output/<slug>-preview.mp4`, 960x540). Stop and show it to me before the final 1080p render.

## Visual concept (non-negotiable)
- The ONLY pixel-art element is the **8-bit founder character**. Everything else is crisp, modern, vector/HTML: text, diagrams, charts, UI cards.
- Background is **plain white**. The character lives in a normal clean world, not an 8-bit world.
- Brand: Helvetica + Garamond; colors white, black, gray, orange. See `brand-style`.
- Aspect 16:9, 1920x1080, 30 fps.

## Content rules
- Narration is Amit recorded audio. Never alter, re-voice or trim it unless asked.
- Do not invent statistics, company facts or quotes. Only show numbers present in the script.
- Every video gets its own diagrams/layouts matched to its argument. Do not reuse one fixed template for every video (YouTube penalises repetitive, templated content).
- No stock footage, no AI voices, no copyrighted music. If music is wanted, ask first.

## Working style
- Keep source (HTML/JS/JSON) readable and re-runnable; no one-off hacks.
- Install only what you need (Node/Playwright, ffmpeg, a Whisper package) and say what you installed.
- If something is missing (font files, brand hex codes, audio), ask once, briefly, then continue with the documented default.
- Never edit or delete anything in `inputs/`.
