import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { COLORS } from "../constants";

export const GlowTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame, [0, 5.5, 11], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      name="12-frame glow transition"
      style={{
        opacity: pulse,
        pointerEvents: "none",
        background: `radial-gradient(circle at 64% 50%, rgba(228,196,107,${0.34 * pulse}), transparent 38%)`,
        mixBlendMode: "screen",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          height: 3,
          translate: `0px ${interpolate(frame, [0, 11], [-90, 90])}px`,
          background: `linear-gradient(90deg, transparent, ${COLORS.green}, ${COLORS.gold}, transparent)`,
          filter: "blur(2px)",
          boxShadow: `0 0 44px ${COLORS.green}`,
        }}
      />
      {Array.from({ length: 18 }).map((_, index) => {
        const left = 520 + random(`transition-x-${index}`) * 1300;
        const top = 250 + random(`transition-y-${index}`) * 600;
        const size = 3 + random(`transition-size-${index}`) * 7;
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left,
              top,
              width: size,
              height: size,
              borderRadius: 999,
              translate: `${interpolate(frame, [0, 11], [-50, 64])}px ${interpolate(frame, [0, 11], [32, -42])}px`,
              background: index % 3 === 0 ? COLORS.gold : COLORS.green,
              boxShadow: `0 0 18px ${index % 3 === 0 ? COLORS.gold : COLORS.green}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
