---
type: skill
source: remotion-dev/remotion (skills remotion-render, remotion-saas/rendering + docs encoding, cli/render, lambda, render-as-gif)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-render
licence: Remotion License (source-available)
tags: [motion, remotion, rendu, export, lambda, codec, prores, gif, otio]
---
# Remotion - Rendu, Lambda et export
> Exporter une vidéo, une image, une séquence, une vidéo transparente, un GIF ou une timeline OpenTimelineIO, en local (CLI / Node) ou en parallèle sur AWS Lambda. Sources : skill `remotion-render` (SKILL.md, transparent-videos.md, opentimeline.md), `remotion-saas/rendering.md`, docs `encoding`, `cli/render`, `options/*`, `lambda*`, `render-as-gif`.

## Quand l'utiliser
- Livraison finale, overlay alpha pour un monteur, GIF, rendu à la chaîne (SaaS, batch personnalisé).

## Règles clés
### CLI locale
- **Ne rendre que si l'utilisateur le demande explicitement** (consigne de la skill pour les agents) ; le Studio a aussi un bouton de rendu.
- `npx remotion render <composition-id> out/video.mp4` — **toujours passer l'ID** (sinon menu interactif / échec en CI). Lister : `npx remotion compositions`.
- Props : `--props='{"title":"Hello"}'` ou `--props=./props.json` (fusion **superficielle** avec `defaultProps` : un objet imbriqué remplace tout l'objet par défaut).
- Still : `npx remotion still` ; plusieurs frames : `render --frames=0,30,90 --image-format=png` → `element-00.png`… (padding = nb de chiffres de la plus grande frame).
- Utiliser le **Chrome embarqué** de Remotion (ne pas forcer `--browser-executable` / `chromeMode`).
- Options utiles : `--codec` (`h264` défaut, `h265`, `vp8`, `vp9`, `av1`, `prores`, `gif`…), `--crf`, `--concurrency` (≤ nb de threads CPU, accepte `50%`), `--scale`, `--every-nth-frame`, `--muted`, `--gl=angle`, `--x264-preset`, `--hardware-acceleration`, `--image-format`, `--pixel-format`, `--prores-profile`, `--number-of-gif-loops`.
- **CRF (qualité ↓ = meilleur)** :

| Codec | Plage | Défaut |
|---|---|---|
| H.264 | 1–51 | 18 |
| H.265 | 0–51 | 23 |
| VP8 | 4–63 | 9 |
| VP9 | 0–63 | 28 |
| AV1 | 0–63 | 30 |
  ProRes : pas de CRF, utiliser `--prores-profile`. `crf` incompatible avec `videoBitrate`.
### Vidéos transparentes
- Pour un logiciel de montage : `--image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444` → `.mov`.
- Pour le web : `--image-format=png --pixel-format=yuva420p --codec=vp9` → `.webm`.
- Comme défaut d'une compo : `calculateMetadata` → `{defaultCodec, defaultVideoImageFormat, defaultPixelFormat, defaultProResProfile}` ; ou `remotion.config.ts` (`Config.setCodec('prores')`…, redémarrer le Studio).
- GIF transparent : `imageFormat: 'png'`.
### GIF
- `--codec=gif`, `--every-nth-frame=2` (30 fps → 15 fps), `--number-of-gif-loops` (`null` = infini, `0` = pas de boucle, `1` = joue 2 fois).
### Node (SSR)
- `bundle()` une fois → `selectComposition({serveUrl, id, inputProps})` → `renderMedia({composition, serveUrl, codec: 'h264', outputLocation, inputProps, onProgress})`. Template : `remotion-dev/template-render-server` (Express, endpoints render/progress/cancel).
- Licence : passer `licenseKey` à chaque rendu (`null` si absent, `"free-license"` si éligible), `isProduction: false` pour les tests (CLI : `--license-key=…`, `--is-production=false`).
### Lambda (le plus rapide/scalable)
- Principe : site Remotion déployé sur S3, une fonction Lambda orchestre jusqu'à **200** Lambdas qui rendent chacune un morceau, puis concatène et dépose sur S3.
- Setup (doc + skill) : `npx remotion add @remotion/lambda` → `npx remotion lambda policies role` (rôle) → utilisateur IAM + clé + `npx remotion lambda policies user` → `.env` avec `REMOTION_AWS_ACCESS_KEY_ID` / `REMOTION_AWS_SECRET_ACCESS_KEY` → `npx remotion lambda policies validate` → `npx remotion lambda functions deploy` → `npx remotion lambda sites create src/index.ts --site-name=my-video` → `npx remotion lambda quotas` → `npx remotion lambda render <serve-url> <composition-id>`.
- La fonction est liée à la version de Remotion (redéployer après upgrade) ; le site doit être redéployé après chaque changement de code.
- Limites : timeout 15 min ; disque 512–10240 Mo (défaut 2048 Mo en v4 → ~32 min de Full HD ; 10240 Mo en v5 → ~2 h 40) ; 1000 Lambdas concurrentes/région par défaut (souvent moins sur un compte neuf → `npx remotion lambda quotas increase`) ; **pas d'AV1** sur Lambda.
- API : `renderMediaOnLambda({region, functionName, serveUrl, composition, codec, framesPerLambda | concurrency (max 200), privacy: 'public'|'private'|'no-acl', enableCancellation})` puis `getRenderProgress()` ; importer depuis `@remotion/lambda/client` dans les fonctions serverless.
- Avant prod : rate limiting, auth, contrôle des coûts, confidentialité des sorties, nettoyage, reporting d'erreurs.
- Autres cibles : Vercel Sandbox, Cloudflare Containers, Cloud Run, Azure Container Apps, GitHub Actions (ne les proposer que si demandé).
### OpenTimelineIO (`.otio`) pour DaVinci Resolve / Premiere ≥ 25.6
- Uniquement sur demande. `<Video>`, `<Audio>`, `<Img>` → clips natifs ; texte, animations, effets, transitions, Lottie, 3D → **fallbacks rendus** (ProRes 4444 transparent par-dessus, ou intervalle opaque qui remplace la vidéo dessous, ou stem WAV). Temps en `RationalTime {value: frames, rate: fps}` ; `source_range.start_time = trimBefore`. Ne jamais laisser actifs à la fois un fallback et ce qu'il remplace.

## Patterns / Code
```bash
# Master H.264 haute qualité
npx remotion render Explainer out/explainer.mp4 --crf=16 --props=./props.json
# Overlay alpha pour Premiere/Resolve
npx remotion render LowerThird out/lt.mov --image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444
# GIF léger
npx remotion render Logo out/logo.gif --codec=gif --every-nth-frame=2
```

## Pièges à éviter
- **Contradiction dans la skill** : `transparent-videos.md` utilise `--codec=vp9` en CLI mais `defaultCodec: "vp8"` dans l'exemple `calculateMetadata`. Les deux supportent l'alpha ; choisir VP9 (plus petit) par cohérence.
- WebM transparent sur Lambda : jointures visibles dans l'alpha entre morceaux → augmenter `framesPerLambda` ou rendre en une passe.
- `--props` partiel avec objets imbriqués → l'objet par défaut est entièrement remplacé.
- Remotion 5 : flags inconnus = erreur (exit 1) au lieu d'avertissement ; props invalides (Zod) = échec du rendu ; `bt709` devient l'espace couleur par défaut ; `veryfast` preset x264 par défaut sur Lambda.

## Liens
[[Remotion]] · [[FFmpeg]] · [[Remotion - SaaS et Player]] · [[Remotion - Licence]] · [[Remotion - 3D (Three.js et R3F)]] · [[After Effects]]

## 💎 À retenir
- `npx remotion render <id> out.mp4` (H.264 CRF 18 par défaut) ; alpha = ProRes 4444 `yuva444p10le` ou VP9 `yuva420p`.
- Lambda : jusqu'à 200 chunks parallèles, 15 min max, redéployer fonction (upgrade) et site (code).
- Entreprises : `--license-key` à chaque rendu, `--is-production=false` pour les tests.
