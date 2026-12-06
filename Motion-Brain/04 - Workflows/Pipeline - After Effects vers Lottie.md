---
type: workflow
source: airbnb/lottie-web
url: https://github.com/airbnb/lottie-web
licence: MIT
tags: [motion, workflow, lottie, bodymovin, after-effects, web, ui, dotlottie]
---
# Pipeline - After Effects vers Lottie

> De la compo [[After Effects]] au fichier [[Lottie]] intégré dans une page ou une app : **préparer la compo pour le vectoriel temps réel → exporter avec Bodymovin → valider dans un player → optimiser → intégrer et piloter par code**.

## Quand l'utiliser
- Icônes animées, loaders, illustrations d'onboarding, micro-interactions, états UI (intro/loop/outro).

## Règles clés
- Penser **vecteur + transformations simples** : shape layers, trim paths, masques simples, précomps. Tout ce qui est pixel (effets, glow, blur lourd, particules, 3D caméra) est absent ou coûteux.
- Fps de compo = fps de lecture (`fr`) : 24/25/30 suffisent ; 60 fps alourdit sans gain si `setSubframe(true)` (défaut) interpole déjà.
- Taille de compo = taille d'affichage cible (ou multiple) ; le SVG est vectoriel mais les images embarquées non.
- Nommer les calques et poser des **marqueurs** (`intro`, `loop`, `outro`) **avec une durée** : le commentaire du marqueur devient un nom, et `goToAndPlay('loop')` joue exactement cette plage (vérifié dans `AnimationItem.js`).

## Étapes

### 1. Installer Bodymovin
- Recommandé : aescripts + aeplugins (« Bodymovin ») ; alternative : Adobe Exchange, ZXP Installer avec `build/extension/bodymovin.zxp`.
- AE → Préférences → **Scripts & Expressions → « Allow Scripts to Write Files and Access Network »** (sinon l'export échoue).

### 2. Préparer la compo (checklist)
- [ ] Calques Illustrator → clic droit **Create Shapes from Vector Layer** (sinon exportés en images).
- [ ] Pas de **stretch négatif** de calque (casse les données, README).
- [ ] Pas de vidéo, d'audio, de séquence d'images (non supportés).
- [ ] Masques : modes simples (add/subtract) ; éviter de grands shapes masqués pour n'en montrer qu'un bout.
- [ ] Mattes : OK (alpha/luma, y compris nouvelles track mattes par index depuis 5.10).
- [ ] Textes : convertir en shapes, ou exporter les glyphes / déclarer les polices.
- [ ] Expressions : limitées à celles supportées (`wiggle`, `loopOut('cycle'|'pingpong'|'offset'|'continue')`, `ease`, `linear`, `valueAtTime`, `posterizeTime`…) et seulement avec le build complet ; sinon **baker** (Animation → Keyframe Assistant → Convert Expression to Keyframes).
- [ ] Effets AE : seuls quelques-uns sont rendus (fill, stroke, tint, tritone, levels, drop shadow, gaussian blur, transform — renderer SVG). Le reste : à repenser.
- [ ] Easings : le graph editor AE est conservé (béziers par keyframe) → soigner les courbes (voir [[Easing]]).

### 3. Exporter
Window → Extensions → Bodymovin → sélectionner la compo → dossier de destination → **Render**. Résultat : `data.json` (+ `images/` si des bitmaps restent — attention à ne pas écraser un dossier existant). Options utiles du panneau (complément, à vérifier selon version) : « Glyphs » pour les textes, « Hidden layers » off, « Compress/Minify JSON », export **.lottie** (dotLottie) dans les versions récentes.

### 4. Valider
- Preview Bodymovin / LottieFiles (glisser le JSON) ; tester **les trois renderers** si besoin (svg, canvas, html).
- Comparer à AE frame par frame sur les moments délicats (mattes, trims, textes).
- Vérifier la taille : viser < 100 Ko gzippé pour une icône/micro-interaction (complément).

### 5. Optimiser (complément)
- Réduire les points de tracés, supprimer calques cachés/inutiles, arrondir les décimales (outils : LottieFiles optimizer, `lottie-minify`-like).
- Servir en **gzip/brotli** (recommandé par le README : « huge reduction »).
- Préférer **dotLottie (`.lottie`)** si le player le permet : ZIP compressé, assets embarqués, plusieurs animations/thèmes.

### 6. Intégrer et piloter
```js
import lottie from 'lottie-web/build/player/lottie_light'; // pas d'expressions → plus léger, CSP-safe
const anim = lottie.loadAnimation({
  container: el, renderer: 'svg', loop: false, autoplay: false, path: '/lottie/like.json',
});
anim.addEventListener('DOMLoaded', () => anim.goToAndPlay('intro'));   // marqueur AE par nom
button.onclick = () => anim.playSegments([30, 60], true);              // frames
// démontage : anim.destroy();
```
- Loop d'attente puis sortie : `playSegments([[0, 30], [30, 90]])` puis sur clic `playSegments([90, 120], true)`.
- Accessibilité : `rendererSettings.title/description` ; respecter `prefers-reduced-motion` (`anim.goToAndStop(lastFrame, true)` sans jouer).
- Framework : wrappers `lottie-react` / players LottieFiles (`@lottiefiles/dotlottie-web`) pour `.lottie` (complément).

## Pièges à éviter
- Expressions avec build `light` : ignorées silencieusement → l'anim « se fige ».
- `goToAndStop(n)` sans `true` = n millisecondes.
- Plusieurs instances du même JSON avec repeater : cloner les données.
- Masques absents sous Safari : `lottie.setLocationHref(location.href)`.
- Polices non embarquées : texte de remplacement ou décalé.
- Fichiers énormes : souvent une image bitmap embarquée en base64 ou un tracé auto-tracé trop détaillé.

## Liens
- Outils : [[Lottie]], [[After Effects]], [[GSAP]], [[Motion (Framer Motion)]], [[Remotion]]
- Principes : [[Easing]], [[Timing et durées]], [[12 principes de l'animation]]
- Assets : [[Banques d'assets libres]]
- Source : [[airbnb-lottie-web]]

## 💎 À retenir
- Préparer = shapes vectorielles, pas de stretch négatif, pas de vidéo/audio, expressions bakées si doute.
- Marqueurs AE nommés → `goToAndPlay('intro')` / segments : un seul fichier pour tous les états UI.
- Build `light` + renderer `svg` par défaut ; gzip ; `.lottie` quand le player le gère.
- Toujours valider dans un player avant d'intégrer.
