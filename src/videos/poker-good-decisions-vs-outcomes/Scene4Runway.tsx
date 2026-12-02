import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE, TYPE_SCALE } from "../../components/BrandStyles";
import { FounderPose, FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene4RunwayProps = {
  globalT: number;
};

const EXPERIMENT_COUNT = 6;

export const Scene4Runway: React.FC<Scene4RunwayProps> = ({ globalT }) => {
  const localT = Math.max(0, globalT - 59.0);

  const headerIn = easeOutProgress(globalT, 59.3, 0.4);
  const barIn = easeOutProgress(globalT, 60.5, 0.45);
  const footerIn = easeOutProgress(globalT, 71.7, 0.4);

  // Shorten remaining runway in 3 calm steps while preserving runway to keep betting
  const step1 = easeOutProgress(globalT, 63.5, 0.45);
  const step2 = easeOutProgress(globalT, 67.5, 0.45);
  const step3 = easeOutProgress(globalT, 73.7, 0.45);
  const remainingFraction = 1 - (step1 + step2 + step3) * (1 / EXPERIMENT_COUNT);

  const headerY = interpolate(headerIn, [0, 1], [14, 0]);
  const pose: FounderPose =
    globalT >= 60.1 && globalT <= 77.3 ? "talk" : "idle";

  const barWidth = 1120;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.white,
        padding: "80px 120px",
      }}
    >
      {/* Heading */}
      <div
        style={{
          opacity: headerIn,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.helvetica,
            fontSize: TYPE_SCALE.heading,
            fontWeight: 700,
            color: PALETTE.black,
            lineHeight: 1.15,
          }}
        >
          Runway ={" "}
          <span style={{ color: PALETTE.orange }}>experiments</span> you can run
        </div>
        <div
          style={{
            fontFamily: FONTS.garamond,
            fontSize: 40,
            color: PALETTE.darkGray,
            marginTop: 10,
          }}
        >
          Protect your bankroll so your edge can show up
        </div>
      </div>

      {/* Horizontal Runway Bar */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 390,
          width: barWidth,
          opacity: barIn,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 14,
            fontFamily: FONTS.helvetica,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.darkGray,
          }}
        >
          <span>Spent bets</span>
          <span style={{ color: PALETTE.orange }}>Remaining runway</span>
        </div>

        {/* Track */}
        <div
          style={{
            position: "relative",
            width: barWidth,
            height: 84,
            backgroundColor: PALETTE.lightGray,
            border: `2px solid ${PALETTE.black}`,
            overflow: "hidden",
          }}
        >
          {/* Remaining orange segment anchored on the right */}
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: `${remainingFraction * 100}%`,
              backgroundColor: PALETTE.orange,
            }}
          />

          {/* Step tick dividers */}
          {Array.from({ length: EXPERIMENT_COUNT - 1 }).map((_, idx) => {
            const leftPct = ((idx + 1) / EXPERIMENT_COUNT) * 100;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${leftPct}%`,
                  top: 0,
                  bottom: 0,
                  width: 2,
                  backgroundColor: PALETTE.black,
                }}
              />
            );
          })}
        </div>

        {/* Tick labels */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${EXPERIMENT_COUNT}, 1fr)`,
            marginTop: 18,
          }}
        >
          {Array.from({ length: EXPERIMENT_COUNT }).map((_, idx) => (
            <div
              key={idx}
              style={{
                textAlign: "center",
                fontFamily: FONTS.helvetica,
                fontSize: 22,
                color: PALETTE.darkGray,
                borderRight:
                  idx < EXPERIMENT_COUNT - 1
                    ? `1px solid ${PALETTE.midGray}`
                    : "none",
              }}
            >
              experiment
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 56,
            fontFamily: FONTS.garamond,
            fontSize: 44,
            color: PALETTE.black,
            opacity: footerIn,
          }}
        >
          Take risks you can survive. Never risk the next bet.
        </div>
      </div>

      {/* Founder standing at the end of the runway bar */}
      <div
        style={{
          position: "absolute",
          right: 120,
          bottom: 100,
        }}
      >
        <FounderSprite
          pose={pose}
          targetHeight={512}
          flipX={true}
          timeSec={localT}
          groundLineWidth={360}
        />
      </div>
    </AbsoluteFill>
  );
};
