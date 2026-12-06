---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/tree/main/skills/scrolltide-ai-studio/library
licence: © Scrolltide, tous droits réservés (usage pour ses sites et ceux de ses clients ; pas de redistribution)
tags: [web, templates, scroll, webgl, frame-sequence, parallaxe, hero, references]
---
# Scrolltide - Les 9 builds de la bibliothèque

> Les 9 builds gratuits livrés avec la skill : chacun est le **source complet d'un projet réellement publié**, écrit comme un unique prompt de reconstruction (« What this project is », « How the page works », « Reproduce this exactly », stack exacte, chaque fichier verbatim, URL des assets). Cette note n'en reprend **que les idées et les chiffres** (le code est propriétaire).

## Quand l'utiliser
Pour choisir un point de départ : **par moment de scroll et forme de page d'abord, sujet en dernier**.

## Règles clés
| Build | Moment | Forme | Idéal pour | Stack | Assets |
|---|---|---|---|---|---|
| **NAÏADE** | film de **481 frames** joué par la scrollbar : un travelling du plan large vers 3 gros plans produit, une carte par tenue, puis rembobinage rapide | long stage épinglé + sheet de clôture + tiroir panier | luxe, e-commerce, 2–4 produits héros | Vite 6, React 19, TS, Tailwind v4, Lenis | 965 fichiers, ~17 Mo |
| **SELENE** | 6 calques d'un seul rendu s'ouvrent (la Terre se lève sur la Lune), puis un tracé se dessine et un reel défile | hero en calques + tracé + reel + cartes + waitlist | voyage, lancements, expéditions, récit par étapes | Vite 6, React 19, TS, Tailwind v4, Lenis | 17 fichiers, ~3 Mo |
| **Otis** | pas de scroll : on attrape un visage cartoon et on l'étire comme du caramel (WebGL2, ressort au relâché, 14 expressions) | un écran, toggle clair/sombre | portfolio perso, illustration, marques joueuses | Vite 6, React 19, TS, Tailwind v4, WebGL2 brut | 14 détourages, ~2.5 Mo |
| **Visor** | film en boucle dans un cadre 16:9 arrondi, typo géante coupée autour de la tête, 3 cartes en éventail | page claire, nav sur sa propre rangée | hardware, lancement d'appareil | Vite 6, React 19, TS, Tailwind v4, Motion, lucide-react | 1 vidéo |
| **Fluxora** | film ambiant (visière lumineuse) derrière un titre de 4 lignes avec **un** mot serif italique | écran unique sombre « braise », cartes stats en verre | agence, studio, conseil | Vite, React 19 (JSX), CSS pur, aucune lib d'anim | 1 vidéo ~11 Mo |
| **Aurora** | film ambiant, copie ancrée en bas à gauche, badge avatars | écran sombre, accent vert | SaaS, studio, hero « 5 premières secondes » | Vite, React 19, TS, Tailwind v4, framer-motion | 1 vidéo |
| **Monsoon** | film lumineux brumeux, texte sombre sur clair, nav pill givrée, bandeau logos | écran clair | B2B/ops SaaS qui doit paraître calme | idem Aurora | 1 vidéo |
| **Glacier** | film plein cadre, mise en page affiche d'expo centrée, dock d'icônes en verre | écran centré, display serif | événements, expos, culture, lancements premium | idem Aurora | 1 vidéo |
| **Drop a Line** | panneau sombre de **mesh gradient WebGL** dérivant à côté d'une colonne contact, mot géant mesuré, mode « inspect » | une bande à ajouter à une page | clôture de page : contact, newsletter | React 19, TS, Tailwind v4, WebGL2 brut | aucun |

**Mécaniques notables à retenir (chiffres des design notes)**
- **NAÏADE** : film de 20 s ; tenues sur les cartes (voir [[Scrolltide - Scroll film (séquence d'images)]]) ; sur desktop la carte glisse depuis un bord et **le film se rétrécit** pour garder le bijou visible (point focal par seconde) ; sur mobile la carte monte du bas ; preloader levé sur une répartition de frames, abandon à 6 s ; nav `mix-blend-difference` ; Bodoni Moda + Albert Sans + Martian Mono.
- **SELENE** : hero 440svh, trajectoire 380svh (4 segments, compteur jusqu'à 384 400 km), reel 340svh ; compte à rebours de fenêtre de lancement ; Michroma + Manrope + IBM Plex Mono ; waitlist qui compose un e-mail (pas de backend).
- **Otis** : maillage WebGL2 **128×128** en espace UV ; 4 « slots » de saisie (ancre + offset), déplacement `offset × gaussienne(distance)` dont la largeur croît avec la traction → tube effilé ; relâché = ressort **raideur 260, amortissement 11, 3 sous-pas/frame** ; traction freinée par `tanh`, max **1.1×** la scène ; swap d'expression par crossfade **90 ms** ; tap = < **240 ms** et < **8 px** → secousse sans offset ; rougissement qui ne touche que la peau (`smoothstep(0.04, 0.16, r − b)`) ; boucle rAF stoppée hors écran par IntersectionObserver, DPR ≤ 2 ; fallback `<img>` sans WebGL2.
- **Drop a Line** : mesh gradient = mélange pondéré de « flaques » gaussiennes sur trajectoires de Lissajous lentes + un warp basse fréquence, rendu **dans un petit buffer** puis adouci par flou CSS (moins cher qu'un flou en shader), seulement quand visible ; entrée liée au scroll (`clip-path inset` qui se referme, mot qui monte sur les derniers 14 %) ; « inspect » = deux masques SVG sur les mêmes glyphes ; statut « répond aujourd'hui » calculé dans le fuseau du studio via `Intl.DateTimeFormat`, rafraîchi toutes les 10 s.
- **Aurora** : contenu ancré à **24vh du haut, 64 px de la gauche** ; voiles très légers (0.10, 0.13, 0.19, 0.07). **Glacier** : bouton ovale `border-radius: 50%` (vraie ellipse, pas une pill) ; voiles 0.20 / 0.26→0.38 / 0.15. **Monsoon** : texte sombre `#1f1f1f` sur haut de vidéo clair, bandeau logos clair sur le bas sombre de la même vidéo. **Visor** : nav hors de la vidéo (c'est ce qui rend la page éditoriale), cartes à petites rotations opposées mesurées, wordmark en vrai texte occulté par superposition.

## Patterns / Code
Rebrand d'un build = **un fichier de contenu** (`src/content.ts`, mêmes clés) + **un bloc palette** (`@theme` ou `:root`) + polices + `index.html`. Assets : télécharger une fois dans `public/`, l'URL ne doit apparaître nulle part dans le code final.

## Pièges à éviter
- **Licence** : ces builds sont © Scrolltide — utilisables pour ses sites et ceux de ses clients, interdits à la redistribution (y compris sous forme de prompt). Ne pas les recopier dans un dépôt public ni dans ce vault.
- Marques, personnes, produits, prix : **inventés** (ex. sponsors Northwind, Vantage, Kestrel… de Monsoon ; chiffres « 150+ / 98 % / 650+ » de Fluxora) → à remplacer.
- Les builds « hero vidéo » utilisent framer-motion/Motion, en tension avec la règle « pas de lib d'animation » du house style (qui vise les pages scroll-driven).
- Visor hotlinke volontairement des avatars Unsplash ; Aurora/Monsoon/Glacier donnent l'URL de leur vidéo dans les design notes : télécharger, ne pas hotlinker.
- Fluxora : favicon violet/bleu sans rapport avec la marque — à reproduire tel quel selon le build, à remplacer lors d'un rebrand.

## Liens
[[Scrolltide - Workflow de la skill]] · [[Scrolltide - Scroll film (séquence d'images)]] · [[Scrolltide - Scène en calques (parallaxe)]] · [[Scrolltide - Tracé dessiné et reel latéral]] · [[Scrolltide - Typo, reveals et video hero]] · [[Three.js]] (alternative aux WebGL bruts) · [[Motion (Framer Motion)]] · [[Lenis]]

## 💎 À retenir
Trois références techniques à étudier : **NAÏADE** (film 481 frames + speed ramps + film qui se rétrécit autour du sujet), **SELENE** (calques + tracé + reel, les trois patterns scroll dans une page) et **Otis** (déformation de maillage WebGL2 par gaussiennes + ressort 260/11 — une leçon de « squash & stretch » interactif). Les heros vidéo sont surtout des leçons de mise en page.
