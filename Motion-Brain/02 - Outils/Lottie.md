---
type: outil
source: airbnb/lottie-web
url: https://github.com/airbnb/lottie-web
licence: MIT
tags: [motion, lottie, bodymovin, after-effects, web, svg, canvas, json, dotlottie]
---
# Lottie (lottie-web + Bodymovin)

> Format JSON d'animation vectorielle exporté depuis [[After Effects]] par le plugin **Bodymovin**, et lu en temps réel sur le web (lottie-web), iOS, Android, React Native. À utiliser pour des **micro-animations UI, icônes animées, illustrations légères** qui doivent rester nettes à toute taille et pilotables par code.

Version lue : **lottie-web 5.13.0**.

## Quand l'utiliser
- Icônes / états d'UI (like, loader, succès, onboarding), illustrations vectorielles en boucle, animations scroll-driven.
- Quand un designer anime dans AE et qu'on veut **livrer le fichier tel quel** sans réimplémenter en code.
- **Pas** pour : vidéo/footage, séquences d'images, audio (non supportés), effets AE lourds (glow, particules, 3D caméra) → exporter une vidéo ([[FFmpeg]]) ou recoder ([[GSAP]], [[Three.js]]).

## Règles clés

### Le JSON (schéma `docs/json/animation.json`)
| Clé | Sens |
|---|---|
| `v` | version de Bodymovin |
| `fr` | frame rate (fps de la compo AE) |
| `ip` / `op` | in point / out point (en **frames**) |
| `w` / `h` | taille de la compo |
| `ddd` | 1 si calques 3D |
| `layers` | calques : shape, solid, precomp, image, null, text |
| `assets` | précomps et images réutilisables |
| `markers` | marqueurs AE (`tm` temps, `dr` durée, `cm` commentaire) |

Durée en secondes = `(op - ip) / fr`.

### Choisir le renderer
| Renderer | Forces | Limites |
|---|---|---|
| `svg` (défaut) | le plus complet (effets SVG : tint, fill, stroke, tritone, levels, drop shadow, gaussian blur, transform effect), accessible (`title`/`description`), net à toute taille | DOM lourd si beaucoup de nœuds |
| `canvas` | performant pour beaucoup d'éléments, peut dessiner dans un `<canvas>` existant ; worker possible | moins d'effets ; il faut gérer le clear |
| `html` | calques DOM/CSS, utile pour certains textes/3D CSS | le moins utilisé, support partiel |

### Builds (fichiers `build/player/`)
- `lottie.js` = tous renderers + expressions.
- `lottie_svg.js`, `lottie_canvas.js`, `lottie_html.js` = un renderer + expressions.
- `lottie_light*.js` = **sans expressions ni effets** → plus léger, et pas d'`eval` (compatible CSP stricte).
- `lottie_canvas_worker.js` = rendu dans un Web Worker.
- ESM disponible depuis 5.12.1 ; depuis 5.13.0 la lib ne s'exécute plus côté SSR.

### API d'instance
| Méthode | Notes |
|---|---|
| `play()`, `pause()`, `stop()`, `togglePause()` | |
| `setSpeed(n)` | 1 = normal |
| `setDirection(1 \| -1)` | -1 = reverse |
| `goToAndStop(v, isFrame)` / `goToAndPlay(v, isFrame)` | `isFrame=false` (défaut) ⇒ `v` en **millisecondes** (code : `frameMult = fr/1000`). `v` peut aussi être un **nom de marqueur** |
| `playSegments([a,b] \| [[a,b],[c,d]], force)` | joue des plages de frames ; `force=true` = immédiat |
| `setSegment(a,b)`, `resetSegments(force)` | |
| `setLoop(bool)` | (5.10.2+) |
| `setSubframe(bool)` | `true` (défaut) = interpolation à chaque rAF ; `false` = respecte le fps AE (look « stepped ») |
| `getDuration(inFrames)` | secondes ou frames |
| `resize()`, `destroy()` | toujours `destroy()` au démontage d'un composant |
| `updateDocumentData` | modifier un calque texte |

Globales : `lottie.setQuality('high'|'medium'|'low'|n>1)`, `lottie.freeze()/unfreeze()`, `lottie.setLocationHref()` (fix masques Safari avec `<base>`), `lottie.searchAnimations()` (div `.lottie` + `data-animation-path`).

### Événements
`complete`, `loopComplete`, `enterFrame`, `drawnFrame`, `segmentStart`, `config_ready`, `data_ready`, `data_failed`, `loaded_images`, `DOMLoaded`, `destroy`.

### Expressions AE supportées (build complet seulement)
Fonctions présentes dans `ExpressionManager.js` : `wiggle`, `ease`, `easeIn`, `easeOut`, `linear`, `clamp`, `random`/`seedRandom`, `posterizeTime`, `valueAtTime`, `velocityAtTime`, `velocity`, `loopIn`/`loopOut` (`cycle`, `pingpong`, `offset`, `continue`) et `loopInDuration`/`loopOutDuration`, `smooth`, `lookAt`, `length`, `normalize`, `degreesToRadians`/`radiansToDegrees`, `timeToFrames`/`framesToTime`, `hslToRgb`/`rgbToHsl`, `key`/`nearestKey`, `sourceRectAtTime`, `createPath`, `thisProperty.name` (5.13). Les expressions sont évaluées par `eval` → coût CPU et incompatibles CSP.

### Fonctionnalités AE supportées / non supportées (README)
- ✅ précomps, shapes (rect, ellipse, star, path), solides, images, nulls, textes, masques (et inversés), mattes, time remapping, trim paths, repeater, round corners, pucker & bloat, zig-zag, offset path, marqueurs, Essential Graphics & slots (5.11).
- ❌ séquences d'images, vidéos, audio ; **stretch de calque négatif** ; effets AE non listés ; la plupart des blend modes coûteux.

## Patterns / Code

### Chargement standard
```js
import lottie from 'lottie-web';

const anim = lottie.loadAnimation({
  container: document.getElementById('hero'),
  renderer: 'svg',
  loop: false,
  autoplay: false,
  path: '/anim/hero.json',          // ou animationData: json (exclusifs)
  rendererSettings: {
    preserveAspectRatio: 'xMidYMid meet',
    progressiveLoad: true,
    title: 'Animation de bienvenue',
  },
});
anim.addEventListener('DOMLoaded', () => anim.playSegments([0, 60], true));
```

### États pilotés par marqueurs AE
Le **commentaire** du marqueur AE sert de nom (texte brut, ou JSON `{"name":"intro"}`, ou lignes `clé:valeur`). Code (`AnimationItem.js`) :
- `anim.goToAndPlay('intro')` : si le marqueur a une **durée** → joue exactement `[time, time+duration]` (`playSegments(…, true)`) ; sans durée → saute au marqueur et joue la suite.
- `anim.goToAndStop('outro')` : se fige sur le début du marqueur.
→ Donner une durée aux marqueurs dans AE (Alt-drag) = segments nommés gratuits.

### Hover / état in-out avec segments
```js
el.addEventListener('mouseenter', () => anim.playSegments([0, 30], true));
el.addEventListener('mouseleave', () => anim.playSegments([30, 60], true));
```

### Scroll-driven (scrub)
```js
const total = anim.totalFrames;
window.addEventListener('scroll', () => {
  const p = Math.min(1, window.scrollY / (document.body.scrollHeight - innerHeight));
  anim.goToAndStop(p * (total - 1), true); // true = frames
});
```
(complément) Pour du scrub fluide, piloter via [[GSAP]] ScrollTrigger plutôt qu'un listener brut.

### Plusieurs instances d'un JSON avec repeater
Cloner les données avant chaque `loadAnimation` (`structuredClone(data)`), sinon le repeater corrompt l'objet partagé (issues #1159, #2151).

### dotLottie (complément, à vérifier)
`.lottie` = archive ZIP contenant un ou plusieurs JSON Lottie + images + `manifest.json` (thèmes, state machines dans les versions récentes). **lottie-web ne le lit pas** : utiliser les players de LottieFiles (`@lottiefiles/dotlottie-web`, `dotlottie-react`, web component). Avantages : fichier 5–10× plus petit, assets embarqués, multi-animations. Voir [[Pipeline - After Effects vers Lottie]].

## Pièges à éviter
- `goToAndStop(30)` va à **30 ms**, pas à la frame 30 → passer `true`.
- Images/AI non converties → dossier `images/` exporté à côté du JSON (risque d'écraser un dossier). Faire « Create Shapes from Vector Layer » dans AE.
- Gros shapes masqués pour n'en montrer qu'une partie = coûteux ; trop de nœuds = lent. Garder la compo minimale.
- Effets AE (glow, blur lourds, particules, 3D caméra) : ignorés ou partiels → tester dans le player avant de livrer (LottieFiles preview / « canilottie »).
- Masques manquants sous Safari → `lottie.setLocationHref(location.href)` (souvent dû à une balise `<base>`).
- Build `light` + JSON avec expressions = expressions ignorées silencieusement.
- Gzip/brotli du JSON et du player : énorme gain (recommandé par le README).
- Toujours `anim.destroy()` (React/Vue unmount) sinon fuites mémoire et rAF orphelins.
- Polices de calques texte : soit convertir en shapes, soit fournir les fonts (glyphes exportés ou chargés).

## Liens
- Outils : [[After Effects]], [[GSAP]], [[Motion (Framer Motion)]], [[Remotion]], [[FFmpeg]]
- Principes : [[Easing]], [[Timing et durées]], [[12 principes de l'animation]]
- Workflow : [[Pipeline - After Effects vers Lottie]]
- Source : [[airbnb-lottie-web]]

## 💎 À retenir
- Renderer **svg** par défaut ; **canvas** si beaucoup d'éléments ; build **light** si pas d'expressions (plus léger, CSP-safe).
- Temps en **ms** par défaut dans `goToAndStop/Play` ; `isFrame=true` pour des frames ; on peut viser un **marqueur AE par son nom**.
- `playSegments` + marqueurs AE = la bonne façon de faire des états UI (intro / loop / outro) dans un seul fichier.
- Pas de vidéo, pas d'audio, pas de séquence d'images, pas de stretch négatif.
- `.lottie` (dotLottie) = ZIP compressé lu par les players LottieFiles, pas par lottie-web.
