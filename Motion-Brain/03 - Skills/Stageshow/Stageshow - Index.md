---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/tree/main/stageshow
licence: MIT (code) · icônes d'apps et logos de marques hors MIT (voir NOTICE.md)
tags: [motion, faux-ui, demo-produit, react, curseur, bento, marketing, hero, index]
---
# Stageshow - Index

> Skill + kit React de Benji Taylor pour fabriquer de la **fausse UI produit crédible** (« faux UI ») : stills et démos animées avec curseur, fenêtres, téléphones, bento grids, pour un hero de landing, une carte de fonctionnalité ou une doc. Une scène = un écran reconnaissable, cadré avec intention, où **une seule chose se passe**, et où chaque mouvement a une cause. Livrée avec un kit (Stage/Act, frames, 13 pièces de motion), 71 exemples, des paires mauvais/bon et un outil qui **filme** le résultat pour que l'agent vérifie son travail.

## Quand l'utiliser
Mockup produit animé pour un site, démo « curseur qui fait une chose », illustration de feature, product shot style Linear/Stripe, bento grid de fonctionnalités, animation de notification sur iPhone, Dynamic Island. C'est la source la plus proche de l'**explainer produit** dans le vault, mais rendue en DOM/React (pas en vidéo) — on peut la filmer ou la transposer dans [[Remotion]].

| Sujet | Note |
|---|---|
| Story, boucles, rythme, courbes | [[Stageshow - Story, boucles et rythme]] |
| Texte qui change, apparitions, vols, curseur, drags, scroll, caméra, téléphone | [[Stageshow - Texte, apparitions, curseur et drags]] |
| Cadrage, 17 layouts, satellites, bento | [[Stageshow - Cadrage et composition]] |
| L'image fixe : retenue, type, espacement, icônes, couleur | [[Stageshow - Craft de l'image fixe]] |
| Le kit React (`Stage`, `Act`, frames, motion parts) | [[Stageshow - Kit React (Stage, Act, pièces de motion)]] |
| Répétition : filmer, `--gate`, revue fraîche | [[Stageshow - Répétition et vérification]] |

Workflow : [[Stageshow - Démo produit animée avec curseur]]. Source : [[benjitaylor-skills]].

## Règles clés
**L'idée unique** : « ça se lit comme un vrai produit, simplifié à ce dont le spectateur a besoin, cadré avec intention, et chaque mouvement a une cause ».
**Cinq échecs** : *Trop* (du vrai texte partout = généré) · *Wireframe* (deux blocs gris et un bouton) · *Boxed* (une fenêtre entière rétrécie dans une carte avec marges égales = capture collée) · *Flat* (tout au même poids) · *Bland* (fenêtre grise + curseur quel que soit le brief).
**Le remède** : un écran complet et structuré en gris calmes, du vrai texte **seulement sur ce dont parle l'histoire** (3 à 7 chaînes), des barres de placeholder ailleurs, de l'air, un recadrage qui met l'œil où se passe l'histoire.

### Le workflow en 7 étapes (résumé)
1. **Médium et place** : still ou animation (loop, une fois à l'entrée en vue, ou hover) ; taille réelle d'affichage (~**720×340** hero à côté du texte, **900–1100** de large hero pleine largeur, **400×300** carte ; jamais < ~320 px de large) ; une version `compact` (358 px) **redessinée**, pas écrasée.
2. **Look** : tokens du produit mappés sur ceux du kit ; sinon `theme` (light/dark/blueprint/glass), `palette` (accent/mono), `fidelity` (minimal/standard/realistic).
3. **Story** : 3 à 5 beats + payoff, **10 à 16 s**.
4. **Partir d'un exemple gold** : le filmer, le copier, garder sa structure, remplacer look et contenu.
5. **L'écran** : budget de mots, `Bar`/`Text`/`Row`, `data-target` sur ce que le curseur touche, mesurer avec `rect()`.
6. **Chorégraphier** avec l'API `Act`.
7. **Répéter** : poster d'abord, filmer la boucle avec `--gate` à la largeur montrée et à 390, revue fraîche, `REHEARSAL.md`.

## Patterns / Code
Les exemples « gold » les plus utiles pour du motion : `hero-demo` (5 beats, annotation, terminal satellite), `payout-flow` (chorégraphie sans curseur, arrivées lentes, payoff tenu), `choreography` (contenu qui change sur place), `ai-chat` (question → Thinking → réponse qui stream), `subscriptions` (un chip vole dans une ligne, MRR roule), `phone-touch` (une carte s'ouvre en écran), `dynamic-island`, `swipe`, `reorder`, `chart-scrub`, `loading` (skeleton à la géométrie du contenu). Études produits : Figma, Linear, Slack, Raycast, Finder, Spotify, Notion, Gmail, Google Calendar/Docs, PowerPoint, Excel, Wikipedia, Telegram, iMessage (**emprunter l'interaction, pas l'identité**).

## Pièges à éviter (fautes qui reviennent à chaque tour)
Contenu qui **s'échange** au lieu de bouger · barres grises là où l'œil se pose · plaque derrière la fenêtre / fenêtre qui flotte avec de l'air sur 4 côtés (la fenêtre occupe ≥ 2/3 de la scène et sort d'un bord) · bandes vides, contrôles et ombres coupés · IA « stock » (étincelles, violet, lettre dans un carré coloré) · lignes chargées, insets inégaux · longues pauses et reset sans cause · sélection qui n'est pas sous l'I-beam · status bar dessinée à la main · montant centré avec son signe.

## Liens
[[Emil Kowalski - Index]] · [[Hallmark - Index]] · [[Remotion]] · [[Motion (Framer Motion)]] · [[12 principes de l'animation]] · [[Timing et durées]]

## 💎 À retenir
Une démo produit réussie = un écran **réel mais simplifié**, recadré sur l'action, une histoire de 10–16 s en 3–5 beats avec un payoff qui tient 2 s, et une boucle dont le reset a une cause. Copier un exemple gold et le filmer avant d'écrire la moindre ligne.
