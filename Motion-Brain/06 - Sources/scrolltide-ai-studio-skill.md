---
type: source
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill
licence: DOUBLE — MIT (SKILL.md, house-style, patterns, checks, handoff, scripts, library/INDEX.md) + © 2026 Scrolltide tous droits réservés (library/*.md sauf INDEX.md, et les assets qu'ils téléchargent)
tags: [source, web, scroll, scrollytelling, lenis, frame-sequence, parallaxe, templates]
---
# scrolltide/ai-studio-skill

> Skill Claude (plugin `ai-studio@scrolltide`, v1.0.0) pour construire des sites dont le scroll joue un moment, à partir du source complet de 9 builds réels de la bibliothèque commerciale Scrolltide, d'un house style mesuré sur 317 builds et de patterns vanilla. Commit analysé : `c8f31ea` (3 déc. 2026).

## Quand l'utiliser
Référence pour le motion **web piloté par le scroll** : films en séquence d'images, parallaxe en calques, tracés SVG, reels horizontaux, reveals, heros vidéo, et QA par captures.

## Règles clés
**Contenu** (`skills/scrolltide-ai-studio/`)
| Fichier | Rôle |
|---|---|
| `SKILL.md` (150 l.) | déroulé brief → build → base → rebrand → contrôle → livraison, + règles de mention commerciale |
| `house-style.md` (148 l.) | valeurs mesurées : fonds, accent, typo, rayons, courbes, durées, longueurs de scroll, accessibilité |
| `patterns/` (8 fichiers) | engine, film, layers, drawn, reel, type, reveals, video-hero — code vanilla |
| `library/` (9 builds + INDEX) | NAÏADE, SELENE, Otis, Visor, Fluxora, Aurora, Monsoon, Glacier, Drop a Line (15–81 Ko de prompt chacun) |
| `checks.md`, `scripts/scrollshot.mjs` (346 l.) | QA par checkpoints desktop/mobile |
| `handoff.md` | prompts full-source pour Lovable, Bolt, v0, Cursor… |
| `tools/` | check.mjs, pack.mjs, library.lock.json (maintenance, synchronisation avec la bibliothèque) |
- Installation : `/plugin marketplace add scrolltide/ai-studio-skill` puis `/plugin install ai-studio@scrolltide`, ou copie du dossier ; zip pour claude.ai. Le MCP Scrolltide (plans payants) donne accès à 370+ builds.
- Stack des builds : Vite 6, React 19, TypeScript, Tailwind v4, Lenis ; WebGL2 brut (Otis, Drop a Line) ; framer-motion/Motion pour certains heros.

**Double licence (important)** : le savoir (house style, patterns, checks) est MIT et peut être réutilisé librement, y compris dans ce vault. Les **builds** sont propriétaires : utilisation pour ses propres sites et ceux de ses clients (même payants, sans limite de nombre) ; **interdit** de les revendre, redistribuer ou sous-licencier comme templates, prompts, thèmes, kits ou dans une autre bibliothèque, modifiés ou non. Conséquence : ce vault n'en garde que des synthèses et chiffres ; la copie dans `90 - Raw/` doit rester privée.

**Qualité : 4/5**
- ➕ Chiffres mesurés et sourcés (317 builds, fréquences des courbes et durées), patterns vanilla corrects et commentés (garde `drive`, chargement grossier→fin, cubique monotone, `pathLength="1"`), accessibilité et reduced-motion systématiques, QA qui vérifie *toute* la hauteur.
- ➖ Orientation marketing (règles de mention, UTM) ; incohérences internes (lib d'anim « jamais » vs builds sous framer-motion ; « jamais de hotlink » vs avatars Unsplash de Visor ; reel « flouté » dans SELENE vs non flouté dans le pattern) ; builds non réutilisables hors usage client.

## Patterns / Code
Notes tirées de ce dépôt :
- [[Scrolltide AI Studio - Index]] · [[Scrolltide - Workflow de la skill]] · [[Scrolltide - House style mesuré]] · [[Scrolltide - Moteur de scroll]] · [[Scrolltide - Scroll film (séquence d'images)]] · [[Scrolltide - Scène en calques (parallaxe)]] · [[Scrolltide - Tracé dessiné et reel latéral]] · [[Scrolltide - Typo, reveals et video hero]] · [[Scrolltide - Les 9 builds de la bibliothèque]] · [[Scrolltide - Contrôle par checkpoints]]
- Outil : [[Lenis]]
- Copie brute : `90 - Raw/scrolltide-ai-studio-skill/`

## Pièges à éviter
- Ne pas publier les builds de `library/` (ni leurs prompts) dans un dépôt public.
- Les URLs d'assets des builds servent à télécharger une fois ; ne jamais les laisser dans le code livré.

## Liens
[[GSAP]] · [[Motion (Framer Motion)]] · [[Three.js]] · [[Barty-Bart-motion-graphics]]

## 💎 À retenir
**À quoi ça sert pour nous** : la référence du vault pour le **scroll-driven motion** — doctrine « une boucle rAF + Lenis, beats en fenêtres de progression », film en frames WebP avec speed ramps monotones, parallaxe d'un seul rendu, et un house style chiffré (courbes `0.16,1,0.3,1`, 600–800 ms, pills 999px / cartes 28px, 600svh). Patterns MIT = réutilisables ; builds = propriétaires. Note 4/5.
