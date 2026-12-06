---
type: workflow
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/motion-broll
licence: MIT
tags: [workflow, b-roll, talking-head, transcription, prores, ffmpeg, montage]
---
# B-roll - Cutaways motion sur une vidéo face caméra

> Pas-à-pas pour ajouter des cutaways et panneaux motion calés au mot près sur une vidéo face caméra, avec la skill [[Motion B-roll]] : setup → interview → inspection → plan validé → fragments → stills → rendu → composite et pages de revue. Optionnel : détourage et son.

## Quand l'utiliser
Vidéo YouTube/formation/podcast filmé où l'on veut illustrer les idées sans tourner de B-roll.

## Règles clés
1. **Setup (une fois)** : `bash $SKILL/scripts/setup.sh ./motion` → vérifie Node, Python 3, FFmpeg (avec `prores_ks`), numpy, installe Playwright + Chromium dans `motion/node_modules`. Lancer les scripts moteur avec `NODE_PATH=./motion/node_modules`.
2. **Interview (un tour)** : chemin vidéo → `motion/work/source.*` ; transcription SRT/VTT (sinon `faster-whisper`) ; densité (light 2–4 / medium 4–7 / heavy clips/min) ; look (défaut gris chaud + orange `#FF5A1F`, ou marque déposée dans `motion/inputs/`) ; à éviter/inclure.
3. **Inspection** :
   ```bash
   python3 $SKILL/scripts/inspect_video.py motion/work/source.mp4 motion/work
   python3 $SKILL/scripts/words.py transcript.srt > motion/work/words.txt
   ```
   Regarder `contact.png` ; lire `video.json` (fps, sections full/pip/black, boîte du sujet). `words.py` répartit chaque cue au prorata des caractères → **±0.2 s**.
4. **Plan** : tableau par clip (in–out, ligne, ce que fait la forme sur quels mots, traitement full/panel/rien, pourquoi). Règles : cutaway 3–10 s, jamais dans la 1re seconde du hook ni sur l'émotion, ≥ 2 s de visage entre deux ; panneau transparent dans l'espace vide (peut durer 15 s+). **Attendre la validation.**
5. **Construire** : un fragment par clip `motion/clips/NN-nom.html` (API : [[Motion B-roll - API du moteur]]), puis `python3 $SKILL/engine/build.py motion/dist motion/clips/*.html`. Temps local = temps du mot − in-point.
6. **Stills sur les mots clés** : `node $SKILL/engine/beats.js motion/dist/NN.html motion/work/NN.png 0.4 1.2 2.1 …` (états posés + 2 moments mi-morph). Panneaux rendus sur noir pour juger. Corriger, revérifier une fois.
7. **Rendu** : `node $SKILL/engine/render.js motion/dist/NN.html motion/out/NN-nom_0m32s40.mp4 30000/1001` — fps de la vidéo ; panneaux en `.mov` (ProRes 4444 alpha).
8. **Livraison** : écrire `motion/plan.json`, puis
   ```bash
   python3 $SKILL/scripts/composite.py motion/plan.json motion/out/preview.mp4
   python3 $SKILL/scripts/make_pages.py motion/plan.json motion/out/preview.mp4
   ```
   → `preview.mp4` (cuts secs, audio d'origine), `viewer.html`, `compare.html` (côte à côte / empilé / wipe), `TIMING.md`.
9. **Optionnel** : sonoriser avec [[Sound effects (passe son mesurée)]] (les in-points de `plan.json` donnent la cue list) ; détourer l'orateur avec [[Object separation (SAM 2)]] pour un panneau *derrière* lui.

## Patterns / Code
Composite (principe de `composite.py`) : chaque clip est prolongé par sa dernière frame (`tpad=stop_mode=clone`), décalé à son in-point (`setpts=PTS-STARTPTS+in/TB`) puis superposé avec `overlay=enable='between(t,in,out)'` ; audio réencodé en AAC 192k.
Nommage : `0m32s40` = 0:32.40 ; dans `TIMING.md`, timecodes `m:ss.cc`.

## Pièges à éviter
- PiP dont la boîte change de taille : `inspect_video.py` avertit → demander si c'est voulu, dimensionner pour la plus grande boîte ou couper le panneau au changement.
- Changements importants au milieu d'une cue SRT : la dérive d'estimation est maximale → viser premier/dernier mot.
- Les navigateurs ne lisent pas le ProRes : `make_pages.py` génère des previews MP4 sur fond noir pour les pages.
- Le preview n'est pas le master : l'utilisateur place les clips dans son NLE (transitions, mix).

## Liens
[[Motion B-roll]] · [[Motion B-roll - API du moteur]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[FFmpeg]] · [[Rythme et sync audio]] · [[After Effects]] (alternative manuelle)

## 💎 À retenir
Le pipeline tient sur **deux validations humaines** (le plan, puis les stills) et un **nommage par in-point** qui rend les clips posables à l'aveugle dans n'importe quel éditeur. Les panneaux alpha ProRes 4444 sont ce qui distingue ce workflow des simples cutaways.
