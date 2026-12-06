---
type: workflow
source: remotion-dev/remotion (skill remotion-captions + docs captions)
url: https://www.remotion.dev/docs/captions/create-tiktok-style-captions
licence: Remotion License (source-available)
tags: [motion, remotion, workflow, captions, tiktok, whisper, reels]
---
# Remotion - Sous-titres animés TikTok
> Recette : talking-head vertical (1080×1920) → transcription Whisper locale → pages de 2–4 mots → mot actif surligné avec un « pop ». Basé sur les skills/docs officielles ; style visuel = complément.

## Quand l'utiliser
- Reels/TikTok/Shorts face caméra, podcasts découpés, UGC.

## Règles clés
- Format `Caption[]` avec **espace avant chaque mot** (sauf le premier).
- Transcription : `@remotion/whisper-webgpu` ; français → modèle multilingue `small` + `language`.
- Pagination : `createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1200})` (≈ 2–4 mots/page) ; `breakOnSilenceAfterMilliseconds` pour couper sur les pauses ; `0` = mot à mot.
- Placement (complément) : tiers inférieur mais au-dessus de l'UI des apps (≈ 25–35 % du bas en 9:16), texte 70–90 px gras, contour/ombre forte, mot actif coloré + `scale` 1 → 1.1.

## Patterns / Code
### 1. Transcrire
```bash
npx remotion add @remotion/whisper-webgpu @huggingface/transformers @remotion/captions
npx remotion whisper transcribe public/talk.mp4    # → public/talk-captions.json (small.en par défaut)
```
Pour du français, script Node avec `transcribe({channelWaveform, model: 'small', language: 'fr'})` (voir [[Remotion - Captions et sous-titres]]).
### 2. Composant de pages
```tsx
import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

const TikTokCaptionsInner = ({captions}: {readonly captions: Caption[]}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (frame / fps) * 1000;
  const {pages} = createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1200});
  const page = pages.find((p) => t >= p.startMs && t < p.startMs + p.durationMs);
  if (!page) return null;
  const pageFrame = frame - Math.round((page.startMs / 1000) * fps);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 560, textAlign: 'center',
      fontSize: 84, fontWeight: 900, color: 'white', whiteSpace: 'pre-wrap',
      textShadow: '0 0 12px rgba(0,0,0,0.9)',
      scale: interpolate(pageFrame, [0, 6], [0.85, 1], {easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
      {page.tokens.map((tok) => {
        const active = t >= tok.fromMs && t < tok.toMs;
        return <span key={tok.fromMs} style={{color: active ? '#FFE000' : 'white', display: 'inline-block', scale: active ? 1.1 : 1}}>{tok.text}</span>;
      })}
    </div>
  );
};
export const TikTokCaptions = Interactive.create({
  Component: TikTokCaptionsInner, layout: 'absolute-fill', schema: Interactive.captionsSchema,
});
```
(Ici les valeurs calculées par frame sont volontairement programmatiques : elles ne seront pas éditables en keyframes, mais le transcript l'est via `captionsSchema`.)
### 3. Lier vidéo + captions et couper
```tsx
const TalkInner = () => (
  <>
    <Video name="Talk" src={staticFile('talk.mp4')} objectFit="cover" />
    <TikTokCaptions name="Captions" captions={[/* coller ici le JSON, inline */]} />
  </>
);
export const Talk = Interactive.create({Component: TalkInner, layout: 'absolute-fill'});
// Composition : <Track name="Cuts"><Talk name="Cut 1" trimBefore={…} durationInFrames={…} /> …</Track>
```
Raccourcir les silences : `silencedetect` (voir [[Remotion - Audio, SFX et visualisation]]) → plusieurs instances `Talk` avec `trimBefore`/`durationInFrames`, les captions restent synchrones.
### 4. Alternative rapide
`npx remotion elements use https://www.remotion.dev/elements/captions/basic-captions/ --composition Main --yes` puis styles d'autres Elements de captions.
### 5. Rendu
`<Composition id="Main" … width={1080} height={1920} fps={30} />` → `npx remotion render Main out/reel.mp4`.

## Pièges à éviter
- Espaces manquants → une seule page géante.
- Timestamps décalés manuellement après une coupe : ne pas le faire, couper l'instance.
- `display: inline-block` sur les mots arabes sans `dir="rtl"` → ordre inversé.
- Texte trop bas : masqué par la barre de description TikTok.

## Liens
[[Remotion]] · [[Remotion - Captions et sous-titres]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Polices et texte]] · [[Typographie animée]] · [[Rythme et sync audio]]

## 💎 À retenir
- Whisper local → JSON inline → `createTikTokStyleCaptions` 1200 ms → mot actif jaune + léger scale.
- Une source = un composant ; on coupe les instances, jamais le transcript.
