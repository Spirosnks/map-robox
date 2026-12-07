---
type: skill
source: iart-ai/generative-illustration-skills + iart-ai/javascript-animation-skills
url: https://github.com/iart-ai/javascript-animation-skills
licence: MIT (javascript-animation-skills) ; aucune licence déclarée (generative-illustration-skills)
tags: [canvas, generatif, illustration, recraft, svg, seek-harness, playwright, storyboard, zero-asset, personnage]
---
# iArt — Illustration générative et canvas zéro-asset (`generative-illustration`, `javascript-animation`)

> Deux façons de faire un court film « dessiné » dans une page HTML rendue image par image : assembler de **petits éléments générés par IA** que le code anime un par un, ou **tout dessiner en JavaScript** sans aucun asset. Même socle : chaque valeur est une fonction pure du temps.

> Licence : `generative-illustration-skills` n'a ni fichier LICENSE ni mention dans son README ; son contenu est résumé ici, non copié dans `90 - Raw/` (voir [[iart-ai-motion-skills]]).

## Quand l'utiliser
- Illustration animée, « poème visuel », métaphore de marque à partir d'éléments illustrés.
- Film de 15-20 s (histoire, explainer, boucle, page interactive) sans image ni police chargée.
- Pas pour : dataviz ([[iArt - Data - Charts animés et bar chart race]]), titrage pur ([[iArt - Typo - Kinetic typography]]), 3D/GLSL ([[iArt - WebGL - Shaders GLSL]]).

## Règles clés
### Illustration générative
- **Ne jamais animer une grande illustration IA.** Les modèles sortent un tas de chemins sans groupes ni ids : on ne peut pas y « rigger » un bras. Soit on la laisse statique en fondu (effet PowerPoint), soit on agite des paquets de chemins (étrange). **La structure vit entre les assets** : beaucoup de petits éléments indépendants, chacun bougé en bloc.
- Pipeline : concept (une métaphore) → un élément par génération, isolé sur fond uni → suppression du fond → animation canvas → capture → musique.
- Prompt : nommer un **sujet précis** (« coquelicot élégant sur une longue tige courbe, pétales corail, cœur sombre », pas « fleur »), ajouter posture et détails, terminer par `single isolated element, plain solid white background` et **`no text`** (tout mot est ajouté en code).
- Vecteurs nets : Recraft v4.1 SVG ; textures peintes : modèle d'image. Format Recraft : `<path …></path>` non auto-fermant, `viewBox="0 0 2048 2048"`, fond = chemin n°0 `fill="rgb(255,255,255)"`.
- Sprite : `Image` en data-URI base64, `drawImage` dans `save/translate/rotate/scale/restore`, **ancré au pivot du mouvement** (base, centre, coin).
- Craft : le visuel découle du concept (intérêts composés → un point qui double jusqu'à inonder l'écran, pas « une plante qui pousse ») ; causalité littérale (l'entrée tombe, l'effet naît à cet endroit) ; retenue ; mise en avant du héros (le reste s'atténue) ; **résolution → temps d'arrêt → phrase finale** ; jamais de linéaire sur ce qui se lit.
- Sémantique : si l'image montre un échec, ne pas l'étiqueter avec ses propres fonctionnalités produit.
- Coût annoncé : SVG Recraft ≈ 0,04 $ via Replicate, 0,08 $ via OpenRouter ; pièce complète < 1 $. Le rendu lui-même ne demande aucune clé.

### JavaScript pur (zéro asset)
- Déroulé sans interrompre l'utilisateur : lire le brief (défaut 15-20 s, 1920×1080) → décider look et son d'après sujet et public → **grille de temps, storyboard et blocking en données** (`BPM`, `SECTIONS`, `SHOTS`, `EVENTS`) → construire depuis `templates/starter.html` → auto-contrôle → livrer MP4 + HTML.
- **Un monde, plusieurs caméras** : personnages et accessoires vivent dans un monde continu en coordonnées monde ; un plan n'est qu'une caméra (`withCamera`). Une coupe ne peut plus casser la continuité. Conserver un objet à travers chaque coupe et la direction d'écran.

| Forme | Durée de plan |
|---|---|
| Comédie, hype | 1-3 s |
| Histoire | 2-5 s |
| Explainer | 3-6 s, une idée par plan |
| Berceuse, ambiant, poème | 5-10 s, longs fondus |

- Varier les cadrages (large, moyen, gros plan, très gros plan), au moins un travelling avant ou arrière ; aucun plan mort (dérive de caméra, respiration, lumière).
- **Trait main : il « bout », il ne tremble pas** : changer la graine du wobble toutes les **4 frames** (~7,5 changements/s à 30 fps), pas à chaque frame.
- Corps en **formes arrondies** (ellipses, rectangles arrondis) ; les polygones à peu de points se lisent comme des panneaux. Main = moufle + pouce.
- Dessiner d'arrière en avant : cheveux arrière, corps, cou, visage, cheveux avant, objet tenu.
- Personnage récurrent : une fonction à options (`hero(cx, cy, r, { eyes, mouth, lookX, rot })`), rendue seule en planche d'expressions avant les scènes ; **points d'ancrage** (`mouthOf(...)`) pour attacher les accessoires.
- Depuis des photos : 3-5 traits distinctifs exagérés, le reste simplifié, couleurs et objets réels repris ; rester stylisé ; **les photos restent en local**.
- Texte : chaque boîte et objet clé déclaré par `claim()`, placement par `placeFree(w, h, [above, right, left, below])`.
- Boucle : tout mouvement en `sin(2πt / DUR)` ; comparer frame 0 et dernière frame.
- Scripts : `render.mjs piece.html sheet.jpg --sheet 1` (planche, 1 image/s) · `--stills 90,300,610` · rendu MP4 · `asset-audit.mjs` (échoue si quoi que ce soit est chargé ou embarqué) · `layout-check.mjs` (collisions de texte, doit afficher CLEAN). Passe « réalisateur » sur planche à 2 images/s (`--sheet .5`), au moins deux tours.
- La skill précise avoir été testée avec un seul modèle et exige un modèle capable de **voir** les planches ; sinon la vérification visuelle est à déclarer non faite.

## Patterns / Code
```js
window.__T = totalSeconds;
window.__seek = (t) => render(t);                  // tout dérive de t
window.__seek(parseFloat(new URLSearchParams(location.search).get("t")) || 0);
// capture : Playwright cherche t = 0, 1/30, 2/30… une capture par frame, puis ffmpeg
// (dimensions paires, yuv420p) ; attendre window.__ready() ; RNG à graine (mulberry32) pour les simulations
```

## Pièges à éviter
- `requestAnimationFrame`, transitions CSS, physique accumulée : l'aperçu et le rendu divergent, scintillement.
- Polices monospace : glyphes manquants remplacés en silence (`≈` devenu `=`) ; pile CJK pour le texte non latin.
- Planche de contrôle limitée aux premières secondes : échantillonner **toute** la durée.
- **Contradiction interne** : le SKILL de `generative-illustration` détecte le fond par boîte englobante (> 92 % du viewBox), sa référence `asset-pipeline.md` dit de filtrer par **remplissage quasi blanc** car le test par boîte a déjà supprimé la couronne d'un arbre. Retenir le filtre par couleur.
- **Recoupements** : le harnais `__seek(t)` est celui de [[Moteur HTML seek(t) (Playwright + FFmpeg)]] et de [[Claude Motion - Web sims vers vidéo 60 fps]] ; le line boil à 12 fps du vault ([[Timing et durées]]) devient ici 7,5 changements/s : les deux se défendent, plus lent = plus calme. Génération d'assets : alternative à [[Scenario (IA générative)]]. Graines et bruit : [[Procédural - seeds, bruit et WFC]].

## Liens
[[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Général - Rendu déterministe image par image]] · [[Général - Boucle de revue par planches contact]] · [[Storytelling et structure d'une vidéo motion]] · [[iArt - Audio - Bande-son synthétisée et sync-check]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Avec de l'IA : générer de petits éléments isolés et laisser le code les animer en bloc, jamais une grande image. Sans asset : un monde continu filmé par des caméras, storyboard en données, trait qui bout toutes les 4 frames, et trois scripts de contrôle (assets, collisions de texte, planche contact) avant de livrer.
