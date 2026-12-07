---
type: skill
source: iart-ai/tiktok-video-skills
url: https://github.com/iart-ai/tiktok-video-skills
licence: MIT
tags: [tiktok, captions, sous-titres, whisper, remotion, word-level, safe-zone, srt]
---
# iArt — Captions mot à mot (`caption-animation`)

> Pipeline complet de sous-titres animés : transcrire avec horodatage au mot, normaliser, paginer en 1 à 4 mots, animer le mot actif, placer dans la zone sûre de chaque plateforme, exporter en incrusté plus fichier SRT/VTT.

## Quand l'utiliser
Sous-titres « TikTok style », karaoké, mot actif surligné, sur une voix off ou une vidéo face caméra, en [[Remotion]] ou en CSS.

## Règles clés
- **Pipeline** : transcrire → normaliser en `{ text, startMs, endMs }` → paginer → animer → placer → exporter.
- **Transcription** : `@remotion/install-whisper-cpp` avec `tokenLevelTimestamps: true` ; audio **WAV 16 kHz mono**, voix propre ; `medium.en` environ 2× plus rapide que `large`.
- **Timing réel au mot, jamais de répartition uniforme** de la durée de la phrase.
- **Pagination** : `createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds })` : 200-500 ms = mot par mot ; 1000-1500 ms = groupes ; **1200 ms ≈ 2-3 mots**. 1 à 4 mots par page, 2 lignes maximum.
- **Typo** : graisse 800, 56-80 px (minimum 45) sur 1080×1920, capitales, contour noir 4-6 px (`WebkitTextStroke: 5px` + `paint-order: stroke fill`), ombre `0 4px 16px rgba(0,0,0,.55)`, bloc centré à 80 % de largeur.
- **Position** : ligne de base à 62-70 % de la hauteur.
- **Animation** : `spring({ damping: 12, mass: 0.6 })`, échelle 0,6 → 1 ; mot actif `#FFE45E`. En CSS : `pop .26s cubic-bezier(.34,1.56,.64,1)` depuis `translateY(.18em) scale(.7)`.
- **Export** : incrustation pour les réseaux **et** fichier SRT/VTT à côté pour l'accessibilité.

| Plateforme (1080×1920) | Bas | Haut | Côtés |
|---|---|---|---|
| TikTok | 340 px | 120 px | 110 px |
| Instagram Reels | 280 px | 130 px | 60 px |
| YouTube Shorts | 240 px | 100 px | 120 px |
| Facebook Reels | 300 px | 130 px | 80 px |

## Patterns / Code
```tsx
const { pages } = createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 1200 });
// dans une page : mot actif si startMs <= tMs < endMs
const pop = spring({ frame: frame - pageStartFrame, fps, config: { damping: 12, mass: 0.6 } });
<span style={{ transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
  color: active ? "#FFE45E" : "#fff", WebkitTextStroke: "5px #000", paintOrder: "stroke fill" }} />
```

## Pièges à éviter
- Musique ou bruit sous la voix au moment de transcrire : séparer ou transcrire la piste voix seule.
- Sans `paint-order: stroke fill`, le contour mange l'intérieur des lettres.
- Coût : une vidéo de 10 min ≈ 30 à 60 min de rendu local.
- Relire la transcription (noms propres, chiffres) avant de rendre.
- **Recoupement** : mêmes API et même seuil `1200` que [[Remotion - Captions et sous-titres]] et [[Remotion - Sous-titres animés TikTok]]. Le vault recommande [[WhisperX]] pour un alignement au mot plus précis ([[Sous-titres mot à mot (pipeline WhisperX)]]) : whisper.cpp reste l'option « tout dans Remotion ». Marges basses plus faibles que celles du vault : voir la contradiction relevée dans [[iArt - TikTok - Format court, hook et rétention]].

## Liens
[[Remotion - Captions et sous-titres]] · [[Remotion - Sous-titres animés TikTok]] · [[Sous-titres mot à mot (pipeline WhisperX)]] · [[Kinetic typography]] · [[iArt - Typo - Kinetic typography]] · [[iArt - TikTok - Format court, hook et rétention]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Horodatage réel au mot, pages de 1-4 mots (`combineTokensWithinMilliseconds: 1200`), graisse 800 avec contour 5 px en `paint-order: stroke fill`, ligne de base à 62-70 %, marge basse propre à chaque plateforme, et toujours un SRT/VTT en plus de l'incrustation.
