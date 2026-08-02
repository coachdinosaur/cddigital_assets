import type { CSSProperties } from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";
import { BODY_FONT, HEADING_FONT } from "../fonts";

type SceneCopyProps = {
  name: string;
  heading: string;
  subheading: string;
  durationInFrames: number;
  accent?: string;
  eyebrow?: string;
  left?: number;
  top?: number;
  width?: number;
  align?: CSSProperties["textAlign"];
  headingSize?: number;
};

export const SceneCopy: React.FC<SceneCopyProps> = ({
  name,
  heading,
  subheading,
  durationInFrames,
  accent = COLORS.green,
  eyebrow,
  left = 120,
  top = 154,
  width = 790,
  align = "left",
  headingSize = 82,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entered = spring({
    fps,
    frame: frame - 5,
    config: { damping: 18, stiffness: 125, mass: 0.75 },
    durationInFrames: 26,
  });
  const exit = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames - 1],
    [1, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left,
        top,
        width,
        opacity: entered * exit,
        translate: `${interpolate(entered, [0, 1], [-46, 0])}px 0px`,
        textAlign: align,
        color: COLORS.white,
        zIndex: 20,
        textShadow: "0 3px 30px rgba(0,0,0,0.82)",
      }}
    >
      {eyebrow ? (
        <div
          style={{
            color: accent,
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 5.5,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          {eyebrow}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: headingSize,
          fontWeight: 700,
          lineHeight: 0.99,
          letterSpacing: -3.4,
          textWrap: "balance",
        }}
      >
        {heading}
      </div>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          marginTop: 27,
          color: COLORS.white,
          fontFamily: BODY_FONT,
          fontSize: 35,
          fontWeight: 500,
          lineHeight: 1.24,
          letterSpacing: -0.7,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 50,
            height: 4,
            flex: "0 0 auto",
            borderRadius: 999,
            background: accent,
            boxShadow: `0 0 22px ${accent}`,
          }}
        />
        <span>{subheading}</span>
      </div>
    </Interactive.Div>
  );
};
