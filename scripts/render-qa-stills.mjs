import fs from "node:fs";
import path from "node:path";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";

const storeUrl =
  "https://play.google.com/store/apps/details?id=com.chessmindacademy.endgametrainer";
const serveUrl = path.resolve("build");
const outputDir = path.resolve("out", "qa");
fs.mkdirSync(outputDir, { recursive: true });

const browser = await openBrowser("chrome", {
  chromeMode: "headless-shell",
  logLevel: "warn",
});

try {
  const comingSoonProps = { ctaMode: "coming-soon", storeUrl };
  const launchProps = { ctaMode: "google-play", storeUrl };
  const comingSoon = await selectComposition({
    serveUrl,
    id: "EndgamePromo-ComingSoon",
    inputProps: comingSoonProps,
    puppeteerInstance: browser,
    logLevel: "warn",
  });
  const launch = await selectComposition({
    serveUrl,
    id: "EndgamePromo-GooglePlay",
    inputProps: launchProps,
    puppeteerInstance: browser,
    logLevel: "warn",
  });

  await renderStill({
    composition: comingSoon,
    serveUrl,
    output: path.join(outputDir, "renderer-warmup.png"),
    frame: 0,
    imageFormat: "png",
    inputProps: comingSoonProps,
    puppeteerInstance: browser,
    overwrite: true,
    logLevel: "warn",
  });

  const sharedFrames = [108, 264, 360, 456, 552, 648, 744, 840];
  for (const frame of sharedFrames) {
    const output = path.join(
      outputDir,
      `coming-soon-frame-${String(frame).padStart(4, "0")}.png`,
    );
    await renderStill({
      composition: comingSoon,
      serveUrl,
      output,
      frame,
      imageFormat: "png",
      inputProps: comingSoonProps,
      puppeteerInstance: browser,
      overwrite: true,
      logLevel: "warn",
    });
    console.log(`Rendered shared frame ${frame}`);
  }

  for (const frame of [984, 1079]) {
    await renderStill({
      composition: comingSoon,
      serveUrl,
      output: path.join(
        outputDir,
        `coming-soon-frame-${String(frame).padStart(4, "0")}.png`,
      ),
      frame,
      imageFormat: "png",
      inputProps: comingSoonProps,
      puppeteerInstance: browser,
      overwrite: true,
      logLevel: "warn",
    });
    await renderStill({
      composition: launch,
      serveUrl,
      output: path.join(
        outputDir,
        `google-play-frame-${String(frame).padStart(4, "0")}.png`,
      ),
      frame,
      imageFormat: "png",
      inputProps: launchProps,
      puppeteerInstance: browser,
      overwrite: true,
      logLevel: "warn",
    });
    console.log(`Rendered both CTA variants at frame ${frame}`);
  }
} finally {
  await browser.close({ silent: true });
}
