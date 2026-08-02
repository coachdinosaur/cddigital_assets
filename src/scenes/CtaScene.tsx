import { QRCodeSVG } from "qrcode.react";
import {
  AbsoluteFill,
  CanvasImage,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ChessParticles } from "../components/Atmosphere";
import { COLORS, MEDIA, SCENE_FRAMES } from "../constants";
import { BODY_FONT, HEADING_FONT } from "../fonts";
import type { PromoProps } from "../Promo";

export const CtaScene: React.FC<PromoProps> = ({ ctaMode, storeUrl }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    fps,
    frame: frame - 4,
    config: { damping: 17, stiffness: 105, mass: 0.82 },
    durationInFrames: 30,
  });
  const isLaunch = ctaMode === "google-play";

  return (
    <AbsoluteFill
      style={{
        background: [
          "radial-gradient(circle at 22% 44%, rgba(120,200,168,0.21), transparent 35%)",
          "radial-gradient(circle at 77% 49%, rgba(110,158,235,0.16), transparent 34%)",
          "linear-gradient(145deg, #05080A 0%, #10171A 48%, #05080A 100%)",
        ].join(","),
        color: COLORS.white,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        name="CTA • Chess grid"
        style={{
          opacity: 0.15,
          backgroundImage:
            "linear-gradient(rgba(120,200,168,0.18) 2px, transparent 2px), linear-gradient(90deg, rgba(120,200,168,0.18) 2px, transparent 2px)",
          backgroundSize: "108px 108px",
          backgroundPosition: `${interpolate(frame, [0, SCENE_FRAMES.cta], [0, 54])}px ${interpolate(frame, [0, SCENE_FRAMES.cta], [0, -36])}px`,
          maskImage:
            "radial-gradient(ellipse at 48% 54%, #000 0%, transparent 75%)",
        }}
      />
      <ChessParticles count={34} opacity={0.5} />

      <Interactive.Div
        name="CTA • App icon"
        style={{
          position: "absolute",
          left: 150,
          top: isLaunch ? 316 : 330,
          width: isLaunch ? 270 : 300,
          height: isLaunch ? 270 : 300,
          borderRadius: isLaunch ? 60 : 66,
          overflow: "hidden",
          opacity: enter,
          scale: interpolate(enter, [0, 1], [0.72, 1]),
          rotate: `${interpolate(enter, [0, 1], [-8, 0])}deg`,
          boxShadow: `0 0 0 2px rgba(244,247,244,0.16), 0 0 96px ${COLORS.green}55, 0 44px 70px rgba(0,0,0,0.62)`,
        }}
      >
        <CanvasImage
          name="CTA icon image"
          showInTimeline={false}
          src={MEDIA.appIcon}
          width={isLaunch ? 270 : 300}
          height={isLaunch ? 270 : 300}
          fit="cover"
          style={{ width: "100%", height: "100%" }}
        />
      </Interactive.Div>

      <Interactive.Div
        name={isLaunch ? "CTA • Launch copy" : "CTA • Coming soon copy"}
        style={{
          position: "absolute",
          left: isLaunch ? 500 : 520,
          top: isLaunch ? 236 : 246,
          width: isLaunch ? 765 : 1190,
          opacity: enter,
          translate: `${interpolate(enter, [0, 1], [54, 0])}px 0px`,
        }}
      >
        <div
          style={{
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 22,
            color: COLORS.green,
            textTransform: "uppercase",
            letterSpacing: 6,
            marginBottom: 20,
          }}
        >
          Coach Dinosaur • Endgame Trainer
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontWeight: 700,
            fontSize: isLaunch ? 86 : 92,
            lineHeight: 0.98,
            letterSpacing: -4,
            textWrap: "balance",
          }}
        >
          {isLaunch
            ? "Train smarter. Play stronger."
            : "Your next move starts soon."}
        </div>
        <div
          style={{
            marginTop: 28,
            color: COLORS.muted,
            fontFamily: BODY_FONT,
            fontWeight: 500,
            fontSize: 37,
            letterSpacing: -0.6,
          }}
        >
          {isLaunch ? "Download on Google Play" : "Coming soon on Google Play"}
        </div>
      </Interactive.Div>

      {isLaunch ? (
        <>
          <Interactive.Div
            name="CTA • Official Google Play badge"
            style={{
              position: "absolute",
              left: 492,
              top: 726,
              width: 420,
              height: 162,
              opacity: enter,
              translate: `0px ${interpolate(enter, [0, 1], [34, 0])}px`,
            }}
          >
            <CanvasImage
              name="Official badge image"
              showInTimeline={false}
              src={MEDIA.googlePlayBadge}
              width={646}
              height={250}
              fit="contain"
              style={{ width: 420, height: 162 }}
            />
          </Interactive.Div>
          <Interactive.Div
            name="CTA • Store QR"
            style={{
              position: "absolute",
              right: 176,
              top: 244,
              width: 398,
              padding: 22,
              borderRadius: 32,
              background: COLORS.white,
              opacity: enter,
              scale: interpolate(enter, [0, 1], [0.82, 1]),
              boxShadow: `0 0 0 2px rgba(244,247,244,0.20), 0 0 84px ${COLORS.blue}44, 0 44px 70px rgba(0,0,0,0.62)`,
            }}
          >
            <QRCodeSVG
              value={storeUrl}
              size={354}
              level="H"
              marginSize={4}
              bgColor={COLORS.white}
              fgColor={COLORS.ink}
              title="Google Play download link"
              style={{ display: "block" }}
            />
            <div
              style={{
                marginTop: 15,
                color: COLORS.ink,
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 700,
                textAlign: "center",
                letterSpacing: 0.4,
              }}
            >
              Scan to download
            </div>
          </Interactive.Div>
        </>
      ) : (
        <Interactive.Div
          name="CTA • Pre-launch status"
          style={{
            position: "absolute",
            left: 520,
            top: 760,
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "17px 26px",
            border: `1px solid ${COLORS.gold}88`,
            borderRadius: 999,
            background: "rgba(19,25,28,0.72)",
            color: COLORS.gold,
            fontFamily: BODY_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 1.2,
            opacity: enter,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: 99,
              background: COLORS.gold,
              boxShadow: `0 0 20px ${COLORS.gold}`,
            }}
          />
          Pre-launch preview
        </Interactive.Div>
      )}
    </AbsoluteFill>
  );
};
