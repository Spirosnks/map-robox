---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-multimedia)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-multimedia
licence: Remotion License (source-available) ; Mediabunny (licence propre, voir mediabunny.dev)
tags: [motion, remotion, mediabunny, metadata, duree, dimensions]
---
# Remotion - Multimedia (Mediabunny)
> Lire les métadonnées (durée audio/vidéo, dimensions) d'un fichier média dans le navigateur, Node ou Bun avec Mediabunny — la brique utilisée par `calculateMetadata`, la transcription et le matting. Sources : `remotion-multimedia/SKILL.md`, `get-audio-duration.md`, `get-video-duration.md`, `get-video-dimensions.md`.

## Quand l'utiliser
- Caler la durée d'une compo sur une voix off/vidéo, adapter le format à une vidéo source, valider des uploads utilisateurs.

## Règles clés
- Vue d'ensemble : `https://mediabunny.dev/llms.txt`. Installer via `npx remotion add mediabunny`.
- `new Input({formats: ALL_FORMATS, source})` avec source :
  - `UrlSource(url)` (navigateur, ou `staticFile('x.mp3')` dans Remotion),
  - `BlobSource(file)` (input file / drag-and-drop),
  - `FilePathSource(path)` (Node/Bun) → appeler `input.dispose()` à la fin (ferme le fichier).
- Durée : `await input.computeDuration()` (secondes). Dimensions : `(await input.getPrimaryVideoTrack())?.displayWidth/displayHeight` (lever une erreur si `null`).

## Patterns / Code
```ts
import {ALL_FORMATS, Input, UrlSource} from 'mediabunny';

export const getAudioDuration = async (src: string) => {
  const input = new Input({formats: ALL_FORMATS, source: new UrlSource(src)});
  return input.computeDuration(); // ex. 180.5
};

// Dans Root.tsx
const calculateMetadata: CalculateMetadataFunction<Props> = async ({props}) => {
  const seconds = await getAudioDuration(staticFile(props.voiceover));
  return {durationInFrames: Math.ceil(seconds * 30)};
};
```

## Pièges à éviter
- Oublier `dispose()` en Node → handles de fichiers ouverts.
- Utiliser `displayWidth` (tient compte de la rotation) plutôt que `codedWidth` : c'est bien ce que fait la skill.
- Ancienne API `getVideoMetadata()` de `@remotion/renderer` : **supprimée en v5**, passer à Mediabunny.

## Liens
[[Remotion]] · [[Remotion - Markup, compositions et interactivité Studio]] · [[Remotion - Audio, SFX et visualisation]] · [[FFmpeg]]

## 💎 À retenir
- `Input` + `computeDuration()` / `getPrimaryVideoTrack()` = durée et taille en 3 lignes, partout.
- Brancher ça dans `calculateMetadata` pour des vidéos dont la durée suit la voix off.
