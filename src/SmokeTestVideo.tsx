import React from "react";
import { Caption, createTikTokStyleCaptions } from "@remotion/captions";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type SmokeTestProps = {
  title: string;
  audioFile: string;
  captionsFile: string;
  captions: Caption[];
};

const FONT_HELVETICA =
  '"Helvetica Neue", Arial, "Liberation Sans", "Nimbus Sans", sans-serif';

export const SmokeTestVideo: React.FC<SmokeTestProps> = ({
  title,
  audioFile,
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = React.useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: 1200,
      }),
    [captions]
  );

  const activePage = React.useMemo(() => {
    if (pages.length === 0) {
      return null;
    }
    const exact = pages.find(
      (page) =>
        currentTimeMs >= page.startMs &&
        currentTimeMs <= page.startMs + page.durationMs
    );
    if (exact) {
      return exact;
    }
    if (currentTimeMs > pages[pages.length - 1].startMs) {
      return pages[pages.length - 1];
    }
    return pages[0];
  }, [pages, currentTimeMs]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        color: "#111111",
        fontFamily: FONT_HELVETICA,
        padding: "96px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {audioFile ? <Audio src={staticFile(audioFile)} /> : null}

      <div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#4A4A4A",
            marginBottom: 20,
          }}
        >
          Videolab Setup Verification
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#111111",
            maxWidth: 1400,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 32,
            height: 2,
            width: "100%",
            backgroundColor: "#9A9A9A",
          }}
        />
      </div>

      <div
        style={{
          backgroundColor: "#F0F0F0",
          borderLeft: "6px solid #FF6A00",
          padding: "44px 56px",
          minHeight: 220,
          display: "flex",
          alignItems: "center",
        }}
      >
        {activePage ? (
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#111111",
            }}
          >
            {activePage.tokens.map((token, idx) => {
              const isSpoken =
                currentTimeMs >= token.fromMs && currentTimeMs <= token.toMs;
              return (
                <span
                  key={`${token.fromMs}-${idx}`}
                  style={{
                    color: isSpoken ? "#FF6A00" : "#111111",
                  }}
                >
                  {token.text}
                </span>
              );
            })}
          </div>
        ) : (
          <div style={{ fontSize: 38, color: "#4A4A4A" }}>
            No captions loaded yet. Run npm run test:setup.
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 28,
          color: "#4A4A4A",
        }}
      >
        <span>FFmpeg + Whisper (tiny.en) + Remotion</span>
        <span>1920x1080 · 30 fps</span>
      </div>
    </AbsoluteFill>
  );
};
