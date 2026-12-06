---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/kit.md
licence: MIT
tags: [react, kit, stage, act, script, curseur, api, collapse, fly, roll, count, camera]
---
# Stageshow - Kit React (Stage, Act, pièces de motion)

> Le kit de Stageshow est une petite bibliothèque React en quatre niveaux : **la scène** (`Stage`, le script `Act`, le curseur, la mesure, la lecture), **les cadres** (fenêtres, téléphones, surfaces iOS, Messages : jamais dessinés à la main), **le motion** (`Collapse`, `Fly`, `Roll`, `Count`, `Camera`…, qui tiennent frame par frame) et **les petites pièces** (à restyler au produit). Une démo = un état initial, un poster et un script asynchrone. Source : `references/kit.md` et `examples/form-error`.

## Quand l'utiliser
Pour construire une démo produit animée **en code** (React), jouée en boucle ou une fois, capturable en image ou en vidéo. L'API `Act` est aussi un bon modèle mental pour scripter une scène dans [[Remotion]] ou une timeline [[GSAP]].

## Règles clés
### `Stage` (la toile)
| Prop | Rôle |
|---|---|
| `width`, `height` | taille de design, mise à l'échelle pour tenir |
| `compact` | second design pour conteneur étroit, ex. `{ below: 560, width: 358, height: 320 }` |
| `initial`, `script`, `poster` | état de scène, script `Act`, état montré en reduced motion |
| `play` | `loop`, `once`, `hover` (revient en glissant quand le pointeur part) ; s'arrête et se réinitialise hors écran |
| `theme`, `palette`, `fidelity`, `tokens`, `accent`, `greys="cool"` | le look |
| `ground` | ex. `orbs` (orbes colorées pour donner de la couleur au verre) |
| `fill` | grandit jusqu'à 2× pour remplir (hero, docs) |
| `speed` | joue le script plus vite (> 1) ou plus lentement |
| `keys` | position des keycaps (`bottom` par défaut, `top`, coins) |
| `cursor` | `{ at, kind, style }` |
| `unframed`, `specimen` | sans cadrage (sur demande) ; planche de pièces |
Les enfants sont une fonction `(state, rect, layout) => JSX` : `rect(name)` mesure un `data-target`, `layout` vaut `'wide'` ou `'compact'`.

### `Act` (ce que reçoit le script)
- **Scène** : `set`, `put`, `snap(patch, scope?)` (sans transition), `wait`.
- **Pointeur** : `move(to, { duration, path, onMove })`, `click` (`{ double }`, `{ right }`), `cursor`, `center`, `place` (instantané, seulement derrière une coupe), `enter(to)` (arrive depuis le bord le plus proche, déjà en mouvement).
- **`drag`** : plonge, ferme la main en `grab` au bas du press, rouvre au relâchement ; `{ cursor: 'preserve' }`, `{ path: (progress, from, to) => point }`.
- **Clavier** : `type` (**35 ms par caractère** par défaut, `{ interval }`), `key` (affiche les keycaps).
- **Timing** : `stagger(items, fn, gap = 60)` ; `mark(name)` pour filmer un beat. Lancer un `move` sans `await` pour le faire tourner en parallèle.
- **Mesure** : `rect(name, { layout })`, `caret(name, at)`.
- Les déplacements suivent un **arc peu profond, temporisés par la distance** ; cibles internes `{ at: 'apply', x: 0.8, y: 0.6 }` ; les cibles survolées reçoivent `data-hover`, les pressées `data-pressed`.

### Curseur
- Styles : `real` (curseurs macOS), `large` (1,5×), `circle` (pointeur iPad), `touch` (un point seulement là où on tape), `arrow` (pointe arrondie illustrée). **Jamais la flèche macOS sur un téléphone.**
- Kinds via `data-cursor` : `pointer`, `ibeam`, `crosshair`, `hand`, `open`, `grab`, `wait`, `resize-ns/ew/nwse/nesw`.
- `ripple: true` (onde à chaque clic, petites scènes) ; `idle` **4000 ms** par défaut avant fondu (`false` pour garder) ; `still: true` le garde dans le poster.

### Timing
- `EASE` : `house`, `through`, `settle`, `enter`, `trip`, `camera` (valeurs dans [[Stageshow - Story, boucles et rythme]]) ; `easeCss('settle')` → `cubic-bezier()` ; `bezier('house')` → fonction 0..1.
- **`clock.now()`** = temps de la scène (`performance.now()` en live, temps « pas à pas » en pause/enregistrement) : **jamais `Date.now()`**.

### Cadres (ne jamais les dessiner à la main)
- `Window` : `url`, `nav`, `tabs`, `title`, `toolbar`, `sidebar` (180 px), `chrome="glass" | "terminal" | "card" | "hairline"`, `receded` (40 %), options macOS 26.
- `Phone` (`frame` : `pro`, `silver`, `bezel`, `android`, `soft`, `clay`, `outline`, `bare`, `photo`), `LockScreen`, `Notification` (taille iOS réelle, bannière = écran − 18 pt par côté). Un téléphone qui montre du texte d'app : **≥ 340 px** de large.
- Messages : `Thread`, `Bubble` (`source` pour naître du champ, `typing`, `tapback`), `Receipt`, `Keyboard` (seulement si la frappe est l'histoire).

### Pièces de motion
| Pièce | Rôle |
|---|---|
| `Collapse` | une hauteur qui s'ouvre/ferme et pousse la suite ; `reveal="drop"` (arrive entier), `from="below"`, `solid` |
| `Fly` | porte un élément en arc du `rect()` source au `rect()` d'arrivée (jamais un wrapper : il changerait de taille à l'atterrissage) ; `held` |
| `Roll` | n'anime que la partie modifiée d'un texte |
| `Count` | chiffres qui roulent, **dernier chiffre d'abord** ; chiffres tabulaires mais pas de largeur réservée |
| `States` | états d'un contrôle empilés et fondus, la boîte garde le plus grand |
| `Swap` | texte remplacé dont la boîte s'anime vers sa nouvelle taille |
| `Stream` | texte qui arrive en flux (réponses IA) |
| `Popover`, `Menu`, `Tooltip`, `Toast`, `Spinner` | surfaces ancrées et feedback |
| `Follow` | ressort d'un overlay vers un rect, garde l'élan au re-ciblage |
| `Camera` | push-in sur `focus` = `a.rect(name, { layout: true })`, bords adoucis pendant le zoom |
| `Expand` | ouverture carte → écran iOS en un seul élément |
| `Slot` | trou dans une liste qui s'ouvre/se ferme pour déplacer une carte |
| `Scroll` | `a.scroll('list', 'row-5')` ; scrollbar overlay macOS |
| `Connector` | ligne entre deux points, se termine sur un point (rayon 3 px, liseré blanc 2 px) ; `arrow`, `label` |
Pièces simples : `Row`, `Pin`, `Avatar`/`Facepile`, `Field` (`chip`, `status`), `Segmented`, `Toggle`, `Tabs`, `Button` (24 / 28 / 32 px), `Draft`, `Card` (pad 12 / 16 / 20), `Code`, `Chart`, `BrandMark`, `Bar`, `Text`. Tout le CSS du kit est dans `@layer stageshow` : le CSS de la démo gagne toujours, **jamais `!important`**.

### Le handoff de `Fly`
Cacher la source dans le `set` qui allume `go` ; à l'atterrissage, montrer l'élément réel et démonter le flyer **dans un même `set`**, puis `snap({ go: false })` pendant qu'il est caché, prêt pour la boucle suivante.

## Patterns / Code
Squelette d'après `examples/form-error` (un formulaire qui attrape une erreur, joué une fois, le poster est le payoff) :
```tsx
const initial: S = { email: '', status: 'none', sending: false, done: false }
const poster: S  = { email: 'maya@northwind.co', status: 'valid', sending: true, done: true }

async function script(a: Act<S>) {
  await a.wait(700)
  a.mark('type')
  await a.type('email', 'maya@northwind', { interval: 55 })
  a.mark('error');  a.put({ status: 'error' })
  await a.wait(1400)
  for (const end of ['maya@northwind.', 'maya@northwind.c', 'maya@northwind.co']) {
    a.put({ email: end }); await a.wait(110)   // ne retaper que la fin
  }
  a.put({ status: 'valid' })
  await a.wait(700)
  a.mark('send')
  await a.click({ at: 'create', x: 0.5, y: 0.5 })
  a.put({ sending: true })
  await a.wait(1200)
  a.put({ done: true })
  await a.move({ at: 'create', x: 0.75, y: 1.9 })  // le curseur dégage le bouton
  await a.wait(2400)
}

<Stage width={560} height={400} compact={{ below: 560, width: 358, height: 420 }}
  initial={initial} poster={poster} script={script} play="once"
  cursor={{ at: { x: 520, y: 370 } }}>
  {(s) => <Window url="app.northwind.co/signup">{/* Field, States, bouton data-target="create" */}</Window>}
</Stage>
```
Le message d'erreur a **sa propre voie** sous le champ dès le départ (`States` hint/erreur) : le formulaire ne grandit jamais quand l'erreur arrive.

Replay explicite (pas de handle impératif) :
```tsx
const [run, setRun] = useState(0)
<button onClick={() => setRun(n => n + 1)}>Replay</button>
<InviteDemo key={run} />
```
Une `key` changeante seulement à la frontière d'histoire, jamais pour un changement d'état ordinaire (ça casserait l'identité de l'objet).

## Pièges à éviter
- Inférer le layout d'après la largeur mesurée d'un enfant : utiliser l'argument `layout` (rendu) ou `a.layout` (script).
- `.demo[data-layout="compact"]` ne matche rien : c'est `.demo .ss-stage[data-layout="compact"]` (la classe est sur le wrapper `.ss-fit`).
- `rect()` se rafraîchit après un commit d'état ou la fin d'une transition CSS : il **ne suit pas** un mouvement CSS frame par frame (mettre l'objet et son annotation dans le même `Follow`).
- `a.type` vide le champ et recommence : pour compléter un texte, faire des `put` successifs.
- Le kit n'a besoin d'aucune dépendance ; les scripts de film demandent `playwright-core` (non installé ni exécuté ici).

## Liens
[[Stageshow - Index]] · [[Stageshow - Texte, apparitions, curseur et drags]] · [[Stageshow - Répétition et vérification]] · [[Remotion]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Une démo Stageshow = `initial` + `poster` + `script(a)` asynchrone avec `a.type / a.click / a.move / a.put / a.mark`. Les cadres et le motion viennent du kit (jamais à la main), les petites pièces se restylent, `clock.now()` remplace `Date.now()`, et un `mark` par beat permet de filmer exactement ce beat.
