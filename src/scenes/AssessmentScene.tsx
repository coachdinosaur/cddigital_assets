import { AbsoluteFill } from "remotion";
import { FeatureAtmosphere } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

export const AssessmentScene: React.FC = () => (
  <AbsoluteFill>
    <FeatureAtmosphere />
    <SceneCopy
      name="Copy • Know what to train next"
      eyebrow="A path that adapts"
      heading="Know what to train next"
      subheading="Assessment • Board vision • Personalized practice"
      durationInFrames={SCENE_FRAMES.assessment}
      top={186}
      width={800}
      accent={COLORS.blue}
      headingSize={76}
    />
    <PhoneMockup
      name="Phone • Assessment"
      src={MEDIA.assessment}
      x={1155}
      y={615}
      width={246}
      durationInFrames={SCENE_FRAMES.assessment}
      delay={3}
      fromX={120}
      rotation={-5.4}
      depth={0.92}
    />
    <PhoneMockup
      name="Phone • Assessment board"
      src={MEDIA.assessmentBoard}
      x={1405}
      y={582}
      width={276}
      durationInFrames={SCENE_FRAMES.assessment}
      delay={9}
      fromX={170}
      fromY={55}
      rotation={-0.5}
      depth={1.25}
    />
    <PhoneMockup
      name="Phone • Master the Board"
      src={MEDIA.masterBoard}
      x={1660}
      y={625}
      width={246}
      durationInFrames={SCENE_FRAMES.assessment}
      delay={15}
      fromX={225}
      fromY={72}
      rotation={5.2}
      depth={1.05}
    />
  </AbsoluteFill>
);
