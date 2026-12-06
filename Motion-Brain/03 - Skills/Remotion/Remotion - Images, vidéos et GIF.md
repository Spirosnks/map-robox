---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-markup + docs)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup
licence: Remotion License (source-available)
tags: [motion, remotion, video, image, gif, crop, matting, ffmpeg]
---
# Remotion - Images, vidéos et GIF
> Intégrer des médias dans une composition : `<Video>`/`<Audio>` (`@remotion/media`), `<Img>`/`<CanvasImage>`, `<AnimatedImage>`/`<Gif>`, recadrage, détourage vidéo (matting). Sources : `remotion-markup/SKILL.md`, `embedding-videos.md`, `images.md`, `gifs.md`, `cropping.md`, `video-matting.md`, `ffmpeg.md`.

## Quand l'utiliser
- B-roll, screen recordings, photos produit, mèmes GIF, texte derrière un sujet, fond flouté.

## Règles clés
- Assets dans `public/` → `staticFile('x.mp4')` ; URL distantes acceptées (CORS requis pour les images animées).
- **Composants actuels** :
  - Vidéo : `<Video>` de **`@remotion/media`** (`npx remotion add @remotion/media`). Props : `trimBefore`, `durationInFrames`, `from`, `volume`, `muted`, `playbackRate`, `loop`, `toneFrequency`, `objectFit`, `style`, `effects`, `crop*`.
  - Image : `<CanvasImage>` recommandé (accepte `effects`, `crop*`), `<Img>` toujours dispo ; dimensions via `getImageDimensions()` (`@remotion/media-utils`). Séquences d'images : `staticFile(\`frames/frame${frame}.png\`)`.
  - GIF/APNG/WebP/AVIF animés : `<AnimatedImage src width height fit="fill|contain|cover" playbackRate loopBehavior="loop|pause-after-finish|clear-after-finish">` (Chrome et Firefox seulement) ; sinon `<Gif>` de `@remotion/gif` (mêmes props, GIF uniquement). Durée : `getGifDurationInSeconds()`.
- **Recadrage** : `cropLeft/Right/Top/Bottom` en **ratio 0–1** (0 = rien, 1 = tout), animables avec `interpolate()`, supportés par `<Video>`, `<Img>`, `<CanvasImage>`, `<AnimatedImage>`, `<Solid>`, `<HtmlInCanvas>`, `<Gif>`, `<Interactive.*>`, `<Sequence layout="absolute-fill">`. Ne pas combiner avec `clipPath`.
- **Trim** : préférer `trimBefore`/`durationInFrames` (non destructif). FFmpeg seulement pour un fichier autonome : `npx remotion ffmpeg -ss 00:00:05 -i in.mp4 -to 00:00:10 -c:v libx264 -c:a aac out.mp4` (ré-encodage obligatoire, sinon frames figées). `npx remotion ffprobe` dispo aussi.
- **Matting** (`@remotion/video-matting`) : séparer une vidéo en *base* opaque + *foreground* WebM transparent, **une fois**, hors rendu. Studio : clic droit vidéo → « Remove background ». Node : `registerMediabunnyServer()` → modèle `modnet` (personnes) ou `ben2-base` (expérimental, sujets généraux, fp16 + plus de VRAM) → `canUseVideoMatting` → `downloadVideoMattingModel` → `separateVideoLayers({src, model, audio: 'base'})` → écrire les blobs `.webm` dans `public/`.
  - Empilement (ordre JSX = arrière → avant) : texte derrière le sujet = base, texte, foreground ; fond flou = base + `blur()`, puis foreground net ; remplacement = nouveau fond + foreground.
  - Aligner position, taille, `objectFit`, crop et **tous** les timing props des deux couches ; muter le foreground si la base porte l'audio.

## Patterns / Code
```tsx
import {Video} from '@remotion/media';
import {AnimatedImage, CanvasImage, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const Broll = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <Video name="Rush" src={staticFile('rush.mp4')} trimBefore={2 * fps} durationInFrames={4 * fps}
        objectFit="cover" volume={0} />
      <CanvasImage name="Logo" src={staticFile('logo.png')} style={{width: 200, height: 200}}
        cropLeft={interpolate(frame, [0, 30], [0, 0.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      <AnimatedImage src={staticFile('reaction.gif')} width={400} height={400} fit="contain" />
    </>
  );
};
```

## Pièges à éviter
- Ancien `<Video>`/`<OffthreadVideo>` de `remotion` : encore fonctionnels mais la skill impose `@remotion/media` (pas de mélange d'API dans un même projet, complément).
- Matting : la base contient encore le sujet (pas de reconstruction) → halo possible avec un flou fort.
- Ne pas lancer le modèle de matting pendant le rendu des frames.
- Remotion 5 : médias et images **mettent la lecture en pause pendant le chargement** dans le Player (changement de comportement).

## Liens
[[Remotion]] · [[FFmpeg]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Effets, color correction et motion blur]] · [[Remotion - Multimedia (Mediabunny)]] · [[Remotion - Lottie]]

## 💎 À retenir
- `<Video>` de `@remotion/media` + `trimBefore`/`durationInFrames` = montage non destructif.
- Crop en ratio 0–1, animable, éditable.
- Matting = calcul une fois, puis sandwich base / contenu / foreground.
