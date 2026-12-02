import { Easing, interpolate } from "remotion";

export const TRANSITION_SEC = 0.35;

/** Smooth ease-out progress 0 -> 1 over [startSec, startSec + durationSec]. */
export function easeOutProgress(
  t: number,
  startSec: number,
  durationSec = 0.4
): number {
  return interpolate(t, [startSec, startSec + durationSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

/** Envelope opacity for an overlapping scene window [sceneStart, sceneEnd]. */
export function sceneOpacity(
  globalT: number,
  sceneStart: number,
  sceneEnd: number,
  isFirst = false,
  isLast = false
): number {
  const fadeIn = isFirst
    ? 1
    : interpolate(
        globalT,
        [sceneStart, sceneStart + TRANSITION_SEC],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }
      );

  const fadeOut = isLast
    ? 1
    : interpolate(
        globalT,
        [sceneEnd - TRANSITION_SEC, sceneEnd],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }
      );

  return Math.min(fadeIn, fadeOut);
}
