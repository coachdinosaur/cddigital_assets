/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setAudioCodec("aac");
Config.setAudioBitrate("192k");
Config.setPixelFormat("yuv420p");
Config.setCrf(18);
Config.setX264Preset("medium");
Config.setColorSpace("bt709");
