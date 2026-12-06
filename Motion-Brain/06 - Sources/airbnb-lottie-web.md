---
type: source
source: airbnb/lottie-web
url: https://github.com/airbnb/lottie-web
licence: MIT
tags: [source, lottie, bodymovin, after-effects, web]
---
# airbnb/lottie-web

> Player web Lottie (v5.13.0 lue) + extension After Effects **Bodymovin** pour exporter les compositions en JSON.

## Contenu
- `README.md` : installation Bodymovin, API `loadAnimation`, méthodes, événements, `rendererSettings`, fonctionnalités AE supportées.
- `player/js/` : renderers SVG/Canvas/HTML, expressions (`utils/expressions/`), marqueurs, modificateurs de shapes (trim, repeater, round corners, zig-zag, offset path…).
- `build/player/` : bundles `lottie`, `lottie_svg`, `lottie_canvas`, `lottie_html`, variantes `light` (sans expressions) et worker ; `index.d.ts`.
- `build/extension/bodymovin.zxp`, `docs/json/` : schéma JSON du format, `CHANGELOG.md`.

## Qualité : 4/5
API claire et types TypeScript, schéma JSON utile. Moins bien : README daté par endroits (unité ms de `goToAndStop` non explicitée, liens wiki), pas de support dotLottie (géré par l'écosystème LottieFiles), doc des expressions renvoyée vers un wiki.

## À quoi ça sert pour nous
Référence pour intégrer des Lottie (choix du renderer/build, segments, marqueurs, événements) et pour préparer les compos AE (ce qui est/n'est pas exporté).

## Notes dérivées
[[Lottie]], [[Pipeline - After Effects vers Lottie]]

## 💎 À retenir
Le code (`AnimationItem.js`, `ExpressionManager.js`) répond mieux que le README : temps en ms, marqueurs nommés avec durée = segments, liste exacte des expressions.
