---
name: render-video
description: Render scenes/<slug>/index.html plus the recorded audio into an MP4 using headless Chromium frame capture and ffmpeg. Use for preview and final renders.
---
# Render video

## Steps
1. Check `ffmpeg -version` and Playwright (Node or Python) with Chromium. Install if missing and report it.
2. Load `scenes/<slug>/index.html` headless. For each frame i in 0..DURATION*fps: call `window.seek(i/fps)`, wait for fonts and paint, screenshot to a temp frames folder (e.g. `output/.frames/`).
3. Encode and mux the original audio:
   `ffmpeg -framerate 30 -i frames/%06d.png -i inputs/audio/<slug>.<ext> -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -shortest output/<slug>.mp4`
4. **Preview first**: 960x540, 15 fps, crf 28, saved as `output/<slug>-preview.mp4`. Stop and ask for approval.
5. **Final**: 1920x1080, 30 fps. Verify duration matches the audio within 0.1s and spot-check sync at start, middle and end.
6. Delete the temp frames after a successful render. Report file path, duration and size.
7. On request: burned-in captions, a 9:16 version for Shorts, a 1280x720 thumbnail in brand style.
