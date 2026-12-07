# builblox-launch

Film de lancement Builblox en Remotion (1920×1080, 30 fps). Script : `SCRIPT.md`.

- `src/fx.tsx` : fond aurora, bordure lumineuse, shimmer, logo Lovable (styles repris d'Aceternity UI et de 21st.dev, ré-animés image par image).
- `src/ui.tsx` : cadre prompt, fenêtre du studio, visuels des cartes.
- `src/Video.tsx` : scènes et timeline.
- `make_audio.py` : musique, bruitages et ducking sous la voix (`public/soundtrack.wav`).
- `public/cap/` (captures du compte) n'est pas versionné : à refaire depuis le studio en ligne.

Rendu : `npx remotion render src/index.ts BuilbloxLaunch out/builblox-launch.mp4 --frames=0-1099` (le film est recalé sur la voix par `src/warp.json`, durée utile 1100 images)
