import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE } from "../../components/BrandStyles";
import { FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene6TakeawayProps = {
  globalT: number;
};

export const Scene6Takeaway: React.FC<Scene6TakeawayProps> = ({ globalT }) => {
  const localT = Math.max(0, globalT - 97.0);

  // Phase 1: Takeaway line + celebrating founder (97.0s -> 105.6s)
  const mainIn = easeOutProgress(globalT, 97.2, 0.45);
  const subIn = easeOutProgress(globalT, 99.6, 0.4);
  const highlightBetterBets = globalT >= 102.0;
  const mainOut = 1 - easeOutProgress(globalT, 105.35, 0.35);

  // Phase 2: Channel card (105.4s -> 108.15s)
  const channelIn = easeOutProgress(globalT, 105.45, 0.4);

  const mainY = interpolate(mainIn, [0, 1], [14, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.white,
        padding: "96px 120px",
      }}
    >
      {/* Takeaway phase */}
      {mainOut > 0.01 ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            opacity: Math.min(mainIn, mainOut),
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 220,
              maxWidth: 1050,
              transform: `translateY(${mainY}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.garamond,
                fontSize: 104,
                lineHeight: 1.08,
                color: PALETTE.black,
              }}
            >
              Make{" "}
              <span
                style={{
                  color: highlightBetterBets ? PALETTE.orange : PALETTE.black,
                }}
              >
                better bets
              </span>
              .
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: FONTS.helvetica,
                fontSize: 42,
                lineHeight: 1.35,
                color: PALETTE.darkGray,
                opacity: subIn,
              }}
            >
              Survive the variance. Learn fast enough to improve the next one.
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: 16,
            }}
          >
            <FounderSprite
              pose="emphasize"
              targetHeight={512}
              flipX={false}
              timeSec={localT}
              groundLineWidth={360}
            />
          </div>
        </div>
      ) : null}

      {/* Closing channel card */}
      {channelIn > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: "96px 120px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            opacity: channelIn,
          }}
        >
          <div
            style={{
              width: 120,
              height: 4,
              backgroundColor: PALETTE.orange,
              marginBottom: 32,
            }}
          />
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 72,
              fontWeight: 700,
              color: PALETTE.black,
              letterSpacing: "-0.01em",
            }}
          >
            Product Problem Solver
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: FONTS.garamond,
              fontSize: 40,
              color: PALETTE.darkGray,
            }}
          >
            Product management & startup strategy
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
