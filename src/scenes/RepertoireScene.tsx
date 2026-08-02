import { AbsoluteFill } from "remotion";
import { FeatureAtmosphere } from "../components/Atmosphere";
import { PhoneMockup } from "../components/PhoneMockup";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

export const RepertoireScene: React.FC = () => (
  <AbsoluteFill>
    <FeatureAtmosphere />
    <SceneCopy
      name="Copy • Build your repertoire"
      eyebrow="Openings that stick"
      heading="Build your repertoire"
      subheading="Study lines. Drill them. Remember them."
      durationInFrames={SCENE_FRAMES.repertoire}
      top={196}
      width={770}
      accent={COLORS.gold}
      headingSize={78}
    />
    <PhoneMockup
      name="Phone • Opening overview"
      src={MEDIA.openingOverview}
      x={1265}
      y={596}
      width={315}
      durationInFrames={SCENE_FRAMES.repertoire}
      delay={4}
      fromX={150}
      rotation={-4.2}
      depth={1}
    />
    <PhoneMockup
      name="Phone • Repertoire trainer"
      src={MEDIA.openingTrainer}
      x={1570}
      y={600}
      width={315}
      durationInFrames={SCENE_FRAMES.repertoire}
      delay={12}
      fromX={205}
      fromY={62}
      rotation={4.2}
      depth={1.25}
    />
  </AbsoluteFill>
);
