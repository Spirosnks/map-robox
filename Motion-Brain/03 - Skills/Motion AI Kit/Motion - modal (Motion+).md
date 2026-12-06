---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/blob/main/plugins/motion/server-skills.json
licence: Motion+ (contenu servi par le MCP, source absente du dépôt)
tags: [motion, modal, dialog, accessibilite, motion-plus]
---
# Motion — `modal` (recette Motion+)
> Skill servie uniquement par le MCP Motion+ (le dépôt n'en contient que la description) : construire une modale/dialog/confirmation/lightbox qui **se comporte** bien, avec animation d'entrée/sortie dans le style de l'app.

## Quand l'utiliser
- Dès qu'une demande transforme quelque chose en modale ou dialog (« make X a modal », « ajoute une confirmation »), même sans parler d'animation.

## Règles clés
Annoncé par la description : **`<dialog>` natif, gestion du focus, blocage du scroll, fermeture (dismiss), animation d'entrée et de sortie** cohérente avec le style de l'app. Le détail est payant et non lisible ici.
(complément, non issu de la source) Check-list générique d'une bonne modale animée :
- `dialog.showModal()` (focus trap + `inert` du reste natifs), `Esc` et clic sur le backdrop ferment, focus rendu au déclencheur.
- Entrée ~200–250 ms : `opacity 0→1` + `scale 0.96→1` (ou `y: 8→0`) ease-out ou spring `bounce 0–0.15` ; sortie plus courte (~150 ms).
- Backdrop : fade seul. Reduced motion : garder le fade, supprimer scale/translation.
- En React, sortie via `AnimatePresence` (voir [[Motion - React (règles)]] et [[Motion - Base UI et Radix]]) ; en CSS pur, `@starting-style` + `transition-behavior: allow-discrete` sur `display`/`overlay`.

## Pièges à éviter
- Animer la modale sans gérer focus/scroll/Esc (le vrai problème est comportemental).

## Liens
[[Motion - add-component]] · [[Motion - Base UI et Radix]] · [[Motion - React (règles)]] · [[Motion AI Kit - Index]]

## 💎 À retenir
Une modale est d'abord un problème d'**accessibilité et de comportement** ; l'animation (court, opacity + léger scale) vient ensuite.
