# Hey Builblox film

Voice-prompt product film for Builblox, 1920x1080 at 30 fps, built with Remotion: a spoken request, five
references dragged into the prompt, the build, then the finished game being tested.

- `src/Video.tsx`: the scenes, in English and French (`LANG` in `src/t.ts`).
- `timing.py`: derives `src/t.ts` and `audio/layout.json` from the three voice lines (`FILM_LANG=en|fr`).
- `make_audio.py`: mixes voice, intro bed, effects and the gameplay trailer audio into `public/soundtrack*.wav`.
- Not versioned: `audio/`, `public/thumbs/` (reference images, stills), `public/clips/` (gameplay trailer),
  `public/soundtrack*.wav`.

Render: `npx remotion render src/index.ts HeyBuilblox out/hey-builblox.mp4`
