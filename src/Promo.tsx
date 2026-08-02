import { Audio, Video } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence } from "remotion";
import { GlowTransition } from "./components/GlowTransition";
import {
  COLORS,
  MEDIA,
  SCENE_FRAMES,
  TOTAL_FRAMES,
} from "./constants";
import { AppRevealScene } from "./scenes/AppRevealScene";
import { AssessmentScene } from "./scenes/AssessmentScene";
import { CoachPresentsScene } from "./scenes/CoachPresentsScene";
import { CtaScene } from "./scenes/CtaScene";
import { InitialScene } from "./scenes/InitialScene";
import { LessonsScene } from "./scenes/LessonsScene";
import { PlanScene } from "./scenes/PlanScene";
import { PracticeScene } from "./scenes/PracticeScene";
import { RepertoireScene } from "./scenes/RepertoireScene";

export type PromoProps = {
  ctaMode: "coming-soon" | "google-play";
  storeUrl: string;
};

const musicVolume = (frame: number) =>
  interpolate(
    frame,
    [0, 18, 196, 216, 300, 312, 396, 408, 888, 1016, 1032, 1079],
    [0, 0.1, 0.1, 0.12, 0.12, 0.2, 0.22, 0.5, 0.5, 0.43, 0.34, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

export const EndgamePromo: React.FC<PromoProps> = (props) => {
  return (
    <AbsoluteFill style={{ background: COLORS.ink }}>
      <Audio
        name="Music • Checkmate Overture (first 45 seconds)"
        src={MEDIA.music}
        trimAfter={TOTAL_FRAMES}
        volume={musicVolume}
      />

      <Sequence
        name="Feature montage • 10-second background loop × 2"
        from={408}
        durationInFrames={480}
        premountFor={12}
      >
        <Video
          name="Muted chess background"
          src={MEDIA.montageBackground}
          objectFit="cover"
          loop
          muted
          volume={0}
          style={{
            width: "100%",
            height: "100%",
            filter: "saturate(0.82) contrast(1.08) brightness(0.78)",
          }}
        />
      </Sequence>

      <TransitionSeries name="Coach Dinosaur • 45-second master timeline">
        <TransitionSeries.Sequence
          name="Scene 01 • Train every phase"
          durationInFrames={216}
        >
          <InitialScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 02 • Meet Coach Dinosaur"
          durationInFrames={96}
        >
          <CoachPresentsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 03 • App reveal"
          durationInFrames={96}
        >
          <AppRevealScene cleanBrandLayout={props.ctaMode === "google-play"} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 04 • Start with a plan"
          durationInFrames={96}
        >
          <PlanScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 05 • Practice by doing"
          durationInFrames={96}
        >
          <PracticeScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 06 • Build your repertoire"
          durationInFrames={96}
        >
          <RepertoireScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 07 • Learn the ideas"
          durationInFrames={96}
        >
          <LessonsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 08 • Know what to train next"
          durationInFrames={96}
        >
          <AssessmentScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={12}>
          <GlowTransition />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence
          name="Scene 09 • Editable CTA"
          durationInFrames={SCENE_FRAMES.cta}
        >
          <CtaScene {...props} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
