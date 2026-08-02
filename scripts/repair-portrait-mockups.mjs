import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const sourceDir = path.resolve(process.argv[2] ?? "../for_video");
const projectMediaDir = path.resolve(process.argv[3] ?? "public/media");
const backupDir = path.join(sourceDir, "_backup_luna_faulty_20260801");

const PHONE = {
  left: 243,
  top: 108,
  rightExclusive: 555,
  bottomExclusive: 762,
  radius: 50,
};

const isAffectedPortrait = (name) => {
  const match = /^phone_mockup_(\d{2})_.*\.png$/i.exec(name);
  if (!match) return false;
  const index = Number(match[1]);
  return index >= 7 && index <= 31 && index !== 8;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const roundedRectCoverage = (x, y) => {
  const centerX = (PHONE.left + PHONE.rightExclusive) / 2;
  const centerY = (PHONE.top + PHONE.bottomExclusive) / 2;
  const halfWidth = (PHONE.rightExclusive - PHONE.left) / 2;
  const halfHeight = (PHONE.bottomExclusive - PHONE.top) / 2;
  const px = x + 0.5;
  const py = y + 0.5;
  const qx = Math.abs(px - centerX) - (halfWidth - PHONE.radius);
  const qy = Math.abs(py - centerY) - (halfHeight - PHONE.radius);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  const signedDistance = outside + inside - PHONE.radius;
  return clamp(0.5 - signedDistance, 0, 1);
};

const files = fs.readdirSync(sourceDir).filter(isAffectedPortrait).sort();

if (files.length !== 23) {
  throw new Error(`Expected 23 affected portrait mockups, found ${files.length}`);
}

fs.mkdirSync(backupDir, { recursive: true });
fs.mkdirSync(projectMediaDir, { recursive: true });

for (const file of files) {
  const sourcePath = path.join(sourceDir, file);
  const backupPath = path.join(backupDir, file);
  const projectPath = path.join(projectMediaDir, file);

  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(sourcePath, backupPath);
  }

  const original = PNG.sync.read(fs.readFileSync(backupPath));
  if (original.width !== 799 || original.height !== 900) {
    throw new Error(`${file} is ${original.width}x${original.height}; expected 799x900`);
  }

  let changedAlphaPixels = 0;
  let changedRgbPixels = 0;

  for (let y = PHONE.top; y < PHONE.bottomExclusive; y++) {
    for (let x = PHONE.left; x < PHONE.rightExclusive; x++) {
      const offset = (y * original.width + x) * 4;
      const oldAlpha = original.data[offset + 3];
      const maskAlpha = Math.round(255 * roundedRectCoverage(x, y));
      const newAlpha = Math.min(oldAlpha, maskAlpha);
      if (newAlpha !== oldAlpha) {
        original.data[offset + 3] = newAlpha;
        changedAlphaPixels++;
      }
    }
  }

  const backup = PNG.sync.read(fs.readFileSync(backupPath));
  for (let offset = 0; offset < original.data.length; offset += 4) {
    if (
      original.data[offset] !== backup.data[offset] ||
      original.data[offset + 1] !== backup.data[offset + 1] ||
      original.data[offset + 2] !== backup.data[offset + 2]
    ) {
      changedRgbPixels++;
    }
  }

  if (changedRgbPixels !== 0) {
    throw new Error(`${file}: RGB data changed unexpectedly`);
  }

  const repaired = PNG.sync.write(original, {
    colorType: 6,
    inputColorType: 6,
    inputHasAlpha: true,
  });
  fs.writeFileSync(sourcePath, repaired);
  fs.writeFileSync(projectPath, repaired);
  console.log(`${file}|alpha_changed=${changedAlphaPixels}|rgb_changed=0`);
}

console.log(`backup=${backupDir}`);
console.log(`source=${sourceDir}`);
console.log(`project_media=${projectMediaDir}`);
