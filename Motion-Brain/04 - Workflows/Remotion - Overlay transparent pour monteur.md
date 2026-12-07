---
type: workflow
source: remotion-dev/remotion (skill remotion-render/transparent-videos + docs)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-render/transparent-videos.md
licence: Remotion License (source-available)
tags: [motion, remotion, workflow, alpha, prores, webm, lower-third]
---
# Remotion - Overlay transparent pour monteur
> Produire des éléments graphiques (lower thirds, titres, call-outs) avec fond transparent à poser dans Premiere/Resolve/Final Cut ou sur un site web.

## Quand l'utiliser
- Le montage principal se fait dans un NLE, Remotion sert d'usine à habillages paramétrés (noms d'intervenants via `--props`).

## Règles clés
- Pas de fond dans la composition (pas de `backgroundColor` sur l'`AbsoluteFill` racine).
- Montage : **ProRes 4444** `--image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444` → `.mov`.
- Web : **VP9** `--image-format=png --pixel-format=yuva420p --codec=vp9` → `.webm`.
- Mettre ces réglages par défaut dans `calculateMetadata` (`defaultCodec`, `defaultVideoImageFormat`, `defaultPixelFormat`, `defaultProResProfile`) ou `remotion.config.ts`. Testé : ces défauts l'emportent sur le `Config.setVideoImageFormat("jpeg")` du template → `npx remotion render LowerThird out/x.mov` sort directement du ProRes 4444 alpha.
- Pour livrer toute une timeline éditable, voir l'export OTIO dans [[Remotion - Rendu, Lambda et export]].

## Patterns / Code
```tsx
// Root.tsx
<Composition id="LowerThird" component={LowerThird} durationInFrames={150} fps={30} width={1920} height={1080}
  defaultProps={{name: 'Jane Doe', role: 'CEO'}} calculateMetadata={async () => ({
    defaultCodec: 'prores', defaultVideoImageFormat: 'png', defaultPixelFormat: 'yuva444p10le', defaultProResProfile: '4444',
  })} />
```
```bash
for p in props/*.json; do
  npx remotion render LowerThird "out/$(basename "$p" .json).mov" --props="$p"
done
```

## Pièges à éviter
- `--image-format=jpeg` (défaut vidéo, et écrit en dur dans le `remotion.config.ts` du template) → pas d'alpha ; en 4.0.548 l'erreur est explicite : `Pixel format was set to 'yuva420p' but the image format is not PNG`.
- **Une composition = un format par défaut** : si `calculateMetadata` fixe `defaultProResProfile: '4444'`, rendre la même composition avec `--codec=vp9` échoue (`You have set a ProRes profile but the codec is "vp9"`). Pour livrer `.mov` **et** `.webm`, déclarer une 2ᵉ `<Composition>` (même composant, sans les défauts ProRes) et la rendre avec `--image-format=png --pixel-format=yuva420p --codec=vp9` (testé).
- Vérification : `ffprobe` annonce `yuva444p12le` pour le ProRes 4444 (normal) et `yuv420p` + tag `alpha_mode=1` pour le WebM (l'alpha VP9 n'apparaît pas dans le pix_fmt, voir [[FFmpeg]]).
- WebM alpha rendu sur Lambda : jointures visibles entre chunks → plus grand `framesPerLambda` ou rendu local.
- Contradiction de la skill : exemple `calculateMetadata` WebM en `vp8` alors que la CLI recommande `vp9` → choisir VP9.
- Boucle de rendus en entreprise = automation → licence *Automators* (voir [[Remotion - Licence]]).

## Liens
[[Remotion]] · [[Remotion - Rendu, Lambda et export]] · [[After Effects]] · [[FFmpeg]]

## 💎 À retenir
- ProRes 4444 + `yuva444p10le` pour les NLE, VP9 + `yuva420p` pour le web, toujours `png` en format d'image.

> ✅ Testé le 2026-12-07 : Remotion 4.0.548, React 19.3.1, Node 22, FFmpeg 6.1.1 pour le contrôle — ProRes 4444 via `calculateMetadata` seul et via les options CLI : `prores` / `yuva444p12le`, 150 frames, pixel de fond lu à alpha 0 et bandeau opaque ; boucle `--props=props/*.json` OK (2 fichiers) ; WebM VP9 `--image-format=png --pixel-format=yuva420p --codec=vp9` : `alpha_mode=1`, alpha 0 vérifié au décodage `libvpx-vp9`. Ajouté : conflit `defaultProResProfile` ↔ `--codec=vp9`, message d'erreur JPEG, lecture `ffprobe`. Non testé : Lambda, export OTIO, import réel dans Premiere/Resolve/Final Cut.
