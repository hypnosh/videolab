---
name: read-script
description: Parse the video script from inputs/script and align it to the recorded audio in inputs/audio to produce a timed scene plan (timeline.json). Use at the start of every video.
---
# Read script and sync to audio

## Script format (written by Claude)
```
# <Video title>
Source: <blog post title/url>
## Scene 1 - <name> (target 0:00-0:12)
VISUAL: <what to show: diagram type, character pose, motion>
NARRATION: <exact words Amit will say>
ON-SCREEN: "<short text shown>"   (optional)
```
Target length ~2:00 (about 260-300 spoken words).

## Steps
1. Read `inputs/script/<slug>.md`. Extract scenes, narration, visuals, on-screen text.
2. Get real audio timing: transcribe `inputs/audio/<slug>.*` with word-level timestamps (faster-whisper or openai-whisper, small/base model, local). Match transcript words to each scene NARRATION.
3. If Amit ad-libbed or changed wording, trust the audio, keep scene order, and note differences.
4. If transcription is unavailable, fall back to proportional timing by word count across the audio duration and say so.
5. Write `scenes/<slug>/timeline.json`: audio duration and, per scene: id, start, end, narration, visual brief, on-screen text, key words with timestamps (for orange emphasis).
6. Print a short table of scenes and durations. Flag scenes under 3s or over 25s.
