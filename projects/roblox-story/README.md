# "Et si tu arrêtais de jouer ?" film

Storytelling film for Builblox, 1920x1080 at 30 fps, built with Remotion: the hours spent playing Roblox, what real games earn and how Roblox pays (Game Passes, play time), what real
games earn (TrackBlox estimates), one sentence in the prompt box, four games built with Builblox, every device, the choice.

- `src/Video.tsx`: the scenes, in French and English (`LANG` in `src/t.ts`).
- `timing.py`: derives `src/t.ts` and `audio/layout.json` from the voice lines (`FILM_LANG=fr|en`).
- `make_audio.py`: mixes voice, music bed and effects into `public/soundtrack-<lang>.wav`.
- Not versioned: `audio/`, `public/thumbs/` (captures, stills), `public/clips/` (game footage), `public/soundtrack*.wav`.

Render: `npx remotion render src/index.ts Story out/et-si.mp4`
