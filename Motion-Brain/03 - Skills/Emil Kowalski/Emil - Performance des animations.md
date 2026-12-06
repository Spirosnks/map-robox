---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/animation-performance
licence: MIT
tags: [motion, performance, jank, compositing, will-change, waapi, main-thread, fps, emil-kowalski]
---
# Emil - Performance des animations (`animation-performance`)

> Skill de **diagnostic** : faire tomber chaque frame dans le budget. La question n'est jamais « est-ce que c'est joli ? » mais « est-ce que chaque frame finit à temps ? ». « Imaginez Sonner à 30 fps : mêmes courbes, mêmes durées, personne ne l'aurait aimé. »

## Quand l'utiliser
Animation qui saccade, perd des frames, choix de la propriété à animer, CSS vs JS sur des critères de perf, tentation de `will-change`. (React Native : voir [[Emil - Animations Expo et React Native (animate-expo)]].)

## Règles clés
**Deux échecs** : « c'est fluide sur mon Mac » (la cible est un téléphone milieu de gamme, et à 120 Hz le budget est moitié moindre) ; saupoudrer `will-change` (c'est la dernière étape, pas la première).

**Règles dures** : `transform`/`opacity` par défaut · nommer la cause avant de toucher au code · ne jamais conclure « ça va » depuis une machine rapide · jamais `transition: all` · ne pas sacrifier la justesse à une optimisation hypothétique (l'accélération est accordée par le navigateur ; le choix des propriétés, lui, vous appartient).

### Budget de frame
60 fps = **16,7 ms**/frame ; 120 Hz = **8 ms** (viser ce chiffre). Un recalcul de layout sur une page complexe peut dépasser 100 ms = une douzaine de frames perdues.

### Ce qu'on anime : 3 paliers
| Palier | Propriétés | Coût |
|---|---|---|
| Composite seul | `transform`, `opacity` | le moins cher, calque dédié |
| Paint + composite | `box-shadow`, `border-radius`, `color` | redessin à chaque frame |
| Layout + paint + composite | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width` | le plus cher, déplace les voisins |

| Au lieu de… | Animer… |
|---|---|
| `width`/`height`/`padding` | `scale()` |
| `top`/`left`/`margin` | `translate()` (en %) |
| `display`/`visibility` | `opacity`, puis `visibility: hidden` à la fin |
| `box-shadow` | `filter: drop-shadow()` (composité dans Chrome ; mesurer ailleurs) |

### Où ça tourne
| Moteur | Thread |
|---|---|
| JS + `requestAnimationFrame` (GSAP, layout animations de Motion) | main thread, toujours |
| WAAPI (`element.animate()`, `animate()` de Motion, composants `motion/react`) | peut être accéléré |
| Transitions et keyframes CSS | peut être accéléré |
Accélérés de façon fiable : `transform`, `opacity` ; en progrès : `filter`, `clip-path`, `background-color`.
**Le cas typique** : une animation qui joue pendant un chargement (navigation, fetch, hydratation). Exemple Vercel : l'indicateur d'onglet en shared layout animation perdait des frames pendant le chargement de la page suivante ; passé en animation CSS, c'était réglé.
Motion : depuis **14.2**, `x`/`y`/`scale`/`rotate` sur un élément HTML sont fusionnés en un `transform` accéléré ; avant, utiliser la chaîne `transform`. Restent toujours sur le main thread : `layout`/`layoutId`, `onUpdate`, `transformTemplate`, inertie, valeurs pilotées chaque frame (drag, `useTransform`).

### Deux pièges qui « ont l'air corrects »
- **Variables CSS héritées** : écrire `--swipe-amount` sur un parent recalcule tous les descendants → le drag ralentit quand le contenu grandit.
- **Blur** : < 20 px animé ; 2–5 px suffisent pour adoucir un crossfade.

### `will-change`
Évite le transfert CPU→GPU en cours d'animation (qui provoque un décalage de 1 px). **Seulement après avoir vu le décalage ou mesuré des pertes** ; sur l'élément animé, jamais sur `*` ou un gros conteneur ; utile pour un gros élément flouté/filtré (garder le calque petit).

## Patterns / Code
```jsx
setY(nextY);                                          // ❌ un re-render par frame
ref.current.style.transform = `translateY(${nextY}px)`; // ✅ ou y.set(nextY) avec une motion value
```
Ordre de diagnostic (par fréquence) : 1. propriétés animées → 2. jank pendant que la page travaille → 3. re-render React par frame → 4. pire quand le contenu grandit → 5. variable CSS animée ou Motion < 14.2 → 6. blur > 20 px → 7. décalage persistant : `will-change`.
Rapport par trouvaille : Élément `fichier:ligne` · Cause · Avant · Après · Vérifié (code / enregistrement sur appareil requis). Trier layout avant paint, main thread occupé avant inactif.

## Pièges à éviter
- `transition: all` anime la prochaine propriété qui change, y compris du layout que personne n'a voulu animer.
- Animer la `margin-left` d'une sidebar relayout toute la page 60 fois par seconde ; `translateX` non.
- Le throttling CPU du desktop simule un CPU lent, pas un GPU faible ni une petite mémoire : profiler sur vrai téléphone.
- Ne pas renoncer à `translateY(100%)` parce que certaines versions de Chrome n'accéléraient pas les % : la justesse prime.
- Faut-il éviter le JS ? Non : CSS pour le simple et ce qui joue pendant un chargement, Motion pour springs, layout, exit, gestes.

## Liens
[[Emil Kowalski - Index]] · [[CSS Animations et View Transitions]] · [[Motion (Framer Motion)]] · [[GSAP]] · [[Emil - Gestes, drag et sheets (gestures)]]

## 💎 À retenir
Budget 8 ms (120 Hz). `transform`/`opacity` ou une raison écrite. Animation pendant un chargement → CSS/WAAPI (compositor). Jamais de state React par frame, jamais de variable CSS héritée pour piloter un drag. `will-change` en dernier recours, ciblé.
