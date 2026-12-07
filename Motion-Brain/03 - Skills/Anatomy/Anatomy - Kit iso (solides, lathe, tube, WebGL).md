---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/references/kit.md
licence: MIT
tags: [motion, svg, isometrique, api, kit, lathe, webgl, glsl, react]
---
# Anatomy - Kit iso (solides, lathe, tube, WebGL)

> Le kit d'Anatomy : un cœur en un fichier (`kit/iso-kit.mjs` / `.ts`) pour la caméra isométrique, les solides, une bibliothèque de pièces et le rendu SVG ; plus `lathe.mjs` (pièces de révolution sur n'importe quel axe), `tube.mjs` (tuyaux et câbles triables en profondeur), `audit.mjs` (preuve géométrique) et `gl.mjs` (shaders dans la même caméra). **Modules Node natifs uniquement**, rien à installer.

## Quand l'utiliser
- Générer un SVG isométrique ombré par script (page HTML autonome, `.svg` seul, composants React serveur).
- Besoin d'une projection iso cohérente entre SVG et GLSL.

## Règles clés

### Fichiers
| Fichier | Rôle |
|---|---|
| `kit/iso-kit.ts` / `.mjs` | Caméra, solides, pièces, rendu en chaînes SVG, carte et page, CSS (`ISO_CSS`) |
| `kit/iso.css` | `ISO_CSS` en fichier ; mettre `class="iso"` (+ `data-theme="light"`) sur un conteneur |
| `kit/react/draw.tsx` | Composants serveur : `Solid`, `Line`, `Wire`, `Dots`, `FaceText`, `IsoFigure`, `Plate` |
| `kit/react/live.tsx` | Hooks client : `useReadout`, `useLoop`, `useEased`, `useInView`, `useStillness`, `spring`, `follow` |
| `kit/lathe.mjs` | `frameAlong`, `lathe`, `solidOf`, `disc`, `ringBand`, `sphereOf`, `saddleOf`, `bandsOf`, `ribsOf`, `dotsOf`, `rodOut`, `fillet` |
| `kit/tube.mjs` | `tubePieces`, `tubeSvg`, `runsOf`, `crossingsOf` |
| `kit/audit.mjs` | `recorder`, `settle`, `auditOrExit` (voir [[Anatomy - Audits et vérification]]) |
| `kit/gl.mjs` | `GLSL_ISO`, `glCamera`, `glLayer`, enveloppes `smooth`, `burst`, `settle` |
| `kit/turn*.mjs` | Mode 3D bêta (voir [[Anatomy - Limites et mode 3D]]) |

### Caméra
- Monde : x et y au sol, **z vers le haut**, unités ≈ 1 px de l'objet réel.
- `fitProjection(points, width, height, { pad = 24, headroom = 0, azimuth = 45, elevation = 30 })` : centre et ajuste. Passer **tous les points extrêmes** (`boxCorners(plan, z0, z1)` + la pointe la plus haute).
- Azimut **45°** par défaut, **35–60°** pour montrer le grand côté (banc d'essai : 57°) ; élévation **30°**, plus haute pour regarder dans quelque chose d'ouvert (cuve à ondes : 44°). viewBox typiques **600 × 340–380**, pad 24–34.
- `iso(point, P)` monde → écran ; `depthOf(point, P)` (plus grand = plus proche ; trier croissant) ; `axisVector(P, [1,0,0])` pour convertir un mouvement de pointeur.

### Solides (tous des prismes : un contour au sol extrudé vers le haut)
| Fonction | Usage |
|---|---|
| `slabOf(plan, z, h, P, steps = 8, bevel = 0)` | Boîte arrondie ; `steps` 2–4 petites pièces, 8–10 grandes ; `bevel` 0,3–1,6 |
| `cylinder(cx, cy, r, z, h, P, steps = 32, bevel = 0)` | Montant, pied, molette ; 16–20 pas petits, 56–72 grands disques |
| `extrude(ring, z, h, P, { convex = true, bevel })` | Contour quelconque ; `convex: false` pour un contour concave |
| `insetPlan`, `corners`, `boxCorners`, `haloOf` | Rétrécir un plan, points de vis/pieds, coins pour le fit, ombre douce |

Un plan = `{ x, y, w, d, r }`. Un `SolidPaths` = `fill` (couleur papier, cache l'arrière), `shades[0..3]`, `top`, `crease`, `bevel`, `outline`, peints dans cet ordre.

### Lignes et pièces
`onTop`, `lineOnTop`, `planOutline` (rainures), `ring` (anneaux de vis), `segment`, `rise`, `dotGrid`, `topMatrix` / `sideMatrix` (texte couché sur une face) · `knurl` (moletage), `sideArc`, `sideSeam` (cordon de soudure qui épouse les coins d'une boîte), `coil` (ressort en deux moitiés `{ back, front }`), `topTicks` / `sideTicks` / `radialTicks` (graduations ; angle 0 vers −y, sens horaire vu de dessus).

### Bouger
- `translateAlong(P, [dx, dy, dz])` → chaîne `translate(x y)` pour déplacer un groupe pré-construit (chariot, tiroir, piston).
- **Une rotation autour de z ne peut pas se faire par transform écran** : reconstruire les paths de la pièce à chaque frame (bon marché pour une aiguille).
- Un solide reconstruit coûte bien moins de 0,1 ms ; viser **< 1 ms de script par frame**.

### `lathe.mjs` : pièces de révolution
- Repère `{ o, a, u, v }` (`frameAlong(o, a)`), méridien = liste de `[s, r]` ; un troisième élément `[s, r, 1]` marque un nœud **lisse** (pas de pli tracé).
- Ombrage lisse automatique dès qu'un nœud est lisse : frontières de tons = vraies courbes iso-lumière, sinon « escalier » de blocs de tons.
- Corps courbe plus grand qu'un raccord : profil **analytique** avec `smooth: { slope }` (les nœuds tapés à la main ne sont que C1, les bandes de ton calent puis sautent). Longs corps : `bandsOf`. Sphères : `sphereOf`.
- `solidOf([[0, 12], [6, 12], [8, 9, 1], [20, 9]], F, P)` : la façon usuelle de faire une pièce tournée.

### `tube.mjs` : tuyaux et câbles
- `tubePieces(points3, radius, P, { maxLength = 30, breaks, gaps, caps, rings })` découpe un trajet 3D en tronçons triables ; `maxLength` **6–18** quand le tuyau serpente entre voisins, 400 pour un anneau posé à plat.
- Clé de tri d'un tronçon : `G.dot3(piece.mid, G.viewOf(P))`.
- **Tout ce qui entoure un tuyau le coupe** : collier, bride, soufflet → `gaps: [ [at - t/2, at + t/2] ]`.
- Texture (tresse, annelé) : `rings: { pitch = 3, … }` suit la section, jamais un trait en pointillés sur l'axe.
- Rayon de cintrage : `fillet` à **2,6 × r** (≥ 3) ; dégagement ≈ **1,5 rayon** à tout sauf à sa propre connexion.

### Couche WebGL (`gl.mjs`)
- Shader seulement pour ce que le trait ne sait pas dessiner : feu, échappement, eau, caustiques, vraie lumière de lampe, vapeur. Les pièces restent en SVG ; **la figure doit se lire sans WebGL**.
- **Trois couches** dans une scène `position: relative` de même viewBox : SVG arrière (ce que l'effet recouvre) → canvas (`pointer-events: none`) → SVG avant (ce qui recouvre l'effet).
- `GLSL_ISO` donne au fragment la même caméra que `iso()` : `viewOf`, `project`, `onFloor(vb, z)`, `onWallX`, `onWallY`, `rayOf`, `towardViewer`, `pixelOf`, `lightDir`, bruits `fbm2/3`, `tonemap(c, exposure) = 1 − exp(−c·exposure)`. `project(onFloor(vb, z)) == vb` : le contenu shader se cale exactement sur les lignes SVG.
- `glLayer({ canvas, fragment, view, camera, uniforms, fixed, maxRatio = 1.5 })` → `draw(values, time)`, `set`, `clear`. Sortie **prémultipliée**.
- **Rien ne « pop »** : chaque uniform suit une enveloppe (`burst(age, rise, fall)` pour un événement, attaque **40–120 ms** ; `settle(state, target, dt, seconds, calm)` pour un niveau) ; les changements de phase sont des fondus ; chaque terme atteint zéro avant tout bord.
- Sombre : canvas additif en `mix-blend-mode: screen`. **Clair : alpha prémultiplié normal, jamais screen** ; on écrit la couleur que le papier doit montrer (corps saturé, cœur pâle, liseré coloré).
- Retenue : device ratio plafonné à **1,5**, rendu seulement quand l'effet est actif et visible, une image fixe sous reduced motion.

## Patterns / Code
Page autonome minimale (forme de `examples/dial-indicator/build.mjs`) :
```js
import { writeFileSync } from "node:fs";
import * as k from "../../kit/iso-kit.mjs";
import { kitScript } from "../../scripts/inline-kit.mjs";

const PLATE = { x: -128, y: -64, w: 262, d: 128, r: 8 };
const P = k.fitProjection([...k.boxCorners(PLATE, -17, 0), [-98, 0, 124]], 600, 380, { pad: 30, azimuth: 42 });

const body = [
  `<path class="iso-halo" d="${k.haloOf(PLATE, -17, 12, P)}"/>`,
  k.solidSvg(k.slabOf(PLATE, -12, 12, P, 8, 1.2), { tone: "lo" }),            // base
  k.solidSvg(k.cylinder(-98, 0, 5, 0, 122, P, 20), { tone: "mid" }),          // montant
  k.lineSvg(k.planOutline(k.insetPlan(PLATE, 4), 0, P, 8), { tone: "faint" }), // rainure
  k.dotsSvg(k.pointsAt(k.corners(PLATE, 8).map(([x, y]) => [x, y, 0]), P), { size: 0.5 }), // vis
].join("");

const svg = k.figureSvg({ width: 600, height: 380, label: "A dial gauge on a stand", body });
const card = k.plateHtml({ fig: "Fig 1", title: "Dial indicator", hint: "Drag ← →", readout: "rest", body: svg });
writeFileSync("page.html", k.pageHtml({ title: "Dial", theme: "dark", body: card, script: kitScript() + LIVE }));
```
(Assemblage illustratif d'après les signatures de `kit.md` ; `LIVE` est le script d'animation de la page. Non exécuté ici.)

Cœur d'un fragment calé sur le sol :
```glsl
void main(){
  vec2 vb = viewOf(gl_FragCoord.xy);
  float px = pixelOf() / uCam.z;            // unités monde par pixel, en profondeur au sol
  vec3 p = onFloor(vb, 0.);
  float disc = 1. - smoothstep(R - .7*px, R + .7*px, length(p.xy)); // bord doux d'un pixel
  vec3 col = tonemap(vec3(1., .42, .12) * disc * uHeat, 1.2);
  float a = max(col.r, max(col.g, col.b));
  gl_FragColor = vec4(col, a);              // prémultiplié
}
```

## Pièges à éviter
- **Redéclarer `smooth`, `burst` ou `settle`** sur une page autonome : `glScript()` les inline déjà, un second `const smooth` est une SyntaxError qui tue la page.
- Dessiner un effet en **espace écran** (ellipse à l'œil) : il flotte au-dessus du sol et ne suit pas la caméra. Tout en points et tailles monde × `uK`.
- React : garder la géométrie en modules `.ts` purs, l'art statique en composant serveur passé en props à **un** composant client ; écrire les attributs via des refs, pas de re-render par frame.
- `--theme` des scripts n'émule que `prefers-color-scheme` : les pages du kit fixent leur thème au build (`--light`).

## Liens
[[Anatomy - Index]] · [[Anatomy - Ordre de peinture et ombrage 4 tons]] · [[Anatomy - Mouvement et interaction]] · [[Anatomy - Audits et vérification]] · [[Three.js]] · [[Index Gamedev]] (shaders) · [[Hairline - hairline-create]] (moteur `HL`, cousin minimal)

## 💎 À retenir
- Tout est **prisme + lathe + tube**, rendu en chaînes SVG par classes (`iso-fill`, `iso-shade`, `iso-top`, `iso-line`) : un thème n'est qu'un jeu de tokens.
- La même projection existe en JS (`iso`) et en GLSL (`GLSL_ISO`) : c'est ce qui permet à un shader de se caler au pixel sur le dessin.
- Enveloppes partout (`burst`, `settle`) : aucun uniform ne passe de 0 à 1 en une frame.
