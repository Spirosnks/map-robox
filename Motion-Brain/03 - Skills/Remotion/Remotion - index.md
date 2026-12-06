---
type: skill
source: remotion-dev/skills + remotion-dev/remotion
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills
licence: Remotion License (source-available)
tags: [motion, remotion, index, moc]
---
# Remotion - index
> Point d'entrée des notes tirées des Agent Skills officielles Remotion (v4.0.548, déc. 2026) et des docs du monorepo. Remotion = faire des vidéos en React, image par image, rendues par Chrome headless + FFmpeg.

## Quand l'utiliser
- Avant toute vidéo générée par code (explainer, motion typo, sous-titres, vidéo data, SaaS vidéo). Outil : [[Remotion]].

## Notes
### Fondamentaux
- [[Remotion - Best practices (routeur)]] — la skill parapluie, routage, règles d'agent, diff miroir/monorepo.
- [[Remotion - Create, Studio, Elements et Upgrade]] — scaffold, Studio, Elements, doc, upgrade.
- [[Remotion - Markup, compositions et interactivité Studio]] — Composition, calculateMetadata, Zod, `Interactive.*`.
### Animer
- [[Remotion - Animations, interpolate et spring]] — interpolate, Easing, spring, perceptual-scale.
- [[Remotion - Séquences, timing et Track]] — from/trimBefore/durationInFrames/playbackRate/loop, Track, Series.
- [[Remotion - Transitions et overlays]] — TransitionSeries, catalogue de présentations, light leaks.
- [[Remotion - Effets, color correction et motion blur]] — `@remotion/effects`, LUT, motion blur.
### Contenus
- [[Remotion - Polices et texte]] — Google/local fonts, mesure, annotations, RTL.
- [[Remotion - Images, vidéos et GIF]] — `@remotion/media`, crop, GIF, matting.
- [[Remotion - Audio, SFX et visualisation]] — Audio, SFX, spectres, silences.
- [[Remotion - Captions et sous-titres]] — Whisper WebGPU, SRT, TikTok pages.
- [[Remotion - 3D (Three.js et R3F)]] · [[Remotion - Lottie]] · [[Remotion - Cartes (maps)]] · [[Remotion - Multimedia (Mediabunny)]]
### Livrer
- [[Remotion - Rendu, Lambda et export]] — CLI, codecs/CRF, alpha, GIF, Lambda, OTIO.
- [[Remotion - SaaS et Player]] — templates, Player, stratégie de rendu.
- [[Remotion - Licence]] — gratuit ≤ 3 personnes, sinon Creators/Automators.
### Workflows
- [[Remotion - Explainer 30s de A à Z]] · [[Remotion - Sous-titres animés TikTok]] · [[Remotion - Overlay transparent pour monteur]]
### Sources
- [[remotion-dev-skills]] · [[remotion-dev-remotion]]

## Règles clés (les 10 commandements)
1. Tout dérive de `useCurrentFrame()` ; jamais de CSS transition/animation ni de `useFrame` R3F.
2. Durées en `n * fps`, `fps` depuis `useVideoConfig()`.
3. `interpolate()` toujours clampé ; easing par défaut `Easing.bezier(0.16, 1, 0.3, 1)` ou `Easing.spring({damping: 200})`.
4. `scale` → `output: 'perceptual-scale'` ; propriétés `scale/translate/rotate` plutôt que `transform`.
5. Tout inline et littéral pour l'édition Studio (styles, defaultProps, interpolate, effects, noms).
6. Médias via `@remotion/media`, assets dans `public/` + `staticFile()`.
7. Timing props directement sur les éléments ; Track / TransitionSeries / Sequence selon le comportement voulu.
8. Paquets via `npx remotion add`, toutes les versions `@remotion/*` alignées.
9. WebGL/3D/effets → `--gl=angle` (v4).
10. Licence : vérifier l'éligibilité avant un usage entreprise ; `--license-key` à chaque rendu.

## Pièges à éviter
- Mélanger tutos anciens (Remotion 3/4.0.0x : `<Sequence>` partout, `<OffthreadVideo>`, `transform` strings) et API récentes : ça marche, mais perd l'éditabilité Studio.
- Ignorer les changements Remotion 5 (props invalides = échec, flags inconnus = erreur, contractuels comptés dans la licence).

## Liens
[[Remotion]] · [[Easing]] · [[Timing et durées]] · [[Rythme et sync audio]] · [[Typographie animée]] · [[12 principes de l'animation]]

## 💎 À retenir
- 18 notes skill + 3 workflows + 2 sources. Commencer par « Animations », « Séquences » et « Markup… interactivité ».
- La version monorepo de la skill est la référence (plus récente, liens relatifs, section MCP licence).
