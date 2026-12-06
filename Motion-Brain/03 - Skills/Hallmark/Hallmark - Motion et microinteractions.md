---
type: skill
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/microinteractions.md
licence: MIT
tags: [hallmark, motion, microinteractions, easing, durees, reveal, reduced-motion, accessibilite, css]
---
# Hallmark - Motion et microinteractions

> Le motion selon Hallmark tient en une phrase : **« Most pages have too much motion, not too little. »** Trois easings, trois durées (120 / 220 / 420 ms), `transform` et `opacity` uniquement, **un seul reveal par page** visible sans script, au plus **trois primitives de motion**, et des recettes précises pour chaque microinteraction (press, modale, menu, tooltip, onglets, toast, drag…). Source : `craft.md` § 4–5, `microinteractions.md`, `patterns.md`, `gates.md` (Motion and interaction).

## Quand l'utiliser
Pour toute page web ou UI à états (formulaires, menus, modales) qui doit paraître « faite » et non « générée ». C'est la référence la plus normative du vault pour le motion **de landing page** (à comparer avec [[Emil - Easing, durées et springs (référentiel)]], orienté app).

## Règles clés
### Tokens
| Token | Valeur | Usage |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | arrivées |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` | sorties |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | bascules (toggles) |
| `--dur-micro` | 120 ms | press, tick, couleur |
| `--dur-short` | 220 ms | survol, tooltip, menu |
| `--dur-long` | 420 ms | modale, drawer, accordéon, reveal |
- **Sorties à 60–75 % de la durée d'entrée**, en `--ease-in`.
- **Jamais l'`ease` du navigateur** ; `linear` seulement pour une progression ou un scrub ; **pas d'overshoot sur un état d'UI** (gate 12). Exception : thème playful avec **posture spring déclarée**, sur l'action primaire et **un** moment de caractère.
- **Stagger** : 30–50 ms entre lignes, 60–100 ms entre blocs, **500 ms au total maximum**, une fois.
- **Propriétés** : `transform` et `opacity` (gate 10a) ; blur, `clip-path`, mask et ombre seulement s'ils restent fluides.

### Principes
- **Le motion a un travail ou il est coupé** : clarifier, guider ou confirmer. « Qu'est-ce qu'on perdrait si c'était instantané ? » Si rien, retirer.
- **Succès silencieux** : si l'utilisateur voit le résultat, pas de toast (gate 16).
- **Optimisme avec rollback.**
- **Reduced motion est un état** : le mouvement spatial se réduit à un **crossfade d'opacité de 150 ms**, l'état fonctionnel change toujours.
- **Clavier d'abord** : chaque affordance de survol a son équivalent focus.
- **Trois primitives au plus par page** (un reveal, un signal de survol, une boucle fonctionnelle). Un thème « still » n'en a aucune hors changements d'état.

### Hero (`craft.md` § 4)
Une entrée : **un settle de 0,4 à 0,8 s stagger compris**, depuis un état déjà visible ; un fondu + montée de 8 px = **un** mouvement. Jamais fondu + balayage + scale sur un même élément, jamais de rebond, de champ d'étoiles, de parallax souris ni de carrousel automatique. Visuel hero < 2 Mo avec fallback reduced motion.

### Caractère de motion (chaque système en déclare un)
| Caractère | Échelle de durée | Sensation |
|---|---|---|
| **still** | aucune | imprimé ; un caret peut clignoter 4–5 fois dans une commande tapée puis rester fixe |
| **severe** | × 0,7–0,75 | rapide, décidé, s'enclenche ; aucun ressort |
| **brisk** | × 0,85–0,9 | technique, fonctionnel : un tableau de bord |
| **calm** | × 1,0–1,3 | retenu à généreux, `--ease-out` au plus doux |

### Recettes
| Interaction | Recette |
|---|---|
| Bouton | survol = **un** signal (couleur) ; press = `translateY(1px)` relâché au pointer up ; l'anneau de focus ne s'anime jamais |
| Focus d'input | outline **instantané**, inset ; la bordure peut foncer mais **jamais changer de largeur** (39a) ; pas de label flottant |
| Validation | d'abord au blur une fois touché, puis à chaque saisie ; jamais à la 1re frappe ; l'erreur remplace l'aide **dans la même ligne réservée** |
| Toast | échecs et effets invisibles seulement ; entrée `--dur-long`, **4–6 s** d'affichage, sortie à 65 % ; pause au survol/focus ; un toast d'erreur garde son bouton retry et ne part pas seul |
| Modale | `<dialog>` + `showModal()`, `inert` derrière ; fond en fondu, panneau **scale 0.96 → 1** sur `--dur-long` `--ease-out`, fermeture à ~65 % en `--ease-in` ; premier focus sur le premier élément interactif |
| Menu | Popover API + anchor positioning (flip à 16 px d'un bord) ; ouverture `--dur-short`, fermeture à 65 % ; items en stagger **30 ms** s'il y en a ≤ 8 |
| Tooltip | délai **800–1000 ms** au survol, **0** au focus (gate 17) ; opacité `--dur-micro` ; reste si le pointeur passe dessus (WCAG 1.4.13) |
| Onglets | indicateur par `transform` (translate + scaleX, **jamais `width`**) sur `--dur-short` ; panneau sortant `--dur-micro` ; hauteur via `grid-template-rows: 0fr → 1fr` |
| Compteur | chiffres réels seulement ; depuis la valeur précédente sur **400–800 ms**, `--ease-out` appliqué à la valeur, `Intl.NumberFormat`, `aria-live="polite"` sur la valeur finale |
| Copier | label « Copied » pendant **2,5 s**, pas de toast |
| Drag pour réordonner | poignée au survol et au focus ; fantôme à 50 % ; ligne d'accent de 1 px ; relâché `--dur-short` `--ease-out`, **sans ressort** ; flèches clavier |
| Recherche | debounce **250 ms** ; annoncer le nombre de résultats une fois |
| Palette de commandes | ouverture instantanée (⌘K ou `/`) ; surbrillance qui glisse par `transform` en `--dur-micro`, les lignes ne bougent jamais ; fondu des lignes à la 1re ouverture, jamais au filtrage |

### Interdits (`craft.md` § 5)
Parallax, curseurs custom, suiveurs de curseur, marquee qui ne se met pas en pause au survol/focus (18), `will-change` sur toute une classe, point qui pulse, caret qui clignote plus de 5 fois, boucle infinie autre qu'un loader. Autorisé : **une** petite boucle de ≤ 4 s **ou** une boucle ambiante déclarée par le thème (≥ 8 s). Toute boucle s'arrête hors écran et en reduced motion ; au-delà de **5 s**, un **contrôle de pause visible** (WCAG 2.2.2).

### Gates motion (extrait de `gates.md`)
| Gate | Tier | Ce qui échoue |
|---|---|---|
| 10a | Floor | `transition: all` ; animer `width`, `height`, `top`, `left` |
| 10b | Reflex | transition de `margin`/`padding` |
| 11 | Reflex | même lift/scale sur toutes les cartes, plusieurs effets sur un élément, image qui zoome ou tourne au survol |
| 12 | Reflex | rebond/overshoot sur un état d'UI |
| 15 | Floor | anneau de focus qui apparaît en fondu |
| 16 | Reflex | toast de célébration pour un effet déjà visible |
| 17 | Floor | délai de tooltip au focus = délai au survol |
| 18 | Floor | contenu auto-rotatif sans pause au survol/focus |
| 26a | Floor | pas de `:focus-visible`, ou anneau < 3:1 |
| 27 | Floor | keyframe ou transition transform sans fallback `prefers-reduced-motion: reduce` |
| 28a | Floor | vidéo autoplay sans `muted` |
| 62 | Floor | contenu caché au repos qui dépend de JS pour apparaître |

## Patterns / Code
Press :
```css
.btn { transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out); }
.btn:hover { background: var(--color-paper-3); }
.btn:active { transform: translateY(1px); }
```
Un reveal qui survit sans script (`patterns.md`, gate 62) :
```html
<script>document.documentElement.classList.add('js');</script>
```
```css
.js [data-reveal] { opacity: 0; transform: translateY(8px);
  transition: opacity var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out);
  transition-delay: calc(var(--i, 0) * 40ms); }
.js [data-reveal].is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .js [data-reveal] { opacity: 1; transform: none; transition: none; } }
```
```js
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
```
Mise à jour optimiste :
```js
const prev = item.done;
item.done = !prev; render();
try { await api.update(item); }
catch { item.done = prev; render(); toast({ tone: "error", message: "Could not save.", action: { label: "Try again", run: retry } }); }
```
Boucle qui peut se mettre en pause : `[data-loop]` en `animation-play-state: paused` tant qu'il n'a pas la classe `.is-running`, qu'un script n'ajoute que si l'élément est vu, non survolé, non focus et non mis en pause (bouton « Pause »/« Play » caché sans JS et en reduced motion).

## Pièges à éviter
- **Contradiction avec Emil** : Hallmark sort en `--ease-in` (accélère en partant), Emil déconseille ease-in pour l'UI et préfère ease-out aussi en sortie ; même tension sur la modale (Hallmark 420 ms, Emil 200–500 ms) et le tooltip (Hallmark 800–1000 ms de délai, Emil ~125–200 ms d'animation et délai sauté entre tooltips voisins). Voir le tableau de [[Emil - Easing, durées et springs (référentiel)]].
- `--ease-out` Hallmark `(0.16, 1, 0.3, 1)` ≈ « expo-out », plus tranché que celui d'Emil `(0.23, 1, 0.32, 1)` (complément : les deux sont proches à l'œil).
- Un reveal caché par défaut sans `.js` = page blanche si le script échoue (Floor 62).
- Un compteur qui compte un chiffre inventé : gate 46a (jamais de métrique inventée).

## Liens
[[Hallmark - Index]] · [[Hallmark - Scroll choreography]] · [[Hallmark - Thèmes (50) par famille]] · [[CSS Animations et View Transitions]] · [[Emil - Revoir, auditer, ajouter, retirer du motion]] · [[Easing]] · [[Timing et durées]]

## 💎 À retenir
120 / 220 / 420 ms, ease-out pour entrer, ease-in à 60–75 % pour sortir, `transform` + `opacity`, un reveal (0,4–0,8 s, IntersectionObserver, visible sans JS), trois primitives au plus, focus instantané, reduced motion = crossfade de 150 ms. Et d'abord : qu'est-ce qu'on perdrait si c'était instantané ?
