---
type: outil
source: complément (connaissance générale) + liens avec LottieFiles/motion-design-skill, mattypark/Motion-graphics-skill
url: https://www.adobe.com/products/aftereffects.html
licence: Propriétaire (Adobe Creative Cloud)
tags: [outil, after-effects, expressions, graph-editor, plugins, lottie, bodymovin]
---
# After Effects

> Le logiciel de référence du motion design 2D/2.5D (Adobe). Aucune des sources du périmètre ne l'utilise (elles revendiquent toutes « sans After Effects » : rendu en code), donc **l'essentiel de cette note est du complément** issu des pratiques courantes de la communauté. Utile pour traduire les principes du vault en gestes AE et pour l'export [[Lottie]].

## Quand l'utiliser
- Motion design « à la main » avec contrôle fin des courbes, compositing, tracking, footage.
- Templates (Essential Graphics / MOGRT) pour monteurs Premiere.
- Animations UI à exporter en [[Lottie]] via Bodymovin / LottieFiles.
- À l'inverse, pour du paramétrique/data-driven, du rendu headless ou de l'automatisation par agent : préférer [[Remotion]], [[GSAP]] ou [[Manim]].

## Règles clés (complément)

### Graph Editor : value graph vs speed graph
- **Speed graph** (défaut) : vitesse dans le temps. Un ease-out « fort » = pic de vitesse tout au début, longue traîne vers 0. Réglage par **influence** (0-100 %) des poignées.
- **Value graph** : valeur dans le temps (la « vraie » courbe de Bézier, comparable à `cubic-bezier`). Pour la position, **Separate Dimensions** (clic droit → Séparer les dimensions) pour accéder au value graph de X et Y.
- **Easy Ease** (F9) = influence 33,33 % des deux côtés ≈ `cubic-bezier(0.333, 0, 0.667, 1)` : mou. Shift+F9 = Easy Ease In, Ctrl/Cmd+Shift+F9 = Easy Ease Out.
- Pour un ease-out « pro » à la (0.16, 1, 0.3, 1) : sur la clé d'arrivée, influence entrante **70-90 %** ; clé de départ avec influence sortante faible (~15 %) et vitesse non nulle. Approximation : influence sortante ≈ x1 × 100, influence entrante ≈ (1 − x2) × 100 — plus simple : coller la courbe dans **Flow**.
- Clés **itinérantes** (roving) pour lisser une vitesse constante sur un chemin ; **clés de maintien** (Ctrl/Cmd+Alt+H) pour des pas / « on twos ».
- Motion blur : activer le commutateur + flou de composition (angle d'obturation 180°, 16 échantillons min).

### Workflow pro
- Précomposer par scène, nommer et colorer les calques, une comp « MASTER » avec les précomps.
- **Null de contrôle** + Expression Controls (Slider, Point, Color, Checkbox) pour piloter durées/couleurs depuis un seul endroit (= l'équivalent du `timeline.json` / palette `C` de [[Claude Motion - Règles de motion design]]).
- Marqueurs de comp sur les beats audio (importer le son, `*` du pavé num. en lecture) → caler les clés dessus ([[Rythme et sync audio]]).
- Essential Graphics pour exposer textes/couleurs → MOGRT.
- Rendu : Media Encoder, H.264 pour le web ; **ProRes 4444 / QuickTime avec alpha** pour lower thirds et overlays ; vérifier loudness et specs après coup ([[FFmpeg]]).

## Patterns / Code — expressions utiles (complément)
**Wiggle (et wiggle « dessiné main »)**
```js
posterizeTime(12);           // 12 i/s pour un côté animé main (voir pixel-plays à 8 fps)
wiggle(2, 8);                // 2 fois/s, ±8 px
```
**Boucles**
```js
loopOut("cycle");     // répète
loopOut("pingpong");  // aller-retour (respiration, flottement)
loopOut("offset");    // continue en cumulant (marche, rotation)
```
**Overshoot / inertial bounce** (après la dernière clé, rebond amorti)
```js
amp = .06; freq = 2.5; decay = 6;
n = 0;
if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }
t = (n == 0) ? 0 : time - key(n).time;
if (n > 0 && t < 1) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else value;
```
**Follow-through / décalage entre calques** (chaque calque suit le précédent avec retard)
```js
delay = 0.06;   // s
thisComp.layer(index - 1).transform.position.valueAtTime(time - delay);
```
**Stagger par index** (sur des calques dupliqués partageant les mêmes clés)
```js
d = (index - 1) * 0.08;
valueAtTime(time - d);
```
**Text animator — Expression Selector (Amount)** : révélation lettre par lettre avec easing
```js
delay = 0.04; dur = 0.5;
t = time - inPoint - (textIndex - 1) * delay;
ease(t, 0, dur, 100, 0);   // 100 = décalé (Position y +40, Opacité 0), 0 = au repos
```
**Mapping de valeurs**
```js
linear(time, 0, 1, 0, 100);                       // 0→100 en 1 s
ease(thisComp.layer("CTRL").effect("Progress")("Slider"), 0, 100, 0, 360);
```
**Boîte qui s'adapte au texte** (Taille d'un rectangle de forme)
```js
r = thisComp.layer("Title").sourceRectAtTime(time, false);
pad = [40, 20];
[r.width + pad[0] * 2, r.height + pad[1] * 2];
```
**Compteur** (Source Text)
```js
Math.round(effect("Slider Control")("Slider")).toLocaleString("fr-FR");
```
**Réagir à l'audio** (après Calque → Keyframe Assistant → Convert Audio to Keyframes)
```js
a = thisComp.layer("Audio Amplitude").effect("Both Channels")("Slider");
s = linear(a, 0, 20, 100, 115); [s, s];
```

## Plugins et scripts recommandés par la communauté (complément)
| Outil | Type | À quoi ça sert |
|---|---|---|
| **Motion Tools Pro** (Mt. Mograph) | script gratuit | boîte à outils quotidienne : ancrages, nulls, excentrer, trims, séquencer, presets d'easing |
| **Flow** (Zack Lovatt / Renderer) | extension payante | éditeur de courbes façon `cubic-bezier`, presets, copier/coller de courbes (le pont direct avec [[Easing]]) |
| **Ease and Wizz** (Ian Haigh) | script gratuit | applique les easings Penner (expo, back, elastic…) en expressions |
| **Overlord** (Battle Axe) | extension payante | transfert de formes Illustrator ↔ AE en calques de forme, sans passer par l'import |
| **Rubberhose** (Battle Axe) | payant | membres de personnages en « tuyaux » faciles à animer |
| **Duik Angela** (RxLaboratory) | gratuit, open source | rigging de personnages (IK, bones, automatisations : marche, wiggle, follow-through) |
| **Joysticks 'n Sliders** | payant | rigs de pose (têtes qui tournent, expressions faciales) |
| **Element 3D** (Video Copilot) | payant | vrais objets 3D (OBJ/C4D) dans AE, extrusions, réplicateurs |
| **Saber**, **Deep Glow** | gratuit / payant | glows et énergie réalistes |
| **Trapcode Suite** (Maxon : Particular, Form) | payant | particules et champs 3D |
| **Plexus** | payant | réseaux de points/lignes |
| **Newton** (Motion Boutique) | payant | physique 2D (collisions, gravité) |
| **Explode Shape Layers / Sure Target / Keyframe tools** | scripts | utilitaires de forme, caméra qui vise, nettoyage de clés |
| **Mocha AE** (inclus) | tracking planaire | incrustation d'écrans, masques suivis |
| **Bodymovin / LottieFiles for AE** | extension gratuite | export JSON [[Lottie]] / dotLottie |

### Export Lottie (Bodymovin) — contraintes (complément)
- Calques de forme et de texte vectoriels : OK. **Effets AE (glow, flou, particules), styles de calque, la plupart des expressions complexes, calques 3D, images non optimisées : non supportés** ou partiellement.
- Convertir les textes en formes si la police n'est pas embarquée ; éviter les masques complexes et les « Merge Paths » si le lecteur cible (iOS/Android) ne les gère pas.
- Garder une comp courte, en 30 ou 60 fps, sans précomps inutiles ; tester dans le previewer LottieFiles.
- Appliquer les durées/easings UI de [[LottieFiles - Timing, easing et springs]] (les animations Lottie sont surtout de l'UI).

## Pièges à éviter
- Easy Ease partout : tout a le même « mou » (influence 33 %) → aller dans le Graph Editor.
- Animer la position sans séparer les dimensions puis s'étonner du speed graph incompréhensible.
- Expressions lourdes (valueAtTime en cascade, sampleImage) : prévisualisation lente ; pré-calculer ou convertir en clés (*Convert Expression to Keyframes*).
- Livrer une comp sans motion blur alors que tout bouge vite.
- Croire qu'un effet AE passera en Lottie.

## Liens
[[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Kinetic typography]] · [[Lottie]] · [[Remotion]] · [[GSAP]] · [[Blender]] · [[FFmpeg]] · [[Pipeline - After Effects vers Lottie]] · [[Motion Video Director - index]] (alternative en code) · [[Principes - index]]

## 💎 À retenir
Le Graph Editor fait la différence : séparer les dimensions, ne pas rester sur Easy Ease (33 %), monter l'influence d'arrivée à 70-90 % ; un null de contrôle + des expressions (`valueAtTime`, expression selector, inertial bounce) remplace des centaines de clés.
