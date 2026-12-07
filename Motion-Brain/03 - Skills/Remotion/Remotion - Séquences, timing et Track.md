---
type: skill
source: remotion-dev/remotion (packages/skills + packages/docs)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup
licence: Remotion License (source-available)
tags: [motion, remotion, sequence, series, track, timing, trim, montage]
---
# Remotion - Séquences, timing et Track
> Placer des éléments dans le temps : décaler (`from`), couper (`trimBefore`, `durationInFrames`), accélérer (`playbackRate`), boucler (`loop`), et organiser les scènes (`<Sequence>`, `<Series>`, `<Track>`, `<TransitionSeries>`). Sources : `timing-props.md`, `sequencing.md`, `multi-scene-video.md`, `video-editing.md`, `remotion-interactivity/timeline-structure.md`, docs `sequence.mdx`, `series.mdx`, `track.mdx`.

## Quand l'utiliser
- Faire apparaître un titre à 1 s, une scène après l'autre, couper un rush, ralentir un plan, boucler un GIF, aligner une musique.

## Règles clés
### Timing props (nouveauté majeure de Remotion 4.0.4xx-5xx)
Les props de timing sont acceptées **directement** par la plupart des composants : `<AbsoluteFill>`, `<Interactive.*>`, `<Img>`, `<AnimatedImage>`, `<CanvasImage>`, `<HtmlInCanvas>`, `<Solid>`, `<Sequence>`, `<Track>`, `<Video>`/`<Audio>` (`@remotion/media`), `<Gif>`, et les composants créés avec `Interactive.create()`.

| Prop | Rôle |
|---|---|
| `from` | Frame d'apparition dans le parent. Les enfants repartent de 0. |
| `trimBefore` | Première frame de la timeline propre de l'élément (coupe le début). |
| `durationInFrames` | Nombre de frames montrées à partir de `trimBefore`. |
| `playbackRate` | Vitesse ; l'élément occupe `durationInFrames / playbackRate` frames dans le parent. Constant. Pas de lecture inversée. |
| `loop` | Répète la plage choisie jusqu'à la fin du parent. Media/GIF peuvent omettre `durationInFrames`. Pas sur `<Img>`, `<CanvasImage>`, `<Solid>`, shapes. |

**Ordre des opérations** : `from` → `trimBefore` → `durationInFrames` → `playbackRate` → `loop`.
Formule : `frame enfant = trimBefore + (frame - from) * playbackRate`.

Autres props de `<Sequence>` : `freeze` (fige les enfants à une frame), `width`/`height` (redéfinit `useVideoConfig()` pour les descendants, utile pour imbriquer une compo), `layout="absolute-fill"` (défaut) ou `"none"` (aucun wrapper DOM), `name`, `crop*`, `premountFor`.

### Choisir la structure (table officielle)
| Comportement voulu | Structure |
|---|---|
| Départs indépendants, pas de chevauchement | `<Track name="…">` avec `from` + `durationInFrames` sur chaque item |
| Plans consécutifs qui restent collés quand une durée change | `<TransitionSeries>` (ou `<Series>`), durée sur chaque `.Sequence` |
| Plusieurs calques qui bougent/coupent/accélèrent ensemble | Un composant temporisé (`Interactive.create`) ou un `<Sequence>` commun |

- `<Track>` (4.0.534) : regroupe des clips sur **une ligne** du Studio, ne crée pas d'élément DOM, et la doc annonce une **erreur si deux items se chevauchent** — ⚠️ non reproduit au rendu CLI en 4.0.548 : deux clips qui se chevauchent sur un même `<Track>` sont rendus superposés, sans erreur ni avertissement. Ne pas compter sur ce garde-fou, vérifier soi-même. `hidden` masque au rendu, `showInTimeline={false}` masque du Studio. `<Series>` et `<TransitionSeries>` héritent de Track.
- `<Series>` : `Series.Sequence durationInFrames` obligatoire (seul le dernier peut être `Infinity`), `offset` positif = trou, négatif = chevauchement (décale aussi les suivants). Depuis 4.0.443, `<Series>` est un `<Sequence>` (layout défaut `"none"`).
- Ne pas envelopper **un seul** enfant qui accepte déjà les timing props dans un `<Sequence>` juste pour le nommer. Garder `<Sequence>` pour du timing partagé, des dimensions, ou un composant qui n'accepte pas les props.
- Premount : défaut Studio = 2 s (4.0.535), défaut Player = 0 s en v4 et 2 s en v5.

## Patterns / Code
```tsx
import {Audio} from '@remotion/media';
import {staticFile, Track, useVideoConfig} from 'remotion';
import {Chapter} from './Chapter';

export const MyVideo = () => {
  const {fps} = useVideoConfig();
  return (
    <>
      <Track name="Chapters">
        <Chapter name="Opening" durationInFrames={3 * fps} title="Introduction" />
        <Chapter name="Feature" from={3 * fps} durationInFrames={4 * fps} title="New features" />
      </Track>
      <Track name="Music">
        <Audio name="Opening music" src={staticFile('music.mp3')} durationInFrames={2 * fps} />
        <Audio name="Closing music" src={staticFile('music.mp3')}
          from={4 * fps} trimBefore={10 * fps} durationInFrames={3 * fps} />
      </Track>
    </>
  );
};
```
Couper un rush sans réencoder : `<Video src={staticFile('rush.mp4')} trimBefore={2 * fps} durationInFrames={3 * fps} />` (secondes 2 → 5).

Pattern « une source, plusieurs coupes » (captions synchronisées incluses) : créer `const Interview = Interactive.create({Component: InterviewInner, layout: 'absolute-fill'})` contenant `<Video>` + `<BasicCaptions>`, puis réutiliser `<Interview trimBefore={…} durationInFrames={…} playbackRate={1.5} />` autant de fois que de coupes.

Fallback historique (versions plus anciennes, toujours valide) :
```tsx
<Sequence from={30} durationInFrames={60} layout="none"><Logo /></Sequence>
```

## Pièges à éviter
- Chevauchement sur un même `<Track>` → erreur d'après la doc (au rendu CLI 4.0.548 : superposition silencieuse). Deux éléments visibles en même temps = deux tracks.
- Déplacer du contenu sous une nouvelle frontière de timing change la frame renvoyée par `useCurrentFrame()` : vérifier les offsets locaux après un refactor.
- Sons : vérifier la durée **naturelle** des fichiers ; ne pas raccourcir une queue de son pour la faire tenir sur un track, utiliser un autre track.
- Overlay qui doit survivre à plusieurs coupes (sticker) : le placer dans la scène englobante, pas dans le premier plan (sinon démonté à la fin du plan).
- `.map()` qui génère toutes les scènes : OK pour des particules/barres de graphique, mais les instances éditables doivent être des nœuds JSX séparés.

## Liens
[[Remotion]] · [[Timing et durées]] · [[Rythme et sync audio]] · [[Remotion - Transitions et overlays]] · [[Remotion - Audio, SFX et visualisation]] · [[Remotion - Captions et sous-titres]] · [[Remotion - Markup, compositions et interactivité Studio]]

## 💎 À retenir
- Pense « timeline de NLE » : `from` / `trimBefore` / `durationInFrames` / `playbackRate` / `loop`, posés directement sur l'élément.
- Track = clips indépendants sans chevauchement ; TransitionSeries = plans collés ; Sequence = groupe synchronisé.
- Formule à connaître : `trimBefore + (frame - from) * playbackRate`.

> ✅ Testé le 2026-12-07 : Remotion 4.0.548, React 19.3.1, Node 22 — extrait `<Track>` + composant `Interactive.create` avec `from`/`durationInFrames`, `<Audio>` de `@remotion/media` avec `from`/`trimBefore`/`durationInFrames` : compile et se rend (210 frames, audio présent) ; fallback `<Sequence from durationInFrames layout="none">` OK. Corrigé : l'erreur de chevauchement sur un `<Track>` n'apparaît pas au rendu CLI. Non testé : `playbackRate`, `loop`, `freeze`, `<Series>` avec `offset`, `<Video>` avec `trimBefore`, affichage dans le Studio.
