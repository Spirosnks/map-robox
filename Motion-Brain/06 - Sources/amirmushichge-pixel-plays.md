---
type: source
source: amirmushichge/pixel-plays
url: https://github.com/amirmushichge/pixel-plays
licence: MIT (code) — musiques .mp3 NON libres (Suno), sauf cricket.mp3
tags: [source, pixel-art, isometric, canvas, procedural, web-audio]
---
# amirmushichge / pixel-plays

> Mini-jeux navigateur en **dioramas isométriques pixel art**, chacun une page HTML de JavaScript pur avec son propre rasteriseur logiciel (pas d'assets image, pas de build). Ce n'est pas une skill motion, mais une **direction artistique codée** très bien documentée.

## Fiche
- **URL** : https://github.com/amirmushichge/pixel-plays — site : https://pixelplays.games/ (commit vu : 2026-12-05)
- **Licence** : MIT pour le code. ⚠️ `MUSIC.md` : les `.mp3` sont générés avec Suno et **non réutilisables** hors du projet (exception : `cricket/cricket.mp3`, synthétisé par code, MIT). Les chansons « synth » écrites en code sont MIT.
- **Contenu** : `engine.js` (caméra ortho 30°, z-buffer, rampes de couleur, ombres, contours, personnages, arbres, vent), `shell.js` (menu, règles, crédits, musique, mini-séquenceur Web Audio), 8 jeux (`balote`, `stari-most`, `laundry`, `tie-break`, `mini-ramp`, `frescobol`, `cricket`, `snowball-fight`), `site/build.mjs`.

## Qualité : 3.5/5 (pour notre usage)
- ✅ Règles visuelles explicites et chiffrées (canvas 360×280, 4 niveaux d'ombre, Bayer 4×4, vent à 8 fps, rampes teintées violet/jaune).
- ✅ Respect de `prefers-reduced-motion` dans le moteur.
- ✅ Séquenceur musical minimal en code (format de note `[beat, beats, midi, velocity]`).
- ⚠️ Hors cœur de sujet (jeu interactif, pas vidéo) ; pas de SKILL.md.

## À quoi ça sert pour nous
- Recette de **look pixel art iso** pour des motion graphics rétro/lo-fi → [[Pixel Plays - Règles visuelles pixel art isométrique]].
- Idées de couleur : rampes hue-shiftées → [[Couleur et contraste]].
- Animation « en pas » (on twos / 8 fps) pour un rendu dessiné à la main → [[Timing et durées]].

## Notes dérivées
- [[Pixel Plays - index]], [[Pixel Plays - Règles visuelles pixel art isométrique]]

## 💎 À retenir
Une leçon de style transposable : basse résolution + upscale entier, ombres dures, rampes hue-shiftées, mouvement ambiant quantifié en pixels entiers à 8 fps.
