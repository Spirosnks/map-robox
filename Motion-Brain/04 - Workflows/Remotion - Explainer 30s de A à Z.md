---
type: workflow
source: remotion-dev/remotion (skills create/markup/interactivity/render) + synthèse
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills
licence: Remotion License (source-available)
tags: [motion, remotion, workflow, explainer, voix-off, transitions]
---
# Remotion - Explainer 30s de A à Z
> Recette pas à pas pour produire un explainer de 30 s (5 scènes, voix off, musique, SFX, transitions) avec Remotion 4.0.5xx, en respectant les règles des skills officielles. Les choix de découpage/durées sont un **complément** (pas dans les skills).

## Quand l'utiliser
- Vidéo produit, présentation de feature, pub courte 16:9 ou 9:16.

## Règles clés
- 30 fps → **900 frames** à l'écran. Transitions de 15 frames entre 5 scènes = 4 × 15 = 60 frames de chevauchement → la somme des scènes doit faire **960 frames** pour obtenir 900.
- Découpage type (complément) : Hook 3 s · Problème 6 s · Solution 9 s · Preuve 7 s · CTA 5 s (durées « à l'écran »).
- Titres ≥ 84 px pour 1080 de large (≈ 150 px en 1920), marges 80/100 px ; une idée par scène.
- Entrées : `Easing.bezier(0.16, 1, 0.3, 1)` sur 0,4–0,6 s ; décalage (stagger) de 3–5 frames entre éléments (complément).

## Patterns / Code
### 1. Scaffold et Studio
```bash
npx create-video@latest --yes --blank --no-tailwind explainer && cd explainer
npx remotion add @remotion/media @remotion/transitions @remotion/google-fonts @remotion/effects mediabunny
npx remotion studio
```
Testé : `create-video` avec `--yes --blank --no-tailwind` s'exécute **sans aucune question** (Remotion 4.0.548, React 19, entrée `src/index.ts`, `remotion.config.ts` avec `Config.setVideoImageFormat("jpeg")`) ; `npx remotion add …` installe les paquets à la même version exacte. Sans ces drapeaux, `create-video` pose des questions (choix du template, Tailwind… — comportement non testé ici) → en CI/agent, soit garder les drapeaux, soit installer à la main (testé) :
```bash
mkdir explainer && cd explainer && npm init -y
npm i remotion @remotion/cli @remotion/media @remotion/transitions @remotion/fonts react react-dom
# src/index.ts : registerRoot(Root) ; src/Root.tsx : les <Composition> ; puis
npx remotion render src/index.ts Explainer out/explainer.mp4
```
(Sans `remotion.config.ts`, passer le point d'entrée `src/index.ts` à la CLI. Machine sans Chrome téléchargeable : ajouter `--browser-executable=/chemin/vers/chrome-headless-shell`.)
### 2. Assets
`public/voiceover.mp3`, `public/music.mp3`, logos/captures. Voix off d'abord : le montage suit la voix.
### 3. Scène réutilisable éditable
```tsx
// src/Scene.tsx
import {loadFont} from '@remotion/google-fonts/Inter';
import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
const {fontFamily} = loadFont('normal', {weights: ['500', '800'], subsets: ['latin']});

const SceneInner = ({title, subtitle}: {readonly title: string; readonly subtitle: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <Interactive.Div name="Title" style={{fontFamily, fontWeight: 800, fontSize: 150, color: 'white',
        opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [0, 0.6 * fps], ['0px 60px', '0px 0px'], {
          easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}>{title}</Interactive.Div>
      <Interactive.Div name="Subtitle" style={{fontFamily, fontWeight: 500, fontSize: 64, color: '#c9c9d1',
        opacity: interpolate(frame, [5, 5 + 0.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}>{subtitle}</Interactive.Div>
    </>
  );
};
export const Scene = Interactive.create({
  Component: SceneInner, layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema,
    title: {type: 'string', default: '', description: 'Title'},
    subtitle: {type: 'string', default: '', description: 'Subtitle'}},
});
```
`@remotion/google-fonts` télécharge la police depuis `fonts.gstatic.com` **au rendu** : hors ligne ou derrière un proxy filtrant, le rendu échoue après 30 s (`Timeout … delayRender() "Fetching Inter font"`). Variante locale (testée) : copier les fichiers dans `public/` puis
```tsx
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';
const fontFamily = 'Inter';
loadFont({family: fontFamily, url: staticFile('Inter-Medium.otf'), weight: '500'});
loadFont({family: fontFamily, url: staticFile('Inter-ExtraBold.otf'), weight: '800'});
```
### 4. Montage
```tsx
// src/Explainer.tsx
import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Scene} from './Scene';

const Music = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  return <Audio name="Music" src={staticFile('music.mp3')} volume={interpolate(frame,
    [0, fps, durationInFrames - fps, durationInFrames], [0, 0.25, 0.25, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />;
};

// flexDirection + textAlign indispensables : sans eux titre et sous-titre se placent côte à côte, alignés à gauche
const sceneStyle = {backgroundColor: '#0b0b0f', flexDirection: 'column', justifyContent: 'center',
  alignItems: 'center', textAlign: 'center', padding: 100} as const;

export const Explainer = () => {
  return (
    <>
      <TransitionSeries name="Scenes">
        <TransitionSeries.Sequence name="Hook" durationInFrames={105}>
          <Scene title="Vos vidéos prennent des jours ?" subtitle="" style={sceneStyle} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
        {/* Problème 195 · Solution 285 · Preuve 225 · CTA 150 (+15 par transition déjà inclus) */}
        {/* … autres scènes et transitions slide({direction: 'from-right'}) … */}
      </TransitionSeries>
      <Audio name="Voice-over" src={staticFile('voiceover.mp3')} />
      <Music />
      <Audio name="Whoosh" from={90} src="https://remotion.media/whoosh.wav" volume={0.6} />
    </>
  );
};
```
Le SFX distant demande un accès réseau à `remotion.media` au rendu ; pour un rendu reproductible, le télécharger dans `public/` et utiliser `staticFile('whoosh.wav')` (variante testée).
Durées des `TransitionSeries.Sequence` (frames) : 105 + 195 + 285 + 225 + 150 = 960 → 960 − 60 = **900**.
### 5. Enregistrement
```tsx
<Composition id="Explainer" component={Explainer} durationInFrames={900} fps={30} width={1920} height={1080} />
```
Variante voix off variable : `calculateMetadata` + `getAudioDuration(staticFile('voiceover.mp3'))` → `Math.ceil(sec * 30)`.
### 6. Finition
- Light leak en `TransitionSeries.Overlay` (20–30 frames) sur le cut Problème → Solution.
- Sous-titres : `npx remotion whisper transcribe public/voiceover.mp3` puis Basic Captions (voir [[Remotion - Sous-titres animés TikTok]]).
- Version 9:16 : dupliquer la `<Composition>` en 1080×1920 (id différent) et revoir les tailles.
### 7. Rendu
```bash
npx remotion render Explainer out/explainer.mp4 --crf=16
```
Brouillon rapide : `--scale=0.25` (480×270, ~30 s de rendu pour les 900 frames sur 4 cœurs) ou `--frames=0-120` ; image de contrôle : `npx remotion still Explainer out/f400.png --frame=400`. Sortie par défaut : H.264 `yuvj420p` + AAC.

## Pièges à éviter
- Oublier les 60 frames de chevauchement → vidéo de 28 s ou fin noire.
- Musique au même niveau que la voix : garder ~0,2–0,3 sous la voix (complément).
- Polices chargées dans le parent seulement → la scène connectée ouverte seule s'affiche en police par défaut.
- `Interactive.create({layout: 'absolute-fill'})` ne centre ni n'empile rien tout seul : le `style` passé à `<Scene>` doit porter `flexDirection: 'column'`, `textAlign: 'center'` et un `padding` (constaté au rendu : sinon « Titre » et « sous-titre » sur la même ligne, titre long collé au bord gauche).
- Variable inutilisée (`const {fps} = useVideoConfig()` sans usage) → `tsc`/`npm run lint` échoue (`TS6133`) dans le template ; le rendu, lui, passe.
- Rendre sans `--license-key` en contexte entreprise.

## Liens
[[Remotion]] · [[Remotion - index]] · [[Remotion - Transitions et overlays]] · [[Remotion - Animations, interpolate et spring]] · [[Remotion - Audio, SFX et visualisation]] · [[Remotion - Rendu, Lambda et export]] · [[Timing et durées]] · [[Rythme et sync audio]] · [[Typographie animée]]

## 💎 À retenir
- Voix off d'abord, montage ensuite ; somme des scènes = durée + transitions.
- Une scène `Interactive.create` réutilisée 5 fois = cohérence + édition Studio.
- `fade` 15 frames par défaut, `slide` pour les changements de sujet, overlay light leak pour un moment fort.

> ⚠️ Testé le 2026-12-07 : Remotion 4.0.548 (`create-video@latest`), React 19.3.1, Node 22, `chrome-headless-shell` fourni via `--browser-executable` — scaffold + `remotion add` OK sans interaction ; projet complet (5 scènes 105+195+285+225+150, 4 transitions de 15) rendu en MP4 : **900 frames, 30,0 s** ; piste audio AAC présente (voix + musique + SFX locaux, mix non écouté) ; `remotion studio` démarre (HTTP 200). Corrigé : mise en page de la scène (`flexDirection`/`textAlign`/`padding`), variable `fps` inutilisée, ajout de l'installation manuelle et de la variante police locale. **Non testé** : chargement réel de `@remotion/google-fonts` et du SFX `remotion.media` (hôtes non joignables ici — remplacés par des fichiers locaux), `getAudioDuration`/`calculateMetadata`, `remotion whisper transcribe`, light leak (voir [[Remotion - Transitions et overlays]]), édition dans le Studio.
