# Builblox — film « classique » (35,2 s)

Fond blanc, texte noir, logo Builblox, cadre prompt avec frappe clavier, carrousel 3D des jeux filmés, interface (chat à gauche, jeu à droite), modèles IA, appareils, fin.

- `src/t.ts` : image de chaque phrase de la voix (30 i/s). `src/Video.tsx` : scènes. `src/ui.tsx` : cadre prompt, fenêtre, interface.
- `make_audio.py` : voix (une prise, replacée avec quatre respirations) + musique + bruitages → `public/soundtrack.wav`.
- Non versionnés : `public/clips/` (extraits des rushs, 600 px, 228 images par jeu), `public/cap/` (captures du compte), `node_modules` (lien vers `../builblox-launch`).

Rendu : `npx remotion render src/index.ts BuilbloxClassic out/raw.mp4 --crf=16`, puis `ffmpeg -i out/raw.mp4 -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 192k out/builblox-classic.mp4`.
