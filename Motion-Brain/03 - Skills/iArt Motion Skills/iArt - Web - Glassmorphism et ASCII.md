---
type: skill
source: iart-ai/web-animation-skills
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [web, glassmorphism, liquid-glass, backdrop-filter, svg-filter, ascii, terminal, canvas, threejs]
---
# iArt — Glassmorphism et ASCII (`glassmorphism`, `ascii-animation`)

> Deux skills de **style** du pack web : le verre dépoli et le « liquid glass » réfractant (CSS + filtre SVG), et le rendu en caractères ASCII (champ génératif, image/vidéo/3D vers ASCII, terminal).

## Quand l'utiliser
- Cartes, barres de navigation, modales posées sur un fond chargé ; hero façon verre liquide.
- Intro ou loader de terminal, esthétique rétro/hacker, post-effet ASCII sur un canvas ou une scène [[Three.js]].

## Règles clés
### Verre : quatre ingrédients, tous obligatoires
| Ingrédient | Valeur de base |
|---|---|
| Givre | `backdrop-filter: blur(16px) saturate(160%)` (+ préfixe `-webkit-` pour Safari) |
| Translucidité | fond alpha **0,08-0,18** (base `rgba(255,255,255,0.12)`) |
| Arête | bordure 1 px plus claire que le fond (`rgba(255,255,255,0.25)`), idéalement anneau masqué éclairé en haut à gauche |
| Profondeur | `0 8px 32px rgba(0,0,0,.25)` + `inset 0 1px 0 rgba(255,255,255,.35)` + `inset 0 -1px 0 rgba(0,0,0,.12)` |

- Paliers : chrome d'UI `blur(8-12px)` alpha 0,08-0,14 ; modale/login `blur(24-40px)` alpha 0,10-0,18 ; verre sombre `rgba(0,0,0,0.3)`.
- `backdrop-filter` ne floute que **ce qui est derrière** : sur un aplat, on n'obtient qu'une boîte translucide.
- Banding sous fort flou : grain `feTurbulence` en `::after`, `mix-blend-mode: overlay`, **opacité ≤ 0,06** (0,04 conseillé).
- Animer les *qualités* du verre, pas sa géométrie : survol 0,4 s, `translateY(-4px)`, `blur(24px) saturate(180%)`, courbe `cubic-bezier(.16,1,.3,1)`. Entrée par `@starting-style` (blur 0, opacité 0, `translateY(16px) scale(0.98)`, 0,5-0,6 s). Reflet balayant : dégradé blanc incliné `skewX(-15deg)`, boucle 4 s.
- **Liquid glass** : `feDisplacementMap` alimenté par un `feTurbulence` animé, appliqué via `filter` par-dessus un givre léger (`blur(6px) saturate(150%)`). `scale` 8-14 subtil · 20-30 marqué · > 40 fondu ; `baseFrequency` bas = grandes vagues lentes ; `dur` 12-20 s pour que ça respire.
- Perf : limiter le nombre de panneaux (une douzaine fait chuter le scroll), ne pas empiler des `backdrop-filter` (coût quadratique), plafonner le rayon (> 40 px sur grande surface = pire cas), filtre de réfraction sur **un seul** élément hero.
- Accessibilité : `prefers-reduced-transparency: reduce` → panneau opaque sans grain ; reduced-motion → plus de transition ni de réfraction ; `@supports not (backdrop-filter: blur(1px))` → fond `rgba(30,30,50,.85)` ; contraste ≥ 4,5:1 (corps) et ≥ 3:1 (grand texte) mesuré sur la zone **la plus claire** du fond.

### ASCII
- **Rampe de luminosité** : `index = Math.round(lum × (ramp.length − 1))`. Courte (10) `" .:-=+*#%@"` pour le génératif ; rampe Paul Bourke à 70 niveaux pour la photo ; blocs Unicode `░▒▓█` / `▁▂▃▄▅▆▇█` pour dégradés et vumètres.
- Luminance perceptuelle : `(0.2126 r + 0.7152 g + 0.0722 b) / 255` ; inverser sur fond clair ; gamma `pow(lum, 0.8)` pour ouvrir les demi-tons.
- **Correction d'aspect** (piège n°1) : une cellule monospace fait environ 0,5 de large pour 1 de haut → `rows = round(cols × (imgH / imgW) × 0.5)`.
- `<pre>` + `textContent` : jusqu'à ~120×60 à 30 fps (`line-height: 1; letter-spacing: 0; white-space: pre`). Canvas `fillText` : couleur par caractère, milliers de cellules à 60 fps.
- Image/vidéo : dessiner la source dans un canvas hors écran de `cols × rows`, **un seul** `getImageData` par frame (`willReadFrequently: true`).
- Three.js : `new AsciiEffect(renderer, " .:-=+*#%@", { invert: true, resolution: 0.2 })` ; ajouter `effect.domElement` au DOM et appeler `effect.render(scene, camera)`.
- Terminal : cacher le curseur `\x1b[?25l`, revenir à l'origine `\x1b[H` à chaque frame (pas d'effacement complet, sinon scintillement), 12-24 fps, restaurer `\x1b[?25h` sur `SIGINT`, couleur `\x1b[38;2;R;G;Bm`.

## Patterns / Code
Anneau spéculaire (masque de bordure) :
```css
.glass::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1px;
  background: linear-gradient(135deg, rgba(255,255,255,.7), transparent 40%, transparent 60%, rgba(255,255,255,.25));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; }
```
Filtre de réfraction :
```html
<filter id="liquid-glass">
  <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="3" result="n">
    <animate attributeName="baseFrequency" dur="18s"
             values="0.008 0.012;0.012 0.008;0.008 0.012" repeatCount="indefinite"/>
  </feTurbulence>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/>
</filter>
```
Plasma ASCII :
```js
const v = Math.sin(x*0.2 + t*0.001) + Math.sin(y*0.3 + t*0.0013) + Math.sin((x+y)*0.15 + t*0.0007);
out += ramp[Math.round(((v + 3) / 6) * (ramp.length - 1))];
```
Gel pour capture d'un état : `?state=hover` posé en `data-state` sur `<html>`, et `document.getAnimations().forEach(a => { a.currentTime = t*1000; a.pause(); })`.

## Pièges à éviter
- Animer le **rayon** du flou : le fond est refloué à chaque frame. Si le survol saccade, n'animer que transform, ombre et fond.
- `filter` (réfraction) déforme les pixels de l'élément lui-même, pas l'arrière-plan : il faut le superposer à un `backdrop-filter`.
- ASCII via Three.js : attacher `OrbitControls` à `effect.domElement` ; éclairage contrasté et `flatShading` pour des arêtes lisibles.
- Terminal : pas de saut de ligne final sur la dernière rangée, sinon le terminal défile.
- **Erreurs relevées dans la source** : `getImageContext().getImageData` (lire `getContext("2d").getImageData`) ; la rampe annoncée « 16 niveaux » en compte environ 70 ; la rampe Bourke est donnée du plus dense au plus clair, donc à inverser pour l'indexation ci-dessus.
- **Recoupement** : le coût de `backdrop-filter` et la règle « ne pas animer le blur » concordent avec [[Emil - Performance des animations]] et [[iArt - Web - Performance 60 fps et accessibilité]]. `prefers-reduced-transparency` n'est traité nulle part ailleurs dans le vault : à ajouter aux audits ([[Accessibilité du mouvement]]).

## Liens
[[CSS Animations et View Transitions]] · [[Couleur et contraste]] · [[Three.js - Post-processing]] · [[Shaders - dissolve, rim, outline et post]] · [[iArt - WebGL - Shaders GLSL]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Verre = givre + translucidité + arête lumineuse + ombre en couches, sur un fond chargé, avec repli opaque. ASCII = rampe de luminosité + correction d'aspect 0,5, `<pre>` pour les petits champs, canvas dès qu'il faut de la couleur ou du 60 fps.
