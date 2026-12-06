---
type: outil
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/blob/main/skills/sound-effects/MUSIC.md
licence: Mixkit Stock Music Free License (pistes non redistribuées)
tags: [audio, musique, mixkit, libre-de-droits, bpm]
---
# SFX - Musiques libres suggérées

> Sélection de pistes Mixkit gratuites classées par énergie pour habiller une vidéo motion, telles que proposées par la skill [[Sound effects (passe son mesurée)]]. Jamais stockées dans un dépôt : téléchargées dans le projet au moment de l'usage.

## Quand l'utiliser
Quand l'utilisateur n'a pas de piste : proposer 2–3 morceaux adaptés et le laisser choisir.

## Règles clés
| Énergie | Mixkit # | Piste | Artiste | Durée | Caractère |
|---|---|---|---|---|---|
| Haute (lancements, hype, cuts rapides) | 130 | Tech House vibes | Alejandro Magaña (A. M.) | 1:42 | house, basse/batterie, **~122 BPM** |
| | 171 | Techno Fights | Alejandro Magaña (A. M.) | 1:49 | house propulsive |
| | 132 | Hazy After Hours | Alejandro Magaña (A. M.) | 2:07 | house détendue |
| | 702 | Pop 09 | Grigoriy Nuzhny | 1:08 | positive, futuriste |
| | 1168 | Coffee or Tea | Michael Ramir C. | 2:05 | électro positive |
| Démo produit / tuto | 834 | It's Love | Michael Ramir C. | 1:37 | corporate enjoué |
| | 732 | Pop Track 06 | Lily J | 1:54 | corporate futuriste |
| | 634 | Your Breath | Eugenio Mininni | 3:56 | corporate positif |
| Calme (explainers, B-roll) | 419 | Pilates and Yoga | Arulo | 1:36 | ambient |
| | 517 | Jungle Voices | Diego Nava | 1:38 | électro relax |
| Teaser / tension | 140 | Cyberpunk City | Alejandro Magaña (A. M.) | 1:40 | mystérieux |
| | 723 | Other World | Lily J | 1:36 | chillout, tension |

- URL de téléchargement : `https://assets.mixkit.co/music/<id>/<id>.mp3` (le numéro dans le lien de preview = le # Mixkit).
- Correspondance avec les explainers : high-energy (128 BPM) → section « Haute » ; default (100–110 BPM, nappe douce) → « Démo produit » ; engaging (110–120 BPM, groove minimal) → « Haute » détendue ou « Calme ». (complément : appariement proposé, pas dans le dépôt)
- Si la piste réelle a un autre tempo que celui prévu par l'anim : mesurer son BPM et recaler la grille (les explainers prévoient ce cas : `decodeAudioData` + grille au tempo mesuré).

## Patterns / Code
```bash
curl -fsSL -o music/track.mp3 https://assets.mixkit.co/music/130/130.mp3   # dans le projet, jamais dans un repo
--music-source '"Tech House vibes" by Alejandro Magaña (A. M.), Mixkit #130' --music-license "Mixkit Stock Music Free License"
```

## Pièges à éviter
- Interdit : CD/DVD, TV/radio, jeux vidéo, remix, piste musique seule, Content ID (voir [[SFX - Licences]]).
- Ne pas committer le MP3 (licence Mixkit = pas de redistribution).
- Vérifier la page de la piste avant usage (étape 0).

## Liens
[[SFX - Licences]] · [[Rythme et sync audio]] · [[Sound effects (passe son mesurée)]] · [[Explainer high-energy (promo hype)]] · [[Explainer default (démo produit calme)]]

## 💎 À retenir
12 pistes Mixkit triées par énergie, dont « Tech House vibes » (#130, ~122 BPM) pour le hype. Gratuites pour YouTube/réseaux/pub en ligne, jamais pour TV/jeu/CD ni Content ID, jamais versionnées.
