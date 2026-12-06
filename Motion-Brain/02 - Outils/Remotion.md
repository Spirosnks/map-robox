---
type: outil
source: remotion-dev/remotion
url: https://www.remotion.dev
licence: Remotion License (source-available ; gratuit individus/≤ 3 personnes/non-profit, payant au-delà)
tags: [motion, remotion, react, video, programmatic-video, outil]
---
# Remotion
> Framework pour créer des vidéos **en React** : chaque frame est un rendu React, capturé par Chrome headless puis encodé par FFmpeg. Idéal pour les vidéos paramétrables, data-driven, générées par un agent IA, ou produites en série. Version de référence : 4.0.548 (déc. 2026), Remotion 5 en préparation.

## Quand l'utiliser
- Explainers, kinetic typography, vidéos produit, sous-titres animés, audiogrammes, vidéos personnalisées à grande échelle (SaaS), rendus pilotés par un LLM.
- Moins adapté : compositing lourd de rushs, rotoscopie manuelle, character animation → [[After Effects]] / [[Blender]]. Animations web interactives → [[GSAP]] / [[Motion (Framer Motion)]].

## Installation
```bash
npx create-video@latest --yes --blank --no-tailwind my-video   # --skills pour les Agent Skills
cd my-video
npx remotion studio                 # aperçu + éditeur visuel (http://localhost:3000)
npx remotion add @remotion/media @remotion/transitions @remotion/google-fonts   # paquets à la bonne version
npx remotion skills add             # skills pour Claude Code / Cursor / Codex
```
Prérequis : Node.js (min. relevé en v5), Git. FFmpeg/FFprobe **inclus** (`npx remotion ffmpeg …`). Chrome headless téléchargé automatiquement.

## Structure d'un projet
```
my-video/
├─ public/              # assets → staticFile('logo.png')
├─ src/
│  ├─ index.ts          # registerRoot(RemotionRoot)
│  ├─ Root.tsx          # <Composition> / <Still> / <Folder>
│  └─ MyComposition.tsx # composants React animés
├─ remotion.config.ts   # Config.setChromiumOpenGlRenderer('angle'), codec par défaut…
└─ package.json
```

## Règles clés (API essentielles)
| API | Rôle |
|---|---|
| `useCurrentFrame()` / `useVideoConfig()` | Frame courante ; `{fps, durationInFrames, width, height}` |
| `interpolate(frame, in, out, {easing, extrapolate*, output})` | Keyframes ; toujours clamp |
| `Easing.bezier()`, `Easing.spring()`, `spring({frame, fps, config})` | Courbes ; `damping: 200` = sans rebond |
| `<Composition id fps width height durationInFrames defaultProps schema calculateMetadata>` | Déclare une vidéo rendable |
| Timing props `from`, `trimBefore`, `durationInFrames`, `playbackRate`, `loop` | Sur la plupart des composants |
| `<Sequence>`, `<Series>`, `<Track>`, `<TransitionSeries>` | Organisation temporelle |
| `<AbsoluteFill>`, `<Interactive.Div>`, `Interactive.create()` | Calques, éditabilité Studio |
| `<Video>`/`<Audio>` (`@remotion/media`), `<Img>`, `<CanvasImage>`, `<AnimatedImage>` | Médias |
| `staticFile()`, `delayRender()`/`continueRender()`, `random(seed)` | Assets, attente async, aléatoire déterministe |
| `effects={[…]}` (`@remotion/effects`) | Flou, glow, LUT, étalonnage… |

Formats courants : 1920×1080 @30 (YouTube), 1080×1920 @30 (Reels/TikTok/Shorts), 1080×1080 (feed). Fps 30 par défaut dans les exemples officiels.

## Patterns / Code
```tsx
// src/Root.tsx
import {Composition} from 'remotion';
import {Hello} from './Hello';
export const RemotionRoot = () => (
  <Composition id="Hello" component={Hello} durationInFrames={150} fps={30} width={1920} height={1080}
    defaultProps={{title: 'Bonjour'}} />
);

// src/Hello.tsx
import {AbsoluteFill, Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
export const Hello = ({title}: {readonly title: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0b0f', justifyContent: 'center', alignItems: 'center'}}>
      <Interactive.Div name="Title" style={{
        color: 'white', fontSize: 140, fontWeight: 800,
        opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [0, 0.6 * fps], ['0px 60px', '0px 0px'], {
          easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}>{title}</Interactive.Div>
    </AbsoluteFill>
  );
};
```

## Rendu CLI
```bash
npx remotion compositions                                  # lister les IDs
npx remotion render Hello out/hello.mp4                    # H.264, CRF 18 par défaut
npx remotion render Hello out/hello.mp4 --props='{"title":"Salut"}' --crf=16 --concurrency=50%
npx remotion still Hello out/thumb.png --frame=60
npx remotion render Hello out/hello.mov --codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le  # alpha
npx remotion render Hello out/hello.gif --codec=gif --every-nth-frame=2
```
Programmatique : `bundle()` → `selectComposition()` → `renderMedia()` (`@remotion/bundler`, `@remotion/renderer`). Cloud : `@remotion/lambda` (jusqu'à 200 Lambdas en parallèle), Vercel Sandbox, Cloud Run. Détails : [[Remotion - Rendu, Lambda et export]].

## Licence entreprise
- **Gratuit** : individus, entreprises ≤ 3 personnes (contractuels inclus à partir de v5), non-profit, évaluation — y compris usage commercial et automatisations.
- **Company License** sinon : *Creators* 25 $/mois/personne qui fabrique des vidéos ; *Automators* 0,01 $/rendu (min 100 $/mois) pour toute automation (`renderMedia`, Lambda, CLI scriptée, `<Player>`). Stills non comptés.
- Passer `--license-key` / `licenseKey` à chaque rendu, `--is-production=false` en test. Détails : [[Remotion - Licence]].

## Pièges à éviter
- CSS `transition`/`animation`, classes Tailwind `animate-*`, `useFrame()` R3F, `Math.random()`, `setTimeout` : non déterministes → flicker ou rendu faux.
- Versions `@remotion/*` désalignées → utiliser `npx remotion add` / `npx remotion upgrade`.
- Oublier `--gl=angle` (v4) pour WebGL/3D/effets → canvas noir.
- Polices non chargées avant rendu → police de secours sur les premières frames.
- Remotion 5 : props invalides font échouer le rendu, flags CLI inconnus = erreur, `@remotion/google-fonts` exige weights + subsets, premount 2 s par défaut, disque Lambda 10 Go par défaut.

## Liens
[[Remotion - index]] · [[Remotion - Animations, interpolate et spring]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Transitions et overlays]] · [[Remotion - Captions et sous-titres]] · [[FFmpeg]] · [[Lottie]] · [[Three.js]] · [[React Three Fiber]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Easing]] · [[Timing et durées]] · [[Rythme et sync audio]] · [[remotion-dev-remotion]] · [[remotion-dev-skills]]

## 💎 À retenir
- Remotion = React + temps discret : `frame` est la seule horloge.
- Chaîne type : `create-video` → Studio ouvert → composants `Interactive` animés par `interpolate` → `npx remotion render <id>`.
- Gratuit pour nous en solo/petit studio ; vérifier la licence du client dès qu'il y a une entreprise > 3 personnes ou une automation.
