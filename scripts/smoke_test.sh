#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

export PATH="$ROOT_DIR/bin:$PATH"
export npm_config_cache="$ROOT_DIR/.cache/npm"
export PIP_CACHE_DIR="$ROOT_DIR/.cache/pip"
export HF_HOME="$ROOT_DIR/.cache/huggingface"
export XDG_CACHE_HOME="$ROOT_DIR/.cache/xdg"
export TMPDIR="$ROOT_DIR/.cache/tmp"

mkdir -p tests/fixtures public/_smoke-test output models/whisper .cache/tmp

echo "==> 1. Verifying local FFmpeg & FFprobe"
which ffmpeg ffprobe
./bin/ffmpeg -version | head -n 2
./bin/ffprobe -version | head -n 2

FIXTURE_WAV="$ROOT_DIR/tests/fixtures/jfk.wav"
CLIP_WAV="$ROOT_DIR/public/_smoke-test/jfk-3s.wav"

if [ ! -f "$FIXTURE_WAV" ]; then
  echo "==> Downloading public-domain JFK sample into tests/fixtures/jfk.wav"
  curl -fsSL "https://github.com/ggml-org/whisper.cpp/raw/master/samples/jfk.wav" -o "$FIXTURE_WAV"
fi

echo "==> Trimming 3.5s 16kHz mono clip with local FFmpeg"
./bin/ffmpeg -y -i "$FIXTURE_WAV" -t 3.5 -ar 16000 -ac 1 -c:a pcm_s16le "$CLIP_WAV" -loglevel error

echo "==> 2. Transcribing clip with local Whisper (faster-whisper tiny.en)"
./.venv/bin/python scripts/transcribe.py "$CLIP_WAV" --model tiny.en --out-dir public/_smoke-test

CAPTIONS_JSON="$ROOT_DIR/public/_smoke-test/jfk-3s.captions.json"
SRT_FILE="$ROOT_DIR/public/_smoke-test/jfk-3s.srt"
./.venv/bin/python - "$CAPTIONS_JSON" "$SRT_FILE" <<'PY'
import json, sys
from pathlib import Path

captions = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
srt = Path(sys.argv[2]).read_text(encoding="utf-8").strip()
assert len(captions) > 0, "Expected non-empty word-level captions"
assert len(srt) > 0, "Expected non-empty SRT output"
print(f"Verified {len(captions)} word captions: " + "".join(c["text"] for c in captions).strip())
PY

echo "==> 3. Rendering Remotion composition (SmokeTest -> output/_smoke-test.mp4)"
npx remotion render src/index.ts SmokeTest output/_smoke-test.mp4 --overwrite

echo "==> 4. Verifying rendered MP4 with local FFprobe"
./bin/ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height,r_frame_rate -of json output/_smoke-test.mp4 > "$ROOT_DIR/.cache/tmp/probe.json"
./.venv/bin/python - "$ROOT_DIR/.cache/tmp/probe.json" <<'PY'
import json, sys
from pathlib import Path

info = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
streams = {s["codec_type"]: s for s in info["streams"]}
assert "video" in streams and "audio" in streams, f"Missing streams: {streams.keys()}"
v = streams["video"]
a = streams["audio"]
assert v["codec_name"] == "h264", f"Unexpected video codec: {v['codec_name']}"
assert v["width"] == 1920 and v["height"] == 1080, f"Unexpected dimensions: {v['width']}x{v['height']}"
assert a["codec_name"] == "aac", f"Unexpected audio codec: {a['codec_name']}"
dur = float(info["format"]["duration"])
assert dur > 2.5, f"Unexpected short duration: {dur}"
print(f"OK: output/_smoke-test.mp4 ({v['width']}x{v['height']}, {v['codec_name']}+{a['codec_name']}, {dur:.2f}s, {info['format']['size']} bytes)")
PY
