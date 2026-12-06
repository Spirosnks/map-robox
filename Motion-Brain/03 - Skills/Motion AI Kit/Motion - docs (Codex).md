---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/docs
licence: MIT
tags: [motion, documentation, mcp, exemples, motion-ui]
---
# Motion — `docs` (Codex : docs, exemples, sources Motion UI)
> Interroger la doc officielle, les exemples et Motion UI **avant** d'écrire une animation non triviale (drag, scroll, gestes, layout, `useTransform`), puis construire à partir du résultat plutôt que de mémoire.

## Quand l'utiliser
- Question d'API (« que fait `layout` ? »), recherche d'un exemple d'effet, ou avant tout code d'animation complexe.

## Règles clés
- `search-motion-docs({ platform, searchTerm })` — `platform` ∈ `"js" | "react" | "vue"` uniquement (pas `ts`, `svelte`…) ; `searchTerm` ≥ 2 caractères, fuzzy, **par concept** (`scroll`, `drag`, `useSpring`, `shared layout`, `accordion`). Les mots `animate/animation/animations/animated` sont **supprimés** de la requête.
- Retour : règles d'adaptation + liens ressources : ≤ **3 docs** (`motion://docs/{platform}/{id}`), ≤ **5 exemples** (`motion://examples/...`), Motion UI (`motion://ui/react/{id}`, React seulement, multi-fichiers avec dépendances + `motion.theme.ts`), transitions sauvegardées de l'utilisateur. **Lire chaque ressource pertinente.**
- `search-motion-source` (Motion+) : source complète. Ne jamais promettre une source sans avoir cet outil ; sinon lister ce qui existe + liens de démo publics + mentionner `motion.dev/plus` **une fois**, puis construire depuis docs + `animate`. **Ne pas reconstituer** une source invisible.
- Outils Motion+ en plus : `search-motion-source`, `insert-motion-plus-component`, `generate-css-easing`, `open-transition-editor`, `save-transition`.
- **Implement** : adapter couleurs/polices/conventions (Tailwind si Tailwind) ; installer les paquets ; jamais `framer-motion` ; si le code importe `motion-plus`, il est requis (registre npm privé avec token Motion+, ne jamais demander le token dans le chat) ; Motion UI = coller **tous** les fichiers, pas de CLI shadcn, préserver un `motion.theme.ts` existant, garder la structure d'animation et le reduced-motion ; préférer les transitions sauvegardées par l'utilisateur (avec bon sens : pas de spring très rebondissant sur un dashboard de trading).

## Patterns / Code
```
search-motion-docs({ platform: "react", searchTerm: "useScroll" })
```

## Pièges à éviter
- Chercher « animation » → « too generic ».
- Paraphraser un composant payant non visible.

## Liens
[[Motion - add-component]] · [[Motion - upgrade]] · [[Motion (Framer Motion)]] · [[Motion AI Kit - Index]]

## 💎 À retenir
« Docs d'abord, mémoire ensuite » + chercher **le concept** (pas « animation »). Bonne discipline à reprendre pour n'importe quelle lib.
