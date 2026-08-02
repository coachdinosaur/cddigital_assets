import { Composition, Folder } from "remotion";
import { z } from "zod";
import "./index.css";
import { FPS, HEIGHT, STORE_URL, TOTAL_FRAMES, WIDTH } from "./constants";
import { EndgamePromo, type PromoProps } from "./Promo";

const promoSchema = z.object({
  ctaMode: z.enum(["coming-soon", "google-play"]),
  storeUrl: z.string().url(),
});

const comingSoonProps = {
  ctaMode: "coming-soon",
  storeUrl: STORE_URL,
} satisfies PromoProps;

const googlePlayProps = {
  ctaMode: "google-play",
  storeUrl: STORE_URL,
} satisfies PromoProps;

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Coach-Dinosaur-Marketing-Video">
      <Composition
        id="EndgamePromo-ComingSoon"
        component={EndgamePromo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={promoSchema}
        defaultProps={comingSoonProps}
      />
      <Composition
        id="EndgamePromo-GooglePlay"
        component={EndgamePromo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        schema={promoSchema}
        defaultProps={googlePlayProps}
      />
    </Folder>
  );
};
