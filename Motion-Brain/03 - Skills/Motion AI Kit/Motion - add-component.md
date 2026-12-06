---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/add-component
licence: MIT
tags: [motion, composants, motion-ui, mcp]
---
# Motion — `add-component` (panneau d'insertion Motion UI)
> Ajouter un composant/section animé prêt à l'emploi (carousel, accordion, tabs, marquee, ticker, pricing, hero, testimonials, navigation…) en ouvrant le panneau d'insertion de Motion plutôt qu'en choisissant à la place de l'utilisateur.

## Quand l'utiliser
- « Ajoute / fais / construis un carousel, un accordéon, une section pricing… ». Modales → [[Motion - modal (Motion+)]].
- **Pas** pour une question d'API (→ `search-motion-docs`) ni pour animer un élément existant (→ `animate`).

## Règles clés
- Outils : `insert-motion-plus-component({ platform, query })` (Motion+, tout ouvert, source prête à coller) ou `insert-motion-component(...)` (gratuit : exemples libres ouverts, items Motion+ verrouillés). Préférer le Motion+ s'il existe.
- `platform` ∈ `"js" | "react" | "vue"` (d'après `package.json`) ; `query` = le **sujet** (`"accordion"`, `"pricing"`, `"carousel"`), jamais le mot « animation » ; omis si rien n'est nommé.
- Hôte avec MCP Apps (Claude, ChatGPT, Cursor ≥ 2.6, VS Code) : dire une ligne (« Choisis dans le panneau ») et **attendre** le choix. Terminal : proposer les meilleurs résultats par nom, ou construire depuis le meilleur si la demande est précise.
- Au choix : lire la ressource nommée et implémenter selon « Implement » de [[Motion - docs (Codex)]] ; Motion UI → coller et adapter **tous** les fichiers.
- Item verrouillé : ne **pas** le reconstruire depuis sa description.

## Patterns / Code
```
insert-motion-component({ platform: "react", query: "pricing" })
```

## Pièges à éviter
- Choisir à la place de l'utilisateur ou commencer à coder avant le choix.
- Chercher « animation » (mot filtré).

## Liens
[[Motion - docs (Codex)]] · [[Motion AI Kit - Index]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Un composant de catalogue = on **montre** le catalogue (avec grades MotionScore) et on laisse choisir ; on ne fabrique pas une imitation d'un composant payant.
