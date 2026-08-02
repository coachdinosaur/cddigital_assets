import { AbsoluteFill } from "remotion";
import { FeatureAtmosphere } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

export const LessonsScene: React.FC = () => (
  <AbsoluteFill>
    <FeatureAtmosphere />
    <SceneCopy
      name="Copy • Learn the ideas"
      eyebrow="Understand the why"
      heading="Learn the ideas"
      subheading="Guided lessons and progress tracking"
      durationInFrames={SCENE_FRAMES.lessons}
      top={196}
      width={730}
      accent={COLORS.green}
    />
    <PhoneMockup
      name="Phone • Lesson library"
      src={MEDIA.lessons}
      x={1160}
      y={610}
      width={248}
      durationInFrames={SCENE_FRAMES.lessons}
      delay={3}
      fromX={120}
      rotation={-5.2}
      depth={0.92}
    />
    <PhoneMockup
      name="Phone • Lesson text"
      src={MEDIA.lessonText}
      x={1405}
      y={580}
      width={276}
      durationInFrames={SCENE_FRAMES.lessons}
      delay={9}
      fromX={170}
      fromY={58}
      rotation={-0.8}
      depth={1.25}
    />
    <PhoneMockup
      name="Phone • Progress tracking"
      src={MEDIA.progress}
      x={1655}
      y={625}
      width={248}
      durationInFrames={SCENE_FRAMES.lessons}
      delay={15}
      fromX={225}
      fromY={72}
      rotation={5.1}
      depth={1.05}
    />
  </AbsoluteFill>
);
