import React from "react";
import { Caption } from "@remotion/captions";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { SmokeTestProps, SmokeTestVideo } from "./SmokeTestVideo";

const FPS = 30;

const calculateSmokeTestMetadata: CalculateMetadataFunction<
  SmokeTestProps
> = async ({ props }) => {
  let captions: Caption[] = props.captions ?? [];
  let durationInSeconds = 3.5;

  if (props.captionsFile) {
    try {
      const response = await fetch(staticFile(props.captionsFile));
      if (response.ok) {
        captions = (await response.json()) as Caption[];
      }
    } catch {
      // Allow studio preview before smoke_test generates fixture files.
    }
  }

  if (props.audioFile) {
    try {
      durationInSeconds = await getAudioDurationInSeconds(
        staticFile(props.audioFile)
      );
    } catch {
      // Fall back to default duration if audio fixture has not been created.
    }
  }

  return {
    durationInFrames: Math.max(30, Math.ceil(durationInSeconds * FPS)),
    props: {
      ...props,
      captions,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SmokeTest"
      component={SmokeTestVideo}
      durationInFrames={105}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{
        title: "FFmpeg, Whisper & Remotion Smoke Test",
        audioFile: "_smoke-test/jfk-3s.wav",
        captionsFile: "_smoke-test/jfk-3s.captions.json",
        captions: [],
      }}
      calculateMetadata={calculateSmokeTestMetadata}
    />
  );
};
