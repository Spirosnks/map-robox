---
type: skill
source: iart-ai/youtube-video-skills
url: https://github.com/iart-ai/youtube-video-skills
licence: MIT
tags: [youtube, audiogram, waveform, podcast, intro, outro, end-screen, logo-sting, remotion]
---
# iArt — Audiogramme, intro et outro YouTube (`audiogram`, `youtube-intro-outro`)

> Deux habillages de chaîne : l'audiogramme (un extrait audio rendu visible par une onde, des sous-titres et une pochette) et le couple intro 3-5 s / outro 20 s construit autour des zones cliquables de l'écran de fin YouTube.

## Quand l'utiliser
- Extrait de podcast, voix off ou citation à publier en vidéo (Reels, Shorts, feed).
- Sting de logo, bumper, écran de fin avec bouton d'abonnement et vidéo suivante ; gabarit de chaîne ré-habillable.

## Règles clés
### Audiogramme
- **Chaque barre dépend de la frame, jamais d'un analyseur temps réel** : `AnalyserNode` + `requestAnimationFrame` lit « ce qui joue maintenant », or un moteur de rendu peint les frames hors temps réel → onde désynchronisée ou figée.

| Rendu | Donnée | API | Pour |
|---|---|---|---|
| Barres d'égaliseur | spectre, 0-1 | `visualizeAudio()` | musique, énergie |
| Onde d'oscilloscope | amplitude, −1…1 | `visualizeAudioWaveform()` | voix, podcast, rendu calme |

- `numberOfSamples` = **puissance de deux** : 16 trapu, 32 équilibré, 64+ détaillé. Graves à gauche : pour un égaliseur centré, prendre la première moitié et la **refléter**.
- La voix remplit mal 0-1 : multiplier par **2 à 6** (ex. `v * 4`) puis borner à 1. `smoothing: true` mélange ~3 frames (calme) ; `false` = nerveux.
- Fichier long : `useAudioData()` charge tout en mémoire (correct pour 30-90 s) ; au-delà `useWindowedAudioData(src, fps, 10)` (requêtes HTTP par plage). Mieux : **couper l'extrait à ≤ 90 s**.
- **Cinq calques en zones fixes** : fond · pochette + titre (haut) · onde (bande centrale, héros) · sous-titres · barre de progression (`frame / durationInFrames`).
- Sous-titres obligatoires (la skill avance « 80 % en muet », non sourcé) ; toujours inclure `<Audio>` pour que l'export porte le son.
- Formats : 1:1 1080×1080 · 9:16 1080×1920 (sous-titres hors des 18 % du bas) · 16:9 1920×1080. Recadrer, ne pas mettre de bandes.
- Durée : `Math.round(audioData.durationInSeconds * fps)` ou `getAudioDurationInSeconds()` dans `calculateMetadata`.

### Intro et outro
- **Intro 3-5 s, logo lisible 1-2 s**, identique à chaque vidéo. Au-delà de 5 s la skill annonce une chute de rétention « mesurable » (non chiffrée).
- Sting en trois temps (~3,5 s) : élan 0-0,8 s · **impact ~0,8 s** (logo à pleine taille + flash blanc) · retombée 0,8-1,2 s · tenue 1,2-3,5 s. Le logo arrive **sur la même frame** que le transitoire le plus fort du son : `IMPACT = Math.round(0.8 * fps)` ; dépassement `spring` 1,18 → 1 ; flash décroissant sur 6 frames.
- Trouver l'impact : ouvrir le son dans une vue d'onde, lire le temps du plus grand transitoire (ex. 0,78 s), caler `IMPACT` dessus, ou rogner l'audio pour l'amener à 0,8 s.
- **Outro ≥ 20 s de mise en page tenue et calme, vidéo ≥ 25 s au total** : YouTube n'affiche les éléments d'écran de fin que dans les **5 à 20 dernières secondes**, 4 éléments maximum en 16:9.
- Zones (1920×1080) : marque dans le **tiers gauche** ; les deux tiers droits restent calmes pour les éléments.

| Élément | Taille native |
|---|---|
| Carte vidéo ou playlist | 615×345 |
| Cercle d'abonnement | 294×294 |
| Carte lien | 294×294 |

- Disposition annoncée comme la plus efficace : **une carte vidéo + l'abonnement**, rien d'autre. Dessiner des repères en pointillés en prévisualisation, les retirer au rendu final (prop de bascule).
- Shorts : pas d'éléments natifs ; carton de fin de 2-3 s avec bouton dessiné et CTA oral.
- Gabarit : un seul prop `brand` (`name`, `logo`, `sting`, `bg`, `fg`, `accent`), boucle de rendu sur `brands/*.json`.

## Patterns / Code
```tsx
const audioData = useAudioData(staticFile("episode.mp3"));
if (!audioData) return null;
const bars = visualizeAudio({ fps, frame, audioData, numberOfSamples: 32, smoothing: true });
const mirrored = [...bars.slice(0, 16).reverse(), ...bars.slice(0, 16)];   // graves au centre
const h = (v: number) => Math.min(1, v * 4) * MAX_H;
```

## Pièges à éviter
- Mettre son propre logo là où YouTube posera le bouton d'abonnement.
- Outro de 20 s sur un Short : elle mange toute la vidéo.
- Vérifier amplitude et sous-titre sur trois frames (`remotion still`) avant l'encodage complet.
- **Recoupement** : `visualizeAudio`, `useWindowedAudioData` et la règle « puissance de deux » concordent avec [[Remotion - Audio, SFX et visualisation]]. Le calage du logo sur le transitoire rejoint [[iArt - Motion design - Logo, fonds animés et montage au beat]] et [[Rythme et sync audio]] ; pour détecter l'impact par code plutôt qu'à l'œil, voir [[Sync animation sur la musique (pipeline librosa)]] (complément).

## Liens
[[Remotion - Audio, SFX et visualisation]] · [[Remotion - Captions et sous-titres]] · [[iArt - TikTok - Captions mot à mot]] · [[iArt - Motion design - Logo, fonds animés et montage au beat]] · [[Pipeline - Audio vers vidéo synchronisée]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Audiogramme : barres fonction de la frame (`visualizeAudio`, puissance de deux, gain ×4 borné), extrait ≤ 90 s, cinq calques fixes. YouTube : intro ≤ 5 s avec impact du logo sur le transitoire, outro de 20 s dont les deux tiers droits restent vides pour les éléments 615×345 et 294×294.
