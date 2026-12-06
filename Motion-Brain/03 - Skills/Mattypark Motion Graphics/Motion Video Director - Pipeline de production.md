---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [production, workflow, ffmpeg, playwright, rendering, contact-sheet]
---
# Motion Video Director — Pipeline de production

> Le squelette opérationnel : étapes avec portes d'approbation, arborescence de projet, contrat de rendu déterministe, boucle de preview en planches contact, gestion des clés et des assets.

## Quand l'utiliser
Pour tout projet vidéo de plus de quelques secondes, surtout sur plusieurs sessions (reprise via `PROGRESS.md`).

## Règles clés

### Workflow (en **gras** = approbation utilisateur)
0. **Références + histoire** (obligatoire) : refs, message clé, audience, plateforme/format, durée, ton, CTA, assets de marque, must-have / must-avoid. Sans histoire + durée, on n'avance pas.
1. Brief : format (9:16 1080×1920 / 16:9 1920×1080 / 1:1), palette, polices, niveau d'intensité.
2. Script VO + bloc ElevenLabs → **approuver le script** → l'utilisateur renvoie le MP3 (`assets/vo/`).
3. Storyboard / shot list : par plan → temps, ligne VO, visuel, mouvement, transition, SFX, texte à l'écran.
4. Style board : palette (hex + rôles), polices, 3-4 frames fixes rendues depuis le code → **approuver le plan**.
5. Assets : intake VO (`ffprobe`, `volumedetect`, `ebur128`, transcription mot à mot faster-whisper, diff avec le script) → verrouiller `beats.json` ; stock, Lottie, SFX, mattes.
6. Preview : planches contact de chaque scène + MP4 basse résolution avec son → **approuver la preview**.
7. Rendu final : pleine résolution, mix, loudness, QA. Version verticale = re-mise en page native.

### Arborescence
```
<project>/
  PROJECT.md   PROGRESS.md   LOG.md   manifest.json
  plan/        script.md storyboard.md shotlist.md styleboard.png beats.json
  assets/      footage images lottie sfx music vo fonts
  models/      src/ (scenes/*.js, fx/*.js, data.js, render.js)
  cache/       renders/previews  renders/final (v1, v2…)
```
- `PROGRESS.md` : phase, version courante, fait / en cours / **prochaine étape concrète**, retours non traités, décisions, fichiers clés. Court, réécrit (≠ `LOG.md` append-only).
- `manifest.json` : chaque asset → chemin, URL source, licence, auteur, `use: final | reference-only`.
- Ne jamais écraser un rendu approuvé (`_v1`, `_v2`…).

### Contrat de rendu (dès le jour 1)
`src/render.js --from <s> --to <s> --fps <n> --scale <0-1> --out <dir> [--jpg]`. Chaque frame ne dépend **que de t** : pas de timers, pas de random non seedé, pas d'état entre frames → une frame de preview = la frame finale en plus petit.
Pipeline : `drawFrame(t)` (Canvas/Three.js) → Playwright headless, temps avancé frame par frame → `ffmpeg -f image2pipe -r 30 -i - -c:v libx264 -pix_fmt yuv420p -crf 18` → mux audio.

### Boucle de preview (après CHAQUE changement)
1. `node scripts/preview.mjs <from> <to>` (défaut 8 fps, échelle 0.25, 6 colonnes) → `renders/previews/sheet_<from>-<to>.jpg`, horodatage sous chaque vignette.
2. Regarder la planche : cadrage, safe area, chevauchements, lisibilité, trous d'easing, pops/flicker, continuité au cut.
3. Corriger → relancer la même plage. `--mp4` pour un clip basse déf avec le son.
4. Avant le final : planches sur toute la durée (blocs de 10 s). Objectif : **une boucle < 20 s**.

### Preflight et clés
- Table `Outil | ✅/❌ | Version | Action` ; chaque ❌ → demander (installer / ignorer / alternative).
- L'agent **crée** `.env` (slots vides, ajouté au `.gitignore`), l'utilisateur colle ses clés et sauvegarde ; on ne rapporte que « ✅ PIXABAY_API_KEY renseignée », jamais les valeurs.
- Demucs installé par défaut (CPU ≈ 300 Mo, modèle `htdemucs` ≈ 80 Mo) : séparer VO / musique / SFX d'une référence ou nettoyer une VO.

### Chasse d'assets (Playwright MCP)
Ordre : APIs à licence claire (Pexels, Pixabay, Freesound CC0, LottieFiles) → sites libres → Pinterest/Behance/Dribbble **pour référence**. Écrire le brief + 3-5 requêtes, regarder des captures, ouvrir 3-6 candidats, remonter à la source originale, télécharger en pleine résolution, vérifier `ffprobe`, montrer une planche, journaliser. ≤ ~30 téléchargements/session, ne jamais retirer de filigrane ni contourner un paywall.

## Patterns / Code
Analyse d'une vidéo de référence (≤ 15 s), principe de `analyze_ref.sh` :
```bash
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of compact ref.mp4
ffmpeg -t 15 -i ref.mp4 -vf "fps=4,scale=270:-2" f/%03d.jpg                 # planche 4 fps
ffmpeg -t 15 -i ref.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*"  # cuts
ffmpeg -t 15 -i ref.mp4 -lavfi "showspectrumpic=s=1500x400:legend=1:scale=log:fscale=log" spectro.png
python3 -m demucs -n htdemucs --two-stems=vocals -o stems ref.wav             # VO vs reste
```

## Pièges à éviter
- Vérifier avec 3 stills au hasard : ce qui se passe *entre* (carte qui passe derrière un texte) échappe.
- `Math.random()` ou `Date.now()` dans une scène : preview ≠ final.
- Polices non chargées à la frame 0 : `await document.fonts.ready` avant de rendre.

## Liens
[[Général - Brief à rendu motion design]] · [[Général - Rendu déterministe image par image]] · [[Général - Boucle de revue par planches contact]] · [[FFmpeg]] · [[Motion Video Director - index]]

## 💎 À retenir
Trois portes (script, plan, preview), un `PROGRESS.md` toujours vrai, un rendu fonction pure de `t`, et une planche contact après chaque modification.
