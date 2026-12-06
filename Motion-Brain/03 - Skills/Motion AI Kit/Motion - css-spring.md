---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/css-spring
licence: MIT
tags: [motion, css, spring, easing, linear]
---
# Motion — `css-spring` (springs et rebonds en CSS via `linear()`)
> Générer un ressort ou un rebond utilisable en CSS pur : Motion échantillonne la courbe physique en une fonction `linear()`.

## Quand l'utiliser
- On veut un feel « spring » sans JS (CSS transitions, sites statiques, design systems).
- **Pas** dans Motion : y utiliser un vrai spring `{ type: "spring", visualDuration: 0.4, bounce: 0.2 }`, interruptible et qui conserve la vélocité (un `linear()` ne le peut pas).

## Règles clés
Outil MCP : `generate-css-easing({ kind, duration, bounce })`
| Param | Valeurs | Défaut |
|---|---|---|
| `kind` | `"spring"` (ressort qui se pose) · `"bounce"` (balle sur sol dur) | `"spring"` |
| `duration` (s) | durée **perçue** | `0.4` (spring) / `1` (bounce) |
| `bounce` | 0 (ferme) → 1 (max de wobble) ; **ignoré si `kind: "bounce"`** | `0.2` |
- Le résultat est la moitié `<durée> <easing>` d'une transition : `transition: transform <résultat>;`.
- Pour un spring, la durée renvoyée est **plus longue** que demandée (elle inclut le « settle ») → caler les animations sœurs sur la durée **demandée**.
- Repères : vif ≈ **0.2 s** ; normal **0.3–0.4 s** ; lourd ≈ **1 s**. Un bounce se lit mieux long : **1 s ≈ gravité normale**, plus court = plus lourd, plus long = plus léger/lunaire.
- Exemples : modale rebondissante → `{ kind: "spring", duration: 0.35, bounce: 0.4 }` ; chute au sol → `{ kind: "bounce", duration: 1 }`.

## Patterns / Code
```css
/* generate-css-easing({ kind: "spring", duration: 0.2, bounce: 0.3 }) */
.card {
  transition:
    opacity 0.2s linear,
    transform 0.35s linear(0, 0.28, 0.78, 1.04, ...); /* tronqué dans la source */
}
```
(complément) Sans le MCP, on peut générer ces `linear()` avec l'utilitaire `spring()` de Motion côté build, ou des générateurs en ligne ; `linear()` est supporté par tous les navigateurs evergreen depuis fin 2023.

## Pièges à éviter
- Confondre `kind: "bounce"` (gravité) et le paramètre `bounce` (élasticité).
- Synchroniser l'opacité sur la durée longue renvoyée → fade qui traîne.
- **Contradiction dans les sources** : le README présente la génération de springs comme accessible avec `/motion` sans Motion+, alors que la skill `docs` liste `generate-css-easing` parmi les outils Motion+. À vérifier selon le serveur connecté.

## Liens
[[Motion - transition-preview]] · [[Motion - CSS ou Motion]] · [[Easing]] · [[Timing et durées]] · [[Web - Ressort CSS avec linear()]]

## 💎 À retenir
Spring CSS = `linear()` échantillonné ; demander la **durée perçue**, caler les sœurs dessus, `bounce 0.2` par défaut, `0.4` pour du ludique, **0** pour du sérieux.
