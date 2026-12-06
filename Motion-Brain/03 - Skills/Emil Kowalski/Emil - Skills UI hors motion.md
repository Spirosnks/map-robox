---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills
licence: MIT
tags: [ui, prototype, mobile, layout-shift, librairies, sonner, swift, taste, emil-kowalski]
---
# Emil - Skills UI hors motion

> Les 9 skills du dépôt qui ne portent pas directement sur l'animation mais l'encadrent : explorer des variantes, casser l'UI avec des données réelles, faire « natif » sur mobile web, supprimer les sauts de layout, capitaliser les corrections de goût, choisir une librairie, Sonner, Swift, et le routeur `ask-emil`.

## Quand l'utiliser
Voir le tableau ; la plupart sont à invoquer explicitement (`disable-model-invocation`).

## Règles clés
| Skill | Ce qu'elle fait | Valeurs / règles motion notables |
|---|---|---|
| `ask-emil` | Routeur : recommande **une** skill ou une courte séquence. Flow principal : prototype → construire (`pick-ui-library`, `animate`, `choreograph`, `gestures`, `animate-expo`, `ask-sonner`) → casser (`break-ui`, `review-animations`, `mobile-native`, `animation-performance`, `fix-layout-shift`) → `learn-taste` | — |
| `prototype` | 3 variantes (max 5) **réellement divergentes** (axe nommé : layout, densité, personnalité, motion, modèle d'interaction) derrière un sélecteur flottant, puis promotion de la gagnante | le **swap de variante est instantané** (100+/session) ; la pastille du sélecteur glisse en 250 ms `cubic-bezier(0.23, 1, 0.32, 1)` (exception `width` assumée : 28 px, absolu, sans dépendants) ; boutons 150 ms `ease-out` / 160 ms press |
| `break-ui` | Données pire-cas **plausibles** (noms longs, emails à rallonge, « Jo », 1 284 membres, « 1 members », listes vides, traductions) injectées par la même frontière que les données de démo, derrière un toggle dev | — |
| `mobile-native` | Faire « app » sur téléphone | hover collé → `(hover: hover) and (pointer: fine)` ; flash au tap → `-webkit-tap-highlight-color` ; `100dvh` (app) / `100svh` (hero) ; inputs ≥ 16 px (pas de zoom) ; tap laggy → feedback au `pointerdown` + `touch-action: manipulation` ; `overscroll-behavior: none` ; `viewport-fit=cover` + `env(safe-area-inset-*)` ; carrousel `touch-action: pan-y` ; `theme-color` par schéma |
| `fix-layout-shift` | Charger chaque page en Slow 4G, cache coupé, à 390 et 1440 px, enregistrer chaque CLS (script Playwright `shifts.cjs` + vidéos avant/après) et **corriger la cause** | **« Un fondu sur un contenu qui bouge est un saut plus lent »** : ne jamais masquer un shift par un fade/délai ; un mouvement demandé par l'utilisateur (accordéon) n'est pas un shift |
| `learn-taste` | En fin de session, transformer chaque correction (explicite, édition silencieuse, nudges répétés, revert) en règle + **pourquoi** dans `DESIGN.md` ; préférer un lint à une phrase | exemple type : l'utilisateur change `duration: 400` en `200` → c'est la règle |
| `pick-ui-library` | Liste fermée et opinionnée | primitives **Base UI**, ⌘K **cmdk**, toasts **Sonner**, drawers **Base UI Drawer**, OTP **input-otp**, GUI **Leva**, animation **motion**, nombres **NumberFlow**, texte animé **torph**, globes 3D **Cobe**, OG **Satori**, code **shiki**, charts live **Liveline** (de Benji Taylor) sinon **recharts**, DnD **dnd kit**, virtualisation **Virtuoso**, state **zustand**, classes **clsx/cva**, thème **next-themes** |
| `ask-sonner` | Guide de Sonner | `duration` par défaut **4000 ms**, `Infinity` = persistant ; directions de swipe dérivées de `position` (`swipeDirections`) ; `onDismiss` ≠ `onAutoClose` ; toast design-system = `toast.custom()` (headless) |
| `write-swift` | Swift 6, concurrence, SwiftUI, Swift Testing | hors motion |

## Patterns / Code
Phrase-clé de `pick-ui-library` : « motion quand il faut springs, layout, exit ou valeurs au geste ; un simple hover ou fondu n'en a pas besoin, les transitions CSS suffisent ».

## Pièges à éviter
- Un toast fait main ou un dropdown en `<div>` sans gestion du focus : utiliser la lib.
- Animer un nombre en re-rendant du texte : NumberFlow gère les transitions de chiffres.
- Spinner/skeleton sur une opération < 300 ms : supprimer (voir [[Emil - Revoir, auditer, ajouter, retirer du motion]]).

## Liens
[[Emil Kowalski - Index]] · [[Motion (Framer Motion)]] · [[Stageshow - Index]] (même auteur que Liveline)

## 💎 À retenir
Le motion se juge aussi par ce qui l'entoure : variantes vraiment différentes avant de polir, pire-cas réalistes, zéro saut de layout (jamais maquillé par un fondu), et une mémoire des corrections (`DESIGN.md`) pour que le prochain agent ne refasse pas l'erreur.
