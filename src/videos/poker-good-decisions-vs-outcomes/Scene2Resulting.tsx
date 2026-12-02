import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE, TYPE_SCALE } from "../../components/BrandStyles";
import { FounderPose, FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene2ResultingProps = {
  globalT: number;
};

export const Scene2Resulting: React.FC<Scene2ResultingProps> = ({
  globalT,
}) => {
  const localT = Math.max(0, globalT - 12.9);

  const headerIn = easeOutProgress(globalT, 13.0, 0.4);
  const gridIn = easeOutProgress(globalT, 14.2, 0.45);
  const earnedIn = easeOutProgress(globalT, 16.2, 0.35);
  const badLuckIn = easeOutProgress(globalT, 16.5, 0.35);
  const otherCellsIn = easeOutProgress(globalT, 16.8, 0.4);
  const footerIn = easeOutProgress(globalT, 24.6, 0.4);

  const badLuckActive = globalT >= 21.85;
  const pose: FounderPose =
    globalT >= 15.0 && globalT <= 31.6 ? "gesture_right" : "idle";

  const headerY = interpolate(headerIn, [0, 1], [14, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.white,
        padding: "80px 120px",
      }}
    >
      {/* Top heading */}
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
            lineHeight: 1.1,
          }}
        >
          Resulting
        </div>
        <div
          style={{
            fontFamily: FONTS.garamond,
            fontSize: 40,
            color: PALETTE.darkGray,
            marginTop: 10,
          }}
        >
          Judging a decision by how it turned out
        </div>
      </div>

      {/* 2x2 Matrix */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 248,
          width: 1060,
          opacity: gridIn,
        }}
      >
        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr 1fr",
            gap: 16,
            marginBottom: 16,
            alignItems: "end",
          }}
        >
          <div />
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.darkGray,
              textAlign: "center",
            }}
          >
            Good outcome
          </div>
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.darkGray,
              textAlign: "center",
            }}
          >
            Bad outcome
          </div>
        </div>

        {/* Row 1: Good decision */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr 1fr",
            gap: 16,
            marginBottom: 16,
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.black,
              display: "flex",
              alignItems: "center",
              paddingRight: 12,
            }}
          >
            Good decision
          </div>

          <div
            style={{
              height: 205,
              border: `2px solid ${PALETTE.black}`,
              backgroundColor: PALETTE.lightGray,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
              opacity: earnedIn,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 40,
                fontWeight: 700,
                color: PALETTE.black,
              }}
            >
              Earned win
            </div>
          </div>

          <div
            style={{
              height: 205,
              border: `${badLuckActive ? 4 : 2}px solid ${
                badLuckActive ? PALETTE.orange : PALETTE.midGray
              }`,
              backgroundColor: PALETTE.white,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
              opacity: badLuckIn,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 42,
                fontWeight: 700,
                color: badLuckActive ? PALETTE.orange : PALETTE.black,
              }}
            >
              Bad luck
            </div>
          </div>
        </div>

        {/* Row 2: Bad decision */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr 1fr",
            gap: 16,
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.darkGray,
              display: "flex",
              alignItems: "center",
              paddingRight: 12,
            }}
          >
            Bad decision
          </div>

          <div
            style={{
              height: 205,
              border: `2px solid ${PALETTE.midGray}`,
              backgroundColor: PALETTE.white,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
              opacity: otherCellsIn,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 40,
                fontWeight: 700,
                color: PALETTE.darkGray,
              }}
            >
              Dumb luck
            </div>
          </div>

          <div
            style={{
              height: 205,
              border: `2px solid ${PALETTE.midGray}`,
              backgroundColor: PALETTE.lightGray,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
              opacity: otherCellsIn,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 40,
                fontWeight: 700,
                color: PALETTE.darkGray,
              }}
            >
              Deserved loss
            </div>
          </div>
        </div>

        {/* Takeaway line */}
        <div
          style={{
            marginTop: 40,
            paddingLeft: 256,
            fontFamily: FONTS.garamond,
            fontSize: 44,
            color: PALETTE.black,
            opacity: footerIn,
          }}
        >
          Outcomes are feedback, not a verdict.
        </div>
      </div>

      {/* Founder pointing left at matrix */}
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
          timeSec={pose === "gesture_right" ? Math.max(0, globalT - 15.0) : localT}
          groundLineWidth={360}
        />
      </div>
    </AbsoluteFill>
  );
};
