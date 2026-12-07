# TrackBlox film

Dark, blue-accent product film for TrackBlox (Builblox), 1920x1080 at 30 fps, built with Remotion.

- `src/Video.tsx`: the twelve scenes. Figures are the ones TrackBlox displayed on the capture day.
- `retime.py`: derives `src/t.ts` (frame of each spoken phrase) from the voice alignment in `audio/`.
- `make_audio.py`: mixes voice, music and effects into `public/soundtrack.wav`.
- `public/thumbs/` (not versioned): game thumbnails captured from the TrackBlox pages.

Render: `npx remotion render src/index.ts TrackBlox out/trackblox.mp4`
