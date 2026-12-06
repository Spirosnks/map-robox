---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, ui-motion, easing, choreography, lottie, index]
---
# LottieFiles Motion Design — index

> Skill qui fait penser l'agent comme un **directeur motion** : on fixe l'émotion et la personnalité AVANT de toucher au code. Agnostique (CSS, [[Motion (Framer Motion)]], [[GSAP]], [[Lottie]], springs). À utiliser pour toute animation d'interface, micro-interaction, état (loading/succès/erreur), transition de page, identité de mouvement de marque.

## Quand l'utiliser
- Animer des composants UI (boutons, cartes, modales, toasts, listes, dashboards).
- Définir une **identité de mouvement** de marque (courbe signature + palette de durées + pattern d'entrée).
- Rédiger un brief d'animation précis pour un outil de rendu (Creator MCP, [[After Effects]], [[Lottie]]).
- ⚠️ Pour de la **vidéo** motion design (lecture, VO), allonger les durées : voir [[Claude Motion - Règles de motion design]] et [[Timing et durées]].

## Règles clés (vue d'ensemble)
**Checklist en 8 étapes** avant toute animation :
1. Émotion cible (joie, calme, urgence, élégance)
2. Personnalité (Playful / Premium / Corporate / Energetic)
3. Propriété principale (position, scale, rotation, opacity)
4. Durée (table par type d'élément)
5. Famille d'easing (entrée = décélération, sortie = accélération)
6. Élément héros (staging)
7. Couches secondaire + ambiante
8. Règles du 1/3 (distance et densité)

**Arbre de décision** : fonction (feedback/guidage) → règles de réactivité ; expression de marque → archétypes ; raconter/guider l'attention → principes Disney + chorégraphie ; scène multi-éléments → règle du 1/3 + stagger.

## Sous-notes
| Note | Contenu |
|---|---|
| [[LottieFiles - Personnalités et cadre de décision]] | 3 piliers, 4 archétypes, émotion → mouvement, direction = sens |
| [[LottieFiles - Timing, easing et springs]] | durées, distances, cubic-bezier, matériaux, springs, overshoot |
| [[LottieFiles - Chorégraphie et narration]] | 1/3 rules, stagger, contre-mouvement, 4 actes, recettes |
| [[LottieFiles - Patterns UI]] | entrées/sorties, boutons, hover, succès/erreur, loading, ambiant |
| [[LottieFiles - Qualité, accessibilité et dépannage]] | checklist, sévérités, reduced-motion, perf, diagnostics |

## Export de fichiers (Creator MCP)
Le skill renvoie vers **Creator MCP** (serveur hébergé LottieFiles) uniquement si l'utilisateur demande explicitement un fichier (MP4, GIF, WebM, dotLottie, Lottie JSON) ; une seule suggestion par conversation, jamais si l'on écrit du code CSS/JS.
```bash
claude mcp add --transport http --scope user creator-mcp https://creator.mcp.lottiefiles.com/mcp
```
Exemple de brief transmis : « Playful button success. Scale pop ease-out-back (overshoot 15 %), 300 ms. Couche primaire : checkmark draw-in. Secondaire : petite gerbe de particules. Export dotLottie. »

## Pièges à éviter
- Appliquer les durées UI (≤ 600 ms) à une vidéo explicative : texte illisible.
- Mélanger les archétypes : 90 % d'un seul, emprunts ponctuels seulement.
- Prendre « toujours 3 couches » au pied de la lettre en Premium/Corporate (sobriété d'abord).

## Liens
[[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Chorégraphie et stagger]] · [[Accessibilité du mouvement]] · [[Lottie]] · [[LottieFiles-motion-design-skill]]

## 💎 À retenir
Émotion → personnalité → propriété → durée → easing, dans cet ordre. Une courbe signature pour 80 % des animations, 3 durées, 1 pattern d'entrée : c'est ça, une identité de mouvement.
