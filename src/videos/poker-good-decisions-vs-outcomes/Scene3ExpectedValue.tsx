import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE, TYPE_SCALE } from "../../components/BrandStyles";
import { FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene3ExpectedValueProps = {
  globalT: number;
};

export const Scene3ExpectedValue: React.FC<Scene3ExpectedValueProps> = ({
  globalT,
}) => {
  const localT = Math.max(0, globalT - 34.2);

  const headerIn = easeOutProgress(globalT, 34.4, 0.4);
  const barsIn = easeOutProgress(globalT, 36.2, 0.45);
  const costBarFill = easeOutProgress(globalT, 37.2, 0.6);
  const returnBarFill = easeOutProgress(globalT, 38.0, 0.6);
  const sunkIn = easeOutProgress(globalT, 43.0, 0.4);
  const strikeProgress = easeOutProgress(globalT, 48.7, 0.45);
  const nextIn = easeOutProgress(globalT, 55.2, 0.4);

  const sunkHighlighted = globalT >= 48.78;
  const headerY = interpolate(headerIn, [0, 1], [14, 0]);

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
            lineHeight: 1.1,
          }}
        >
          Expected value beats hope
        </div>
        <div
          style={{
            fontFamily: FONTS.garamond,
            fontSize: 42,
            color: PALETTE.darkGray,
            marginTop: 10,
          }}
        >
          “Hope dressed up as strategy”
        </div>
      </div>

      {/* Main comparison diagram */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 300,
          width: 1120,
          display: "flex",
          alignItems: "center",
          gap: 56,
        }}
      >
        {/* Left block: Sunk costs with animated strike-through */}
        <div
          style={{
            width: 310,
            padding: "44px 32px",
            backgroundColor: PALETTE.lightGray,
            border: `2px solid ${PALETTE.midGray}`,
            position: "relative",
            opacity: sunkIn,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: PALETTE.midGray,
              marginBottom: 12,
            }}
          >
            Past
          </div>
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: FONTS.helvetica,
              fontSize: 44,
              fontWeight: 700,
              color: PALETTE.darkGray,
            }}
          >
            <span style={{ color: sunkHighlighted ? PALETTE.orange : PALETTE.darkGray }}>
              Sunk
            </span>{" "}
            <span>costs</span>
            {/* Animated strike-through line */}
            <div
              style={{
                position: "absolute",
                left: -6,
                top: "52%",
                height: 4,
                width: `${strikeProgress * 106}%`,
                backgroundColor: PALETTE.black,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONTS.garamond,
              fontSize: 30,
              color: PALETTE.darkGray,
            }}
          >
            Already gone.
          </div>
        </div>

        {/* Right block: Two illustrative horizontal bars (no numbers) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 44,
            opacity: barsIn,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 36,
                fontWeight: 700,
                color: PALETTE.black,
                marginBottom: 14,
              }}
            >
              Cost to continue
            </div>
            <div
              style={{
                width: "100%",
                height: 52,
                backgroundColor: PALETTE.lightGray,
                border: `2px solid ${PALETTE.midGray}`,
              }}
            >
              <div
                style={{
                  width: `${costBarFill * 78}%`,
                  height: "100%",
                  backgroundColor: PALETTE.black,
                }}
              />
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 36,
                fontWeight: 700,
                color: PALETTE.black,
                marginBottom: 14,
              }}
            >
              Expected return
            </div>
            <div
              style={{
                width: "100%",
                height: 52,
                backgroundColor: PALETTE.lightGray,
                border: `2px solid ${PALETTE.midGray}`,
              }}
            >
              <div
                style={{
                  width: `${returnBarFill * 44}%`,
                  height: "100%",
                  backgroundColor: PALETTE.darkGray,
                }}
              />
            </div>
          </div>

          <div
            style={{
              paddingTop: 20,
              borderTop: `2px solid ${PALETTE.midGray}`,
              fontFamily: FONTS.garamond,
              fontSize: 40,
              color: PALETTE.black,
              opacity: nextIn,
            }}
          >
            Ask what the resources you still have should do next.
          </div>
        </div>
      </div>

      {/* Founder thinking */}
      <div
        style={{
          position: "absolute",
          right: 120,
          bottom: 100,
        }}
      >
        <FounderSprite
          pose="think"
          targetHeight={512}
          flipX={true}
          timeSec={localT}
          groundLineWidth={360}
        />
      </div>
    </AbsoluteFill>
  );
};
