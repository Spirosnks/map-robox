---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-saas)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-saas
licence: Remotion License (source-available)
tags: [motion, remotion, saas, player, nextjs, lambda, automation]
---
# Remotion - SaaS et Player
> Construire une app autour de Remotion : prévisualisation interactive avec `<Player>`, choix d'un template, et stratégie de rendu (Lambda, Vercel, Node, Cloudflare, client). Sources : `remotion-saas/SKILL.md`, `framework.md`, `player.md`, `rendering.md`.

## Quand l'utiliser
- Générateur de vidéos personnalisées (formulaire → MP4), éditeur vidéo web, prompt-to-video, pipeline automatisé.

## Règles clés
- **Templates officiels** :
  - Next.js : `remotion-dev/template-next-app-dir-tailwind` (rendu Lambda par défaut).
  - Vercel Sandbox : `remotion-dev/template-vercel`.
  - React Router 7 : `remotion-dev/template-react-router` (Lambda).
  - Serveur Express : `remotion-dev/template-render-server` (Node).
  - App existante : doc « brownfield installation ». Vue / Angular / Svelte : pages dédiées dans les docs.
- **`<Player>`** (`@remotion/player`) : `component`, `durationInFrames`, `compositionWidth`, `compositionHeight`, `fps`, `controls`, `inputProps`. Si la durée/les dimensions sont dynamiques, synchroniser à la main ou réutiliser la logique `calculateMetadata()` (doc « dynamic-metadata#with-the-player »).
- **Rendu** : voir la comparaison officielle `compare-ssr`. Lambda = le plus rapide ; Node = serveur long-running avec Chrome headless ; Vercel = si l'app est sur Vercel ; GitHub Actions / Azure / Cloudflare uniquement si demandé.
- **Licence** : un SaaS d'une entreprise > 3 personnes = « Remotion for Automators » (le `<Player>` lui-même compte comme automation) → voir [[Remotion - Licence]].

## Patterns / Code
```tsx
import {Player} from '@remotion/player';
import {MyVideo} from './remotion/MyVideo';

export const App = () => (
  <Player
    component={MyVideo}
    inputProps={{title: 'Hello'}}
    durationInFrames={120}
    compositionWidth={1920}
    compositionHeight={1080}
    fps={30}
    controls
    style={{width: '100%'}}
  />
);
```
Rendu serveur : `bundle()` une fois au démarrage, puis `selectComposition` + `renderMedia` par requête avec des `inputProps` différents (voir [[Remotion - Rendu, Lambda et export]]).

## Pièges à éviter
- Re-bundler à chaque requête → très lent ; bundler une fois.
- Oublier rate limiting / auth / plafonds de coût avant de brancher Lambda en prod.
- Clés AWS : jamais dans le chat ni le code, uniquement `.env`.
- v5 : le Player ne crée plus de balises audio partagées par défaut ; premount Player = 2 s.

## Liens
[[Remotion]] · [[Remotion - Rendu, Lambda et export]] · [[Remotion - Licence]] · [[Remotion - Markup, compositions et interactivité Studio]]

## 💎 À retenir
- Démarrer d'un template (Next.js + Lambda) plutôt que de zéro.
- Player pour la preview, Lambda/Node pour le fichier ; même composant React des deux côtés.
