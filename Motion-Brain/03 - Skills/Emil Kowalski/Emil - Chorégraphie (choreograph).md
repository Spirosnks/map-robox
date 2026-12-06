---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/choreograph
licence: MIT
tags: [motion, choregraphie, stagger, sequence, animatepresence, motion-dev, useanimate, emil-kowalski]
---
# Emil - Chorégraphie (`choreograph`)

> Gérer les **relations entre animations** : qui bouge, dans quel ordre, avec quel chevauchement, et ce qui reste immobile, pour qu'un groupe se lise comme un seul geste (une vague) et pas comme une file d'attente. La bonne chorégraphie consiste surtout à **retirer des pièces mobiles et faire tourner les autres en parallèle**.

## Quand l'utiliser
Liste en stagger, entrée de hero, swap de vues dans un conteneur, flow multi-étapes, élément qui part pendant que ses voisins comblent le trou, morph entre états riches, icône + fond + traits qui réagissent ensemble. Mots-déclencheurs : « l'un après l'autre », crossfade, `AnimatePresence mode`, « ça fait mécanique », « trop de choses bougent ».

## Règles clés
**Règles dures**
1. **Une seule entrée par conteneur** : si le panneau glisse, son contenu est déjà là. Jamais entrée du parent + stagger des enfants.
2. **Pas de stagger sur l'UI fréquente ou clavier** (items de menu, palette, onglets).
3. **Stagger uniforme interdit** : mêmes délai/distance/durée/courbe = métronome (l'équivalent de `linear` pour un groupe).
4. La chorégraphie **ne bloque jamais l'interaction**.
5. Toute séquence doit **survivre à une interruption**.

### Étape 1 — Distribuer les rôles
| Rôle | Quoi | Traitement |
|---|---|---|
| **Lead** | la chose à remarquer (titre, nouvelle vue) | bouge en premier, voyage le plus, reste le plus longtemps |
| **Support** | sous-titre, CTA, reste de la liste | suit, mouvement plus court/petit |
| **Décoration** | pastilles, badges, séparateurs | fondu seul, ou rien |
| **Statique** | tout le reste, dont les conteneurs dont le contenu anime | ne bouge pas |
Deux leads = problème de hiérarchie que le motion ne résoudra pas.

### Étape 2 — Relation pour chaque paire
- Même objet / même moment → **Ensemble** (même départ, même famille de timing).
- L'ordre n'a pas de sens → **Ensemble** (« un ordre sans sens n'est qu'un délai »).
- L'ordre a du sens et montrer les deux casserait (chevauchement, traversée, deux vues riches) → **Séquence** (la seconde démarre juste avant la fin de la première).
- Sinon → **Chevauchement** (stagger).
- **Porter (Carry)** : quand on ne contrôle pas l'enfant (`layoutId`), animer le **parent** et laisser les enfants suivre.

Détails « Ensemble » : un élément qui part **cesse d'occuper l'espace immédiatement** (`AnimatePresence mode="popLayout"`, ou `position: absolute` à sa position courante) ; swap de vues = crossfade en `popLayout` (pas `sync`) ; sous-animations d'un composant dans **une même famille de timing** (`MotionConfig` ou une variable CSS partagée).

Stagger : **produit 30–80 ms, total < ~300 ms**, ne staggerer que les ~5 premiers ; **marketing 100–150 ms** sur des entrées 0.5–0.6 s. Ordre = importance (pas le DOM). Varier aussi la distance : le lead glisse le plus, la déco ne fait que fondre. Délais décroissants = organique.

### Étape 3 — Caler le secondaire sur le moment qui compte
Accrocher chaque effet secondaire au départ, à l'impact ou à l'arrêt du lead. Traits/étincelles autour d'une icône : burst dans les **derniers ~20 %** (`times: [0.7, 0.9]`), le trait principal d'abord, les autres ~40 ms après. Une action répétée saute la mise en place (mêmes proportions, plus tôt).

### Étape 4 — Adapter le timing au changement
Durée proportionnelle à la distance : `clamp(0.15s, Δhauteur / 500, 0.27s)`. Rebond selon la taille. Peu d'états → **valeurs codées à la main par transition** plutôt qu'une formule.

### Étape 5 — Direction et sorties
Avancer pousse le contenu vers la gauche (nouveau contenu depuis la droite), reculer l'inverse. Passer la direction via `custom` **sur `AnimatePresence` ET l'enfant**. Sorties **simultanées, plus courtes, plus simples** (pas de reverse stagger à la fermeture). Une sortie reprend le chemin de l'entrée.

### Boucles d'attention, reduced motion
Animation idle qui invite à interagir : première fois après ~**2.5 s**, puis rarement (`repeatDelay` ~**6 s**), stoppée pendant l'interaction. Reduced motion : **effondrer** la chorégraphie (pas de délais ni de mouvement, opacité seule, groupe ensemble) ; si la séquence *est* l'explication, sauter de frame en frame.

## Patterns / Code
```css
/* Stagger CSS one-shot, écarts décroissants (120 puis 80 ms) */
.stagger > * { animation: enter 0.6s ease both; animation-delay: var(--delay, 0ms); }
@keyframes enter { from { opacity: 0; transform: translateY(10px); } }
@media (prefers-reduced-motion: reduce) {
  .stagger > * { animation-name: fade; animation-delay: 0ms; }
  @keyframes fade { from { opacity: 0; } }
}
```
`both` est obligatoire (sinon les éléments retardés flashent leur état final pendant le délai).

```tsx
// Motion : stagger non uniforme + variante par rôle
const list = { hidden: {}, show: { transition: { delayChildren: stagger(0.06, { ease: "easeOut" }) } } };
const lead = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } } };
const support = { hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } } };
// stagger(0.05, { from: "center" }) rayonne depuis le centre ; anciennes versions : staggerChildren
```
```tsx
// Un chip retiré : les voisins comblent PENDANT le fondu
<AnimatePresence mode="popLayout" initial={false}>
  {chips.map((c) => <motion.li key={c.id} layout exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>{c.label}</motion.li>)}
</AnimatePresence>
```
```css
/* Séquence : la coche démarre 0.1 s avant la fin du carré (pathLength="100") */
.square    { animation: draw 0.6s cubic-bezier(0.645, 0.045, 0.355, 1) forwards; }
.checkmark { animation: draw 0.4s cubic-bezier(0.645, 0.045, 0.355, 1) forwards; animation-delay: 0.5s; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```
`useAnimate` (impératif) seulement quand plusieurs éléments se coordonnent sur plusieurs événements (hover, clic, idle) : stopper les animations en vol avant d'en lancer d'autres, `await Promise.all(...)` avant d'enchaîner une boucle idle.

**Livrable imposé** : une timeline (Élément | Rôle | Départ | Durée | Mouvement | Relation), la liste de ce qui ne bouge pas et pourquoi, et le moment précis à scruter sur un enregistrement.

## Pièges à éviter
- Le gap qui ne se ferme qu'**après** la sortie : chaque mouvement est fluide, mais la pause entre les deux rend tout lent.
- Un drawer qui s'ouvre en 500 ms puis se redimensionne en 200 ms : lu comme deux objets.
- Corps `ease-in-out` dans un conteneur `ease-out` : désynchronisé.
- `key` manquante sur l'enfant d'`AnimatePresence` : la sortie ne joue pas ; changements rapides : deux enfants montés.
- « Une vague et une file d'attente se ressemblent dans la tête à pleine vitesse, pas sur un enregistrement » : filmer et scruter. Puis imaginer la **50e utilisation de la journée**.

## Liens
[[Emil Kowalski - Index]] · [[Motion (Framer Motion)]] · [[Stageshow - Story, boucles et rythme]] · [[12 principes de l'animation]] · [[Timing et durées]] · [[Rythme et sync audio]]

## 💎 À retenir
Lead / support / déco / statique, puis Ensemble / Chevauchement / Séquence / Porter. Une entrée par conteneur, jamais de stagger uniforme, les sorties partent toutes ensemble. Valable aussi en vidéo motion : c'est la grammaire du « secondary action » des [[12 principes de l'animation]].
