---
type: source
source: iart-ai/motion-skills (+ 19 dépôts de packs)
url: https://github.com/iart-ai/motion-skills
licence: MIT (18 dépôts de packs + hub) ; aucune licence déclarée pour generative-illustration-skills
tags: [source, catalogue, iart, gsap, remotion, verify-loop, freelance]
---
# iart-ai / motion-skills et ses 19 packs

> Écosystème de skills d'iArt (agent d'animation commercial) : un dépôt « vitrine » qui catalogue **19 packs / 56 skills**, chacun dans son propre dépôt. Les 19 dépôts ont été clonés et lus en entier (SKILL.md + références) ; la matière est répartie dans `03 - Skills/iArt Motion Skills/`.

## Fiche
- **Hub** : https://github.com/iart-ai/motion-skills (commit vu : 2026-11-17) : `README.md`, `showcase.html` (reel GSAP), `tools/showcase-to-gif.mjs`, `tools/verify/{seek-shot,contact-sheet,probe-mp4}.sh`.
- **Packs** : `https://github.com/iart-ai/<pack>`, lus en décembre 2026.
- **Copie brute** : `90 - Raw/iart-ai/<pack>/` (fichiers .md + LICENSE) pour les 18 packs sous MIT.

| Dépôt | Skills | Licence |
|---|---|---|
| motion-skills (hub) | 0 (catalogue + outils) | MIT © 2026 iart.ai |
| motion-design-skills | 9 | MIT |
| kinetic-typography-skills | 1 | MIT |
| web-animation-skills | 9 | MIT |
| webgl-animation-skills | 3 | MIT |
| explainer-video-skills | 5 | MIT |
| data-animation-skills | 3 | MIT |
| tiktok-video-skills | 4 | MIT |
| text-message-video-skills | 1 | MIT |
| youtube-video-skills | 2 | MIT |
| ecommerce-video-skills | 3 | MIT |
| ad-video-skills | 3 | MIT |
| map-animation-skills | 1 | MIT |
| manim-skills | 1 | MIT |
| freelance-motion-skills | 5 | MIT |
| javascript-animation-skills | 2 | MIT |
| lower-thirds-skills | 1 | MIT |
| b-roll-skills | 1 | MIT |
| talking-head-skills | 1 | MIT |
| generative-illustration-skills | 1 | **aucune** : pas de fichier LICENSE, README muet → droits réservés par défaut ; non copié, listé dans `90 - Raw/_Exclus (licence).md` |

## Qualité : 3.5/5 (réévaluée après lecture des packs ; le hub seul valait 2.5/5)
- ✅ **Valeurs concrètes** partout : durées en frames, courbes, tailles en pixels, seuils (2,3 mots/s, ±100 ms, +6 dB, 12 fps sur 24).
- ✅ **Discipline de rendu cohérente** : tout est fonction de la frame, stills avant encodage, gabarit × données, validation des lignes.
- ✅ Packs les plus solides : `web-animation` (câblage Lenis + ScrollTrigger, FrozenRouter, paliers reduced-motion), `webgl-animation` (libération GPU), `explainer-video`, `javascript-animation` (storyboard en données, scripts de contrôle), `lower-thirds`, `b-roll`, `freelance-motion` (seule source du vault sur brief, devis, révisions).
- ⚠️ **Chiffres marketing non sourcés** : rétention, « 80 % en muet », seuils de décrochage, fourchettes de prix, coût « 1/5 ».
- ⚠️ **Incohérences internes** : zones sûres 9:16 différentes d'une skill à l'autre (tableau dans [[iArt Motion Skills - index]]), durées de maintien des lower thirds, rythme des bar chart races.
- ⚠️ **Erreurs factuelles** : gratuité GSAP datée de 3.12 au lieu de 3.13 ; `motionOK` non déclaré ; « isométrique » en réalité dimétrique ; quelques fautes dans le code ASCII.
- ⚠️ Plusieurs skills dépendent de services payants (fal, ElevenLabs, OpenRouter) et les README poussent le MCP commercial iArt.
- ⚠️ Skills courtes et récentes (versions 0.1.0 pour la plupart) : moins profondes que les skills officielles GSAP, Remotion ou Motion sur leurs sujets respectifs.

## À quoi ça sert pour nous
- Table pack → skill → note : [[iArt Motion Skills - index]].
- Boucle de vérification : [[iArt - Boucle deliver-and-verify]], [[Général - Boucle de revue par planches contact]].
- Formats sociaux et publicitaires : [[iArt - TikTok - Format court, hook et rétention]], [[iArt - Publicité - Créas en lot et specs plateformes]], [[iArt - E-commerce - Slideshow, démo produit et promo]].
- Habillage et face caméra : [[iArt - Habillage - Lower thirds]], [[iArt - Face caméra - B-roll et talking head]].
- Métier : [[iArt - Freelance - Brief, devis et révisions]], [[iArt - Freelance - Système de motion et specs de livraison]].
- Workflows : [[iArt - Explainer narré du script au MP4]], [[iArt - Vidéos personnalisées en lot]], [[iArt - Auditer le reduced-motion par paliers]], [[iArt - Nettoyer une scène Three.js sans fuite GPU]], [[iArt - Lower third transparent pour OBS et montage]].

## Recoupements avec le reste du vault
- Confirme : [[Lenis]], [[GSAP - ScrollTrigger]], [[Accessibilité du mouvement]], [[Remotion - Captions et sous-titres]], [[Remotion - Audio, SFX et visualisation]], [[Remotion - Overlay transparent pour monteur]], [[Manim]].
- Complète : cartes sans tuiles et Earth Studio ([[Remotion - Cartes (maps)]]), API dotLottie ([[Lottie]]), critère de sursaut audio en dB ([[Audio - ducking, loudness et beat sync]]), avance de ~6 frames du visuel sur le mot ([[Motion B-roll]]).
- Contredit ou nuance : zones sûres 9:16 ([[Motion Video Director - Son, couleur et QA]] est plus strict), b-roll « une seule forme » de [[Motion B-roll]] contre trois traitements libres, démo produit par captures contre fausse UI de [[Stageshow - Démo produit animée avec curseur]].

## 💎 À retenir
Source inégale mais dense : à utiliser pour ses recettes chiffrées, sa discipline de rendu déterministe et sa couche métier freelance ; à recouper avec les skills officielles pour les API, et à ne jamais citer pour ses statistiques.
