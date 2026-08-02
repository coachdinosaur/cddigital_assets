# Coach Dinosaur Marketing Video

Editable Remotion source for the 45-second, 1920x1080, 24 fps Coach Dinosaur campaign video.

## Compositions

- `EndgamePromo-ComingSoon` -- pre-launch ending with no QR or download claim.
- `EndgamePromo-GooglePlay` -- launch ending with the official English Google Play badge and a high-error-correction QR.

Both compositions share frames 0-887. Only frames 888-1079 use the editable `ctaMode` prop.

```ts
type PromoProps = {
  ctaMode: "coming-soon" | "google-play";
  storeUrl: string;
};
```

## Commands

```bash
npm run dev
npm run lint
npm run render:coming-soon:raw
npm run finalize -- out/coach-dinosaur-coming-soon.raw.mp4 out/coach-dinosaur-coming-soon.mp4
npm run render:google-play:raw
npm run finalize -- out/coach-dinosaur-google-play.raw.mp4 out/coach-dinosaur-google-play.mp4
```

The finalization step stream-copies the H.264 picture unchanged and trims only AAC packet padding so the MP4 container, video track, and audio track all end at exactly 45.000 seconds.

## Editing notes

- Every storyboard beat is a named scene file under `src/scenes` and a named Studio timeline row.
- Phone crop presets live in `src/components/PhoneMockup.tsx`.
- Timing, palette, media paths, and the store URL live in `src/constants.ts`.
- The supplied 10-second montage background is muted and runs for exactly 480 frames (two loops).
- The source coach tracks remain attached to their original clips. `Checkmate Overture` is mixed independently in `src/Promo.tsx`.
- Raw campaign media is copied into `public/media`; the app repository is not modified.
- Inter and Manrope font licenses are preserved in `public/licenses`.
- `public/brand/google-play-badge-en.png` is the official English badge downloaded from Google Play's brand host.
- QA helpers under `scripts` render the requested stills, audit scene boundaries, verify H.264/AAC metadata, and decode the finished launch QR.

The launch export should remain private until the Google Play store page is public.
