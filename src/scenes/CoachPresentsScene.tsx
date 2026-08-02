import { Video } from "@remotion/media";
import { AbsoluteFill, interpolate } from "remotion";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";
import { CinematicGrade } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";

export const CoachPresentsScene: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.ink }}>
    <Video
      name="Coach presents app • narration"
      src={MEDIA.coachPresents}
      objectFit="cover"
      volume={(frame) =>
        interpolate(frame, [0, 7, 87, 95], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
      style={{ width: "100%", height: "100%" }}
    />
    <CinematicGrade strength={0.68} />
    <SceneCopy
      name="Copy • Meet Coach Dinosaur"
      eyebrow="A better way to improve"
      heading="Meet Coach Dinosaur"
      subheading="Your chess training companion"
      durationInFrames={SCENE_FRAMES.presents}
      left={680}
      width={555}
      top={150}
      accent={COLORS.gold}
      headingSize={67}
    />
    <PhoneMockup
      name="Phone • Feature hub"
      src={MEDIA.featureHub}
      x={1450}
      y={592}
      width={338}
      durationInFrames={SCENE_FRAMES.presents}
      delay={10}
      fromX={170}
      fromY={30}
      rotation={2.4}
      depth={1.15}
    />
  </AbsoluteFill>
);
