import { staticFile } from "remotion";

export const FPS = 24;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 1080;
export const SHARED_CUT_END = 887;
export const CTA_START = 888;

export const STORE_URL =
  "https://play.google.com/store/apps/details?id=com.chessmindacademy.endgametrainer";

export const COLORS = {
  ink: "#05080A",
  card: "#13191C",
  green: "#78C8A8",
  gold: "#E4C46B",
  blue: "#6E9EEB",
  white: "#F4F7F4",
  muted: "#B4C0BF",
} as const;

export const MEDIA = {
  initialScene: staticFile(
    "media/Initial_Scene_-_2026-08-01_202608011536.mp4",
  ),
  coachPresents: staticFile(
    "media/Coach_Dinosaur_presents_app_202608011438.mp4",
  ),
  appReveal: staticFile(
    "media/Promotional_video_app_screen_202608011331.mp4",
  ),
  montageBackground: staticFile(
    "media/Abstract_gradient_background_video_202608011552.mp4",
  ),
  music: staticFile("media/Checkmate Overture.m4a"),
  appIcon: staticFile("media/new_app_icon.png"),
  googlePlayBadge: staticFile("brand/google-play-badge-en.png"),
  dashboard: staticFile("media/phone_mockup_01_dashboard_transparent.png"),
  featureHub: staticFile("media/phone_mockup_10_features_transparent.png"),
  puzzlePortrait: staticFile("media/phone_mockup_07_puzzle_1_transparent.png"),
  puzzleLandscape: staticFile("media/phone_mockup_08_puzzle_2_transparent.png"),
  openingOverview: staticFile("media/phone_mockup_22_opening_transparent.png"),
  openingTrainer: staticFile(
    "media/phone_mockup_23_opening_trainer_transparent.png",
  ),
  lessons: staticFile("media/phone_mockup_20_lessons_transparent.png"),
  lessonText: staticFile("media/phone_mockup_21_lesson_text_transparent.png"),
  progress: staticFile("media/phone_mockup_18_progress_transparent.png"),
  assessment: staticFile("media/phone_mockup_27_assessment_transparent.png"),
  assessmentBoard: staticFile(
    "media/phone_mockup_28_assessment_board_transparent.png",
  ),
  masterBoard: staticFile("media/phone_mockup_24_master_transparent.png"),
} as const;

export const SCENE_FRAMES = {
  initial: 216,
  presents: 96,
  reveal: 96,
  plan: 96,
  practice: 96,
  repertoire: 96,
  lessons: 96,
  assessment: 96,
  cta: 192,
} as const;
