#!/usr/bin/env python3
"""Transcribe an audio file into .srt and Remotion-compatible .captions.json."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_MODELS_DIR = ROOT_DIR / "models" / "whisper"
DEFAULT_CACHE_DIR = ROOT_DIR / ".cache" / "huggingface"

# Keep Hugging Face downloads and cache strictly inside the project directory.
os.environ.setdefault("HF_HOME", str(DEFAULT_CACHE_DIR))
os.environ.setdefault("HUGGINGFACE_HUB_CACHE", str(DEFAULT_CACHE_DIR / "hub"))


def format_srt_timestamp(seconds: float) -> str:
    """Format seconds into SRT timestamp HH:MM:SS,mmm."""
    ms_total = max(0, round(seconds * 1000))
    hours, rem = divmod(ms_total, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"


def build_srt(segments_data: list[dict]) -> str:
    """Render SRT subtitle blocks from transcribed segments."""
    lines: list[str] = []
    for idx, seg in enumerate(segments_data, start=1):
        start_ts = format_srt_timestamp(seg["start"])
        end_ts = format_srt_timestamp(seg["end"])
        lines.append(f"{idx}\n{start_ts} --> {end_ts}\n{seg['text']}\n")
    return "\n".join(lines)


def transcribe_audio(
    audio_path: Path,
    model_size: str,
    out_dir: Path,
    language: str | None,
    models_dir: Path,
) -> tuple[Path, Path]:
    """Transcribe audio with word-level timestamps and write SRT + captions JSON."""
    from faster_whisper import WhisperModel

    models_dir.mkdir(parents=True, exist_ok=True)
    DEFAULT_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    out_dir.mkdir(parents=True, exist_ok=True)

    model = WhisperModel(
        model_size,
        device="cpu",
        compute_type="int8",
        download_root=str(models_dir),
    )

    segments_iter, _info = model.transcribe(
        str(audio_path),
        language=language,
        word_timestamps=True,
        vad_filter=False,
    )

    segments_data: list[dict] = []
    captions: list[dict] = []

    for segment in segments_iter:
        text = segment.text.strip()
        if text:
            segments_data.append(
                {"start": segment.start, "end": segment.end, "text": text}
            )
        for word in segment.words or []:
            start_ms = round(word.start * 1000)
            end_ms = max(start_ms + 1, round(word.end * 1000))
            captions.append(
                {
                    "text": word.word,
                    "startMs": start_ms,
                    "endMs": end_ms,
                    "timestampMs": round((start_ms + end_ms) / 2),
                    "confidence": round(float(word.probability), 4),
                }
            )

    stem = audio_path.stem
    srt_path = out_dir / f"{stem}.srt"
    json_path = out_dir / f"{stem}.captions.json"

    srt_path.write_text(build_srt(segments_data), encoding="utf-8")
    json_path.write_text(json.dumps(captions, indent=2), encoding="utf-8")
    return srt_path, json_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Local Whisper caption generator")
    parser.add_argument("audio", type=Path, help="Input audio/video file path")
    parser.add_argument("--model", default="tiny.en", help="Whisper model size")
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=None,
        help="Output directory (defaults to input file's parent)",
    )
    parser.add_argument(
        "--language",
        default="en",
        help="Spoken language code (pass 'auto' for auto-detection)",
    )
    args = parser.parse_args()

    audio_path = args.audio.resolve()
    if not audio_path.is_file():
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    out_dir = (args.out_dir or audio_path.parent).resolve()
    lang = None if args.language == "auto" else args.language

    srt_path, json_path = transcribe_audio(
        audio_path=audio_path,
        model_size=args.model,
        out_dir=out_dir,
        language=lang,
        models_dir=DEFAULT_MODELS_DIR,
    )
    print(f"SRT: {srt_path}")
    print(f"Captions JSON: {json_path}")


if __name__ == "__main__":
    main()
