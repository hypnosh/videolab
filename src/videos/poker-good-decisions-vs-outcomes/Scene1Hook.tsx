import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE, TYPE_SCALE } from "../../components/BrandStyles";
import { FounderPose, FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene1HookProps = {
  globalT: number;
};

/** Crisp vector line-art playing card that flips smoothly without pixelation. */
const VectorPlayingCard: React.FC<{ flipProgress: number }> = ({
  flipProgress,
}) => {
  // Smooth 180deg Y-axis flip via scaleX
  const angle = flipProgress * Math.PI;
  const scaleX = Math.cos(angle);
  const showBack = scaleX < 0;
  const absScaleX = Math.max(0.06, Math.abs(scaleX));

  return (
    <div
      style={{
        width: 150,
        height: 214,
        transform: `scaleX(${absScaleX})`,
        transformOrigin: "center center",
      }}
    >
      <svg width={150} height={214} viewBox="0 0 150 214">
        <rect
          x={2}
          y={2}
          width={146}
          height={210}
          rx={12}
          fill={showBack ? PALETTE.lightGray : PALETTE.white}
          stroke={PALETTE.black}
          strokeWidth={2.5}
        />
        {showBack ? (
          <>
            <rect
              x={14}
              y={14}
              width={122}
              height={186}
              rx={6}
              fill="none"
              stroke={PALETTE.midGray}
              strokeWidth={2}
            />
            <line
              x1={26}
              y1={26}
              x2={124}
              y2={188}
              stroke={PALETTE.midGray}
              strokeWidth={1.5}
            />
            <line
              x1={124}
              y1={26}
              x2={26}
              y2={188}
              stroke={PALETTE.midGray}
              strokeWidth={1.5}
            />
          </>
        ) : (
          <>
            <text
              x={18}
              y={40}
              fontFamily={FONTS.helvetica}
              fontSize={28}
              fontWeight={700}
              fill={PALETTE.black}
            >
              A
            </text>
            {/* Vector spade pip */}
            <path
              d="M75 68 C75 68 46 95 46 114 C46 127 57 135 68 130 C69 138 64 146 58 150 L92 150 C86 146 81 138 82 130 C93 135 104 127 104 114 C104 95 75 68 75 68 Z"
              fill="none"
              stroke={PALETTE.black}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <text
              x={114}
              y={192}
              fontFamily={FONTS.helvetica}
              fontSize={28}
              fontWeight={700}
              fill={PALETTE.black}
            >
              A
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

export const Scene1Hook: React.FC<Scene1HookProps> = ({ globalT }) => {
  // Phase 1: Garamond title card (0.0s -> 2.3s)
  const titleIn = easeOutProgress(globalT, 0.0, 0.35);
  const titleOut = 1 - easeOutProgress(globalT, 2.0, 0.35);
  const titleOpacity = Math.min(titleIn, titleOut);

  // Phase 2: Hook stage (2.2s -> 12.9s)
  const hookIn = easeOutProgress(globalT, 2.2, 0.4);
  const headlineShift = interpolate(hookIn, [0, 1], [16, 0]);

  // Founder walks in from right (2.2s -> 3.8s), gestures with both hands (3.8s -> 7.4s), then talks
  const walkProgress = easeOutProgress(globalT, 2.2, 1.6);
  const founderX = interpolate(walkProgress, [0, 1], [1560, 1020]);
  let founderPose: FounderPose = "talk";
  if (globalT < 3.8) {
    founderPose = "walk_left";
  } else if (globalT < 7.4) {
    founderPose = "gesture_both";
  } else if (globalT > 12.55) {
    founderPose = "idle";
  }

  // Playing card flips cleanly when narration contrasts win vs lose (3.6s -> 5.9s)
  const cardIn = easeOutProgress(globalT, 2.8, 0.4);
  const cardFlip = easeOutProgress(globalT, 3.6, 1.4);

  // Key phrases synced to Amit's spoken timestamps
  const line2In = easeOutProgress(globalT, 4.9, 0.4);
  const subIn = easeOutProgress(globalT, 8.2, 0.4);
  const wrongHighlighted = globalT >= 5.6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.white,
        padding: "96px 120px",
      }}
    >
      {/* Title card phase */}
      {titleOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: "96px 120px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            opacity: titleOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.helvetica,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: PALETTE.darkGray,
              marginBottom: 28,
            }}
          >
            Product Problem Solver
          </div>
          <div
            style={{
              fontFamily: FONTS.garamond,
              fontSize: TYPE_SCALE.title,
              lineHeight: 1.08,
              color: PALETTE.black,
              maxWidth: 1460,
            }}
          >
            Poker Taught Me to Stop Confusing Good Decisions With Good Outcomes
          </div>
          <div
            style={{
              marginTop: 44,
              width: 180,
              height: 4,
              backgroundColor: PALETTE.orange,
            }}
          />
        </div>
      ) : null}

      {/* Hook phase */}
      {hookIn > 0.01 ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            opacity: hookIn,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 140,
              maxWidth: 940,
              transform: `translateY(${headlineShift}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 82,
                fontWeight: 700,
                lineHeight: 1.15,
                color: PALETTE.black,
              }}
            >
              Right decision.
            </div>
            <div
              style={{
                fontFamily: FONTS.helvetica,
                fontSize: 82,
                fontWeight: 700,
                lineHeight: 1.15,
                color: wrongHighlighted ? PALETTE.orange : PALETTE.black,
                marginTop: 12,
                opacity: line2In,
              }}
            >
              Wrong outcome.
            </div>

            <div
              style={{
                marginTop: 48,
                paddingTop: 32,
                borderTop: `2px solid ${PALETTE.midGray}`,
                fontFamily: FONTS.garamond,
                fontSize: 48,
                lineHeight: 1.3,
                color: PALETTE.darkGray,
                opacity: subIn,
              }}
            >
              Poker lessons I still use every day in product and startup work.
            </div>
          </div>

          {/* Line-art playing card beside the founder */}
          <div
            style={{
              position: "absolute",
              left: 1500,
              top: 240,
              opacity: cardIn,
            }}
          >
            <VectorPlayingCard flipProgress={cardFlip} />
          </div>

          {/* Founder character */}
          <div
            style={{
              position: "absolute",
              left: founderX,
              bottom: 24,
            }}
          >
            <FounderSprite
              pose={founderPose}
              targetHeight={512}
              flipX={false}
              timeSec={
                founderPose === "gesture_both"
                  ? Math.max(0, globalT - 3.8)
                  : Math.max(0, globalT - 2.2)
              }
              groundLineWidth={360}
            />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
