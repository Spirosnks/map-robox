---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-captions + docs/captions)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-captions
licence: Remotion License (source-available)
tags: [motion, remotion, captions, sous-titres, whisper, srt, tiktok]
---
# Remotion - Captions et sous-titres
> Transcrire (Whisper WebGPU local), importer (.srt), afficher et animer des sous-titres dans Remotion, avec un format JSON unique `Caption`. Sources : skill `remotion-captions` (SKILL.md, transcribe-captions, display-captions, import-srt-captions) + docs `captions/displaying`, `create-tiktok-style-captions`.

## Quand l'utiliser
- Sous-titres de talking-head, captions « karaoké » mot à mot façon TikTok/Reels, import de sous-titres existants.

## Règles clés
- **Format unique** (`@remotion/captions`) :
  ```ts
  type Caption = {text: string; startMs: number; endMs: number;
    timestampMs: number | null; confidence: number | null; pageBreakAfter?: boolean};
  ```
- **Espaces sensibles** : chaque mot sauf le premier commence par un espace (`' world'`). Sans ça, `createTikTokStyleCaptions` fusionne tout en une page.
- **Transcription** : `@remotion/whisper-webgpu` (Whisper local sur GPU, Node + navigateur). GPU compatible requis ; ONNX Runtime Node indisponible sur Linux arm64.
  - CLI : `npx remotion add @remotion/whisper-webgpu @huggingface/transformers` puis `npx remotion whisper transcribe public/video123.mp4` → `public/video123-captions.json`.
  - Modèle : `small.en` par défaut pour l'anglais ; **pour le français, un modèle multilingue (`small`) + option `language`** — pas de détection automatique de langue.
  - Script Node : décoder en mono 16 kHz (`WHISPER_WEBGPU_SAMPLE_RATE`) via Mediabunny, `downloadWhisperModel` → `loadWhisperModel` → `transcribe` → `toCaptions`. Navigateur : `resampleTo16Khz({file})`.
  - Transcrire **chaque fichier source séparément** ; garder des timestamps relatifs au début du fichier source (même les parties coupées). Ne pas aplatir en timestamps « composition ».
- **Import SRT** : `parseSrt({input: text})` dans un `useEffect` encadré par `delayRender`/`continueRender`/`cancelRender` (`useDelayRender()`). Il existe aussi `parseVtt`, `serializeSrt` (docs).
- **Affichage recommandé** : l'Element **Basic Captions** :
  `npx remotion elements use https://www.remotion.dev/elements/captions/basic-captions/ --composition <id> --yes` → écrit `basic-captions.element.tsx` (ne pas l'éditer) et insère `<BasicCaptions>` à la frame 0 ; ensuite le déplacer dans le clip concerné et remplacer les captions d'exemple.
- **Une source captionnée = un composant** `Interactive.create({layout: 'absolute-fill'})` contenant `<Video>` + `<BasicCaptions captions={[…inline…]}>`. Coupes, vitesses et trims se font sur les instances → une seule source de vérité, captions éditables dans le Studio (calques orange, retiming, édition du texte, depuis 4.0.536).
- Les captions doivent être **inline** dans le JSX (pas dans `defaultProps`, pas derrière une prop générique) pour rester éditables.
- **Pages TikTok** : `createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds, breakOnSilenceAfterMilliseconds?})` → `pages[{text, startMs, durationMs, tokens[{text, fromMs, toMs}]}]`. Valeur haute (ex. 1200 ms) = plusieurs mots par page ; basse = mot à mot. `breakOnSilenceAfterMilliseconds: 0` = une page par mot.

## Patterns / Code
Composant de captions custom, éditable dans le Studio :
```tsx
import type {Caption} from '@remotion/captions';
import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

const CaptionsInner = ({captions}: {readonly captions: Caption[]}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeMs = (frame / fps) * 1000;
  const c = captions.find(({startMs, endMs}) => startMs <= timeMs && timeMs < endMs);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 48, right: 48, bottom: 64, color: 'white',
      fontSize: 48, textAlign: 'center', textShadow: '0 2px 8px black', whiteSpace: 'pre-wrap'}}>
      {c.text}
    </div>
  );
};
export const Captions = Interactive.create({
  Component: CaptionsInner, layout: 'absolute-fill', schema: Interactive.captionsSchema,
});
```
Mot actif surligné (karaoké) à partir d'une page TikTok (complément, logique dérivée de la doc) :
```tsx
const t = (frame / fps) * 1000; // ms absolues
{page.tokens.map((tok) => {
  const active = t >= tok.fromMs && t < tok.toMs;
  return <span key={tok.fromMs} style={{whiteSpace: 'pre', color: active ? '#FFD400' : 'white'}}>{tok.text}</span>;
})}
```

## Pièges à éviter
- Oublier les espaces de tête dans `text` → mots collés / page unique.
- Décaler les timestamps de captions quand on coupe un rush : non, on coupe l'**instance** (trimBefore) et les captions restent alignées.
- Langue non anglaise avec `small.en` → transcription fausse. Passer `language`.
- Texte arabe/hébreu mot à mot sans `dir="rtl"` → phrase lue à l'envers (voir [[Remotion - Polices et texte]]).
- `whiteSpace: 'pre'`/`'pre-wrap'` sinon les espaces de tête disparaissent au rendu (complément).

## Liens
[[Remotion]] · [[Typographie animée]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Polices et texte]] · [[Remotion - Sous-titres animés TikTok]] · [[Remotion - Create, Studio, Elements et Upgrade]]

## 💎 À retenir
- Pipeline : `remotion whisper transcribe` → JSON `Caption[]` inline → `BasicCaptions` ou composant `Interactive.create` + `captionsSchema`.
- TikTok : `createTikTokStyleCaptions` avec `combineTokensWithinMilliseconds` ~1200 (pages) ou `breakOnSilenceAfterMilliseconds: 0` (mot à mot).
- Une source = un composant ; on découpe les instances, jamais le transcript.
