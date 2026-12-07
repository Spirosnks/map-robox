---
type: skill
source: iart-ai/motion-design-skills
url: https://github.com/iart-ai/motion-design-skills
licence: MIT
tags: [logo, svg, lottie, background, shader, canvas, loop, montage, bpm, beat-sync, speed-ramp]
---
# iArt — Logo, fonds animés et montage au beat (`logo-animation`, `motion-background`, `beat-sync-editing`)

> Trois skills de production du pack motion-design : révéler une marque (SVG/Lottie/vidéo), poser un fond vivant qui ne vole pas la vedette, et caler les coupes sur la musique à la frame près.

## Quand l'utiliser
- Stinger d'intro/outro, splash d'app, loader idle, logo sur une landing.
- Fond de héros, login, état vide : dégradé mesh, aurore shader, constellation.
- Montage sur musique, rampes de vitesse, rythme qui « traîne » ou « hache ».

## Règles clés
### Logo
- **Une seule technique** : tracé (`stroke-dashoffset` 1 → 0), wipe par masque, build-on staggeré, morph (MorphSVG), boucle idle, wordmark lettre à lettre.
- Révélation **0,8-2,5 s** ; ne jamais déformer la géométrie de marque (scale/fade OK, skew/squash non) ; respecter la zone de protection.
- Ordre du build : base/contenant → accents → wordmark en dernier (l'œil finit sur le nom).
- **Sound-logo** : décider l'audio d'abord, trouver le pic, faire tomber le settle dessus ; petit overshoot `scale 1.04 → 1.00` en ~0,15 s sur le temps.
- Toujours livrer une **frame finale statique** (SVG/PNG) pour `prefers-reduced-motion` et les posters. Vidéo : pré-rendre à 2×.

### Fond animé
- Subtil : faible contraste vs contenu, boucles **8-30 s** ; scrim si le texte perd en lisibilité.
- Coût croissant : CSS radiales + `background-position` (défaut) → shader GLSL fbm (Three.js, quad plein écran) → particules canvas 2D (O(n²) OK jusqu'à ~120 points, sinon hash spatial).
- **Boucle sans couture** : ne piloter qu'avec `sin/cos(phase)` où `phase = (t % P)/P × 2π` ; en shader, faire défiler le bruit d'un nombre **entier** de cellules par période ; en CSS, 1ʳᵉ et dernière clés identiques.
- `setPixelRatio(min(dpr, 2))` ; pause sur `visibilitychange` + `IntersectionObserver` ; image fixe si reduced-motion.

### Montage au beat
- `frames_par_temps = (60 / BPM) × fps` → 120 BPM à 30 fps = **15 f** (500 ms) ; croche 7,5 f, double-croche 3,75 f, mesure 60 f.
- Couper sur des **phrases** (2/4/8 temps), pas sur chaque temps ; accents sur la grille de croches ; le plus gros visuel **sur le drop**.
- Ancrer la grille sur l'**offset du temps 1** et arrondir le **cumul** (pas chaque pas) pour éviter la dérive.
- Coupe invisible = coupe dans l'action (milieu du mouvement, même direction et vitesse).
- Transitions : cut sec par défaut (~90 %) ; match cut (tolérance 1-2 f) ; **J-cut** son en avance 4-12 f ; **L-cut** son qui traîne 12-24 f ; whip 6-10 f de fondu de flou.
- Speed ramp (30 fps) : 0-20 f à 100 % → 20-28 f descente à 25 % → impact f28 sur le temps → 28-40 f retour à 100 % ; optical flow / frame blending.
- Arc : Installer (8-16 temps) → Développer (8 → 4) → Climax (1-2 temps, drop) → Résoudre (une longue tenue, logo/CTA).

| Personnalité | Coupe tous les | Transitions |
|---|---|---|
| Playful | 4 temps, syncopes | match cuts, whips rapides |
| Premium | 8-16 temps | cut sec + fondu rare |
| Corporate | 8 temps | cut sec |
| Energetic | 1-2 temps au climax | cuts, whips, snaps |

## Patterns / Code
```html
<path class="ink" d="M10 60 L40 20 L70 60" fill="none" stroke="#111" stroke-width="6"
      pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<style>#logo .ink { animation: draw 1.1s cubic-bezier(.65,0,.35,1) forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }</style>
```
`pathLength="1"` normalise toutes les longueurs : un seul couple dasharray/offset.
```js
const framesPerBeat = (60 / 120) * 30;                       // 15
const cuts = Array.from({length: 16}, (_, i) => Math.round(i * framesPerBeat * 4)); // toutes les 4 temps
const PERIOD = 12, phase = (t % PERIOD) / PERIOD * Math.PI * 2;  // boucle de fond
```

## Pièges à éviter
- Logo : tracer + construire + morpher en même temps ; trait à moitié dessiné sur la frame finale.
- Fond : `devicePixelRatio` non plafonné (GPU à genoux en 4K), oublier la pause hors écran (batterie mobile).
- Montage : couper sur chaque temps avec un fondu à chaque coupe (le milieu du fondu sort de la grille) ; rythme uniforme = plat.
- Recoupe [[Rythme et sync audio]] et [[Sync animation sur la musique (pipeline librosa)]] (détection des temps) ; la mise en œuvre de la spec de montage côté code est dans [[Remotion - Séquences, timing et Track]].

## Liens
[[Rythme et sync audio]] · [[Transitions]] · [[Lottie]] · [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] · [[Three.js]] · [[Accessibilité du mouvement]] · [[Audio - ducking, loudness et beat sync]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Logo : une technique, ≤ 2,5 s, settle sur le pic du sound-logo, frame finale statique fournie. Fond : lent, peu contrasté, `sin(phase)` pour boucler. Montage : `(60/BPM)×fps`, couper sur des phrases, un seul drop, arc installation → climax → tenue.
