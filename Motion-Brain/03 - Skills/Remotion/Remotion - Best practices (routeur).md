---
type: skill
source: remotion-dev/skills & remotion-dev/remotion (packages/skills/skills/remotion-best-practices)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-best-practices/SKILL.md
licence: Remotion License (source-available)
tags: [motion, remotion, agent-skills, best-practices, routeur]
---
# Remotion - Best practices (routeur)
> La skill « parapluie » officielle (`/remotion-best-practices`, v4.0.548) : elle ne contient presque pas de technique, elle **aiguille** l'agent vers la bonne sous-skill et fixe quelques règles de conduite. À charger quand on ne sait pas laquelle prendre.

## Quand l'utiliser
- Toute tâche Remotion d'un agent (Claude Code, Codex, Cursor…). Install : `npx remotion skills add` dans un projet, sinon `npx skills add remotion-dev/skills` ou `gh skill install remotion-dev/skills` ; `npx create-video@latest --skills` à la création.

## Règles clés
- **Préserver les modifications de l'utilisateur** faites hors conversation : un changement surprenant est supposé intentionnel (ou demander).
- **Routage** :

| Besoin | Sous-skill → note du vault |
|---|---|
| Créer une vidéo/compo (même si un projet existe) | `remotion-create` → [[Remotion - Create, Studio, Elements et Upgrade]] |
| Écrire du JSX Remotion | `remotion-markup` → [[Remotion - Animations, interpolate et spring]], [[Remotion - Séquences, timing et Track]], [[Remotion - Transitions et overlays]], [[Remotion - Audio, SFX et visualisation]], [[Remotion - Polices et texte]], [[Remotion - Images, vidéos et GIF]], [[Remotion - Effets, color correction et motion blur]], [[Remotion - 3D (Three.js et R3F)]], [[Remotion - Lottie]] |
| Rendre éditable dans le Studio | `remotion-interactivity` → [[Remotion - Markup, compositions et interactivité Studio]] |
| Composants prêts à l'emploi | `remotion-elements` |
| Cartes | `remotion-maps` → [[Remotion - Cartes (maps)]] |
| Métadonnées médias (navigateur) | `remotion-multimedia` → [[Remotion - Multimedia (Mediabunny)]] |
| Détourage vidéo | `remotion-markup` (video-matting) |
| Sous-titres | `remotion-captions` → [[Remotion - Captions et sous-titres]] |
| Rendu | `remotion-render` → [[Remotion - Rendu, Lambda et export]] |
| App / automation | `remotion-saas` → [[Remotion - SaaS et Player]] |
| Doc à jour | `remotion-docs` |
| Licence / achat / équipe | `remotion-license` → [[Remotion - Licence]] |
| Mise à jour | `remotion-upgrade` |
- **Ouvrir le Studio** dès que le projet tourne (`npx remotion studio`, `--no-open` si navigateur intégré) ; URL d'une compo : `/<composition-id>`.
- **Ne rendre que sur demande explicite** (« Render », « Export », « Give me the MP4 ») ; `npx remotion render`.
- Héberger le Studio : `npx remotion bundle` → publier `build/`.

## Patterns / Code
```bash
npx remotion skills add          # dans un projet Remotion
npx skills add remotion-dev/skills
```

## Pièges à éviter
- Charger toutes les sous-skills d'un coup : la conception est « progressive disclosure » — un routeur court, puis un fichier ciblé.
- Lancer un rendu de son propre chef (coûteux, et facturé en Company License).

## Différences remotion-dev/skills ↔ monorepo (packages/skills)
- Même version (4.0.548), **contenu technique identique** ; `remotion-dev/skills` est un miroir généré par `scripts/sync-*.ts` du monorepo (`package.json` pointe vers `remotion/tree/main/packages/skills`).
- Monorepo (commit du 05/12/2026) plus récent que le miroir (30/11/2026) :
  - `remotion-license` : le monorepo ajoute toute la section **serveur MCP Remotion** (checkout `buy_license`, gestion d'équipe) ; description routeur élargie (« checkout, or project team management »).
  - Liens : le monorepo utilise des liens relatifs (`../remotion-captions/display-captions.md`), le miroir des références textuelles (« `display-captions.md` in the `remotion-captions` skill ») — adaptation pour des skills installées séparément.
  - Copies imbriquées dans `remotion-best-practices/` : `REFERENCE.md` dans le miroir vs `SKILL.md` dans le monorepo (embarquées pour les clients qui ne chargent qu'une skill).
- Aucune contradiction de fond entre les deux versions.

## Liens
[[Remotion]] · [[Remotion - index]] · [[remotion-dev-skills]] · [[remotion-dev-remotion]]

## 💎 À retenir
- Routeur + 13 sous-skills ; le cœur technique est `remotion-markup` + `remotion-interactivity`.
- Trois réflexes d'agent : préserver les edits, ouvrir le Studio tôt, ne rendre que sur demande.
