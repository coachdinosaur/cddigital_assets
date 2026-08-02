import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const localFont = (family: string, file: string, weight: string) => {
  void loadFont({
    family,
    url: staticFile(`fonts/${file}`),
    weight,
    format: "truetype",
    display: "block",
  });
};

localFont("Coach Manrope", "Manrope-Regular.ttf", "400");
localFont("Coach Manrope", "Manrope-Medium.ttf", "500");
localFont("Coach Manrope", "Manrope-SemiBold.ttf", "600");
localFont("Coach Manrope", "Manrope-Bold.ttf", "700");
localFont("Coach Inter", "Inter-Regular.ttf", "400");
localFont("Coach Inter", "Inter-Medium.ttf", "500");
localFont("Coach Inter", "Inter-SemiBold.ttf", "600");
localFont("Coach Inter", "Inter-Bold.ttf", "700");
localFont("Coach Inter", "Inter-ExtraBold.ttf", "800");

export const HEADING_FONT = '"Coach Manrope", Arial, sans-serif';
export const BODY_FONT = '"Coach Inter", Arial, sans-serif';
