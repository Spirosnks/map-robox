---
type: skill
source: iart-ai/motion-skills
url: https://github.com/iart-ai/motion-skills
licence: MIT
tags: [catalogue, iart, verify-loop, gsap, remotion, index]
---
# iArt Motion Skills — index

> Hub d'iArt : catalogue de **19 packs / 56 skills** (un dépôt par pack), un reel GSAP de démonstration et 3 scripts de vérification. Les 19 dépôts ont été lus en entier ; chaque skill est couverte par une note de ce dossier.

## Quand l'utiliser
- Trouver la note qui couvre un besoin (table ci-dessous), ou le pack à installer : `npx skills add iart-ai/<pack>` ou `/plugin marketplace add iart-ai/<pack>`.
- Réutiliser la boucle « deliver-and-verify » (`seek-shot`, `contact-sheet`, `probe-mp4`).

## Règles clés — les 19 packs et leurs 56 skills
| Pack (`iart-ai/…`) | Skills | Notes |
|---|---|---|
| motion-skills (hub) | catalogue, showcase, `tools/verify` | [[iArt - Boucle deliver-and-verify]] · [[iArt - Anatomie du showcase GSAP]] |
| motion-design-skills (9) | `animation-principles` | [[iArt - Motion design - Principes, easing et Graph Editor]] |
| | `motion-art-direction`, `shot-composition`, `color-motion` | [[iArt - Motion design - Direction, composition et couleur]] |
| | `logo-animation`, `motion-background`, `beat-sync-editing` | [[iArt - Motion design - Logo, fonds animés et montage au beat]] |
| | `after-effects`, `remotion-video` | [[iArt - Motion design - After Effects et Remotion]] |
| kinetic-typography-skills (1) | `kinetic-typography` | [[iArt - Typo - Kinetic typography]] |
| web-animation-skills (9) | `60fps-animation`, `accessible-animation` | [[iArt - Web - Performance 60 fps et accessibilité]] |
| | `gsap-web` | [[iArt - Web - GSAP, ScrollTrigger et Lenis]] |
| | `micro-interaction`, `page-transition-animation` | [[iArt - Web - Micro-interactions et transitions de page]] |
| | `svg-animation`, `lottie-animation` | [[iArt - Web - SVG et Lottie]] |
| | `glassmorphism`, `ascii-animation` | [[iArt - Web - Glassmorphism et ASCII]] |
| webgl-animation-skills (3) | `threejs-animation` | [[iArt - WebGL - Three.js, R3F et nettoyage GPU]] |
| | `shader-glsl` | [[iArt - WebGL - Shaders GLSL]] |
| | `particle-system` | [[iArt - WebGL - Systèmes de particules]] |
| explainer-video-skills (5) | `explainer-video`, `diagram-animation` | [[iArt - Explainer - Script, storyboard et diagrammes]] |
| | `whiteboard-animation` | [[iArt - Explainer - Whiteboard et tracés]] |
| | `isometric-animation` | [[iArt - Explainer - Isométrique 2.5D]] |
| | `wrapped-video` | [[iArt - Explainer - Wrapped et vidéos personnalisées]] |
| data-animation-skills (3) | `chart-animation` | [[iArt - Data - Charts animés et bar chart race]] |
| | `animated-infographic`, `presentation-video` | [[iArt - Data - Infographie animée et présentation narrée]] |
| tiktok-video-skills (4) | `short-form-video` | [[iArt - TikTok - Format court, hook et rétention]] |
| | `caption-animation` | [[iArt - TikTok - Captions mot à mot]] |
| | `countdown-video` | [[iArt - TikTok - Compte à rebours]] |
| | `lower-thirds` | [[iArt - Habillage - Lower thirds]] |
| lower-thirds-skills (1) | `lower-thirds` (gabarit canvas + rendu alpha) | [[iArt - Habillage - Lower thirds]] |
| b-roll-skills (1) | `talking-head-b-roll` | [[iArt - Face caméra - B-roll et talking head]] |
| talking-head-skills (1) | `talking-head` | [[iArt - Face caméra - B-roll et talking head]] |
| youtube-video-skills (2) | `audiogram`, `youtube-intro-outro` | [[iArt - YouTube - Audiogramme, intro et outro]] |
| text-message-video-skills (1) | `text-message-animation` | [[iArt - Social - Conversation SMS animée]] |
| ad-video-skills (3) | `ad-creative-video` | [[iArt - Publicité - Créas en lot et specs plateformes]] |
| | `launch-video`, `testimonial-video` | [[iArt - Publicité - Launch film et témoignage]] |
| ecommerce-video-skills (3) | `photo-slideshow`, `product-demo-video`, `promo-video` | [[iArt - E-commerce - Slideshow, démo produit et promo]] |
| map-animation-skills (1) | `map-animation` | [[iArt - Carto - Cartes animées style éditorial]] |
| manim-skills (1) | `manim` | [[iArt - Manim - Animation mathématique]] |
| generative-illustration-skills (1) | `generative-illustration` | [[iArt - Illustration générative et canvas zéro-asset]] |
| javascript-animation-skills (2) | `javascript-animation` | [[iArt - Illustration générative et canvas zéro-asset]] |
| | `soundtrack` | [[iArt - Audio - Bande-son synthétisée et sync-check]] |
| freelance-motion-skills (5) | `creative-brief`, `motion-pricing`, `client-revisions` | [[iArt - Freelance - Brief, devis et révisions]] |
| | `brand-motion-guidelines`, `video-delivery-specs` | [[iArt - Freelance - Système de motion et specs de livraison]] |

### Ce que tous les packs ont en commun
- **Tout dérive de la frame ou du temps** : pas de `requestAnimationFrame` à état, de transition CSS, de `Date.now()` ni de `Math.random()` dans ce qui sera rendu en vidéo.
- **Boucle deliver-and-verify** : images fixes au début, au moment de l'action et à la fin, **avec les props réellement livrés**, lues avant l'encodage complet ; pour un lot, un cas représentatif par format d'abord.
- **Gabarit × données** : `theme` verrouillé pour la marque, contenu en props validés, durée dans `calculateMetadata`.
- Web : HTML autonome à harnais `?t=N` ; vidéo : [[Remotion]], [[Manim]], ou page canvas capturée par Playwright + ffmpeg.

### Marge basse en 9:16 (1080×1920) : les valeurs divergent d'une skill à l'autre
| Source | Bas | Haut | Droite |
|---|---|---|---|
| `short-form-video` | 320 px (370 en TikTok Ads) | 120 px | 120 px |
| `caption-animation` | TikTok 340 · Reels 280 · Shorts 240 · FB Reels 300 | 100-130 px | 60-120 px |
| `lower-thirds` (TikTok) | 18 % (~346 px) | | |
| `audiogram`, `launch-video` | 18 % | 12 % | |
| `text-message-animation` | ~360 px | ~270 px (barre d'état + en-tête) | 6 % |
| `ad-creative-video` | Meta 20-35 % (~384-672 px) · TikTok ~484 px | ~14 % · ~130 px | ~140 px |
| `video-delivery-specs` | ~250-400 px | ~250 px | ~120 px (TikTok) |
| Vault : [[Motion Video Director - Son, couleur et QA]] | 420 px | 220 px | 140 px |

Règle pratique (complément) : contenu organique → 340-420 px en bas ; **publicité** avec bouton natif → ~480 px et plus ; dans le doute, composer dans le carré central 1080×1080.

## Workflows
- [[iArt - Auditer le reduced-motion par paliers]]
- [[iArt - Nettoyer une scène Three.js sans fuite GPU]]
- [[iArt - Explainer narré du script au MP4]]
- [[iArt - Vidéos personnalisées en lot]]
- [[iArt - Lower third transparent pour OBS et montage]]

## Pièges à éviter
- Prendre pour mesurés les chiffres de rétention, de conversion ou de prix : aucune skill ne les source.
- Erreurs de fond relevées dans les sources (détail dans chaque note) : GSAP « entièrement gratuit depuis 3.12 » (c'est 3.13) ; `motionOK` lu sans être déclaré dans les patterns d'accessibilité ; « isométrique » obtenu par `rotateX(60deg) rotateZ(45deg)` qui est en réalité dimétrique 2:1 ; suppression du fond Recraft par boîte englobante, démentie par la référence du même dépôt.
- `talking-head` et la génération d'assets ou de musique appellent des services **payants** (fal, ElevenLabs, OpenRouter) : dry-run et plafond avant toute dépense.
- `generative-illustration-skills` n'a **aucune licence déclarée** : résumé seulement, pas de copie brute.
- Le MCP iArt mis en avant dans les README est un service commercial ; les skills fonctionnent sans lui.

## Liens
[[iart-ai-motion-skills]] · [[GSAP]] · [[Remotion]] · [[Manim]] · [[Three.js]] · [[Général - Boucle de revue par planches contact]] · [[Général - Rendu déterministe image par image]] · [[Skills installées (utilisables)]]

## 💎 À retenir
Cinquante-six skills inégales mais concrètes. Les plus utiles au vault : la discipline « tout est fonction de la frame » et les stills avant encodage, les gabarits pilotés par CSV, les formats d'habillage transparent, et la couche métier freelance (brief, devis, révisions, livraison), absente ailleurs.
