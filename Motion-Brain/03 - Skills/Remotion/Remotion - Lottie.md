---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-markup/lottie.md + docs/lottie)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-markup/lottie.md
licence: Remotion License (source-available)
tags: [motion, remotion, lottie, after-effects, bodymovin]
---
# Remotion - Lottie
> Jouer une animation Lottie (JSON exporté d'After Effects/Bodymovin ou LottieFiles) synchronisée image par image avec la timeline Remotion via `@remotion/lottie`. Sources : skill `lottie.md`, docs `lottie/lottie-comp.mdx`, `getlottiemetadata.mdx`.

## Quand l'utiliser
- Réutiliser des icônes animées / illustrations motion existantes, des animations faites par un motion designer AE, dans une vidéo générée par code.

## Règles clés
- `npx remotion add @remotion/lottie`.
- Charger le JSON en encadrant par `delayRender()` / `continueRender()` (et `cancelRender(err)` en cas d'échec), stocker dans un state, rendre `<Lottie animationData={…} />`.
- Props (docs) : `loop` (défaut `false`), `playbackRate` (défaut 1), `direction` (`forward` par défaut), `renderer` (`'svg'` par défaut, cf. lottie-web), `preserveAspectRatio`, `assetsPath`, `onAnimationLoaded`, `style`, + timing props hérités (4.0.528).
- `getLottieMetadata(animationData)` → `{durationInSeconds, durationInFrames (arrondi bas), fps, width, height}` ou `null` → idéal dans `calculateMetadata` pour caler la composition sur l'animation.
- La Lottie suit la frame Remotion : une Lottie à 29,97 fps dans une compo 30 fps est ré-échantillonnée (complément : garder la même fps si possible).

## Patterns / Code
```tsx
import {Lottie, LottieAnimationData} from '@remotion/lottie';
import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

export const LottieIcon = () => {
  const [handle] = useState(() => delayRender('Loading Lottie animation'));
  const [data, setData] = useState<LottieAnimationData | null>(null);

  useEffect(() => {
    fetch(staticFile('icon.json'))
      .then((r) => r.json())
      .then((json) => { setData(json); continueRender(handle); })
      .catch((err) => cancelRender(err));
  }, [handle]);

  if (!data) return null;
  return <Lottie animationData={data} loop playbackRate={1} style={{width: 400, height: 400}} />;
};
```

## Pièges à éviter
- Oublier `continueRender` → timeout de rendu (défaut 30 s, complément).
- Fonctionnalités AE non supportées par lottie-web (certains effets, expressions) → vérifier la page « Supported Features » de lottie-web.
- Export OTIO : une Lottie n'est pas un clip natif → rendue en fallback (voir [[Remotion - Rendu, Lambda et export]]).

## Liens
[[Remotion]] · [[Lottie]] · [[After Effects]] · [[Remotion - Images, vidéos et GIF]] · [[Remotion - Markup, compositions et interactivité Studio]]

## 💎 À retenir
- `delayRender` → fetch → `continueRender` → `<Lottie>`.
- `getLottieMetadata` dans `calculateMetadata` pour une durée exacte.
