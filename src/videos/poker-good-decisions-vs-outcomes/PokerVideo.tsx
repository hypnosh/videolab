import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandFontLoader, PALETTE } from "../../components/BrandStyles";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2Resulting } from "./Scene2Resulting";
import { Scene3ExpectedValue } from "./Scene3ExpectedValue";
import { Scene4Runway } from "./Scene4Runway";
import { Scene5Uncertainty } from "./Scene5Uncertainty";
import { Scene6Takeaway } from "./Scene6Takeaway";
import { TRANSITION_SEC, sceneOpacity } from "./sceneUtils";

const SCENES = [
  { id: 1, start: 0.0, end: 12.9, Component: Scene1Hook, isFirst: true, isLast: false },
  { id: 2, start: 12.9, end: 34.2, Component: Scene2Resulting, isFirst: false, isLast: false },
  { id: 3, start: 34.2, end: 59.0, Component: Scene3ExpectedValue, isFirst: false, isLast: false },
  { id: 4, start: 59.0, end: 77.8, Component: Scene4Runway, isFirst: false, isLast: false },
  { id: 5, start: 77.8, end: 97.0, Component: Scene5Uncertainty, isFirst: false, isLast: false },
  { id: 6, start: 97.0, end: 108.15, Component: Scene6Takeaway, isFirst: false, isLast: true },
] as const;

export const PokerVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalT = frame / fps;

  return (
    <BrandFontLoader>
      <AbsoluteFill style={{ backgroundColor: PALETTE.white }}>
        <Audio src={staticFile("poker-good-decisions-vs-outcomes/audio.mp3")} />

        {SCENES.map(({ id, start, end, Component, isFirst, isLast }) => {
          // Overlap adjacent scenes by TRANSITION_SEC (~0.35s)
          const windowStart = isFirst ? start : start - TRANSITION_SEC / 2;
          const windowEnd = isLast ? end + 1 : end + TRANSITION_SEC / 2;
          if (globalT < windowStart || globalT > windowEnd) {
            return null;
          }
          const opacity = sceneOpacity(
            globalT,
            windowStart,
            windowEnd,
            isFirst,
            isLast
          );
          return (
            <AbsoluteFill key={id} style={{ opacity }}>
              <Component globalT={globalT} />
            </AbsoluteFill>
          );
        })}
      </AbsoluteFill>
    </BrandFontLoader>
  );
};
