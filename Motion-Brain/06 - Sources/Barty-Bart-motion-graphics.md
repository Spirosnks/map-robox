---
type: source
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics
licence: MIT (code) · SIL OFL 1.1 (polices Geist / Geist Mono) · ISC (tracés d'icônes Lucide) · CC0 1.0 (103 SFX + kit fournis) · Mixkit Free License (sons/musiques téléchargés à l'exécution, non inclus)
tags: [source, explainer, b-roll, sound-design, rotoscopie, html, playwright, ffmpeg]
---
# Barty-Bart/motion-graphics

> Dépôt de 6 skills Claude Code gratuites pour la vidéo motion faite en code, par Bart (communauté Skool « Bart's AI Workshop »). Commit analysé : `3d83d98` (13 oct. 2026).

## Quand l'utiliser
Référence pour : explainers produit rendus en MP4, B-roll motion calé sur la transcription, détourage vidéo local, passe son mesurée et banque SFX CC0.

## Règles clés
**Contenu**
| Skill | Fichiers | Ce que c'est |
|---|---|---|
| `explainer-default` | SKILL.md (238 l.), README | démo produit 45–90 s |
| `explainer-high-energy` | SKILL.md (227 l.), README | promo hype 12–20 s, 128 BPM |
| `explainer-engaging` | SKILL.md (260 l.), README | plan-séquence 10–30 s en boucle |
| `motion-broll` | SKILL.md, `reference/engine-api.md`, `engine/` (motion.js, render.js, beats.js, build.py, base.css, polices Geist), `scripts/` (setup.sh, inspect_video.py, words.py, composite.py, make_pages.py), `templates/` (viewer, compare), `examples/opus-aoe2/` (6 clips + plan.json) | B-roll « une forme qui ne coupe jamais » |
| `object-separation` | SKILL.md, README | SAM 2.1 local via `transformers` |
| `sound-effects` | SKILL.md, README, LICENSES.md, MUSIC.md, TOP-PICKS.md, `scripts/sound_pass.py` + `report.py`, `sfx/` (manifest.json, kit/ 6 OGG, 103 OGG CC0) | passe son mesurée |
- Installation : `npx skills add Barty-Bart/motion-graphics` ou copie d'un dossier dans `.claude/skills/`.
- Stack : **pas de Remotion** — pages HTML `seek(t)` pures, Chromium headless via Playwright, FFmpeg (tmix pour le motion blur, ProRes 4444 alpha, loudnorm/ebur128), Web Audio `OfflineAudioContext`, Python (numpy, librosa, OpenCV, torch/transformers). Voir [[Moteur HTML seek(t) (Playwright + FFmpeg)]].
- Crédits : méthode de passe son de Vox (@Voxyz_ai).

**Qualité : 4.5/5**
- ➕ Valeurs concrètes partout (durées, BPM, ressorts ω/ζ, LUFS, palettes hex), code réellement exécutable (renderers complets, scripts Python), garde-fous éditoriaux (jamais de faits inventés, plan validé avant code), hygiène licences exemplaire, exemples réels.
- ➖ Contradiction sur le son (explainers synthétisent, `sound-effects` l'interdit) ; contrat de page et `render.mjs` dupliqués dans 3 SKILL.md ; deux moteurs aux conventions différentes ; README d'object-separation qui promet plus que le SKILL (nouveau fond) ; `/tmp` codé en dur dans `sound_pass.py` ; `-vsync` déprécié.

## Patterns / Code
Notes tirées de ce dépôt :
- Skills : [[Barty-Bart Motion Graphics - Index]] · [[Explainer default (démo produit calme)]] · [[Explainer high-energy (promo hype)]] · [[Explainer engaging (plan-séquence)]] · [[Motion B-roll]] · [[Motion B-roll - API du moteur]] · [[Object separation (SAM 2)]] · [[Sound effects (passe son mesurée)]]
- Outil : [[Moteur HTML seek(t) (Playwright + FFmpeg)]]
- Audio : [[SFX - Placement des bruitages sur une animation]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Licences]] · [[SFX - Musiques libres suggérées]]
- Workflows : [[Explainer - Du brief au MP4]] · [[B-roll - Cutaways motion sur une vidéo face caméra]]
- Copie brute : `90 - Raw/Barty-Bart-motion-graphics/`

## Pièges à éviter
- Les sons Mixkit ne sont pas dans le dépôt (téléchargés à l'exécution) : un environnement hors-ligne n'aura pas le typing par défaut.
- Rendu final long (20–60 min / 60 s) : prévoir.

## Liens
[[Remotion]] · [[FFmpeg]] · [[Rythme et sync audio]] · [[scrolltide-ai-studio-skill]]

## 💎 À retenir
**À quoi ça sert pour nous** : la meilleure source du vault pour *livrer une vidéo finie* (image + son + licences) sans Remotion, avec trois recettes d'explainer chiffrées, un moteur de ressorts analytiques réutilisable, et la seule méthode de mix vraiment mesurée (−16 LUFS / TP < −4 dBFS, grille de beat vérifiée). Note 4.5/5.
