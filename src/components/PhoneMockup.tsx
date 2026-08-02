import {
  CanvasImage,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type CropPreset = "standard" | "dashboard" | "landscape";

const PRESETS: Record<
  CropPreset,
  {
    sourceWidth: number;
    sourceHeight: number;
    cropLeft: number;
    cropRight: number;
    cropTop: number;
    cropBottom: number;
    cornerRadiusRatio: number;
  }
> = {
  standard: {
    sourceWidth: 799,
    sourceHeight: 900,
    cropLeft: 0.304,
    cropRight: 0.299,
    cropTop: 0.12,
    cropBottom: 0.153,
    cornerRadiusRatio: 0.075,
  },
  dashboard: {
    sourceWidth: 518,
    sourceHeight: 992,
    cropLeft: 0.085,
    cropRight: 0.069,
    cropTop: 0.02,
    cropBottom: 0.073,
    cornerRadiusRatio: 0.105,
  },
  landscape: {
    sourceWidth: 1573,
    sourceHeight: 1000,
    cropLeft: 0.095,
    cropRight: 0.096,
    cropTop: 0.172,
    cropBottom: 0.211,
    cornerRadiusRatio: 0.06,
  },
};

type PhoneMockupProps = {
  name: string;
  src: string;
  preset?: CropPreset;
  x: number;
  y: number;
  width: number;
  durationInFrames: number;
  delay?: number;
  fromX?: number;
  fromY?: number;
  rotation?: number;
  depth?: number;
  opacity?: number;
};

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  name,
  src,
  preset = "standard",
  x,
  y,
  width,
  durationInFrames,
  delay = 0,
  fromX = 90,
  fromY = 34,
  rotation = 0,
  depth = 1,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const crop = PRESETS[preset];
  const visibleWidthRatio = 1 - crop.cropLeft - crop.cropRight;
  const visibleHeightRatio = 1 - crop.cropTop - crop.cropBottom;
  const fullWidth = width / visibleWidthRatio;
  const fullHeight = fullWidth * (crop.sourceHeight / crop.sourceWidth);
  const height = fullHeight * visibleHeightRatio;
  const cornerRadius = Math.round(width * crop.cornerRadiusRatio);

  const entered = spring({
    fps,
    frame: frame - delay,
    config: { damping: 16, stiffness: 105, mass: 0.82 },
    durationInFrames: 30,
  });
  const settle = Math.sin(Math.max(0, frame - delay) / 16) * 3.5 * depth;
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames - 1],
    [1, 0.84],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const translateX = interpolate(entered, [0, 1], [fromX, 0]);
  const translateY = interpolate(entered, [0, 1], [fromY, 0]) + settle;
  const scale = interpolate(entered, [0, 1], [0.84, 1]);
  const currentRotation = interpolate(
    entered,
    [0, 1],
    [rotation * 2.2, rotation],
  );

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
        opacity: opacity * entered * exitOpacity,
        translate: `${translateX}px ${translateY}px`,
        scale,
        rotate: `${currentRotation}deg`,
        zIndex: Math.round(depth * 10),
        filter:
          "drop-shadow(0 34px 44px rgba(0,0,0,0.55)) drop-shadow(0 0 24px rgba(120,200,168,0.16))",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          borderRadius: cornerRadius,
        }}
      >
        <CanvasImage
          name={`${name} image`}
          showInTimeline={false}
          src={src}
          width={Math.round(fullWidth)}
          height={Math.round(fullHeight)}
          fit="contain"
          cropLeft={crop.cropLeft}
          cropRight={crop.cropRight}
          cropTop={crop.cropTop}
          cropBottom={crop.cropBottom}
          style={{
            position: "absolute",
            left: -crop.cropLeft * fullWidth,
            top: -crop.cropTop * fullHeight,
            width: fullWidth,
            height: fullHeight,
          }}
        />
      </div>
    </Interactive.Div>
  );
};
