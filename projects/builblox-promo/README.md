# Builblox — promo 21 s (Remotion)

Vidéo 1920×1080, 30 fps, 630 frames. 5 scènes calées sur 120 BPM (1 temps = 15 frames).

| Scène | Frames | Contenu |
|---|---|---|
| Hook | 0–90 | Cube qui tombe (squash), « Dis ton idée. » |
| Prompt | 90–240 | Boîte de prompt, frappe, curseur, clic, charge |
| Build | 240–390 | Map isométrique qui se construit, checklist, barre de progression |
| Result | 390–510 | « Repars avec ton jeu Roblox. », cartes de jeux |
| CTA | 510–630 | Logo, confettis, bouton builblox.com |

## Rendre
```bash
npm install
python3 make_audio.py && ffmpeg -y -i audio/mix_raw.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 public/soundtrack.wav
npx remotion render src/index.ts BuilbloxPromo out/builblox-promo.mp4 --crf=16
```
(`--browser-executable=<chrome-headless-shell>` si Remotion ne peut pas télécharger son navigateur.)

## Sources
- Musique : synthèse procédurale (`make_audio.py`). SFX : banque CC0 de Barty-Bart/motion-graphics (Freesound CC0, Kenney CC0).
- Logo, images et textes : builblox.com. Polices : Playfair Display, Poppins (OFL).
- Règles appliquées : voir `Motion-Brain/` (easing expo-out, stagger, trauma², whoosh 2 frames avant, riser → hit, −16 LUFS).
