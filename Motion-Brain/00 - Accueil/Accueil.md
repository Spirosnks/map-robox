---
type: moc
tags: [accueil, moc]
---
# 🧠 Motion-Brain — Accueil

> Le cerveau motion design : 26 dépôts et skills analysés, réécrits et reliés. Commence ici, choisis ton outil, puis suis un workflow.

## 🎯 Quel outil pour quel projet ?

| Projet | Outil recommandé | Alternative | Workflow de départ |
|---|---|---|---|
| Vidéo explainer / promo / réseaux sociaux en code | [[Remotion]] | [[Moteur HTML seek(t) (Playwright + FFmpeg)]] | [[Remotion - Explainer 30s de A à Z]], [[Explainer - Du brief au MP4]] |
| Sous-titres animés mot à mot (TikTok/Reels) | [[WhisperX]] + [[Remotion]] | — | [[Remotion - Sous-titres animés TikTok]], [[Sous-titres mot à mot (pipeline WhisperX)]] |
| Animation calée sur la musique | [[librosa]] + [[Remotion]] | [[After Effects]] (audio → keyframes) | [[Pipeline - Audio vers vidéo synchronisée]] |
| Motion design classique, compositing, pub TV | [[After Effects]] | [[Blender]] | [[Général - Brief à rendu motion design]] |
| Animation vectorielle pour app / site | [[Lottie]] (export depuis AE) | [[Motion (Framer Motion)]] | [[Pipeline - After Effects vers Lottie]] |
| Landing page animée au scroll | [[GSAP]] (ScrollTrigger) + [[Lenis]] | [[CSS Animations et View Transitions]] | [[Web - Landing page animée au scroll]], [[Hallmark - Landing page avec motion maîtrisé]] |
| Micro-interactions d'interface (React) | [[Motion (Framer Motion)]] | CSS | [[UI - Ajouter une animation d'interface pas à pas]] |
| Démo produit avec curseur | Stageshow (kit React) | [[Remotion]] | [[Stageshow - Démo produit animée avec curseur]] |
| 3D temps réel / produit 3D | [[Three.js]] / [[React Three Fiber]] | [[Blender]] | [[3D - Scène produit 3D animée pour vidéo]], [[3D - Three.js dans Remotion]] |
| Turntable / plans caméra 3D | [[Blender]] | [[Scenario (IA générative)]] | [[Blender - Turntable produit avec le camera path planner]] |
| Vidéo maths / pédagogique | [[Manim]] | [[Remotion]] | [[Pipeline - Explainer mathématique avec Manim]] |
| Export final (ProRes alpha, 9:16, GIF, loudness) | [[FFmpeg]] | — | [[Pipeline - Export final multi-formats avec FFmpeg]] |

Comparatif web détaillé : [[GSAP vs Motion vs CSS]].

## 💎 Les règles d'or (consensus des sources)

1. **Chaque frame = fonction pure du temps** (`frame → image`). Pas de `Math.random()` non seedé, pas de delta temps réel : sinon le rendu n'est pas reproductible. → [[Général - Rendu déterministe image par image]]
2. **Deux régimes de timing** : interface = 150–300 ms (max ~500 ms), sorties plus courtes que les entrées ; vidéo = entrées 0,7–1,25 s et texte lisible ≥ 1 s + 0,25 s par mot au-delà de 3. → [[Timing et durées]]
3. **Easing d'entrée de référence** : `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). Pas de `ease-in` sur une entrée d'UI. Springs sans rebond pour l'UI sérieuse. → [[Easing]]
4. **Chaque animation a une raison** (changement d'état, relation, feedback, histoire). Souvent la meilleure animation, c'est pas d'animation. → [[Emil - Philosophie design engineering]]
5. **Un seul élément « héros » par écran**, hiérarchie claire, chorégraphie en stagger. → [[Composition et hiérarchie]], [[Chorégraphie et stagger]]
6. **Le son fait 50 % du motion** : whoosh 2 frames avant le mouvement, riser qui finit sur le hit, mix à −14/−16 LUFS. → [[SFX - Placement des bruitages sur une animation]], [[Rythme et sync audio]]
7. **Respecter `prefers-reduced-motion`** et ne jamais dépasser 3 flashs/s. → [[Accessibilité du mouvement]]
8. **Revue sur planches contact** (une vignette par beat) avant de dire « fini », même sur le rendu final. → [[Général - Boucle de revue par planches contact]]
9. **Juice** pour les impacts : shake = trauma², hit-stop 40–150 ms, squash 1.3×0.7. → [[Game feel et juice]]

## 🧩 Composants et 3D prêts à exécuter
[[Skills installées (utilisables)]] : Stageshow (kit UI), Anatomy et Anatomy Reveal (figures isométriques + film produit), Hairline (figures au trait).

## 🎬 Le style voulu (références de l'utilisateur)
[[Synthèse des références]] : 9 vidéos de référence mesurées plan par plan (script, rythme, vitesses, transitions). À lire avant toute vidéo Builblox.

## 🗺️ Cartes du cerveau

### Principes
[[Principes - index]] · [[12 principes de l'animation]] · [[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Transitions]] · [[Typographie animée]] · [[Kinetic typography]] · [[Composition et hiérarchie]] · [[Couleur et contraste]] · [[Storytelling et structure d'une vidéo motion]] · [[Rythme et sync audio]] · [[Game feel et juice]] · [[Accessibilité du mouvement]]

### Outils
- **Vidéo** : [[Remotion]] · [[After Effects]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Manim]] · [[FFmpeg]]
- **Web** : [[Aceternity UI]] · [[21st.dev]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[CSS Animations et View Transitions]] · [[Lenis]] · [[Lottie]]
- **3D** : [[Three.js]] · [[React Three Fiber]] · [[React Three Rapier]] · [[React Postprocessing]] · [[three.quarks]] · [[Blender]] · [[Scenario (IA générative)]]
- **Audio** : [[librosa]] · [[WhisperX]]

### Skills (par source)
| Domaine | Index |
|---|---|
| Remotion (officiel) | [[Remotion - index]] |
| GSAP (officiel) | [[GSAP Skills - Index]] |
| Motion (officiel) | [[Motion AI Kit - Index]] |
| Principes UI motion — LottieFiles | [[LottieFiles Motion Design - index]] |
| UI design engineering — Emil Kowalski | [[Emil Kowalski - Index]] |
| Démos produit — Stageshow | [[Stageshow - Index]] |
| Landing pages — Hallmark | [[Hallmark - Index]] |
| Vidéo motion complète — Mattypark | [[Motion Video Director - index]] |
| Vidéo motion + revue — Claude Motion | [[Claude Motion - index]] |
| Explainers, B-roll, SFX — Barty-Bart | [[Barty-Bart Motion Graphics - Index]] |
| Sites au scroll — Scrolltide | [[Scrolltide AI Studio - Index]] |
| 3D — Three.js | [[Three.js Skills - Index]] |
| Blender + IA — Scenario | [[Index Scenario Blender]] |
| Game feel, shaders, VFX — Gamedev | [[Index Gamedev]] |
| Showcase GSAP — iArt | [[iArt Motion Skills - index]] |
| Pixel art — Pixel Plays | [[Pixel Plays - index]] |
| Figures isométriques au trait, empty states — Hairline | [[Hairline - Index]] |
| Illustration technique isométrique — Anatomy | [[Anatomy - Index]] |
| Film de révélation produit — Anatomy Reveal | [[Anatomy Reveal - Index]] |

### Audio & assets
[[SFX - Placement des bruitages sur une animation]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Licences]] · [[SFX - Musiques libres suggérées]] · [[Sync animation sur la musique (pipeline librosa)]] · [[Sous-titres mot à mot (pipeline WhisperX)]] · [[Banques d'assets libres]] · [[Openverse API]]

### Workflows
- **Vidéo** : [[Remotion - Explainer 30s de A à Z]] · [[Remotion - Sous-titres animés TikTok]] · [[Remotion - Overlay transparent pour monteur]] · [[Explainer - Du brief au MP4]] · [[B-roll - Cutaways motion sur une vidéo face caméra]] · [[Pipeline - Audio vers vidéo synchronisée]] · [[Pipeline - Explainer mathématique avec Manim]] · [[Pipeline - Export final multi-formats avec FFmpeg]] · [[Pipeline - After Effects vers Lottie]]
- **Méthode** : [[Général - Brief à rendu motion design]] · [[Général - Boucle de revue par planches contact]] · [[Général - Rendu déterministe image par image]]
- **Web / UI** : [[Web - Landing page animée au scroll]] · [[Web - Scroll horizontal épinglé]] · [[Web - Révélation de titre avec SplitText]] · [[Web - Micro-interactions UI avec Motion]] · [[Web - Ressort CSS avec linear()]] · [[UI - Ajouter une animation d'interface pas à pas]] · [[UI - Auditer et assainir le motion d'une app]] · [[Hallmark - Landing page avec motion maîtrisé]] · [[Stageshow - Démo produit animée avec curseur]]
- **3D** : [[3D - Three.js dans Remotion]] · [[3D - Scène produit 3D animée pour vidéo]] · [[3D - Physique et particules pour vidéo]] · [[Blender - Turntable produit avec le camera path planner]] · [[Blender - Previs greybox vers plan IA avec Scenario]] · [[Blender - Export glTF animé pour le web]]

### Sources
Une fiche par dépôt dans `06 - Sources/` (lien, licence, qualité /5). Suivi des liens web : [[Liens web à compléter]] (tous récupérés).

## ⚠️ À savoir
- Les passages marqués **(complément)** viennent de connaissances générales, pas des sources : à vérifier si critique.
- Licences : GSAP est gratuit (plugins compris) mais sous licence propriétaire ; Remotion est gratuit jusqu'à 3 personnes ; mattypark est « All rights reserved » (méthode seulement) ; les builds Scrolltide ne sont pas redistribuables.
