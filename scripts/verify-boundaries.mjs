import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import { PNG } from "pngjs";

const storeUrl =
  "https://play.google.com/store/apps/details?id=com.chessmindacademy.endgametrainer";
const props = { ctaMode: "coming-soon", storeUrl };
const serveUrl = path.resolve("build");
const outputDir = path.resolve("out", "qa", "boundaries");
const boundaryPairs = [
  [215, 216],
  [311, 312],
  [407, 408],
  [503, 504],
  [599, 600],
  [695, 696],
  [791, 792],
  [887, 888],
];

fs.mkdirSync(outputDir, { recursive: true });

const measure = (file) => {
  const bytes = fs.readFileSync(file);
  const png = PNG.sync.read(bytes);
  let sum = 0;
  let sumSquares = 0;
  let samples = 0;
  for (let y = 0; y < png.height; y += 12) {
    for (let x = 0; x < png.width; x += 12) {
      const index = (png.width * y + x) * 4;
      const luma =
        png.data[index] * 0.2126 +
        png.data[index + 1] * 0.7152 +
        png.data[index + 2] * 0.0722;
      sum += luma;
      sumSquares += luma * luma;
      samples += 1;
    }
  }
  const mean = sum / samples;
  const deviation = Math.sqrt(sumSquares / samples - mean * mean);
  const hash = crypto.createHash("sha256").update(bytes).digest("hex");
  return { mean, deviation, hash };
};

const browser = await openBrowser("chrome", {
  chromeMode: "headless-shell",
  logLevel: "warn",
});

try {
  const composition = await selectComposition({
    serveUrl,
    id: "EndgamePromo-ComingSoon",
    inputProps: props,
    puppeteerInstance: browser,
    logLevel: "warn",
  });

  for (const [before, after] of boundaryPairs) {
    const beforeFile = path.join(outputDir, `frame-${before}.png`);
    const afterFile = path.join(outputDir, `frame-${after}.png`);
    for (const [frame, output] of [
      [before, beforeFile],
      [after, afterFile],
    ]) {
      await renderStill({
        composition,
        serveUrl,
        output,
        frame,
        imageFormat: "png",
        inputProps: props,
        puppeteerInstance: browser,
        overwrite: true,
        logLevel: "warn",
      });
    }

    const left = measure(beforeFile);
    const right = measure(afterFile);
    if (left.mean < 5 || right.mean < 5) {
      throw new Error(`Blank-looking frame detected at boundary ${before}/${after}`);
    }
    if (left.deviation < 2 || right.deviation < 2) {
      throw new Error(`Flat-looking frame detected at boundary ${before}/${after}`);
    }
    if (left.hash === right.hash) {
      throw new Error(`Frozen duplicate detected at boundary ${before}/${after}`);
    }
    console.log(
      `Boundary ${before}/${after} verified (luma ${left.mean.toFixed(1)}/${right.mean.toFixed(1)})`,
    );
  }
} finally {
  await browser.close({ silent: true });
}
