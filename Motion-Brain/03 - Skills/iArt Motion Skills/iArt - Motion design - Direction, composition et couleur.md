---
type: skill
source: iart-ai/motion-design-skills
url: https://github.com/iart-ai/motion-design-skills
licence: MIT
tags: [motion, direction-artistique, composition, safe-area, parallaxe, couleur, oklch, color-management, after-effects]
---
# iArt — Direction, composition et couleur (`motion-art-direction`, `shot-composition`, `color-motion`)

> Trois skills de jugement du pack motion-design : fixer une **langue de mouvement** avant d'animer, composer le cadre et la caméra, puis choisir/animer la couleur et éviter les rendus délavés. Ce sont les skills « amont » que les autres skills iArt référencent (« utilise la personnalité Premium »).

## Quand l'utiliser
- Début de tout projet (explainer, film de lancement, démo UI, data story, loop) quand le look n'est pas décidé.
- Mouvement « chargé / incohérent » dont la cause est une décision, pas l'exécution.
- Adapter une compo 16:9 → 9:16 → 1:1 ; planifier un mouvement de caméra.
- Palette, dégradés, transitions de couleur ; rendu AE délavé ou différent selon le lecteur.

## Règles clés
### 1. Direction : la « motion-language spec »
Une seule valeur par ligne, réutilisée partout :
| Propriété | Exemple (premium tech, calme-net) |
|---|---|
| Famille d'easing (~90 % des mouvements) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Unité de temps de base | 0,4 s (entrées 0,4, gros mouvements 0,8, micro 0,2) |
| Famille de transitions | match-cut + fondu seulement |
| Rythme de stagger | 60 ms, haut → bas |
| Intensité | déplacement ≤ 24 px, scale 0,96 → 1, overshoot ≤ 2 % |
| Discipline de tenue | ≥ 0,3 s d'immobilité après chaque temps fort |
**Deux easings maximum** (un in pour les sorties, un out pour les entrées).

**Matrice ton × énergie** : calme-doux (luxe, bien-être : eases longs, tenues généreuses) · calme-net (fintech, premium tech) · cinétique-doux (ludique, enfants : overshoot, ressorts) · cinétique-net (sport, hype : coupes rapides, snaps). Choisir une case et s'y tenir.

**Personnalités nommées** (à réutiliser entre skills) :
| Personnalité | Durée | Easing | Overshoot |
|---|---|---|---|
| Playful | 150-300 ms | `cubic-bezier(0.34,1.56,0.64,1)` | 10-20 % |
| Premium | 350-600 ms | `cubic-bezier(0.4,0,0.2,1)` | 0 % |
| Corporate | 200-400 ms | `cubic-bezier(0.2,0,0,1)` | 0-3 % |
| Energetic | 100-250 ms | ease-out-expo | 15-30 % |
Défaut : Corporate pour UI/produit, Playful pour illustration/lifestyle.

**Hiérarchie Hero / Support / Texture** : un seul héros par plan (mouvement le plus ample, le plus lent, sur le temps fort) ; le support s'efface ; la texture reste subliminale. **Retenue** : pas d'overshoot sur du contenu financier/sérieux, pas de texte qui boucle pendant qu'on le lit, **un seul « wow » par pièce**. Check final : même easing, durées multiples de l'unité, une seule famille de transitions, un seul héros par frame.

### 2. Composition et caméra
- Grille 12 colonnes ; 1920 px : marge 80-120, gouttière 24-32 (ex. marge 100, gouttière 24 → colonne 121,3 px). Baseline 8 px.
- Point focal sur un point fort des tiers (33/67 %) ; hiérarchie **taille > contraste > couleur > position** ; espace négatif = élément actif.
- Profondeur = les 3 couches : fond (Ambient) parallaxe **0,1-0,3×**, plan moyen (Secondary) **0,5-0,7×**, premier plan (Primary) **1,0-1,5×** (défaut 0,2 / 0,6 / 1,2).
- **Un plan, une intention** : push/pull, pan, follow *ou* parallaxe ; 800-2000 ms, `cubic-bezier(0.65,0,0.35,1)`. Jamais push + pan + rotation.
- Sens : nouveau contenu entre par la droite / le bas ; retour = sens inverse ; entrer/sortir par le bord le plus proche.
- **Safe areas** : 16:9 ~5 % (broadcast historique 10 %) · 9:16 haut 12-14 %, bas 18-20 %, côtés 6 % · 1:1 6-8 % · 4:5 6 % côtés, 8 % haut/bas. En vertical, **ré-empiler, ne pas recadrer**.

### 3. Couleur
- Palette **1 primaire + 1 accent + 2-3 neutres** ; neutres légèrement teintés vers la teinte primaire. Sur fond sombre, accent à **forte luminance, chroma modérée** (pas saturé à fond).
- Raisonner en OKLCH (L 0-1, C 0-~0,37, H 0-360) : garder L et C, tourner H = teintes de poids égal.
- **Interpoler en OKLCH/Lab, jamais en sRGB brut** (bleu → jaune passe par le gris). `linear-gradient(in oklch, …)`, `longer hue` pour contrôler le chemin.
- Dégradés premium : radiales empilées + grain 3-5 % (`feTurbulence`) contre le banding, dérive **8-20 s** `ease-in-out alternate`.
- Transitions : états 150-300 ms, bascule de thème 400-800 ms ; une custom property ne s'interpole que si elle est déclarée via `@property`.
- Étalonnage dans l'ordre : exposition/balance → contraste → saturation/midtones → split-tone (teal ombres / orange hautes lumières, subtil) → unification (LUT, vignette).

### 4. Color management (rendu AE délavé)
- Projet AE : Working Space **Rec.709 Gamma 2.4** (vidéo SDR) ou sRGB (UI/stills), **16 bpc** pour les dégradés.
- **Taguer** l'export (Output Module > Color Management) ; un fichier non tagué est interprété au hasard par chaque lecteur.
- **Bug gamma QuickTime** (~1,96) : ne jamais valider dans QuickTime ; référence = Chrome, Premiere ou Resolve.
- Test : patch gris 50 % (RGB 128) ; s'il ressort à 150+, décalage gamma. Vérifier `color_primaries/color_transfer/color_space = bt709` avec `ffprobe`.

## Patterns / Code
```css
@property --c { syntax: "<color>"; initial-value: #2b6cff; inherits: false; }
.btn { background: var(--c); transition: --c 200ms cubic-bezier(0.16,1,0.3,1); }
.btn:hover { --c: #ffb02e; }
.mesh { background: linear-gradient(in oklch, #2b6cff, #ffb02e); }
```
Palette exemple : primaire `oklch(0.62 0.19 264)`, accent `oklch(0.78 0.17 50)`, neutres `oklch(0.97 0.005 264)` / `0.55 0.01` / `0.18 0.015`.

## Pièges à éviter
- Mélanger plusieurs cases de la matrice = cause n°1 de motion « incohérent ».
- Compo centrée où tout glisse à 1,0× → « le template a bougé ». 9:16 obtenu en rognant le 16:9.
- Dégradés animés rapides → économiseur d'écran.
- **Contradiction** : la personnalité Premium utilise `0.4,0,0.2,1` alors que la spec d'exemple et [[iArt - Motion design - Principes, easing et Graph Editor]] utilisent des ease-out expo/quint. Recoupe les personnalités de [[LottieFiles - Personnalités et cadre de décision]] (mêmes 4 familles, valeurs voisines).
- Les safe areas 9:16 (bas 18-20 %) sont cohérentes avec [[Composition et hiérarchie]] ; plus strictes que d'autres sources « 10 % ».

## Liens
[[Composition et hiérarchie]] · [[Couleur et contraste]] · [[Transitions]] · [[Storytelling et structure d'une vidéo motion]] · [[After Effects]] · [[FFmpeg]] · [[Stageshow - Cadrage et composition]] · [[iArt - Freelance - Système de motion et specs de livraison]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Écrire la spec (1 easing, 1 unité de temps, 1 famille de transitions, 1 stagger, 1 budget d'intensité) avant d'animer ; un héros par plan, un mouvement de caméra par plan, parallaxe 0,2/0,6/1,2 ; couleurs interpolées en OKLCH ; exports tagués Rec.709 et validés hors QuickTime.
