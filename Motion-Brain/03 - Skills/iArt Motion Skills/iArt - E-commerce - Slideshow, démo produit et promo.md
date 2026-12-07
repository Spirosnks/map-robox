---
type: skill
source: iart-ai/ecommerce-video-skills
url: https://github.com/iart-ai/ecommerce-video-skills
licence: MIT
tags: [ecommerce, slideshow, ken-burns, product-demo, cursor, zoom, promo, prix, remotion, batch]
---
# iArt — Slideshow photo, démo produit et promo (`photo-slideshow`, `product-demo-video`, `promo-video`)

> Trois gabarits Remotion pilotés par les données : un dossier de photos devient un montage Ken Burns calé sur la musique ; des captures d'écran deviennent une démo avec curseur synthétique ; une table de prix devient une série de spots de soldes aux chiffres garantis exacts.

## Quand l'utiliser
- Montage souvenirs, récap, mariage, voyage à partir d'un dossier de photos.
- Démo d'app ou de SaaS (15-90 s) dont on n'a que des captures ou des maquettes.
- Spot de 6-15 s : pourcentage de remise, prix barré, code promo, échéance.

## Règles clés
### Slideshow photo
- **Aucune diapositive ne bouge comme la précédente** : direction, zoom avant ou arrière, échelle de départ varient, de façon **déterministe** (graine = index de la photo).

| Réglage | Plage |
|---|---|
| Zoom | `1.0 → 1.12` ou `1.12 → 1.0` (au-delà de ~1,15 : effet crash-zoom) |
| Pan | gauche, droite, haut, bas ou diagonale, tiré par la graine |
| Ease | `easeInOutSine`, continu |
| Ancre | `transform-origin` vers le sujet |

- Échelle de départ **≥ 1,05** pour qu'un pan ne découvre jamais un bord vide ; animer `scale` et `translate`, jamais `width`/`height`.
- **Une seule transition** pour tout le film : fondu enchaîné de **0,4-0,6 s** par défaut, poussée douce pour un voyage.
- Musique : détecter les temps **une fois hors ligne** ([[librosa]], `beat_track` → `beats.json`), les injecter en props, changer de photo **tous les 2 ou 4 temps** (chaque temps est trop frénétique).
- Photos de formats mêlés, par ordre de préférence : **fond flouté** (copie `cover` floutée derrière, photo `contain` nette devant) · remplissage recadré · letterbox. Ne jamais étirer.
- Légendes et dates (nom de fichier, EXIF, JSON associé) en zone basse fixe, fondu ~0,3 s après stabilisation ; carton d'intro 1,5-2 s ; carton de fin 2-3 s.
- Dossier → `build-manifest.mjs` → `photos.json` → durée calculée (intro + Σ diapos + outro − chevauchements).

### Démo produit depuis des captures
- Pourquoi des captures plutôt qu'un enregistrement d'écran : curseur exact, une étape corrigée = un PNG remplacé, zoom net si capturé en **2×** (`deviceScaleFactor: 2`).

| Temps | Durée | Rôle |
|---|---|---|
| Pose sur l'écran | 0,5-1 s | laisser s'orienter |
| Trajet du curseur | 0,4-0,8 s | ease in-out (**smoothstep**), jamais linéaire |
| Onde de clic + changement d'état | 0,2-0,3 s | **sur la même frame** |
| Zoom sur la zone | 1-2 s d'entrée, tenue 2-4 s | 2× idéal, > 3× désoriente |
| Légende | pendant le zoom | un groupe nominal (« Export en un clic ») |

- Bouger la caméra **ou** le curseur, rarement les deux.
- Encadrer chaque capture : chrome de navigateur avec une vraie URL (ou téléphone), ombre douce, fond dégradé de marque.
- Zoom : `scale` avec `transform-origin` au centre de l'élément visé.
- Projecteur : `box-shadow: 0 0 0 9999px rgba(0,0,0,.45)` autour de l'élément.
- Transitions entre écrans, une seule grammaire : poussée (parcours linéaire), cross-zoom (entrée dans un détail), fondu (changement de contexte), match-cut sur un élément partagé.

### Promo prix
| Temps | Rôle | Sur 10 s |
|---|---|---|
| Hook | marque + occasion | 0-1,5 s |
| Remise | le grand chiffre | 1,5-4 s |
| Avant → maintenant | ancien prix barré, nouveau prix décompté | 4-7 s |
| Code + urgence | tenus immobiles | 7-9 s |
| CTA | « J'en profite » + URL | 9-10 s |

- **Le chiffre est le message, il est calculé** : `now` et `% off` dérivent de `was` et de la remise, jamais saisis deux fois. Valider chaque ligne (`now < was`, code présent, image existante).
- **Une offre, un code, un CTA** ; deux offres = deux vidéos.
- Ordre : **barrer d'abord**, faire tomber le nouveau prix ensuite ; simultanés, on croit à un bug.
- Pourcentage pour les prix élevés (« −40 % »), montant fixe pour les petits prix (« −5 € »).
- Urgence **honnête** : échéance réelle, jamais de faux minuteur ; ~2 s de tenue pour la lire.
- Motion : ressorts rapides (`damping ~12`), coupes franches sur les accents, une couleur d'accent pour l'économie.

## Patterns / Code
```tsx
const rnd = (i: number, k: number) => ((Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1 + 1) % 1;   // graine = index
const zoomIn = rnd(i, 0) > 0.5;
const p = interpolate(frame, [0, hold], [0, 1], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
const scale = zoomIn ? 1.05 + 0.07 * p : 1.12 - 0.07 * p;
```
```ts
const now = Math.round(was * (1 - pct / 100) * 100) / 100;   // une seule source : was + pct
const t = (x: number) => x * x * (3 - 2 * x);                // smoothstep du curseur
```
(Le hachage pseudo-aléatoire est un complément ; la skill demande seulement une graine déterministe par index, sans `Math.random()`.)

## Pièges à éviter
- Image non chargée : still blanc ; vérifier intro, milieu, fin avant l'encodage.
- Onde de clic et changement d'écran décalés d'une frame : la causalité se perd.
- Prix tapé à la main dans deux champs : c'est le bug qui coûte de l'argent.
- **Recoupements** : la démo depuis captures poursuit le même but que [[Stageshow - Démo produit animée avec curseur]], qui **reconstruit** une fausse UI en React au lieu d'animer des captures ; captures = plus rapide et fidèle, fausse UI = états intermédiaires réels et texte net à tout zoom. Calage sur les temps : [[Sync animation sur la musique (pipeline librosa)]]. Images dans Remotion : [[Remotion - Images, vidéos et GIF]]. Compteur d'échéance : [[iArt - TikTok - Compte à rebours]].

## Liens
[[Remotion - Images, vidéos et GIF]] · [[Remotion - Transitions et overlays]] · [[Stageshow - Démo produit animée avec curseur]] · [[Stageshow - Texte, apparitions, curseur et drags]] · [[Explainer default (démo produit calme)]] · [[iArt - Publicité - Créas en lot et specs plateformes]] · [[iArt - Vidéos personnalisées en lot]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Slideshow : mouvement différent et déterministe par photo, échelle ≥ 1,05, une seule transition, changement tous les 2-4 temps, fond flouté pour les formats mêlés. Démo : curseur en smoothstep, clic et état sur la même frame, zoom 2× tenu 2-4 s. Promo : prix calculés depuis `was`, barrer puis révéler, une seule offre.
