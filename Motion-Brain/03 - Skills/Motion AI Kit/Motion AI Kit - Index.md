---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit
licence: MIT (paquet motion-ai ; pas de LICENSE à la racine du dépôt)
tags: [motion, framer-motion, web, index, skills, mcp]
---
# Motion AI Kit — Index
> Les 9 skills de l'AI Kit officiel de Motion (ex-Framer Motion), écrites par l'auteur de Motion : règles d'animation (goût + technique), choix CSS/Motion, springs CSS, audits de perf, recherche de docs/exemples. Servies par un serveur MCP (`mcp.motion.dev`).

## Quand l'utiliser
- Animation d'UI web (React, Vue, vanilla, Base UI, Radix) avec Motion **ou** CSS.
- Pour choisir entre Motion, GSAP et CSS : [[GSAP vs Motion vs CSS]].

## Les 9 skills
| Skill | Note | Gratuit ? |
|---|---|---|
| `motion` (point d'entrée `/motion`) | [[Motion - motion (point d'entrée)]] | oui |
| `animate` (règles + 5 fichiers plateforme) | [[Motion - animate (règles universelles)]] · [[Motion - CSS ou Motion]] · [[Motion - React (règles)]] · [[Motion - Vue et Vanilla JS]] · [[Motion - Base UI et Radix]] | oui |
| `css-spring` | [[Motion - css-spring]] | outil `generate-css-easing` listé Motion+ dans la skill `docs` (voir contradiction) |
| `transition-preview` | [[Motion - transition-preview]] | éditeur = Motion+ ; table bezier gratuite |
| `performance-audit` (+ agent `motion-reviewer`) | [[Motion - performance-audit (MotionScore)]] | Motion+ |
| `add-component` | [[Motion - add-component]] | panneau gratuit, sources Motion+ |
| `docs` (Codex) | [[Motion - docs (Codex)]] | recherche gratuite, `search-motion-source` Motion+ |
| `upgrade` | [[Motion - upgrade]] | oui |
| `modal` (serveur seulement) | [[Motion - modal (Motion+)]] | Motion+ |

## Règles clés (synthèse)
- **Ne jamais importer `framer-motion`** : paquets `motion` (vanilla), `motion/react`, `motion-v` (Vue).
- UI : **150–300 ms** petits éléments, **jusqu'à ~500 ms** grandes surfaces.
- Springs pour le mouvement physique interruptible ; `bounce: 0.2, visualDuration: 0.4` comme base.
- Pas d'overshoot sur une UI « sérieuse » (trading) ; courbes plus douces et longues pour un site émotionnel (mariage).
- Chaque animation doit montrer un **changement d'état, une relation ou un feedback** — jamais de déco gratuite.
- `MotionConfig reducedMotion="user"` à la racine.

## Pièges à éviter
- Une partie de la valeur (audits MotionScore, sources de 450+ exemples, éditeur de transitions, modal) est **payante (Motion+)** ; les skills le disent honnêtement et interdisent d'inventer un score ou de reconstituer une source non accessible.
- Les skills sont des **routeurs vers le MCP** : sans serveur MCP connecté, il reste surtout `animate` (qui est la vraie mine de règles).

## Liens
[[Motion (Framer Motion)]] · [[GSAP vs Motion vs CSS]] · [[motiondivision-ai-kit]] · [[GSAP Skills - Index]] · [[Easing]] · [[Timing et durées]] · [[Web - Micro-interactions UI avec Motion]]

## 💎 À retenir
L'essentiel gratuit et durable est la skill **animate** (+ son tableau CSS-ou-Motion) : des règles courtes, opinionnées et justes. Le reste est de l'outillage MCP, utile surtout avec Motion+.
