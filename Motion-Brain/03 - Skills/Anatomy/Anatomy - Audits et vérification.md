---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/references/verify.md
licence: MIT
tags: [motion, verification, audit, qa, headless-chrome, svg, revue]
---
# Anatomy - Audits et vérification

> « Le propriétaire trouve les défauts en zoomant, donc on zoome d'abord. » Anatomy vérifie une figure à trois niveaux : **audit géométrique** (rien ne traverse rien, tout est dessiné dans le vrai ordre de profondeur), **contrôle des fins de lignes** (aucun trait ne s'arrête en l'air), et **captures lues une par une** (bureau, téléphone, mouvement, gros plans 4× dans les deux thèmes).

## Quand l'utiliser
- Avant de livrer toute figure ; obligatoire dès qu'il y a tuyaux, câbles ou pièces rondes.
- Comme modèle de QA pour n'importe quelle animation web : planches contact ralenties, tests reduced-motion, fallback sans WebGL.

## Règles clés

### 1. Audit géométrique (`kit/audit.mjs`, `node build.mjs --audit`)
Doit finir par `audit passed`, **chaque ligne à 0**, au repos, éclaté et dans chaque frame rejouée de l'éclatement (ouverture, fermeture, inversions).
| Contrôle | Ce qu'il prouve |
|---|---|
| `clearances`, `solidClearances` | aucun tuyau/câble/solide n'en traverse un autre |
| `terminals`, `looseEnds` | chaque extrémité finit sur une bride, un raccord, une coque de connecteur ou un point terminal, y compris éclaté |
| `supports`, `seats` | chaque pièce repose sur une vraie monture ; brides posées sur leur port (selle si le port est courbe) |
| `folds`, `selfOverlaps` | aucun coude ne pince, ne se replie ou ne retombe sur lui-même |
| `crowding` | lignes trop serrées (les solides élancés comptent comme des lignes) |
| `coverage` | **formes de substitution** : échoue si les formes enregistrées couvrent moins de **60 %** du dessin |
| `wobble` | la pente d'un profil courbe n'oscille pas |
| `depthOrder` | chaque recouvrement est dessiné dans l'ordre de profondeur réel |

Le Raptor mesure la profondeur de chaque paire sur **1 119 états** (uniformes 0…1, frames des vrais ressorts toutes les 4 frames, inversions de part et d'autre de chaque frontière de stagger, états « préfixe »).

### 2. Fins de lignes (`scripts/lines.mjs`)
L'audit ne voit jamais le balisage des traits. `node scripts/lines.mjs page.html --out shots/lines.png` doit afficher **`line ends: 0`**, sur les deux thèmes et dans chaque pose de repos. Chaque sous-chemin ouvert de chaque `.iso-line` doit finir à moins de **1 px** de viewBox d'un autre trait, d'un point ou d'un contour. Un tiret court (≤ 7 px) doit avoir une extrémité ancrée à 2 px. Exceptions marquées `free` : traits figurant du texte imprimé, queue d'aiguille, pointe de pointeur.

### 3. Captures (`scripts/capture.mjs`, `scripts/drive.mjs`)
Chrome headless avec WebGL activé. Bureau **1440** (dpr 2), téléphone **390**, survol, instants du tour, clavier, zoom 4×, reduced motion.
- `drive.mjs` : séquences d'actions `wait`, `move`, `click`, `drag`, `key`, `slow`, `until`, `eval`, `shot`, `sheet` (planche contact), `lines`, plus `turn` / `orbit` en 3D ; options `--width`, `--height`, `--reduced`, `--no-webgl`, `--preload`.
- **Planches contact ralenties** : `["slow", 0.05]` = ralenti 20×, pour qu'un événement de 100 ms tienne sur de nombreuses frames.
- `["until", js, timeout]` : attendre une phase au lieu de deviner un délai.

### 4. Gros plans
**4× sur chaque jonction, dans les deux thèmes, assemblé et éclaté** : brides, tés, coudes, colliers, vannes, soufflets, croisements, chaque corps courbe (pas d'escalier de tons), chaque fin de texture, chaque tige coulissante au repos et en bout de course, chaque fenêtre contenant texte ou shader.

### 5. Shaders
Planche ralentie sur chaque transition : rien ne « pop », pas de changement de couleur sec, la luminosité ne remonte jamais pendant un fondu de sortie ; les rangées extérieures du canvas lisent alpha 0. En clair : encre mesurée par frame (elle suit la lumière de façon monotone), recadrage **8–16×** là où l'encre touche un trait. `--no-webgl` : le SVG seul se lit encore.

### Check-list de revue (résumé)
- **C'est un objet** qu'on peut nommer ; son mécanisme correspond au concept en une phrase.
- **Pièces et volume** : 30–60 solides (figure en ligne), côtés ombrés, chanfreins, halo.
- **Lignes** : à 4×, chaque trait aboutit ; aucune ligne de rappel, cote ou étiquette flottante ; audit zéro ; fins de lignes zéro.
- **Ton** : base `lo`, structure `mid`, sujet `hi`, un seul `lit` ; monochrome.
- **Carte** : `Fig n` / titre / indice / readout aux coins ; chaque nombre est vrai.
- **Mouvement et accès** : amorti, tour, pause à l'interaction, arrêt hors écran, immobile sous `--reduced`, console propre, clavier et `aria-valuetext`.
- **Composition** : centré, 55–65 % de la carte, lisible à 390 px sans défilement latéral, y compris avec une pièce sélectionnée (le readout le plus long ne passe pas sous les commandes).

## Patterns / Code
```sh
node scripts/capture.mjs page.html --out shots/desk.png                         # bureau 1440, dpr 2
node scripts/capture.mjs page.html --out shots/phone.png --width 390
node scripts/capture.mjs page.html --out shots/tour.png --times 1200,2400,3600  # instants du mouvement
node scripts/capture.mjs page.html --out shots/joint.png --zoom 200,80,220,170  # gros plan 4×, en px de carte
node scripts/capture.mjs page.html --out shots/still.png --reduced
node scripts/drive.mjs page.html '[["wait",1500],["move",".rt-stage",0.7,0.4],["wait",600],["shot","shots/hover.png"]]'
node scripts/drive.mjs page.html --actions steps.json --no-webgl
node scripts/lines.mjs page-light.html --out shots/lines-light.png --reduced
node build.mjs --audit
```
Câblage de l'audit dans un build :
```js
const R = A.recorder(P, { order: STAGGER, spring: SPRING });
R.put({ piece: "base", at: centre, bias: 0.1, svg, shapes: [R.solid(A.slab(plan, 0, 6, { name: "base.plate" }))] });
R.route("base.cable", route, 0.6, { piece: "base", gaps, limp: true });
A.settle(R, P);                       // mesure la profondeur réelle, pose les clés
R.items.sort((a, b) => a.key - b.key);
A.auditOrExit(R, P, { crowd: [] });   // sans --audit, retourne immédiatement
```

## Pièges à éviter
- **Corriger une imbrication avec un biais de clé** : il faut une coupe ou un contact tangent dans la géométrie.
- **Enregistrer une forme de substitution** pour faire taire l'audit : c'est un bug, et l'audit le détecte.
- **Le mode ralenti ne ralentit pas les timers** : `setTimeout` reste sur l'horloge murale, un tour qui reprend après 3,6 s peut redémarrer en pleine planche. Arrêter le tour avant, ou neutraliser ce timer via `--preload`.
- L'espacement d'une planche = `every` + temps de capture (60–200 ms).
- Les pages inlinent leur code en `<script type="module">` : les variables ne sont pas visibles depuis `eval` ; lire l'état par le DOM (readout, `aria-valuetext`, `data-*`).
- `PointerEvent` synthétiques depuis `eval` : `setPointerCapture` lève `NotFoundError` ; utiliser l'action `drag`.
- Lancer ces scripts suppose Chrome/Chromium (variable `CHROME_PATH`).

## Liens
[[Anatomy - Index]] · [[Anatomy - Flux de travail]] · [[Anatomy - Ordre de peinture et ombrage 4 tons]] · [[Anatomy - Mouvement et interaction]] · [[Général - Boucle de revue par planches contact]] · [[Stageshow - Répétition et vérification]] · [[Hairline - hairline-create]] (planche de 8 captures) · [[UI - Auditer et assainir le motion d'une app]] · [[Accessibilité du mouvement]]

## 💎 À retenir
- Trois preuves : **`audit passed`**, **`line ends: 0`**, et des PNG **réellement lus** (1×, 390 px, 4× sur chaque jonction, deux thèmes).
- Les défauts de mouvement se voient au **ralenti 20×** sur planche contact, y compris sur les **inversions** à mi-course.
- Mesurer d'abord, regarder ensuite : un réglage à l'œil sur une capture casse une autre frame.
