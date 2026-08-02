import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FeatureAtmosphere } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

export const PracticeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const portraitOpacity = interpolate(frame, [0, 40, 44], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boardOpacity = interpolate(frame, [42, 46, 95], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <FeatureAtmosphere />
      <SceneCopy
        name="Copy • Practice by doing"
        eyebrow="Make every move count"
        heading="Practice by doing"
        subheading="Endgames • Middlegames • Blindfold"
        durationInFrames={SCENE_FRAMES.practice}
        top={196}
        width={770}
        accent={COLORS.blue}
      />
      <PhoneMockup
        name="Phone • Portrait puzzle"
        src={MEDIA.puzzlePortrait}
        x={1360}
        y={590}
        width={340}
        durationInFrames={SCENE_FRAMES.practice}
        delay={4}
        fromX={145}
        rotation={-2.8}
        depth={1}
        opacity={portraitOpacity}
      />
      <PhoneMockup
        name="Phone • Landscape board"
        src={MEDIA.puzzleLandscape}
        preset="landscape"
        x={1390}
        y={650}
        width={720}
        durationInFrames={SCENE_FRAMES.practice}
        delay={35}
        fromX={190}
        fromY={80}
        rotation={1.1}
        depth={1.35}
        opacity={boardOpacity}
      />
    </AbsoluteFill>
  );
};
