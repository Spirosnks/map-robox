---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/animate-expo
licence: MIT
tags: [motion, react-native, expo, reanimated, gesture-handler, haptics, worklets, mobile, emil-kowalski]
---
# Emil - Animations Expo et React Native (`animate-expo`)

> La même exigence que [[Emil - Construire une animation (animate)]], pour React Native / Expo : Reanimated 4 (+ `react-native-worklets`), Gesture Handler, Expo Router, `expo-haptics`. Le mobile change trois choses : **pas de hover**, **deux runtimes** (RN et UI : tout l'art est de garder le motion sur le thread UI), **le doigt est sur l'élément** (interruptibilité et passage de vitesse = le minimum).

## Quand l'utiliser
Toute animation dans une app Expo : press, sheets, transitions d'écran, gestes, haptique, motion qui saccade sur appareil.

## Règles clés
- **Fréquence** : 100+/jour (changement d'onglet, clavier, scroll, toggles de réglages) → **pas d'animation**, défaut plateforme. **Les onglets ne glissent jamais** (`animation: 'none'`) : ce sont des pairs, pas une hiérarchie. Dizaines/jour → < 150 ms ou rien.
- **Reanimated, pas `Animated` core** (qui ne peut pas faire tourner la logique de geste sur le thread UI).
- **Outil le moins cher** :

| Besoin | Outil |
|---|---|
| Changement d'état sans geste (press, toggle, couleur) | transition CSS Reanimated (`transitionProperty`) |
| Boucle, multi-étapes, au montage | animation CSS Reanimated (`animationName`) |
| Montage/démontage, liste qui se réorganise | layout animations (`entering`/`exiting`/`itemLayoutAnimation`) |
| Doigt ou scroll | `useSharedValue` + `Gesture` + `useAnimatedStyle` |
| Écran à écran | options du native stack Expo Router (jamais refait en JS) |
| Sheet qui est un écran | `presentation: 'formSheet'` |
| Tab bar | `NativeTabs` ; menus/aperçus : `Link.Menu`/`Link.Preview` (iOS) |
| Header grand titre | `headerLargeTitleEnabled` |
| UI collée au clavier | `react-native-keyboard-controller` |
| Illustration, célébration | [[Lottie]] (jamais pour l'état d'UI) |
| Scène énorme / dessin libre | `@shopify/react-native-skia` |

- **Propriétés** : `transform`/`opacity` gratuits ; `width`/`height`/`margin`/`flex`/`gap` relancent Yoga pour le nœud et ses frères. Exception : élément **absolu sans enfants** (pilule d'onglet, barre de progression) où `width` garde le rayon que `scaleX` écraserait. `transform` est un tableau **ordonné** (translate d'abord). Pas d'animation d'`elevation` Android ni d'intensité de `BlurView` → fondu d'un calque statique.
- **Timing ou spring** : si un doigt traîne/lance/relâche → spring ; press = timing. Springs avec les paramètres Apple : défaut `{ duration: 400, dampingRatio: 1 }`, snap-back `{ duration: 400, dampingRatio: 0.8, velocity }`, sheet `{ duration: 300, dampingRatio: 0.8, velocity }`, `overshootClamping: true` près d'un bord dur.
- **Hors du thread JS** : jamais `setState` dans un handler de geste/scroll ; jamais `scheduleOnRN` (remplaçant de `runOnJS`, déprécié) dans `onUpdate` → dans `onEnd` ou un `useAnimatedReaction` à seuil ; jamais lire/écrire une shared value pendant le render ; `.get()`/`.set()` plutôt que `.value` (compatible React Compiler) ; `'worklet'` en tête des fonctions appelées depuis un worklet.
- **Press, pas hover** : feedback au press-in, validation au press-out ; `scale: 0.97` en 100–150 ms ; cible **44×44 pt** (48 dp Android) via `hitSlop` ; `pressRetentionOffset`.
- **Haptique** (avec parcimonie) : `selectionAsync()` pour un cran ; `impactAsync(Light)` pour un snap/commit ; `Medium` pour un objet lourd/destructif ; `notificationAsync(Success/Error)`. **Même frame que le visuel**, une par événement sémantique, **jamais seule**.
- **Reduced motion** : `useReducedMotion()` ou `reduceMotion: ReduceMotion.System` ; transitions d'écran → `animation: 'fade'`. Le texte peut être agrandi (`allowFontScaling`) : jamais de hauteur codée en dur.

## Patterns / Code
```js
function project(velocity, decelerationRate = 0.998) { 'worklet';
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate); }
function rubberband(overshoot, dimension, constant = 0.55) { 'worklet';
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot)); }

const pan = useMemo(() => Gesture.Pan()
  .activeOffsetY([-10, 10])
  .onStart(() => { cancelAnimation(translateY); context.set(translateY.get()); }) // repartir de l'affiché
  .onUpdate((e) => { const n = context.get() + e.translationY; translateY.set(n >= 0 ? n : rubberband(n, HEIGHT)); })
  .onEnd((e) => {
    if (translateY.get() + project(e.velocityY) > HEIGHT * 0.4) {
      translateY.set(withSpring(HEIGHT, { duration: 300, dampingRatio: 1, velocity: e.velocityY, overshootClamping: true },
        (f) => { if (f) scheduleOnRN(onClose); }));
    } else {
      translateY.set(withSpring(0, { duration: 300, dampingRatio: 0.8, velocity: e.velocityY }));
      scheduleOnRN(Haptics.impactAsync, Haptics.ImpactFeedbackStyle.Light);
    }
  }), [onClose]);
```
```jsx
// Press : une transition CSS Reanimated suffit (setState 2x par press = OK)
box: { transform: [{ scale: 1 }], transitionProperty: 'transform', transitionDuration: '120ms',
       transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' },
pressed: { transform: [{ scale: 0.97 }] },
```
Autres recettes : header qui se replie (translate + opacité interpolés sur `scrollY`, `Extrapolation.CLAMP` obligatoire, **jamais animer `height`**) ; entrée de liste `FadeInDown.duration(250).delay(index * 40)` mémoïsée (**jamais `entering` dans une FlatList virtualisée**) ; toast `FadeInDown 300ms` / `FadeOutDown 250ms` + safe area ; clavier via `useReanimatedKeyboardAnimation` ; indicateur d'onglet `withTiming 250ms EASE_IN_OUT`.

## Pièges à éviter
- **120 fps** : sur iPhone ProMotion, il faut `CADisableMinimumFrameDurationOnPhone: true` dans l'Info.plist (défaut des SDK récents, à vérifier) ; budget 8 ms.
- `GestureHandlerRootView` absent = gestes muets sans erreur ; Reanimated 4 exige la New Architecture ; installer via `npx expo install`.
- **Expo Go n'est pas un environnement de perf** : juger sur build release, appareil le plus lent supporté.
- `activeOffsetX` obligatoire sur un swipe horizontal dans une liste, sinon il vole le scroll vertical.
- Petite incohérence : la recette swipe-to-delete termine en `withTiming(200ms)` alors que la règle dit « spring si un doigt relâche ».
- Gesture Handler v3 : `onStart`→`onActivate`, `onEnd`→`onDeactivate`, hooks (`usePanGesture`) sans `useMemo`.

## Liens
[[Emil Kowalski - Index]] · [[Emil - Gestes, drag et sheets (gestures)]] · [[Emil - Apple Design et Fluid Interfaces]] · [[Lottie]] · [[Emil - Easing, durées et springs (référentiel)]]

## 💎 À retenir
Sur mobile : garder tout sur le thread UI (shared values, worklets, jamais de `setState` par frame), springs Apple (`dampingRatio` 1 / 0.8) seedés par la vitesse, transitions d'écran natives, haptique sur la même frame que le visuel. Et rien n'est vérifié tant que ce n'est pas vu en release sur un vieil Android.
