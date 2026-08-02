import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  CanvasImage,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChessParticles, CinematicGrade } from "../components/Atmosphere";
import { SceneCopy } from "../components/SceneCopy";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";

type AppRevealSceneProps = {
  /** Keep the supplied reveal's centered branding clear in the launch cut. */
  cleanBrandLayout?: boolean;
};

export const AppRevealScene: React.FC<AppRevealSceneProps> = ({
  cleanBrandLayout = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({
    fps,
    frame: frame - 8,
    config: { damping: 15, stiffness: 105, mass: 0.72 },
    durationInFrames: 28,
  });

  return (
    <AbsoluteFill style={{ background: COLORS.ink }}>
      <Video
        name="Particle app reveal • source sound"
        src={MEDIA.appReveal}
        objectFit="cover"
        volume={(localFrame) =>
          interpolate(localFrame, [0, 5, 84, 95], [0, 0.62, 0.62, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
        style={{ width: "100%", height: "100%" }}
      />
      <CinematicGrade strength={0.38} />
      <ChessParticles count={18} opacity={0.45} color={COLORS.gold} />
      {!cleanBrandLayout ? <Interactive.Div
        name="Brand • App icon"
        style={{
          position: "absolute",
          left: 850,
          top: 222,
          width: 220,
          height: 220,
          opacity: reveal,
          scale: interpolate(reveal, [0, 1], [0.68, 1]),
          rotate: `${interpolate(reveal, [0, 1], [-9, 0])}deg`,
          borderRadius: 52,
          overflow: "hidden",
          boxShadow: `0 0 0 2px rgba(244,247,244,0.18), 0 0 84px ${COLORS.green}66, 0 38px 60px rgba(0,0,0,0.55)`,
          zIndex: 20,
        }}
      >
        <CanvasImage
          name="App icon image"
          showInTimeline={false}
          src={MEDIA.appIcon}
          width={220}
          height={220}
          fit="cover"
          style={{ width: 220, height: 220 }}
        />
      </Interactive.Div> : null}
      <SceneCopy
        name="Copy • Coach Dinosaur title"
        heading="Coach Dinosaur"
        subheading="Endgame Trainer"
        durationInFrames={SCENE_FRAMES.reveal}
        left={cleanBrandLayout ? 132 : 120}
        top={cleanBrandLayout ? 164 : 525}
        width={cleanBrandLayout ? 620 : 1680}
        align={cleanBrandLayout ? "left" : "center"}
        accent={COLORS.gold}
        headingSize={cleanBrandLayout ? 72 : 94}
      />
    </AbsoluteFill>
  );
};
