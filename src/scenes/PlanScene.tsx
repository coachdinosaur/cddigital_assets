import { AbsoluteFill } from "remotion";
import { FeatureAtmosphere } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

export const PlanScene: React.FC = () => (
  <AbsoluteFill>
    <FeatureAtmosphere />
    <SceneCopy
      name="Copy • Start with a plan"
      eyebrow="Built for your level"
      heading="Start with a plan"
      subheading="Daily training built around your level"
      durationInFrames={SCENE_FRAMES.plan}
      top={196}
      width={720}
      accent={COLORS.green}
    />
    <PhoneMockup
      name="Phone • Daily dashboard"
      src={MEDIA.dashboard}
      preset="dashboard"
      x={1270}
      y={566}
      width={350}
      durationInFrames={SCENE_FRAMES.plan}
      delay={4}
      fromX={145}
      rotation={-3.5}
      depth={1}
    />
    <PhoneMockup
      name="Phone • Training modules"
      src={MEDIA.featureHub}
      x={1580}
      y={615}
      width={280}
      durationInFrames={SCENE_FRAMES.plan}
      delay={12}
      fromX={210}
      fromY={70}
      rotation={4.6}
      depth={1.25}
    />
  </AbsoluteFill>
);
