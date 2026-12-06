---
type: skill
source: remotion-dev/remotion (skills remotion-create, remotion-studio, remotion-elements, remotion-upgrade, remotion-docs)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills
licence: Remotion License (source-available)
tags: [motion, remotion, setup, studio, elements, upgrade, docs]
---
# Remotion - Create, Studio, Elements et Upgrade
> Le cycle de vie d'un projet : scaffolder (`create-video`), prévisualiser (Studio), ajouter des composants prêts à l'emploi (Elements), chercher la doc à jour, mettre à jour. Sources : skills `remotion-create` (+ `video-layout.md`, `tailwind.md`), `remotion-studio`, `remotion-elements`, `remotion-upgrade`, `remotion-docs`.

## Quand l'utiliser
- Démarrer une vidéo, ouvrir l'aperçu, installer un lower third / des captions / un fond tout faits, upgrader.

## Règles clés
### Create
- Vérifier Node.js + Git. Inspecter le dossier (fichiers cachés inclus) :
  - Dossier vide (ou seulement `.DS_Store`) : `npx create-video@latest --yes --blank --no-tailwind .`
  - Sinon : `npx create-video@latest --yes --blank --no-tailwind my-video && cd my-video`. Ne jamais supprimer `.env`, `.git`.
  - `--skills` installe les Agent Skills sans prompt. En cas d'erreur d'install : `npm i`.
- **Ouvrir le Studio avant d'écrire la composition**, le garder ouvert pour que l'utilisateur pilote.
- Timeline de clips → lire video-editing ; multi-scènes → multi-scene-video ; markup interactif par défaut.
- Mise en page vidéo (1080 px de large) : 1 point focal par scène, marges ≥ 80 px côtés / 100 px haut-bas, titre ≥ 84 px, texte ≥ 44 px.
- Tailwind : seulement si demandé/installé ; jamais `transition-*` ni `animate-*`.
### Studio
- `npx remotion studio` (ouvre le navigateur) ou `--no-open` (pour un navigateur intégré à l'agent ; ouvrir l'URL imprimée exacte). URL d'une compo : `http://localhost:3000/<composition-id>`.
- Flags : `--log=error|warn|info|verbose`, `--port=<n>`, `--force-new`. Le Studio expose des outils **WebMCP**.
- Héberger le Studio : `npx remotion bundle` → publier `build/` (Vercel, Netlify, GitHub Pages).
### Elements (composants vidéo réutilisables, ≥ 4.0.543/547)
- Liste des bibliothèques : `https://www.remotion.dev/elements/libraries.md`.
- `npx remotion elements add-library <url>` (ajoute `Config.addElementLibrary()` dans `remotion.config.ts`).
- Checklist : URL de page Element → **dry run** `npx remotion elements use <url> --composition <id> --dry-run` → install `--yes` (écrit `*.element.tsx`, assets dans `public/`, insère à la frame 0) → adapter textes/couleurs/timing et vérifier dans le Studio. `--overwrite` seulement avec accord. N'installer que depuis des sources de confiance (le code s'exécute dans le projet).
### Docs
- Recherche Algolia (index `remotion`) puis récupérer n'importe quelle page en Markdown en ajoutant `.md` (ex. `https://www.remotion.dev/docs/sequence.md`). Toujours préférer la doc actuelle à l'API mémorisée.
### Upgrade
- `npx remotion upgrade` (met aussi à jour les skills locales) ; sinon aligner **tous** les `remotion` et `@remotion/*` sur la même version (`npm view remotion version`) + `zod`, `mediabunny`, `@huggingface/transformers` alignés sur les deps de `@remotion/studio`. Vérifier avec `npx remotion versions`.
- Installer des paquets toujours via `npx remotion add <pkg>` (bonne version garantie).

## Patterns / Code
```bash
npx create-video@latest --yes --blank --no-tailwind my-video && cd my-video
npx remotion studio
npx remotion add @remotion/media @remotion/transitions @remotion/google-fonts
npx remotion elements use https://www.remotion.dev/elements/captions/basic-captions/ --composition Main --dry-run
```

## Pièges à éviter
- Versions de paquets `@remotion/*` désalignées → erreurs « version mismatch ».
- Lancer le rendu sans demande explicite (les skills l'interdisent pour un agent).
- **Divergence** : `create` scaffold `--no-tailwind`, mais `tailwind.md` dit « tu peux et devrais utiliser Tailwind s'il est installé » → Tailwind seulement sur demande.

## Liens
[[Remotion]] · [[Remotion - Best practices (routeur)]] · [[Remotion - Markup, compositions et interactivité Studio]] · [[Remotion - Captions et sous-titres]]

## 💎 À retenir
- `create-video --yes --blank` → `remotion studio` ouvert en permanence → `remotion add` pour chaque paquet.
- Elements = « shadcn pour la vidéo » : dry run d'abord.
- Doc à jour : ajouter `.md` à n'importe quelle URL de docs.
