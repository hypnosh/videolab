import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import founderData from "../../assets/character/founder.json";

export type FounderPose = keyof typeof founderData.poses;
export type FounderFrameName = string;

type PoseSpec = {
  frames: string[];
  fps: number;
  loop: boolean;
  pingPong?: boolean;
  bobIfHeld: boolean;
};

type FounderSpriteData = {
  name: string;
  grid: [number, number];
  defaultScale?: number;
  renderMode?: "grid" | "image";
  poses: Record<string, PoseSpec>;
  palette?: Record<string, string | null>;
  frames?: Record<string, string[]>;
  images?: Record<string, string>;
};

type FounderSpriteProps = {
  pose: FounderPose;
  /** Explicit integer pixel scale factor. Overrides targetHeight and defaultScale. */
  scale?: number;
  /** Desired rendered height in px; rounded to the nearest integer grid scale. */
  targetHeight?: number;
  flipX?: boolean;
  /** Local time in seconds inside the current scene/pose for deterministic bobbing & animation. */
  timeSec?: number;
  /** Add subtle 1px sprite bob when a static pose is held longer than 2s. */
  bobIfHeld?: boolean;
  showGroundLine?: boolean;
  groundLineWidth?: number;
  style?: React.CSSProperties;
};

type PixelRect = {
  x: number;
  y: number;
  w: number;
  color: string;
};

const SPRITE = founderData as unknown as FounderSpriteData;
const [GRID_W, GRID_H] = SPRITE.grid;
const DEFAULT_SCALE = SPRITE.defaultScale ?? Math.max(1, Math.round(512 / GRID_H));
const RENDER_MODE = SPRITE.renderMode ?? (SPRITE.images ? "image" : "grid");

// Precompute horizontal-run merged SVG rects per frame when in grid mode.
const FRAME_RECTS: Record<string, PixelRect[]> = {};
if (RENDER_MODE === "grid" && SPRITE.frames && SPRITE.palette) {
  const palette = SPRITE.palette;
  for (const [frameName, rows] of Object.entries(SPRITE.frames)) {
    const rects: PixelRect[] = [];
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        const color = palette[ch];
        if (!color) {
          x++;
          continue;
        }
        let runEnd = x + 1;
        while (runEnd < row.length && row[runEnd] === ch) {
          runEnd++;
        }
        rects.push({ x, y, w: runEnd - x, color });
        x = runEnd;
      }
    }
    FRAME_RECTS[frameName] = rects;
  }
}

function resolveFrameName(pose: FounderPose, t: number): FounderFrameName {
  const spec = SPRITE.poses[pose] ?? SPRITE.poses.idle;
  const frames = spec.frames;
  if (frames.length <= 1 || spec.fps <= 0) {
    return frames[0];
  }
  const step = Math.floor(Math.max(0, t) * spec.fps);
  if (spec.pingPong && frames.length > 2) {
    const cycleLen = frames.length * 2 - 2;
    const pos = spec.loop ? step % cycleLen : Math.min(cycleLen - 1, step);
    const idx = pos < frames.length ? pos : cycleLen - pos;
    return frames[idx];
  }
  const idx = spec.loop
    ? step % frames.length
    : Math.min(frames.length - 1, step);
  return frames[idx];
}

export const FounderSprite: React.FC<FounderSpriteProps> = ({
  pose,
  scale,
  targetHeight,
  flipX = false,
  timeSec,
  bobIfHeld,
  showGroundLine = true,
  groundLineWidth = 360,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = timeSec ?? frame / fps;

  const rawScale =
    scale !== undefined
      ? scale
      : targetHeight !== undefined
        ? targetHeight / GRID_H
        : DEFAULT_SCALE;
  const intScale = Math.max(1, Math.round(rawScale));

  const spec = SPRITE.poses[pose] ?? SPRITE.poses.idle;
  const frameName = resolveFrameName(pose, t);

  const shouldBob = bobIfHeld ?? spec.bobIfHeld;
  const bobOffsetGrid =
    shouldBob && t > 2 && Math.floor(t / 0.6) % 2 === 1 ? -1 : 0;

  const widthPx = GRID_W * intScale;
  const heightPx = GRID_H * intScale;
  const transform = `${flipX ? "scaleX(-1) " : ""}translateY(${bobOffsetGrid * intScale}px)`;

  const rects =
    RENDER_MODE === "grid"
      ? (FRAME_RECTS[frameName] ?? FRAME_RECTS.idle_0 ?? [])
      : [];
  const svgContent = useMemo(
    () =>
      rects.map((r, i) => (
        <rect
          key={i}
          x={r.x}
          y={r.y}
          width={r.w}
          height={1}
          fill={r.color}
        />
      )),
    [rects]
  );

  const imageSrc =
    RENDER_MODE === "image"
      ? (SPRITE.images?.[frameName] ?? SPRITE.images?.idle_0)
      : undefined;

  return (
    <div
      style={{
        position: "relative",
        width: widthPx,
        minHeight: heightPx,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      {RENDER_MODE === "image" && imageSrc ? (
        <img
          src={imageSrc}
          alt={`Founder (${pose})`}
          width={widthPx}
          height={heightPx}
          style={{
            display: "block",
            flexShrink: 0,
            width: widthPx,
            height: heightPx,
            imageRendering: "pixelated",
            transform,
          }}
        />
      ) : (
        <svg
          width={widthPx}
          height={heightPx}
          viewBox={`0 0 ${GRID_W} ${GRID_H}`}
          shapeRendering="crispEdges"
          style={{
            display: "block",
            flexShrink: 0,
            transform,
          }}
        >
          {svgContent}
        </svg>
      )}
      {showGroundLine ? (
        <div
          style={{
            width: groundLineWidth,
            height: 2,
            flexShrink: 0,
            backgroundColor: "#9A9A9A",
            marginTop: RENDER_MODE === "image" ? 0 : -intScale,
          }}
        />
      ) : null}
    </div>
  );
};
