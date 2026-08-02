import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [inputArg, outputArg] = process.argv.slice(2);

if (!inputArg || !outputArg) {
  throw new Error(
    "Usage: npm run finalize -- <raw-video.mp4> <final-video.mp4>",
  );
}

const input = path.resolve(inputArg);
const output = path.resolve(outputArg);
const ffmpeg = path.resolve(
  "node_modules",
  "@remotion",
  "compositor-win32-x64-msvc",
  "ffmpeg.exe",
);

if (!fs.existsSync(input)) {
  throw new Error(`Input does not exist: ${input}`);
}
if (!fs.existsSync(ffmpeg)) {
  throw new Error(`Remotion FFmpeg binary does not exist: ${ffmpeg}`);
}
if (input === output) {
  throw new Error("Use different input and output paths for safe finalization");
}

const result = spawnSync(
  ffmpeg,
  [
    "-y",
    "-i",
    input,
    "-map",
    "0:v:0",
    "-map",
    "0:a:0",
    "-c:v",
    "copy",
    "-af",
    "atrim=0:45,asetpts=PTS-STARTPTS",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-t",
    "45.000",
    "-movflags",
    "+faststart",
    output,
  ],
  { stdio: "inherit" },
);

if (result.status !== 0) {
  throw new Error(`Finalization failed with exit code ${result.status}`);
}

console.log(`Finalized exact 45-second video: ${output}`);
