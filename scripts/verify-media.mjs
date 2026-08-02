import path from "node:path";
import { FilePathSource, Input, MP4 } from "mediabunny";

const files = process.argv.slice(2);

if (files.length === 0) {
  throw new Error("Usage: node scripts/verify-media.mjs <video.mp4> [video.mp4]");
}

for (const file of files) {
  const absolute = path.resolve(file);
  const input = new Input({
    source: new FilePathSource(absolute),
    formats: [MP4],
  });

  try {
    if (!(await input.canRead())) {
      throw new Error(`${absolute} is not a readable MP4`);
    }
    const [duration, mimeType, video, audio] = await Promise.all([
      input.computeDuration(),
      input.getMimeType(),
      input.getPrimaryVideoTrack(),
      input.getPrimaryAudioTrack(),
    ]);

    if (!video || !audio) {
      throw new Error(`${absolute} must contain both video and audio tracks`);
    }

    const [
      width,
      height,
      videoCodec,
      videoCodecString,
      videoStats,
      videoDuration,
      audioCodec,
      audioCodecString,
      audioDuration,
      sampleRate,
      channels,
    ] = await Promise.all([
      video.getDisplayWidth(),
      video.getDisplayHeight(),
      video.getCodec(),
      video.getCodecParameterString(),
      video.computePacketStats(),
      video.computeDuration(),
      audio.getCodec(),
      audio.getCodecParameterString(),
      audio.computeDuration(),
      audio.getSampleRate(),
      audio.getNumberOfChannels(),
    ]);

    if (Math.abs(videoDuration - 45) > 0.001) {
      throw new Error(
        `${absolute} video duration is ${videoDuration}, expected 45 seconds`,
      );
    }
    if (duration > 45.02) {
      throw new Error(
        `${absolute} container duration is ${duration}, beyond one AAC packet of 45 seconds`,
      );
    }
    if (width !== 1920 || height !== 1080) {
      throw new Error(`${absolute} is ${width}×${height}, expected 1920×1080`);
    }
    if (Math.abs(videoStats.averagePacketRate - 24) > 0.01) {
      throw new Error(
        `${absolute} frame rate is ${videoStats.averagePacketRate}, expected 24`,
      );
    }
    if (videoStats.packetCount !== 1080) {
      throw new Error(
        `${absolute} has ${videoStats.packetCount} frames, expected 1080`,
      );
    }
    if (videoCodec !== "avc") {
      throw new Error(`${absolute} video codec is ${videoCodec}, expected H.264/AVC`);
    }
    if (audioCodec !== "aac") {
      throw new Error(`${absolute} audio codec is ${audioCodec}, expected AAC`);
    }

    console.log(
      JSON.stringify(
        {
          file: absolute,
          durationSeconds: duration,
          videoDurationSeconds: videoDuration,
          audioDurationSeconds: audioDuration,
          dimensions: `${width}x${height}`,
          frames: videoStats.packetCount,
          fps: videoStats.averagePacketRate,
          videoCodec,
          videoCodecString,
          audioCodec,
          audioCodecString,
          sampleRate,
          channels,
          mimeType,
        },
        null,
        2,
      ),
    );
  } finally {
    input.dispose();
  }
}
