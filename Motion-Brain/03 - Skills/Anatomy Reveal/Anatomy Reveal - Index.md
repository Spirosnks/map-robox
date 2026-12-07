---
type: skill
source: annnguyentt/anatomy-reveal-skill
url: https://www.typingmind.com/skills/annnguyentt-anatomy-reveal
licence: MIT
tags: [motion, video, product-reveal, vue-eclatee, isometrique, svg, motion-blur, ffmpeg, index]
---
# Anatomy Reveal - Index

> **Anatomy Reveal** (Ann Nguyen) : skill qui construit **n'importe quel objet physique** en figure « anatomie » isométrique (100–150 pièces convexes, encre sur papier) avec le mode 3D du kit [[Anatomy - Index]], puis en tire deux livrables : (1) une **page de dissection interactive** (tourner, éclater, actionner) et (2) un **film de révélation produit** en MP4 (30 fps, 9:16 par défaut, 10 s par défaut, 3 à 60 s, motion blur adaptatif).

## Quand l'utiliser
- Vidéo de révélation / teardown d'un produit **sans modèle 3D ni rendu photo** : un look « dessin technique sur papier chaud ».
- Vue éclatée animée pour réseaux sociaux (9:16, 4:5, 1:1) ou pour une landing (16:9).
- À partir d'une **photo** de l'objet ou de **son seul nom**.
- Pas pour : un rendu photoréaliste (→ [[3D - Scène produit 3D animée pour vidéo]], [[Blender - Turntable produit avec le camera path planner]]), un film sonorisé clé en main (le film est **muet**).

| Sujet | Note |
|---|---|
| Le film : plans, durées, eases, formats, motion blur, scripts, dépendances | [[Anatomy Reveal - Pipeline du film de révélation produit]] |
| Construire l'objet : spec, pièces convexes, éclatement, matériaux, look papier | [[Anatomy Reveal - Construire l'objet (pièces, éclaté, look)]] |

Source : [[annnguyentt-anatomy-reveal-skill]]. Copie brute : `90 - Raw/annnguyentt-anatomy-reveal-skill/`. Kit d'origine : [[wheresryan22-anatomy]].

## Règles clés
- **Géométrie seulement** : aucune image (utilisateur, web, générateur) ne finit dans la figure ou le film. Gravures et imprimés sont redessinés (SVG sur un plan de face, ou pièces convexes en relief).
- **Fidèle à l'objet** : vrais millimètres, vrai nombre de boutons et de vis, vraie façon de s'ouvrir.
- **Pièces convexes uniquement, jamais enfoncées** : le build refuse une paire qu'il ne peut pas séparer.
- **Un seul plan-séquence** : on change de sujet par un **whip (~0,24 s)** ; les tenues continuent de dériver ; seule la dernière demi-seconde est immobile.
- **Look papier** : blanc chaud, contours à l'encre, aplats en 4 tons.
- **Marquages neutres par défaut** (SoC, couronne, batterie) ; un logo seulement si un fac-similé est demandé.
- Taille « Hero » : **100–150 pièces**, environ **2–4 h** pour l'objet et **~1 h** pour le film ; rendu ≈ **2 min par seconde de film**.

## Patterns / Code
```sh
git clone https://github.com/annnguyentt/anatomy-reveal-skill ~/.claude/skills/anatomy-reveal
node scripts/new-project.mjs my-object && cd my-object
node motion/build.mjs --duration 10 --ratio 1:1
npm run check && npm run render && npm run encode     # → out/film.mp4
```
Demandes types : « Make an anatomy reveal video of a Moka pot », « Exploded-view animation of a mechanical keyboard, 8 seconds », « A square 1:1 reveal of my espresso machine for Instagram ».

## Pièges à éviter
- Décalquer ou incruster la photo fournie : elle n'est qu'une référence.
- Un blend fixe 4:1 pour le flou : il montre des copies séparées sur les whips ; garder l'obturateur adaptatif.
- Deviner un angle de caméra : rendre des candidats (`render.mjs poses`) et choisir à l'œil.
- Oublier que `new-project.mjs` lance `npm install` (`puppeteer-core`) : nécessite le réseau npm et un Chrome local.

## Liens
[[Anatomy - Index]] · [[Anatomy - Limites et mode 3D]] · [[FFmpeg]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Général - Rendu déterministe image par image]] · [[Transitions]] · [[Storytelling et structure d'une vidéo motion]] · [[SFX - Placement des bruitages sur une animation]] (le film est muet : whips et snap final appellent des SFX) · [[Hairline - Index]]

## 💎 À retenir
Un film produit complet **sans moteur 3D** : SVG re-projeté image par image, timeline = fonction pure du temps, sous-frames moyennées pour le flou, encodage H.264. La grammaire **dérive → whip → tenue**, puis éclaté et recomposition, est réutilisable dans n'importe quel outil (Remotion, After Effects, Blender).
