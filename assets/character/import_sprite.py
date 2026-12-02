#!/usr/bin/env python3
"""Compile transparent PNG sprite frames in frames/ into founder.json + sheets."""

from __future__ import annotations

import argparse
import base64
import io
import json
import math
import re
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw

FRAME_RE = re.compile(r"^([a-z][a-z0-9_]*)_(\d+)\.png$")
PALETTE_CHARS = (
    "abcdefghijklmnopqrstuvwxyz"
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    "0123456789!@#$%^&*-_=+;:,<>?/"
)


def parse_frame_filename(path: Path) -> tuple[str, int]:
    """Extract (pose_name, frame_index) from <pose>_<index>.png."""
    m = FRAME_RE.match(path.name)
    if not m:
        raise ValueError(
            f"Invalid frame filename '{path.name}'. Expected <pose>_<index>.png "
            "(lowercase snake_case + 0-indexed integer)."
        )
    return m.group(1), int(m.group(2))


def detect_uniform_block_size(images: list[Image.Image]) -> int:
    """Detect the largest integer upscale factor k >= 1 shared across all images."""
    w, h = images[0].size
    g = math.gcd(w, h)
    candidates = [k for k in range(g, 1, -1) if g % k == 0]
    for k in candidates:
        uniform = True
        for im in images:
            px = im.load()
            for by in range(0, h, k):
                for bx in range(0, w, k):
                    ref = px[bx, by]
                    for dy in range(k):
                        for dx in range(k):
                            if px[bx + dx, by + dy] != ref:
                                uniform = False
                                break
                        if not uniform:
                            break
                    if not uniform:
                        break
                if not uniform:
                    break
            if not uniform:
                break
        if uniform:
            return k
    return 1


def normalize_frames(
    raw_frames: dict[str, Image.Image],
    pad_to_max: bool,
    block_size: int | None,
    native: bool,
) -> tuple[dict[str, Image.Image], int, int, int]:
    """Align dimensions (if requested) and downsample upscaled pixel art."""
    sizes = {im.size for im in raw_frames.values()}
    if len(sizes) > 1:
        if not pad_to_max:
            raise ValueError(
                f"Inconsistent frame sizes found: {sorted(sizes)}. "
                "Re-export with a uniform canvas or pass --pad-to-max."
            )
        max_w = max(w for w, _ in sizes)
        max_h = max(h for _, h in sizes)
        aligned: dict[str, Image.Image] = {}
        for name, im in raw_frames.items():
            canvas = Image.new("RGBA", (max_w, max_h), (0, 0, 0, 0))
            ox = (max_w - im.width) // 2
            oy = max_h - im.height  # Anchor feet at bottom baseline
            canvas.paste(im, (ox, oy))
            aligned[name] = canvas
        raw_frames = aligned

    im_list = list(raw_frames.values())
    w, h = im_list[0].size
    if native:
        k = 1
    elif block_size is not None:
        if w % block_size != 0 or h % block_size != 0:
            raise ValueError(
                f"Image dimensions {w}x{h} are not divisible by --block-size {block_size}."
            )
        k = block_size
    else:
        k = detect_uniform_block_size(im_list)

    native_w, native_h = w // k, h // k
    if k > 1:
        downsampled = {
            name: im.resize((native_w, native_h), Image.Resampling.NEAREST)
            for name, im in raw_frames.items()
        }
    else:
        downsampled = raw_frames

    return downsampled, native_w, native_h, k


def encode_png_data_uri(im: Image.Image) -> str:
    """Encode an RGBA Image as an inline PNG data URI."""
    buf = io.BytesIO()
    im.save(buf, format="PNG", optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def extract_grid_data(
    frames: dict[str, Image.Image], w: int, h: int
) -> tuple[dict[str, str | None], dict[str, list[str]]] | None:
    """Build ASCII palette + row strings if unique opaque colors fit <= 80."""
    color_to_hex: dict[tuple[int, int, int], str] = {}
    for im in frames.values():
        px = im.load()
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a >= 128 and (r, g, b) not in color_to_hex:
                    if len(color_to_hex) >= len(PALETTE_CHARS):
                        return None
                    color_to_hex[(r, g, b)] = f"#{r:02X}{g:02X}{b:02X}"

    palette: dict[str, str | None] = {".": None}
    rgb_to_char: dict[tuple[int, int, int], str] = {}
    for idx, (rgb, hex_color) in enumerate(color_to_hex.items()):
        ch = PALETTE_CHARS[idx]
        palette[ch] = hex_color
        rgb_to_char[rgb] = ch

    grid_frames: dict[str, list[str]] = {}
    for name, im in frames.items():
        px = im.load()
        rows: list[str] = []
        for y in range(h):
            row_chars = []
            for x in range(w):
                r, g, b, a = px[x, y]
                row_chars.append("." if a < 128 else rgb_to_char[(r, g, b)])
            rows.append("".join(row_chars))
        grid_frames[name] = rows

    return palette, grid_frames


def count_opaque_colors(frames: dict[str, Image.Image]) -> int:
    """Count distinct opaque RGB colors across all frames."""
    colors: set[tuple[int, int, int]] = set()
    for im in frames.values():
        px = im.load()
        w, h = im.size
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a >= 128:
                    colors.add((r, g, b))
    return len(colors)


def render_contact_sheet(
    frames: dict[str, Image.Image], w: int, h: int, out_path: Path
) -> None:
    """Generate a white-background labeled contact sheet of all frames."""
    scale = max(2, min(6, 220 // h))
    cols = min(8, max(1, len(frames)))
    rows = math.ceil(len(frames) / cols)
    pad_x, pad_y = 18, 34
    cw = w * scale + pad_x
    ch = h * scale + pad_y

    sheet = Image.new("RGB", (cols * cw, rows * ch), "white")
    draw = ImageDraw.Draw(sheet)

    for idx, (name, im) in enumerate(frames.items()):
        col = idx % cols
        row = idx // cols
        x = col * cw + pad_x // 2
        y = row * ch + 8
        scaled = im.resize((w * scale, h * scale), Image.Resampling.NEAREST)
        sheet.paste(scaled, (x, y), scaled)
        draw.text((x, y + h * scale + 6), name, fill="#293746")

    sheet.save(out_path)


def compile_sprites(
    base_dir: Path,
    pad_to_max: bool = False,
    block_size: int | None = None,
    native: bool = False,
) -> dict[str, Any]:
    """Compile frames/*.png and poses.json into founder.json + sheet + hero."""
    frames_dir = base_dir / "frames"
    poses_path = base_dir / "poses.json"
    if not frames_dir.is_dir():
        raise FileNotFoundError(f"Frames directory not found: {frames_dir}")

    png_paths = sorted(frames_dir.glob("*.png"))
    if not png_paths:
        raise FileNotFoundError(f"No PNG frames found in {frames_dir}")

    parsed: dict[str, list[tuple[int, Path]]] = {}
    for p in png_paths:
        pose, index = parse_frame_filename(p)
        parsed.setdefault(pose, []).append((index, p))

    ordered_raw: dict[str, Image.Image] = {}
    pose_frame_names: dict[str, list[str]] = {}
    for pose in sorted(parsed.keys()):
        items = sorted(parsed[pose], key=lambda item: item[0])
        pose_frame_names[pose] = []
        for idx, p in items:
            frame_name = f"{pose}_{idx}"
            ordered_raw[frame_name] = Image.open(p).convert("RGBA")
            pose_frame_names[pose].append(frame_name)

    frames, w, h, detected_k = normalize_frames(
        ordered_raw, pad_to_max=pad_to_max, block_size=block_size, native=native
    )

    poses_cfg: dict[str, Any] = {}
    if poses_path.is_file():
        poses_cfg = json.loads(poses_path.read_text(encoding="utf-8"))

    poses_out: dict[str, Any] = {}
    for pose, frame_names in pose_frame_names.items():
        cfg = poses_cfg.get(pose, {})
        is_multi = len(frame_names) > 1
        poses_out[pose] = {
            "frames": frame_names,
            "fps": float(cfg.get("fps", 6 if is_multi else 0)),
            "loop": bool(cfg.get("loop", is_multi)),
            "pingPong": bool(cfg.get("pingPong", False)),
            "bobIfHeld": bool(cfg.get("bobIfHeld", not is_multi)),
        }

    default_scale = max(1, round(512 / h))
    color_count = count_opaque_colors(frames)
    grid_result = (
        extract_grid_data(frames, w, h) if (w <= 128 and h <= 128) else None
    )

    data: dict[str, Any] = {
        "name": "founder",
        "grid": [w, h],
        "defaultScale": default_scale,
        "poses": poses_out,
    }

    if grid_result is not None:
        palette, grid_frames = grid_result
        data["renderMode"] = "grid"
        data["palette"] = palette
        data["frames"] = grid_frames
    else:
        data["renderMode"] = "image"
        data["images"] = {
            name: encode_png_data_uri(im) for name, im in frames.items()
        }

    out_json = base_dir / "founder.json"
    out_json.write_text(json.dumps(data, indent=1), encoding="utf-8")

    render_contact_sheet(frames, w, h, base_dir / "founder-sheet.png")

    hero_key = "idle_0" if "idle_0" in frames else next(iter(frames))
    hero_im = frames[hero_key].resize(
        (w * default_scale, h * default_scale), Image.Resampling.NEAREST
    )
    hero_bg = Image.new("RGBA", hero_im.size, (255, 255, 255, 0))
    hero_bg.paste(hero_im, (0, 0), hero_im)
    hero_bg.save(base_dir / "founder-hero.png")

    print(
        f"Compiled {len(frames)} frames across {len(poses_out)} poses | "
        f"grid={w}x{h} (downsampled k={detected_k}) | "
        f"colors={color_count} | renderMode={data['renderMode']} | "
        f"defaultScale={default_scale}"
    )
    return data


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Compile assets/character/frames/*.png into founder.json"
    )
    parser.add_argument(
        "--dir",
        type=Path,
        default=Path(__file__).resolve().parent,
        help="Character asset directory (defaults to script directory)",
    )
    parser.add_argument(
        "--pad-to-max",
        action="store_true",
        help="Pad smaller frames bottom-centered to match the largest frame",
    )
    parser.add_argument(
        "--block-size",
        type=int,
        default=None,
        help="Explicit integer upscale block factor to downsample by",
    )
    parser.add_argument(
        "--native",
        action="store_true",
        help="Skip auto-upscale detection and treat PNGs as 1:1 native pixels",
    )
    args = parser.parse_args()
    compile_sprites(
        base_dir=args.dir.resolve(),
        pad_to_max=args.pad_to_max,
        block_size=args.block_size,
        native=args.native,
    )


if __name__ == "__main__":
    main()
