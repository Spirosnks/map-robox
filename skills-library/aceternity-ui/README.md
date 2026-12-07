# Aceternity UI

Bibliothèque de composants React animés (Tailwind CSS + Motion) : fonds, cartes 3D, textes animés, parallaxe, globes, boutons, loaders… https://ui.aceternity.com

- **120 composants gratuits** : code téléchargé dans `skills-library/_private/aceternity-ui/` (non versionné : la licence autorise l'usage dans des projets personnels et commerciaux, mais interdit de redistribuer les composants comme bibliothèque).
- **201 blocs et composants Pro** : payants (All-Access), non téléchargés.
- Liste complète : [`CATALOGUE.md`](CATALOGUE.md).

## Utiliser dans un projet (React + Tailwind)
```bash
cp skills-library/aceternity-ui/components.json <projet>/components.json
cd <projet>
npx shadcn@latest search @aceternity -q "card"
npx shadcn@latest add @aceternity/3d-card
```
Sans réseau vers ui.aceternity.com : copier le fichier depuis `_private/aceternity-ui/src/<nom>/` et installer ses dépendances (le plus souvent `motion`, `clsx`, `tailwind-merge`).

## Avec Claude Code
`.mcp.json` à la racine déclare le serveur MCP `shadcn` (recherche et installation depuis les registres du `components.json` du projet) et le serveur `21st` (composants 21st.dev, clé d'API requise).

## Dans une vidéo Remotion
Les composants pilotés par `motion` s'animent en temps réel : dans Remotion il faut réécrire l'animation en fonction de `useCurrentFrame()` (garder le style, remplacer les `animate`/`transition`). Voir `Motion-Brain/04 - Workflows/Général - Rendu déterministe image par image.md`.
