---
type: source
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT (Remotion a sa propre licence)
tags: [source, remotion, sound-design, review-loop, three.js, web-sims]
---
# whaleyxbt / claude-motion

> Boîte à outils motion pour agents, bâtie sur [[Remotion]] : des **règles de goût chiffrées**, une **boucle d'auto-revue** par planches contact, un **moteur de son procédural** en Python pur, et un second pipeline « web sims » (HTML + three.js capturé image par image à 60 fps).

## Fiche
- **URL** : https://github.com/whaleyxbt/claude-motion (commit vu : 2026-11-08)
- **Licence** : MIT (© 2026 whaleyxbt). Remotion : gratuit pour individus/petites équipes, licence entreprise au-delà du seuil.
- **Contenu** :
  - `.claude/skills/` : `motion-design`, `review-loop`, `sound-design`, `web-sims` (SKILL.md courts et précis) + `AGENTS.md`.
  - `src/` : exemple `EffortVideo` (22 s, 1080×1080, 60 fps), `lib.ts` (easings, `prog`, `band`, `sp`, palette `C`, fonts `F`), composants `Mask`, `Roll`, `Spark`, `Grain`, `WobbleFilter`, `Background`.
  - `timeline.json` : tous les beats en secondes, lus par l'image ET le son.
  - `sfx/` : synthèse (click, pop, whoosh, riser, chime, impact, pad…), mix, loudness BS.1770, mastering auto −14 LUFS.
  - `scripts/sheet.mjs` (planches contact par beat), `scripts/wave.mjs` (forme d'onde + marqueurs + LUFS).
  - `sims/` : runtime, capture Playwright → ffmpeg, `beats.py` (tempo, mesures, drop d'un morceau), 3 exemples (crawlers, dossier, engine).

## Qualité : 5/5
- ✅ Chaque chiffre vient d'une pièce livrée (« defaults you deviate from on purpose »).
- ✅ Architecture exemplaire : **une timeline unique** pour image, son et revue.
- ✅ Son sans samples ni licences, reproductible.
- ✅ Leçons honnêtes (ex. « la version 15 s flashait le texte trop vite → 22 s »; l'exemple mélange ré majeur et do majeur, « ne copiez pas ça »).
- ⚠️ Centré format social (X, 1:1, 4:5) ; pas de voix off intégrée (ElevenLabs en option).

## À quoi ça sert pour nous
- Référence pour [[Easing]] (courbes vidéo), springs Remotion, temps de lecture ([[Timing et durées]]), transitions motivées ([[Transitions]]).
- Workflow [[Général - Boucle de revue par planches contact]] et [[Général - Rendu déterministe image par image]].
- Sound design procédural → [[Rythme et sync audio]].

## Notes dérivées
- [[Claude Motion - index]], [[Claude Motion - Règles de motion design]], [[Claude Motion - Boucle de revue visuelle]], [[Claude Motion - Sound design procédural]], [[Claude Motion - Web sims vers vidéo 60 fps]]

## 💎 À retenir
La source la plus « pro » du périmètre : tout est fonction pure du temps, tout est lu depuis `timeline.json`, rien n'est déclaré fini sans avoir regardé les images.
