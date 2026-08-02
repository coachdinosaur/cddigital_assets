import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { COLORS } from "../constants";

export const CinematicGrade: React.FC<{ strength?: number }> = ({
  strength = 1,
}) => (
  <AbsoluteFill
    style={{
      background: [
        `linear-gradient(90deg, rgba(5,8,10,${0.84 * strength}) 0%, rgba(5,8,10,${0.42 * strength}) 46%, rgba(5,8,10,${0.14 * strength}) 75%)`,
        `radial-gradient(circle at 76% 42%, transparent 0%, rgba(5,8,10,${0.56 * strength}) 88%)`,
        `linear-gradient(0deg, rgba(5,8,10,${0.68 * strength}) 0%, transparent 34%, rgba(5,8,10,${0.48 * strength}) 100%)`,
      ].join(","),
      pointerEvents: "none",
    }}
  />
);

export const FeatureAtmosphere: React.FC = () => {
  const frame = useCurrentFrame();
  const glowX = 69 + Math.sin(frame / 43) * 4;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${glowX}% 48%, rgba(120,200,168,0.19), transparent 34%), linear-gradient(90deg, rgba(5,8,10,0.91) 0%, rgba(5,8,10,0.72) 45%, rgba(5,8,10,0.22) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.16,
          backgroundImage:
            "linear-gradient(rgba(244,247,244,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(244,247,244,0.10) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 55%, #000 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 180px 76px rgba(5,8,10,0.72)",
        }}
      />
    </AbsoluteFill>
  );
};

export const ChessParticles: React.FC<{
  count?: number;
  opacity?: number;
  color?: string;
}> = ({ count = 24, opacity = 0.55, color = COLORS.green }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, index) => {
        const x = random(`particle-x-${index}`) * 1920;
        const baseY = random(`particle-y-${index}`) * 1180 - 50;
        const size = 2 + random(`particle-size-${index}`) * 5;
        const speed = 0.24 + random(`particle-speed-${index}`) * 0.62;
        const y = ((baseY - frame * speed + 1230) % 1230) - 50;
        const shimmer = interpolate(
          Math.sin(frame / 10 + index),
          [-1, 1],
          [0.14, 1],
        );
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              opacity: opacity * shimmer,
              background: color,
              boxShadow: `0 0 ${size * 4}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
