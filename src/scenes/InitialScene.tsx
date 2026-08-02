import { Video } from "@remotion/media";
import { AbsoluteFill, interpolate } from "remotion";
import { MEDIA, SCENE_FRAMES } from "../constants";
import { CinematicGrade } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";

export const InitialScene: React.FC = () => (
  <AbsoluteFill style={{ background: "#05080A" }}>
    <Video
      name="Initial Scene • coach narration"
      src={MEDIA.initialScene}
      objectFit="cover"
      volume={(frame) =>
        interpolate(frame, [0, 10, 204, 215], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
      style={{ width: "100%", height: "100%" }}
    />
    <CinematicGrade strength={0.8} />
    <SceneCopy
      name="Copy • Train every phase"
      eyebrow="From first move to finish"
      heading="Train every phase of your game"
      subheading="A guided path from beginner to club player"
      durationInFrames={SCENE_FRAMES.initial}
      width={940}
      top={118}
      headingSize={76}
    />
    <PhoneMockup
      name="Phone • Dashboard hero"
      src={MEDIA.dashboard}
      preset="dashboard"
      x={440}
      y={725}
      width={326}
      durationInFrames={SCENE_FRAMES.initial}
      delay={36}
      fromX={-245}
      fromY={55}
      rotation={-3.2}
      depth={1.1}
    />
  </AbsoluteFill>
);
