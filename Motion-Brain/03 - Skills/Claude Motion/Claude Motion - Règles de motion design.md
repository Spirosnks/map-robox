---
type: skill
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT
tags: [remotion, easing, spring, timing, typography, color, transitions]
---
# Claude Motion — Règles de motion design

> Les règles de goût de `motion-design/SKILL.md`, chacune issue de la pièce `EffortVideo` (22 s, 1080×1080, 60 fps). Des **défauts dont on s'écarte exprès**, pas par accident.

## Quand l'utiliser
Créer, animer, re-timer ou polir une composition [[Remotion]] (et plus largement toute vidéo motion graphics).

## Règles clés

### Le temps vit dans `timeline.json`
Chaque beat = un timestamp nommé en secondes, groupé par scène (`s1`, `s2`…). Composants et cue sheet lisent le même fichier. Offsets relatifs autorisés (`s1.exit + 0.05`), jamais de temps en dur.

### Easing
| Courbe | `Easing.bezier` | Usage |
|---|---|---|
| `easeOut` | (0.16, 1, 0.3, 1) | entrées, révélations, tout ce qui arrive (≈ easeOutExpo) |
| `easeIn` | (0.6, 0, 0.9, 0.35) | sorties : part vite, ne traîne pas |
| `easeInOut` | (0.65, 0, 0.35, 1) | entre deux états (flip, dock, morph) ≈ easeInOutCubic |
| overshoot | (0.55, 0, 0.2, 1.12) | une valeur qui « atterrit » (slider qui monte à un niveau) |
Linear seulement pour le continu : rotation, dérive, grain, aiguilles.

### Springs (`sp(frame, startSec, config)`)
| Ressenti | damping / stiffness / mass | ζ calculé (complément) | Usage |
|---|---|---|---|
| Settle par défaut | 14 / 140 / 0.8 | ≈ 0,66 | UI qui entre |
| Lourd, calme | 15-20 / 140-240 / 0.6-1 | ≈ 0,6-0,8 | grands panneaux, rewind |
| Cran / knob | 12 / 190 / 0.75 | ≈ 0,50 | contrôle qui s'enclenche |
| Pop | 9-11 / 200-230 / 0.7 | ≈ 0,40 | badges, callouts, points de succès |
| Accent élastique | 8 / 200 / 1 | ≈ 0,28 | **un seul** moment héros par vidéo |
Springs pour ce qui est physique (UI, objets) ; béziers pour la typo et les mouvements de caméra.

### Timing
- Stagger : **mots ~0,09 s**, items/chips **~0,2-0,25 s**, anneaux/points ~0,06 s.
- Révélation d'un mot ≈ **0,8 s** avec `Mask` (glisse vers le haut hors d'un clip + léger tilt 5°).
- **Sorties ≈ moitié des entrées** (0,35-0,55 s vs 0,7-1,25 s), en `easeIn`.
- **Chevaucher les scènes** : la suivante se dessine avant que la précédente ait fini (`s2.drawOn` 4,02 s < `s1.flipEnd` 4,4 s). Un trou se lit comme un « chargement ».
- Frappe ≈ **0,035 s/caractère**, curseur qui clignote à ~2,4 Hz.
- **Temps de lecture** : ≥ 1 s pour une phrase courte, **+0,25 s par mot au-delà de 3**, ≥ 2 s pour le hook final. La version 15 s flashait le texte → passée à 22 s : « dans le doute, tenir plus longtemps et animer moins ».

### Typographie
- Max 3 familles : display serif (Instrument Serif), UI sans (Inter), mono (JetBrains Mono) pour labels/prompts/chiffres.
- Display ≈ **138 px sur 1080**, tracking −0,02 em, `lineHeight: 1`.
- **Un accent par ligne** : un seul mot en italique de couleur d'accent porte l'idée.
- Labels mono : capitales, `letterSpacing 0.2-0.24em`, couleur atténuée — décoratifs ; ce qui doit être lu est gros.
- **Test téléphone** : à 360 px de large (feed X), le message clé doit rester lisible.

### Couleur
Tokens dans `C` uniquement. **Un seul accent** (corail `#D97757` sur fond `#141413`, crème `#F0EEE6`) qui signifie quelque chose (ce qui change, la réponse, le gagnant). Lumière pilotée par l'état, pas par le temps (`glow = effort`).

### Texture : rien n'est mort
Grain (opacité ≈ 0,09, re-seedé « on twos »), vignette + grille de points qui dérive de quelques px/s, « line boil » dessiné main (`WobbleFilter`, displacement re-seedé à 12 fps) pour les états brouillon, éléments au repos qui respirent (horloge, curseur, rotation lente).

### Continuité et transitions
- **Objets persistants plutôt que cuts** : la barre de prompt, l'étincelle, le slider traversent les scènes et changent de rôle.
- **Chaque transition est motivée par un objet** (5 points de résultat fusionnent en un, qui devient l'iris). Pas de wipe générique.
- Utiliser la vitesse : traînées/squash dérivés de `v(frame) − v(frame−1)`.
- **Un seul moment héros** (iris + impact) : y construire, ne pas le griller tôt.

## Patterns / Code
```ts
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const prog = (t: number, t0: number, t1: number, ease = easeInOut) =>
  ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
// dériver une animation d'une autre valeur (pas de nouvelle horloge)
export const band = (x: number, a: number, b: number) => smooth((x - a) / (b - a));
export const sp = (frame: number, startSec: number, config = {}) => {
  const fr = frame - startSec * FPS; if (fr <= 0) return 0;
  return spring({frame: fr, fps: FPS, config: {damping: 14, mass: 0.8, stiffness: 140, ...config}});
};
// Mask : translateY((1-k-out)*118%) rotate((1-k)*5deg) dans un span overflow:hidden
```

## Pièges à éviter (anti-patterns)
- Tout qui apparaît en même temps, ou tout avec la même durée.
- Linear sur ce qui démarre ou s'arrête.
- **Texte qui bouge pendant qu'on doit le lire.**
- Plus d'un point focal par frame.
- Contenu à moins de **~60 px du bord** (hors recadrage volontaire).
- **Frame 0 vide ou noire** : X lit en autoplay muet et la frame 0 sert de vignette.

## Liens
[[Easing]] · [[Timing et durées]] · [[Transitions]] · [[Typographie animée]] · [[Remotion]] · [[Claude Motion - index]]

## 💎 À retenir
Entrée (0.16, 1, 0.3, 1), sortie deux fois plus courte, scènes qui se chevauchent, objets persistants, un accent, un héros, et des temps de lecture généreux.
