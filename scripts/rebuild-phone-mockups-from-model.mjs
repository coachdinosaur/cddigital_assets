import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const sourceDir = path.resolve(process.argv[2] ?? "../for_video");
const backupDir = path.resolve(
  process.argv[3] ?? path.join(sourceDir, "_backup_luna_faulty_20260801"),
);
const outputDirs = process.argv.slice(4).map((dir) => path.resolve(dir));

if (outputDirs.length === 0) {
  throw new Error(
    "Usage: node scripts/rebuild-phone-mockups-from-model.mjs <source-dir> <backup-dir> <output-dir> [output-dir]",
  );
}

const MODEL = {
  file: "phone_mockup_01_dashboard_transparent.png",
  x: 44,
  y: 20,
  width: 438,
  height: 900,
};

const TARGET = {
  canvasWidth: 799,
  canvasHeight: 900,
  x: 243,
  y: 108,
  width: 317,
  height: 654,
};

const DISPLAY = {
  left: 9,
  top: 9,
  rightExclusive: 303,
  bottomExclusive: 645,
  radius: 25,
};

const isAffectedPortrait = (name) => {
  const match = /^phone_mockup_(\d{2})_.*\.png$/i.exec(name);
  if (!match) return false;
  const index = Number(match[1]);
  return index >= 7 && index <= 31 && index !== 8;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getPixel = (png, x, y) => {
  const offset = (y * png.width + x) * 4;
  return [
    png.data[offset],
    png.data[offset + 1],
    png.data[offset + 2],
    png.data[offset + 3],
  ];
};

const setPixel = (png, x, y, rgba) => {
  const offset = (y * png.width + x) * 4;
  png.data[offset] = rgba[0];
  png.data[offset + 1] = rgba[1];
  png.data[offset + 2] = rgba[2];
  png.data[offset + 3] = rgba[3];
};

const samplePremultiplied = (png, x, y) => {
  const x0 = clamp(Math.floor(x), 0, png.width - 1);
  const y0 = clamp(Math.floor(y), 0, png.height - 1);
  const x1 = clamp(x0 + 1, 0, png.width - 1);
  const y1 = clamp(y0 + 1, 0, png.height - 1);
  const tx = x - Math.floor(x);
  const ty = y - Math.floor(y);
  const weights = [
    [(1 - tx) * (1 - ty), x0, y0],
    [tx * (1 - ty), x1, y0],
    [(1 - tx) * ty, x0, y1],
    [tx * ty, x1, y1],
  ];
  let alpha = 0;
  let red = 0;
  let green = 0;
  let blue = 0;

  for (const [weight, sampleX, sampleY] of weights) {
    const [r, g, b, a] = getPixel(png, sampleX, sampleY);
    const normalizedAlpha = a / 255;
    alpha += weight * normalizedAlpha;
    red += weight * r * normalizedAlpha;
    green += weight * g * normalizedAlpha;
    blue += weight * b * normalizedAlpha;
  }

  if (alpha <= 0) return [0, 0, 0, 0];
  return [
    Math.round(red / alpha),
    Math.round(green / alpha),
    Math.round(blue / alpha),
    Math.round(alpha * 255),
  ];
};

const cropAndResize = (png, crop, width, height) => {
  const output = new PNG({ width, height, colorType: 6 });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const sourceX = crop.x + ((x + 0.5) * crop.width) / width - 0.5;
      const sourceY = crop.y + ((y + 0.5) * crop.height) / height - 0.5;
      setPixel(output, x, y, samplePremultiplied(png, sourceX, sourceY));
    }
  }
  return output;
};

const roundedRectCoverage = (x, y, rect) => {
  const centerX = (rect.left + rect.rightExclusive) / 2;
  const centerY = (rect.top + rect.bottomExclusive) / 2;
  const halfWidth = (rect.rightExclusive - rect.left) / 2;
  const halfHeight = (rect.bottomExclusive - rect.top) / 2;
  const qx = Math.abs(x + 0.5 - centerX) - (halfWidth - rect.radius);
  const qy = Math.abs(y + 0.5 - centerY) - (halfHeight - rect.radius);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  const signedDistance = outside + inside - rect.radius;
  return clamp(0.5 - signedDistance, 0, 1);
};

const compositeScreen = (modelPhone, sourcePhone) => {
  const output = PNG.sync.read(PNG.sync.write(modelPhone));
  for (let y = DISPLAY.top; y < DISPLAY.bottomExclusive; y++) {
    for (let x = DISPLAY.left; x < DISPLAY.rightExclusive; x++) {
      const coverage = roundedRectCoverage(x, y, DISPLAY);
      if (coverage <= 0) continue;
      const model = getPixel(output, x, y);
      const source = getPixel(sourcePhone, x, y);
      const sourceAlpha = (source[3] / 255) * coverage;
      const modelAlpha = model[3] / 255;
      const outAlpha = sourceAlpha + modelAlpha * (1 - sourceAlpha);
      if (outAlpha <= 0) {
        setPixel(output, x, y, [0, 0, 0, 0]);
        continue;
      }
      setPixel(output, x, y, [
        Math.round(
          (source[0] * sourceAlpha + model[0] * modelAlpha * (1 - sourceAlpha)) /
            outAlpha,
        ),
        Math.round(
          (source[1] * sourceAlpha + model[1] * modelAlpha * (1 - sourceAlpha)) /
            outAlpha,
        ),
        Math.round(
          (source[2] * sourceAlpha + model[2] * modelAlpha * (1 - sourceAlpha)) /
            outAlpha,
        ),
        Math.round(outAlpha * 255),
      ]);
    }
  }
  return output;
};

const placePhone = (phone) => {
  const output = new PNG({
    width: TARGET.canvasWidth,
    height: TARGET.canvasHeight,
    colorType: 6,
    fill: true,
  });
  output.data.fill(0);
  for (let y = 0; y < phone.height; y++) {
    for (let x = 0; x < phone.width; x++) {
      setPixel(output, TARGET.x + x, TARGET.y + y, getPixel(phone, x, y));
    }
  }
  return output;
};

const model = PNG.sync.read(fs.readFileSync(path.join(sourceDir, MODEL.file)));
const modelPhone = cropAndResize(model, MODEL, TARGET.width, TARGET.height);
const files = fs.readdirSync(backupDir).filter(isAffectedPortrait).sort();

if (files.length !== 23) {
  throw new Error(`Expected 23 source screens in backup, found ${files.length}`);
}

for (const outputDir of outputDirs) {
  fs.mkdirSync(outputDir, { recursive: true });
}

for (const file of files) {
  const original = PNG.sync.read(fs.readFileSync(path.join(backupDir, file)));
  if (
    original.width !== TARGET.canvasWidth ||
    original.height !== TARGET.canvasHeight
  ) {
    throw new Error(`${file}: expected 799x900 original`);
  }

  const sourcePhone = new PNG({
    width: TARGET.width,
    height: TARGET.height,
    colorType: 6,
  });
  for (let y = 0; y < TARGET.height; y++) {
    for (let x = 0; x < TARGET.width; x++) {
      setPixel(
        sourcePhone,
        x,
        y,
        getPixel(original, TARGET.x + x, TARGET.y + y),
      );
    }
  }

  const rebuilt = placePhone(compositeScreen(modelPhone, sourcePhone));
  const encoded = PNG.sync.write(rebuilt, {
    colorType: 6,
    inputColorType: 6,
    inputHasAlpha: true,
  });

  for (const outputDir of outputDirs) {
    fs.writeFileSync(path.join(outputDir, file), encoded);
  }
  console.log(`${file}|model=${MODEL.file}|screen=preserved`);
}

console.log(`outputs=${outputDirs.join(";")}`);
