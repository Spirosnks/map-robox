---
type: outil
source: ui.aceternity.com
url: https://ui.aceternity.com/docs/cli
licence: gratuit pour projets perso et commerciaux ; redistribution comme bibliothèque interdite
tags: [motion, ui, composants, react, tailwind, shadcn]
---
# Aceternity UI
> Bibliothèque de composants React animés en copier-coller (Tailwind CSS + Motion), distribuée par le registre shadcn. À utiliser pour des landing pages et des effets visuels (fonds, cartes 3D, textes animés, parallaxe).

## Quand l'utiliser
- Site ou landing page React/Next qui doit avoir des effets soignés sans les coder de zéro.
- Source de styles et d'idées d'effets pour une vidéo (à ré-animer par frame, voir Pièges).
- Pas pour des primitives d'application (formulaires, tables) : c'est le rôle de shadcn/ui.

## Règles clés
- Registre (vérifié le 2026-12-07) : 321 entrées, dont **120 gratuites** (114 composants `ui` + 6 blocs) et 201 Pro (réponse 401 sans compte payant).
- Dépendances les plus fréquentes des composants gratuits : `motion` (65), `@tabler/icons-react` (15), `three` (4).
- Installation par registre nommé (shadcn CLI 3) : `"registries": {"@aceternity": "https://ui.aceternity.com/registry/{name}.json"}` dans `components.json`.

## Patterns / Code
```bash
npx shadcn@latest search @aceternity -q "card"   # testé : renvoie les composants
npx shadcn@latest view @aceternity/3d-card
npx shadcn@latest add @aceternity/3d-card
```
Familles : fonds et effets (aurora, beams, meteors, sparkles, vortex, spotlight…), cartes (3D, wobble, glare, focus, stack…), scroll et parallaxe (macbook scroll, sticky reveal, hero parallax), textes (typewriter, flip words, encrypted, text generate), boutons, loaders, navigation, 3D (globe, pin, marquee).

Catalogue local : `skills-library/aceternity-ui/CATALOGUE.md` ; code des gratuits : `skills-library/_private/aceternity-ui/src/`.

## Pièges à éviter
- **Vidéo** : ces composants s'animent en temps réel avec `motion`. Dans [[Remotion]], reprendre le style mais piloter l'animation par `useCurrentFrame()`, sinon le rendu n'est pas reproductible ([[Général - Rendu déterministe image par image]]).
- Ne pas republier le code des composants dans un dépôt public ou un kit revendu.
- Les blocs Pro ne s'installent pas sans compte All-Access.
- Trop d'effets sur une page : appliquer la règle d'un seul élément héros par écran ([[Composition et hiérarchie]]).

## Liens
[[Motion (Framer Motion)]] · [[GSAP vs Motion vs CSS]] · [[CSS Animations et View Transitions]] · [[Hallmark - Index]] · [[Stageshow - Index]] · [[Accueil]]

## 💎 À retenir
- 120 composants animés gratuits, installables en une commande via `@aceternity/<nom>`.
- Bon pour le web ; pour la vidéo, c'est une source de style, pas du code à coller tel quel.
