---
type: skill
source: iart-ai/motion-skills
url: https://github.com/iart-ai/motion-skills
licence: MIT
tags: [catalogue, iart, verify-loop, gsap, index]
---
# iArt Motion Skills — index

> Hub d'iArt : catalogue de **19 packs / 56 skills** (chacun dans son dépôt), un reel GSAP de démonstration et 3 scripts de vérification. Le savoir-faire réel est dans les dépôts de packs, non clonés ici.

## Quand l'utiliser
- Pour savoir **quel pack installer** selon le besoin.
- Pour réutiliser les scripts `seek-shot` / `contact-sheet` / `probe-mp4` (boucle « deliver-and-verify »).

## Règles clés — les 19 packs
| Pack (`iart-ai/…`) | Public | Skills |
|---|---|---|
| tiktok-video-skills | TikTok / Reels / Shorts | 4 |
| text-message-video-skills | histoires en SMS | 1 |
| youtube-video-skills | podcasteurs, YouTubeurs | 2 |
| ecommerce-video-skills | e-commerce | 3 |
| ad-video-skills | annonceurs | 3 |
| data-animation-skills | analystes, PM | 3 |
| explainer-video-skills | pédagogie | 5 |
| map-animation-skills | cartes éditoriales façon Vox | 1 |
| web-animation-skills | devs front | 9 |
| motion-design-skills | motion designers | 9 |
| kinetic-typography-skills | typo cinétique | 1 |
| freelance-motion-skills | freelances, studios | 5 |
| webgl-animation-skills | 3D / WebGL | 3 |
| manim-skills | maths / pédagogie | 1 |
| generative-illustration-skills | creative coding | 1 |
| javascript-animation-skills | films canvas zéro-asset + musique codée | 2 |
| lower-thirds-skills | lower thirds transparents (WebM alpha, ProRes 4444) pour OBS/Premiere/Resolve | 1 |
| b-roll-skills | B-roll motion pour talking-head, tiré du discours | 1 |
| talking-head-skills | talking-head généré depuis photo + voix | 1 |
Install : `npx skills add iart-ai/<pack>` ou `/plugin marketplace add iart-ai/<pack>`.

**Principe affiché** : chaque skill qui produit un visuel embarque une boucle *deliver-and-verify* (rendre une frame → capturer → vérifier) ; les skills web livrent un HTML autonome avec harnais `?t=N`, les skills vidéo rendent via [[Remotion]] ou [[Manim]].

## Sous-notes
- [[iArt - Boucle deliver-and-verify]] : les 3 scripts et le contrat par « tier ».
- [[iArt - Anatomie du showcase GSAP]] : ce que le reel de 9 s enseigne.

## Pièges à éviter
- Croire que les 56 skills sont dans ce dépôt : non.
- Prendre les chiffres marketing (« 1/5 du coût ») pour acquis.
- Le MCP iArt est un service payant (plans Pro/Ultra/Max).

## Liens
[[GSAP]] · [[Remotion]] · [[Manim]] · [[Général - Boucle de revue par planches contact]] · [[iart-ai-motion-skills]]

## 💎 À retenir
Carte utile des besoins motion (lower thirds alpha, B-roll depuis le discours, cartes Vox…) ; à cloner pack par pack pour en extraire la vraie matière.
