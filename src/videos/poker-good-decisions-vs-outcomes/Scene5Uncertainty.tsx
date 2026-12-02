import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS, PALETTE, TYPE_SCALE } from "../../components/BrandStyles";
import { FounderSprite } from "../../components/FounderSprite";
import { easeOutProgress } from "./sceneUtils";

type Scene5UncertaintyProps = {
  globalT: number;
};

export const Scene5Uncertainty: React.FC<Scene5UncertaintyProps> = ({
  globalT,
}) => {
  const localT = Math.max(0, globalT - 77.8);

  const headerIn = easeOutProgress(globalT, 78.0, 0.4);
  const coneIn = easeOutProgress(globalT, 81.2, 0.5);
  const signalIn = easeOutProgress(globalT, 82.0, 0.35);
  const testIn = easeOutProgress(globalT, 83.2, 0.35);
  const updateIn = easeOutProgress(globalT, 84.4, 0.35);
  const changeMindIn = easeOutProgress(globalT, 90.8, 0.45);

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
            lineHeight: 1.15,
          }}
        >
          Make uncertainty manageable
        </div>
        <div
          style={{
            fontFamily: FONTS.garamond,
            fontSize: 40,
            color: PALETTE.darkGray,
            marginTop: 10,
          }}
        >
          Decide before you have all the information
        </div>
      </div>

      {/* Narrowing cone diagram */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 270,
          width: 1120,
          opacity: coneIn,
        }}
      >
        <svg width={1120} height={450} viewBox="0 0 1120 450">
          {/* Cone polygon */}
          <polygon
            points="70,40 1040,175 1040,255 70,390"
            fill={PALETTE.lightGray}
            stroke={PALETTE.black}
            strokeWidth={2.5}
          />

          {/* Step 1: Signal */}
          <g opacity={signalIn}>
            <line
              x1={160}
              y1={51}
              x2={160}
              y2={379}
              stroke={PALETTE.midGray}
              strokeWidth={2}
              strokeDasharray="8 6"
            />
            <circle cx={160} cy={215} r={8} fill={PALETTE.black} />
            <text
              x={160}
              y={420}
              textAnchor="middle"
              fontFamily={FONTS.helvetica}
              fontSize={32}
              fontWeight={700}
              fill={PALETTE.black}
            >
              Signal
            </text>
          </g>

          {/* Step 2: Small test */}
          <g opacity={testIn}>
            <line
              x1={560}
              y1={108}
              x2={560}
              y2={322}
              stroke={PALETTE.midGray}
              strokeWidth={2}
              strokeDasharray="8 6"
            />
            <circle cx={560} cy={215} r={8} fill={PALETTE.black} />
            <text
              x={560}
              y={420}
              textAnchor="middle"
              fontFamily={FONTS.helvetica}
              fontSize={32}
              fontWeight={700}
              fill={PALETTE.black}
            >
              Small test
            </text>
          </g>

          {/* Step 3: Update */}
          <g opacity={updateIn}>
            <line
              x1={960}
              y1={164}
              x2={960}
              y2={266}
              stroke={PALETTE.black}
              strokeWidth={2.5}
            />
            <circle cx={960} cy={215} r={9} fill={PALETTE.orange} />
            <text
              x={960}
              y={420}
              textAnchor="middle"
              fontFamily={FONTS.helvetica}
              fontSize={32}
              fontWeight={700}
              fill={PALETTE.black}
            >
              Update
            </text>
          </g>

          {/* Subtle arrow inside cone */}
          <line
            x1={180}
            y1={215}
            x2={940}
            y2={215}
            stroke={PALETTE.black}
            strokeWidth={2}
          />
        </svg>

        {/* Orange callout */}
        <div
          style={{
            marginTop: 34,
            display: "inline-block",
            padding: "20px 34px",
            border: `3px solid ${PALETTE.orange}`,
            backgroundColor: PALETTE.white,
            fontFamily: FONTS.helvetica,
            fontSize: 38,
            fontWeight: 700,
            color: PALETTE.orange,
            opacity: changeMindIn,
          }}
        >
          “What would change my mind?”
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
