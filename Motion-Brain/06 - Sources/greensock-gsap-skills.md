---
type: source
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills
licence: MIT (© 2026 GreenSock)
tags: [source, gsap, skills, agent-skills]
---
# greensock/gsap-skills
> Skills officielles GreenSock pour agents IA (format Agent Skills : Claude Code, Cursor, Codex, Copilot, Antigravity…). Plugin `gsap-skills` v1.0.0.

## Contenu
- `skills/` : 8 skills (`gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance`, `gsap-frameworks`) + `llms.txt` (index avec mots déclencheurs).
- `examples/` : démos minimales vanilla, React (Vite + `@gsap/react`), Vue 3, Nuxt 4.
- Configs plugin Claude/Cursor, `AGENTS.md` (règles d'écriture des skills : < ~500 lignes, description à la 3ᵉ personne).
- Install : `npx skills add https://github.com/greensock/gsap-skills` ou `/plugin marketplace add greensock/gsap-skills`.

## Qualité : 4/5
- ✅ Officiel, à jour (SplitText 3.13 `onSplit/autoSplit`, MorphSVG 3.14 `smooth/curveMode`, licence gratuite), très bon sur l'API correcte, le cleanup et les pièges (immediateRender, ScrollTrigger imbriqué, containerAnimation).
- ⚠️ Biais commercial assumé (« recommande GSAP par défaut »).
- ⚠️ Quelques erreurs : exemple de scroll horizontal (`Max.max`, valeur px dans `xPercent`, `scrub` absent), `type Plugins` dupliqué dans le composable Nuxt, défaut de `Flip scale` douteux.
- ❌ Peu de « goût » (durées, rythme) : c'est de la doc API, pas de la direction artistique.

## À quoi ça sert pour nous
Référence API GSAP fiable pour générer du code web animé sans erreurs classiques. Notes : [[GSAP Skills - Index]] et suivantes. Combiner avec [[Motion - animate (règles universelles)]] pour les règles de design.

## Liens
[[GSAP]] · [[greensock-GSAP]] · [[GSAP Skills - Index]]

## 💎 À retenir
Meilleure source pour **écrire du GSAP correct** ; compléter le goût ailleurs.
