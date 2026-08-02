import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";

const inputDir = path.resolve(process.argv[2] ?? "../for_video");
const files = fs
  .readdirSync(inputDir)
  .filter((name) => {
    const match = /^phone_mockup_(\d{2})_.*\.png$/i.exec(name);
    if (!match) return false;
    const index = Number(match[1]);
    return index >= 7 && index <= 31 && index !== 8;
  })
  .sort();

for (const file of files) {
  const png = PNG.sync.read(fs.readFileSync(path.join(inputDir, file)));
  let minX = png.width;
  let minY = png.height;
  let maxX = -1;
  let maxY = -1;
  let opaque = 0;
  let partial = 0;

  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const alpha = png.data[(y * png.width + x) * 4 + 3];
      if (alpha === 0) continue;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
      if (alpha === 255) opaque++;
      else partial++;
    }
  }

  console.log(
    [
      file,
      `${png.width}x${png.height}`,
      `bounds=${minX},${minY}-${maxX},${maxY}`,
      `visible=${maxX - minX + 1}x${maxY - minY + 1}`,
      `opaque=${opaque}`,
      `partial=${partial}`,
    ].join("|"),
  );
}
