---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/blob/main/skills/animate/base-ui.md
licence: MIT
tags: [motion, react, base-ui, radix, design-system, exit]
---
# Motion — Animer Base UI et Radix
> Comment brancher Motion sur des primitives headless (Base UI, Radix) sans casser leurs types ni perdre les animations de sortie.

## Quand l'utiliser
- Menus, popovers, context menus, dialogs, tooltips construits avec Base UI ou Radix.

## Règles clés
**Base UI**
- Passer un composant `motion` via la prop **`render`** : `<Menu.Popup render={<motion.div … />}>`. **Pas** la forme fonction/spread (erreurs de types).
- Cas standard : `AnimatePresence` + `exit` normalement.
- Composants qui gèrent eux-mêmes leur rendu (`ContextMenu`, `Popover`) : 1) hisser `open` dans `useState` ; 2) `Portal keepMounted` enveloppé dans `AnimatePresence` avec `{open && …}` ; 3) `exit` sur le `motion.div` passé en `render`.
- Le `Portal` reste monté tant que Base UI détecte des animations via `element.getAnimations()` → l'exit doit animer au moins **opacity, transform, filter ou clipPath** (les props accélérées, visibles par WAAPI).

**Radix** (depuis `react.md`) : `asChild` + enfant `motion.*` ; état hissé ; composant Radix rendu conditionnellement dans `AnimatePresence` ; `forceMount` obligatoire sur le composant qui l'accepte.

## Patterns / Code
```jsx
const [open, setOpen] = useState(false);
<ContextMenu.Root open={open} onOpenChange={setOpen}>
  <ContextMenu.Trigger>Open menu</ContextMenu.Trigger>
  <AnimatePresence>
    {open && (
      <ContextMenu.Portal keepMounted>
        <ContextMenu.Positioner>
          <ContextMenu.Popup render={
            <motion.div initial={{ opacity: 0, transform: "scale(0.9)" }}
                        animate={{ opacity: 1, transform: "scale(1)" }}
                        exit={{ opacity: 0, transform: "scale(0.9)" }} />
          }>…</ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    )}
  </AnimatePresence>
</ContextMenu.Root>
```
(complément) Valeurs typiques d'un popover : scale 0.9–0.96 → 1, 120–200 ms, origine de transform alignée sur le déclencheur.

## Pièges à éviter
- Exit qui n'anime que `height` ou `color` → Base UI ne détecte pas l'animation et démonte trop tôt.
- `forceMount` posé sur un élément DOM.

## Liens
[[Motion - React (règles)]] · [[Motion - animate (règles universelles)]] · [[Motion - modal (Motion+)]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Base UI = prop `render`, état hissé + `Portal keepMounted` dans `AnimatePresence`, exit sur une prop accélérée. Radix = `asChild` + `forceMount`.
