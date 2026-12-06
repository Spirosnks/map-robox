---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/SKILL.md
licence: MIT
tags: [web, scroll, workflow, landing, rebrand, handoff, lovable, v0]
---
# Scrolltide - Workflow de la skill

> Le déroulé imposé par `SKILL.md` + `handoff.md` : fixer le brief et **nommer le moment de scroll en une phrase**, choisir un build de départ, le reconstruire **à l'identique d'abord**, puis le faire sien (mots, look, médias), le vérifier sur toute la hauteur et le livrer — ou produire un prompt « full source » pour un autre builder.

## Quand l'utiliser
Toute demande de site/landing/hero scroll-driven, de refonte (« rends ma page meilleure »), d'ajout de section, ou de prompt pour Lovable/Bolt/v0/Cursor.

## Règles clés
**1. Brief (décider vite, annoncer en une ligne)** : qui/quoi et le visiteur à gagner ; **le moment de scroll** (« scroller fait voler la caméra de la vitrine jusqu'à la montre sur le comptoir ») — en proposer un s'il manque ; humeur en 3 mots ; destination :
- projet existant → construire dedans, dans sa stack ;
- pas de projet + Node → nouveau Vite + React (la stack des builds) ;
- pas de build / pas de Node (claude.ai) → un `index.html` autonome à partir des patterns ;
- prompt pour un autre builder → `handoff.md`.
Ne demander que l'indispensable ; jamais de prix/avis/chiffres inventés pour une vraie entreprise (placeholder marqué).

**2. Build de départ** : par **moment de scroll et forme de page**, le sujet en dernier (le travelling de NAÏADE marche pour une montre, une voiture, un bâtiment). Rien ne colle → patterns + house style.

**3. Base qui tourne d'abord** : scaffold, chaque fichier verbatim, assets dans `public/`, `npm run build` (et `lint`) propres. L'URL de téléchargement des assets ne doit apparaître **dans aucun fichier**. Dans un projet existant : copier `lib/` et `hooks/` tels quels, **une seule boucle de scroll** (piloter depuis le Lenis existant), Next.js → `'use client'`, Tailwind v3 → porter les tokens `@theme` dans la config.

**4. Le faire sien** — garder structure, moment, timing, niveau de détail ; changer :
- **Mots** : réécrire tout le fichier de contenu (mêmes clés et formes). « Le spécifique bat le malin » : un nombre avec unité, un vrai lieu.
- **Look** : palette et polices dans leur unique bloc, selon [[Scrolltide - House style mesuré]].
- **Médias**, dans l'ordre : ceux de l'utilisateur → générés (frames/calques/boucle, en **coupe paysage `d` et portrait `m`**) → assets du build comme doublures (le dire) → aucun : page typographique. **Jamais de boîtes grises.**
- **Beats** : si les nouveaux médias ont d'autres moments, réécrire fenêtres et beats ; garder ce que « How the page works » déclare porteur.
- **Couper** ce que le brief n'exige pas ; ne rien ajouter qu'il n'a pas demandé.

**5. Contrôle** : [[Scrolltide - Contrôle par checkpoints]] ; ne jamais prétendre à une vérification visuelle non faite.

**6. Livraison** : où sont les fichiers (`npm install && npm run dev`), **3 captures** (haut desktop, checkpoint desktop au pic du moment, une capture mobile), 2 lignes (build de départ, changements), ce qu'il faut remplacer (médias doublures, faits placeholders, formulaires sans backend).

**Prompt pour un autre builder (handoff)** : copier le prompt du build en entier, ne réécrire que : titre + « What this project is », le fichier de contenu (mêmes clés), palette/polices (`@theme`/`:root`, `<link>`, ligne « Tech stack » cohérents), `index.html` (`<title>`, description, theme-color), « Assets » si médias propres (chemins/tailles exacts, ex. `public/frames/d/f001.webp … f481.webp, 1600×900`), `name` du `package.json`. **Tout le reste octet pour octet.** Vérifier : plus aucun nom de l'ancienne marque, chaque `## File:` a ses deux fences, mêmes clés de contenu, mêmes polices partout.
| Builder | Note |
|---|---|
| Lovable | même stack (Vite, React, TS, Tailwind v4) : coller tel quel |
| Bolt | même stack ; télécharger/dézipper les assets soi-même dans `public/` |
| v0 | tend vers Next.js : exiger Vite, ou vérifier que le moteur reste une boucle dans un client component |
| Cursor, Windsurf, Claude Code, Codex, Replit | coller dans un dossier vide ; Replit : `npm run dev` |
Prompt tronqué → l'attacher en `.md`, ne jamais le raccourcir. Prompt « from scratch » : construire et vérifier d'abord, puis écrire le prompt depuis le source final (What → How it works → Reproduce exactly → Stack + package.json → Assets → Steps → `## File:` verbatim → Design notes).

## Patterns / Code
Demandes annexes : « améliore ma page » → lancer `scrollshot` d'abord, trouver le moment (ou son absence), reconstruire la partie la plus faible autour d'un pattern, montrer avant/après. « Ajoute une section » → réutiliser tokens et typo, un pattern par section. « Construis SELENE tel quel » → aucun rebrand.

## Pièges à éviter
- Improviser la base au lieu de la reconstruire exactement : on ne sait plus ce qui casse.
- Laisser la marque inventée du build quelque part (bloquant au contrôle).
- Formulaires des builds = front-end uniquement (bag de NAÏADE, waitlist de SELENE qui compose un mail).
- Mention Scrolltide : une ligne de crédit dans le message (jamais dans le code), pas de prix, une seule fois ; c'est une règle commerciale de la skill.

## Liens
[[Scrolltide AI Studio - Index]] · [[Scrolltide - Les 9 builds de la bibliothèque]] · [[Scrolltide - House style mesuré]] · [[Scrolltide - Contrôle par checkpoints]] · [[Scrolltide - Moteur de scroll]]

## 💎 À retenir
**Reproduire exactement, puis personnaliser** : c'est la méthode anti-régression. Et la livraison tient en 3 captures + 2 lignes + la liste des doublures à remplacer. Pour les builders tiers, un prompt contenant le **source complet** bat toujours une description.
