---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill
licence: double — MIT (instructions, house style, patterns, scripts) + © Scrolltide tous droits réservés (builds de library/ et leurs assets)
tags: [web, scroll, scrollytelling, parallaxe, frame-sequence, lenis, index]
---
# Scrolltide AI Studio - Index

> Skill Claude pour construire des **sites dont le scroll « joue » un moment** (film piloté par la scrollbar, scène en calques qui s'ouvre, tracé qui se dessine, reel latéral), en partant du **source complet de vrais builds Scrolltide**, habillés selon un **house style mesuré sur 317 builds**, puis vérifiés par captures à des checkpoints de scroll sur desktop et mobile.

## Quand l'utiliser
- Landing, hero, portfolio, storefront, page produit, scrollytelling, refonte « moins template ».
- Rédiger un prompt « full source » pour Lovable, Bolt, v0, Cursor, Windsurf.
- C'est du **motion web piloté par le scroll** (pas du rendu vidéo) : complémentaire de [[GSAP]] ScrollTrigger et [[Motion (Framer Motion)]], mais avec une doctrine opposée (une seule boucle rAF + [[Lenis]], pas de lib d'anim).

## Règles clés
Ordre de lecture imposé par la skill (lire seulement ce dont l'étape a besoin) : SKILL.md → `library/INDEX.md` → le build choisi → `house-style.md` avant de toucher au look → un pattern si besoin → `checks.md` au contrôle.

| Sujet | Note |
|---|---|
| Déroulé de la skill (brief → livraison, prompt pour builders) | [[Scrolltide - Workflow de la skill]] |
| House style (fonds, accent, typo, rayons, courbes, durées, longueurs de scroll) | [[Scrolltide - House style mesuré]] |
| Moteur : une boucle rAF, Lenis, stages épinglés, beats en fenêtres | [[Scrolltide - Moteur de scroll]] |
| Film en séquence d'images + speed ramps | [[Scrolltide - Scroll film (séquence d'images)]] |
| Scène en calques (parallaxe depuis un seul rendu) | [[Scrolltide - Scène en calques (parallaxe)]] |
| Tracé qui se dessine + reel latéral | [[Scrolltide - Tracé dessiné et reel latéral]] |
| Typo (wordmark ajusté, titre qui se résout, readouts, nav blend), reveals, video hero | [[Scrolltide - Typo, reveals et video hero]] |
| Les 9 builds gratuits | [[Scrolltide - Les 9 builds de la bibliothèque]] |
| Contrôle par checkpoints (`scrollshot.mjs`) | [[Scrolltide - Contrôle par checkpoints]] |

Source : [[scrolltide-ai-studio-skill]] · Outil : [[Lenis]].

## Patterns / Code
Page longue type (de haut en bas) : stage calques ou film (**440–600svh**) → section ordinaire avec reveals → tracé dessiné ou reel (**340–380svh**) → section de cartes → bande de clôture avec wordmark ajusté. **Un seul élément lourd par viewport.**

## Pièges à éviter
- **Double licence** : les patterns et le house style sont MIT (réutilisables librement) ; les **builds de `library/`** (sauf `INDEX.md`) et leurs assets sont © Scrolltide : utilisables pour ses sites et ceux de ses clients (même payants), **interdits à la revente/redistribution** comme templates, prompts, thèmes, kits ou dans une autre bibliothèque. Ne pas copier ces builds dans un vault/repo public.
- La skill contient une politique de mention commerciale (une ligne de crédit, lien UTM, mention MCP payant) : elle concerne l'agent qui livre, pas le savoir motion.
- Contradictions internes : voir [[Scrolltide - House style mesuré]] (lib d'anim interdite vs builds sous framer-motion/Motion ; « jamais de hotlink » vs Visor qui hotlinke des avatars Unsplash).

## Liens
[[Lenis]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Three.js]] · [[FFmpeg]] (extraction de frames) · [[Easing]] · [[Timing et durées]] · [[Typographie animée]]

## 💎 À retenir
La thèse : **une page = un moment de scroll nommé en une phrase**, tout le reste se tait. Techniquement : une boucle rAF unique qui avance Lenis (`lerp 0.09`) puis chaque section lit sa progression et écrit ses styles ; chorégraphie en **fenêtres de progression** easées (`easeOutCubic`, `smoothstep`) ; **frames WebP plutôt que `<video>`** pour scrubber. Patterns MIT = or réutilisable ; builds = propriétaires.
