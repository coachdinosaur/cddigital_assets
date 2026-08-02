import fs from "node:fs";
import jsQR from "jsqr";
import { PNG } from "pngjs";

const expected =
  "https://play.google.com/store/apps/details?id=com.chessmindacademy.endgametrainer";
const input = process.argv[2];
const expectNone = process.argv[3] === "--expect-none";

if (!input) {
  throw new Error("Usage: node scripts/verify-qr.mjs <rendered-cta-still.png>");
}

const png = PNG.sync.read(fs.readFileSync(input));
const decoded = jsQR(
  new Uint8ClampedArray(png.data),
  png.width,
  png.height,
  { inversionAttempts: "dontInvert" },
);

if (expectNone) {
  if (decoded) {
    throw new Error(`Unexpected QR code found in ${input}: ${decoded.data}`);
  }
  console.log(`No QR code detected: ${input}`);
  process.exit(0);
}

if (!decoded) {
  throw new Error(`No QR code could be decoded from ${input}`);
}

if (decoded.data !== expected) {
  throw new Error(`QR mismatch. Expected ${expected}, received ${decoded.data}`);
}

console.log(`QR verified: ${decoded.data}`);
