---
type: workflow
source: multi (whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, iart-ai/motion-skills)
url: https://github.com/whaleyxbt/claude-motion
licence: notes originales
tags: [workflow, review, contact-sheet, qa, ffmpeg, playwright]
---
# Général — Boucle de revue par planches contact

> Comment vérifier une animation sans la « regarder » : extraire des images à des instants choisis, les tuiler avec leur horodatage en une seule image, passer une checklist, corriger, recommencer. Indispensable pour un agent, très utile pour un humain.

## Quand l'utiliser
Après **chaque** modification visuelle ou de timing ; avant toute livraison.

## Règles clés — la boucle
1. **Rendre vite** : demi-résolution (claude-motion `--scale=0.5`) ou plage seule à 8 fps × 0,25 (mattypark `preview.mjs`). Objectif : < 20 s par boucle.
2. **Échantillonner** :
   - une vignette **par beat, 0,3 s après** (état posé) — revue globale ;
   - un **scrub dense** (`--every 0.2`, ou 8 fps) sur chaque transition — collisions ;
   - début | milieu | fin — hook, raccord de boucle (iArt).
3. **Tuiler** avec horodatage (ffmpeg `tile` + `drawtext`, ou ImageMagick `montage`).
4. **Checklist**
   - Composition : un focal par frame, pas de collision (surtout sortant/entrant), safe area (60 px ; 9:16 : 220/420/140 px), frame 0 réelle.
   - Type : rien de rogné, lisible à 360 px de large, immobile pendant la lecture, police chargée (pas de FOUC).
   - Timing : tenues suffisantes, scènes chevauchées, sorties < entrées, pas de pop/flicker.
   - Cohérence : couleurs de la palette, même élément = même look.
   - Son : transitoires sur les beats (forme d'onde), −14 LUFS ±1, TP ≤ −1 dBTP.
   - Fichier : `ffprobe` résolution/fps/codec/durée conformes.
5. **Corriger, re-rendre, re-regarder.** Ne jamais annoncer une correction non re-rendue.
6. **Rapport** : ce qui a été vérifié, corrigé, et sur quelle planche.

## Patterns / Code
```bash
# Planche d'une vidéo : 1 image toutes les 0,5 s, 6 colonnes, horodatée
ffmpeg -v error -i draft.mp4 -vf "fps=2,scale=320:-2,drawtext=text='%{pts\:hms}':x=6:y=h-th-6:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.6,tile=6x4:padding=4:margin=4" -frames:v 1 sheet.jpg
# Instants précis
for t in 3.7 3.75 3.8; do ffmpeg -v error -ss $t -i draft.mp4 -frames:v 1 f_$t.png; done
ffmpeg -v error -i f_3.7.png -i f_3.75.png -i f_3.8.png -filter_complex hstack=inputs=3 scrub.png
# Remotion : still pleine résolution
npx remotion still MyComp out/still.png --frame=222
```
Page GSAP : harnais `?t=N` (`tl.pause(); tl.seek(t)`) puis `npx playwright screenshot "file://…/anim.html?t=1.5" f.png` ([[iArt - Boucle deliver-and-verify]]).

## Pièges à éviter
- Juger sur 3 stills aléatoires : les problèmes vivent entre les beats.
- Capturer pile sur le beat : mouvement en cours, faux positifs.
- Revoir le draft mais livrer un rendu final jamais regardé.

## Liens
[[Claude Motion - Boucle de revue visuelle]] · [[Motion Video Director - Pipeline de production]] · [[iArt - Boucle deliver-and-verify]] · [[Composition et hiérarchie]] · [[FFmpeg]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]]

## 💎 À retenir
Une vignette par beat à +0,3 s, un scrub à 0,2 s sur chaque transition, une checklist en 6 blocs, et rien n'est « corrigé » avant d'avoir été re-rendu et regardé.
