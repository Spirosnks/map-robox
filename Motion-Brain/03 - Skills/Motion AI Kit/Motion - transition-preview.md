---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/transition-preview
licence: MIT
tags: [motion, easing, spring, outil, preview]
---
# Motion — `transition-preview` (voir et régler une courbe)
> « Les nombres décrivent mal une sensation » : quand on itère sur le *feel* d'une transition, montrer la courbe (éditeur visuel Motion+) plutôt que la décrire.

## Quand l'utiliser
- Visualiser, comparer ou ajuster un easing, un spring, un timing.

## Règles clés
- Éditeur (Motion+, hôtes rendant les MCP Apps, ex. Cursor ≥ 2.6) : `open-transition-editor({ name, property, transition })` → aperçu live + courbe + sliders ; « Apply » renvoie la transition réglée en message.
  - Ouvrir avec **la transition trouvée dans le code**, pas un défaut.
  - `name` = libellé (« Card hover »), `property` pilote l'aperçu (`"transform"`, `"opacity"`).
  - Au retour : **écrire exactement les valeurs** dans le code (ne pas arrondir, l'utilisateur les a choisies à l'œil).
- Sans éditeur : `generate-css-easing` (voir [[Motion - css-spring]]) ou écrire un `linear()` / `cubic-bezier()` que l'utilisateur teste dans son navigateur.
- Outils image `visualise-spring` / `visualise-cubic-bezier` existent dans l'AI Kit mais pas dans ce plugin.

**Points de contrôle des easings nommés (cubic-bezier)**
| Nom | Points |
|---|---|
| `ease` | `0.25, 0.1, 0.25, 1` |
| `easeIn` | `0.42, 0, 1, 1` |
| `easeOut` | `0, 0, 0.58, 1` |
| `easeInOut` | `0.42, 0, 0.58, 1` |

## Patterns / Code
```css
.btn { transition: transform 200ms cubic-bezier(0, 0, 0.58, 1); } /* = ease-out CSS */
```
(complément) Ces valeurs sont celles des mots-clés CSS. Elles sont assez molles ; pour de l'UI moderne on utilise souvent des ease-out plus marqués, p. ex. `cubic-bezier(0.22, 1, 0.36, 1)` (≈ easeOutQuint) ou `cubic-bezier(0.16, 1, 0.3, 1)` (≈ easeOutExpo). Équivalents GSAP : `power4.out` / `expo.out`.

## Pièges à éviter
- Décrire un ressenti en mots/chiffres au lieu de montrer la courbe.
- Re-dériver ou arrondir les valeurs choisies par l'utilisateur.

## Liens
[[Easing]] · [[Motion - css-spring]] · [[Motion (Framer Motion)]] · [[GSAP - Core (tweens, eases, stagger)]] · [[Timing et durées]]

## 💎 À retenir
Pour régler un feel : **montrer** (éditeur, courbe dans le fichier), puis copier les valeurs telles quelles. Retenir la table des 4 béziers nommés.
