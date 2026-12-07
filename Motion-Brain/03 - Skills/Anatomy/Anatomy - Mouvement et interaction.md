---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/references/motion.md
licence: MIT
tags: [motion, interaction, spring, easing, vue-eclatee, accessibilite, reduced-motion, svg]
---
# Anatomy - Mouvement et interaction

> Une figure Anatomy est vivante quand son mécanisme bouge **comme le vrai** : un chariot glisse et se pose, un ressort dépasse une fois, une aiguille va à la nouvelle mesure. Mouvement calme, basé sur le temps, fidèle au modèle, avec tour automatique, clavier, et arrêt hors écran.

## Quand l'utiliser
- Illustration interactive pilotée par le pointeur (survol = aperçu, appui = action).
- Vue éclatée animée sans interpénétration.
- Référence de valeurs pour un suivi exponentiel ou un ressort en JS pur.

## Règles clés

### Principes
| Règle | Valeur |
|---|---|
| Basé sur le temps | `dt` issu des timestamps rAF, **borné à 1/30 s** (un onglet en arrière-plan ne saute pas) |
| Suivre une cible | `x += (target − x)·(1 − e^(−dt/τ))`, **τ = 0,1–0,3 s** ; jamais de saut au curseur |
| Vrais ressorts | raideur/amortissement du vrai modèle, sous-pas ≈ **240/s** ; caler sur la cible quand erreur et vitesse < **5e-4** |
| Une boucle par figure | un `tick(dt)` met à jour le modèle puis écrit le DOM par refs (`setAttribute`, `textContent`) |
| Arrêt | `IntersectionObserver` rootMargin **`120px 0px`** ; stopper quand tout est arrivé |
| Reduced motion | sauter aux cibles, pas de tour ni de flux ; la figure **répond encore** |
| Tour d'inactivité | démarre après ≈ **1,4 s** en vue ; pause au survol/focus/appui ; reprise ≈ **3,6 s** après la dernière interaction ; il pilote les mêmes cibles que l'utilisateur |
| Readout | depuis le même modèle, unités vraies, court : `120.0 × 32.0 · lean 10.6 px` ; lu **là où sont les pièces**, pas sur la cible |

Banc d'essai : doigt amorti à **τ 0,09 s**, tour bouclé toutes les **7,6 s** (repos, appui, traction 80, relâche, stabilisation).

### Arrivée sans dépassement : `settle`
`settle(state, target, dt, seconds, calm)` = ressort **critiquement amorti** sur `{ x, v }` : `v += (w²·(target − x) − 2w·v)·dt`, `w = 1/seconds`, 4 sous-pas. Plus doux qu'un suivi exponentiel (la vitesse est continue). Cuve à ondes : fréquence **0,625 s**, écartement **0,4 s**. Donner à la **couleur** son propre `settle` plus lent (**0,3–1 s**) quand une même grandeur pilote couleur, forme et luminosité.

### Événements ponctuels : `burst`
Un flash, un clic, un choc est un événement **avec un âge**. `burst(age, rise, fall)` = `smooth(0, rise, age)` × `exp(−(age − rise)/fall)`. Attaque **40–120 ms** (pente nulle au départ). Stocker l'instant de départ et recalculer depuis l'âge : deux événements qui se chevauchent s'additionnent. Sous reduced motion : 0.

### Vue éclatée (référence : Raptor, 11 sous-ensembles)
- Chaque pièce est construite **à sa position assemblée**, étiquetée par sous-ensemble ; chaque sous-ensemble a un **vecteur de déplacement monde** (`PIECES.nozzle.move = [0, 0, -120]`) qui suit le vrai démontage.
- **Un ressort par sous-ensemble** (0 = assemblé, 1 = éclaté) : raideur **64**, frottement **14,2** (juste sous le critique : un soupçon de poids), 4 sous-pas par frame.
- **Stagger de 35 ms** entre départs, dans un ordre qui ne fait rien traverser ; fermeture dans l'**ordre inverse** (la machine se replie de l'intérieur vers l'extérieur).
- **Inversion en cours de route** : n'annuler et ne re-décaler que les sous-ensembles dont la cible change ; le dernier sorti est le premier rentré, immédiatement.
- Déplacement par `translate(tx ty)` = vecteur projeté × valeur du ressort ; **retirer l'attribut à 0** (figure assemblée = art statique exact).
- Sélection (survol, flèches, liste de pièces) : les pièces choisies deviennent l'accent `lit`, les autres descendent d'un ton.

Règles d'ordre du stagger :
1. **Celui qui est dehors part en premier** (la tuyère tombe avant tout).
2. Si le vecteur d'une pièce pointe **dans** une face d'un autre sous-ensemble, celui-ci part avant.
3. Chaque vecteur s'éloigne de **toutes** les faces touchées (un câble enroulé à plus de 180° ne peut bouger nulle part : le raccourcir).
4. Ce qui est **enfilé l'un dans l'autre partage un ressort** (`ride` : la pièce se surligne avec un groupe mais suit le ressort d'un autre).
5. Tester les trajets que l'utilisateur peut provoquer : inversions à **chaque frontière de stagger** (les fenêtres fautives font ≈ 15 ms).

### Pointeur, clavier, accessibilité
- Pointeur → monde via `axisVector(P, [1,0,0])`, ou mapper la fraction de largeur sur la course (plus simple si la course est courte).
- Survol = aperçu, appui = validation ; tactile : le tap agit, garder `touch-action: pan-y`. Pointer capture pendant le drag.
- Racine focusable (`tabIndex=0`), `role="slider"` (ou `group` + boutons), `aria-valuetext` en mots. **Écrire le texte de valeur quand le choix change, pas dans la boucle** (sinon le lecteur d'écran débite des nombres).
- Touches : flèches (Shift = grand pas), Home/End, Espace/Entrée, Échap.
- Phases : élément `aria-live="polite"` masqué, uniquement les changements de phase ; contrôle continu : attendre ≈ **700 ms** de calme avant d'annoncer.
- Focus : `outline: 1px solid var(--anatomy-muted); outline-offset: 6px`.

### Divers
- **Armer** avant une action qui exige un état (assemblé avant la mise à feu) : poser les cibles, afficher `armed`, ne lancer l'horloge que quand tous les ressorts sont arrivés. Jamais de téléportation.
- **Reprise sur le tour** : partir de la valeur **vue** par le lecteur, pas de la cible du tour ; mettre les vitesses à zéro.
- Frames précalculées : un pas ne doit rien déplacer de plus de **0,25 px** (un levier en 41 frames sur ±15° sautait de 0,8 px).
- CSS : `.iso-line[data-flow]` (tirets animés), `[data-pulse]` (clignotement lent), survol `transition: transform 700ms var(--anatomy-ease)`. Tout coupé sous reduced motion.

## Patterns / Code
```js
let frame = 0, last = 0, visible = false, touring = !still.matches, clock = 0;
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  const calm = still.matches;                       // prefers-reduced-motion
  if (touring) { clock += dt; target = tourAt(clock); }
  x = calm ? target : x + (target - x) * (1 - Math.exp(-dt / 0.28));
  springTo(tip, heightUnder(x), dt, 420, 26, calm);
  draw();                                           // setAttribute sur des refs, readout.textContent = …
  const settled = !touring && x === target && tip.rate === 0;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;   // la plus récente, pas la première
  if (visible) run();
}, { rootMargin: "120px 0px" }).observe(stage);
```
```js
const flash = calm ? 0 : burst(clock - mainAt, 0.08, 0.13);   // attaque 80 ms, décroissance 130 ms
const moving = settle(freq, state.tf, dt, 0.625, calm);        // arrive sans dépassement
```

## Pièges à éviter
- Lire `entries[0]` de l'IntersectionObserver : si la scène sort et revient entre deux callbacks, la figure reste figée à l'écran.
- Mot de phase et nombre pris à deux sources (`end of stroke · relief 85 bar` alors que la soupape s'ouvre à 92) : les prendre **au même instant de la même source**.
- Amortir un ressort au critique ralentit toutes les phases qui comptaient sur son dépassement : tout revérifier.
- Un fondu de sortie ne doit **que s'assombrir** : figer la luminosité au début de l'arrêt.
- Pour une **vidéo** : ces boucles rAF ne sont pas déterministes ; `drive.mjs` sait ralentir l'horloge (`["slow", 0.05]`) mais pas les `setTimeout`. Pour un rendu image par image, exposer une horloge pilotable comme le fait [[Anatomy Reveal - Index]]. (complément)

## Liens
[[Anatomy - Index]] · [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] · [[Anatomy - Audits et vérification]] · [[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Accessibilité du mouvement]] · [[Hairline - Les dix règles]] · [[Général - Rendu déterministe image par image]]

## 💎 À retenir
- **Cibles + suivi** : τ 0,1–0,3 s pour le continu, vrais ressorts pour ce qui est élastique, `settle` pour arriver sans rebond, `burst` (attaque 40–120 ms) pour les événements.
- Éclaté : **1 ressort par sous-ensemble (64 / 14,2), stagger 35 ms, ordre inverse à la fermeture**, et un ordre choisi pour que rien ne traverse rien.
- Tour après 1,4 s, reprise après 3,6 s ; `dt` borné à 1/30 s ; tout s'arrête hors écran.
- Même courbe maison que Hairline : `cubic-bezier(.32,.72,0,1)` sur 700 ms pour les levées au survol.
