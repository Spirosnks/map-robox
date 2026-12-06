---
type: skill
source: remotion-dev/remotion (packages/skills)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup
licence: Remotion License (source-available)
tags: [motion, remotion, audio, sfx, visualisation, waveform, silence, ffmpeg]
---
# Remotion - Audio, SFX et visualisation
> Ajouter, couper, mixer et visualiser du son dans Remotion avec `<Audio>` de `@remotion/media` et `@remotion/media-utils`. Sources : `audio.md`, `sfx.md`, `audio-visualization.md`, `silence-detection.md`, `ffmpeg.md`.

## Quand l'utiliser
- Musique de fond, voix off, bruitages sur les animations, audiogrammes / spectres réactifs au beat, nettoyage des silences d'un rush.

## Règles clés
- Installer `npx remotion add @remotion/media`. Fichiers locaux dans `public/` + `staticFile()`, ou URL distante directe.
- Props de `<Audio>` : `from`, `trimBefore`, `durationInFrames` (en frames), `volume` (0–1, statique ou `interpolate()` inline → courbe de volume éditable dans le Studio), `muted` (peut être dynamique), `playbackRate` (pas de lecture inverse), `loop`, `toneFrequency` (0.01–2, pitch sans changer la vitesse — **uniquement au rendu serveur**, pas en preview ni Player), `name`.
- Mettre timing et volume **directement sur `<Audio>`** (pas de `<Sequence>` autour).
- Si le découpage des scènes suit l'audio : mesurer avec `getAudioDuration()` (Mediabunny) et fixer la durée via `calculateMetadata` ; tenir compte des chevauchements de transitions.
- Plusieurs pistes = plusieurs `<Audio>` superposés.

### SFX prêts à l'emploi (`https://remotion.media/<nom>.wav`)
Utiles en motion design : `whoosh`, `whip`, `page-turn`, `switch`, `mouse-click`, `shutter-modern`, `shutter-old`, `ding`, `record-scratch`. Mèmes : `vine-boom`, `bruh`, `windows-xp-error`, `anime-wow`, `yippee`, `wilhelm-scream`, `illuminati-confirmed`, `price-is-right-fail`… (32 au total). Autre banque citée : `kapishdima/soundcn` (GitHub).

### Visualisation (`@remotion/media-utils`)
- Charger : `useWindowedAudioData({src, frame, fps, windowInSeconds: 30})` → `{audioData, dataOffsetInSeconds}` (retourner `null` tant que pas chargé).
- Spectre : `visualizeAudio({fps, frame, audioData, numberOfSamples: 256, optimizeFor: 'speed', dataOffsetInSeconds})` → tableau 0–1, **gauche = basses, droite = aigus**. `numberOfSamples` = puissance de 2 (32…1024). `optimizeFor: 'speed'` pour Lambda/grands échantillons.
- Oscilloscope : `visualizeAudioWaveform({…, windowInSeconds: 0.5})` + `createSmoothSvgPath()`.
- Volume simplifié : `getWaveformPortion({audioData, startTimeInSeconds, durationInSeconds: 5, numberOfSamples: 50})` → `{index, amplitude}`.
- Basses réactives : moyenne des 32 premiers bins sur 128 → `scale = 1 + bass * 0.5`, `opacity = min(0.6, bass * 0.8)`.
- Équilibrage : passer en dB (`20*log10(v)`), normaliser entre −100 et −30 dB.

## Patterns / Code
```tsx
import {Audio} from '@remotion/media';
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const Music = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <Audio
      name="Music"
      src={staticFile('music.mp3')}
      trimBefore={2 * fps}
      volume={interpolate(frame, [0, 1 * fps, durationInFrames - 1 * fps, durationInFrames], [0, 0.6, 0.6, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      })}
    />
  );
};
// SFX synchronisé sur l'entrée d'un titre à 1 s :
<Audio name="Whoosh" from={1 * fps} src="https://remotion.media/whoosh.wav" volume={0.7} />
```
Détection de silences adaptative (FFmpeg fourni par Remotion, pas d'install) :
```bash
npx remotion ffmpeg -i public/video.mov -map 0:a -af loudnorm=print_format=json -f null /dev/null   # lire input_thresh
npx remotion ffmpeg -i public/video.mov -map 0:a -af "silencedetect=noise=${THRESH}dB:d=0.5" -f null /dev/null
```
Puis `trimBefore={Math.floor(leadingEnd * fps)}` et `durationInFrames={Math.ceil(trailingStart * fps) - Math.floor(leadingEnd * fps)}`. Silence de tête : seulement si le premier `silence_start` ≤ 0.5 s ; fusionner les silences séparés de < 0.2 s.

## Pièges à éviter
- Visualisation dans des enfants sous `<Sequence>` décalé : passer `frame` (et `audioData`) **depuis le parent** ; appeler `useCurrentFrame()` dans chaque enfant rend le spectre discontinu.
- `toneFrequency` inaudible dans le Studio → normal, ça ne marche qu'au rendu.
- Couper un fichier avec FFmpeg en copie de flux → frames figées au début : **ré-encoder** (`-c:v libx264 -c:a aac`) ; préférer `trimBefore` non destructif.
- Superposer des queues de sons sur un même `<Track>` → erreur de chevauchement.
- Remotion 5 : `visualizeAudio()` donne des résultats différents (cf. migration 5.0) — revalider les seuils.

## Liens
[[Remotion]] · [[Rythme et sync audio]] · [[FFmpeg]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Multimedia (Mediabunny)]] · [[Remotion - Transitions et overlays]]

## 💎 À retenir
- `<Audio>` de `@remotion/media` avec `volume={interpolate(…)}` inline = fades éditables visuellement.
- `remotion.media/whoosh.wav` + `from` calé sur l'entrée d'un élément = sound design minimal en 1 ligne.
- Spectre : 256 samples, gauche = basses ; passer `frame` du parent aux enfants.
