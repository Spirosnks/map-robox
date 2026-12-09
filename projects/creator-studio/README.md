# Builblox · Studio créateurs

Un mini site : le créateur dépose sa vidéo face caméra (déjà coupée) et récupère la même vidéo montée —
illustrations animées, écrans Builblox, sous-titres mot à mot — sans rien régler.

## Ce qui se passe pour chaque vidéo

1. **Préparation** — la vidéo est mise au format vertical 1080×1920, 30 i/s (`ffmpeg`).
2. **Transcription** — ElevenLabs Scribe renvoie chaque mot avec son instant.
3. **Plan de montage** — Claude lit la transcription et décide quoi afficher, sur quels mots
   (`server/plan.mjs`). Le plan est validé, puis converti en images.
4. **Rendu** — Remotion dessine le plan par-dessus la vidéo (`src/remotion/Auto.tsx`), puis le son est normalisé.

Si l'IA n'est pas joignable, la vidéo sort quand même, avec les sous-titres et les écrans Builblox repérés
par mots-clés ; la page le dit au créateur.

## Trois styles au choix

- **Builblox** — le style maison, à l'identique.
- **Varié** — même concept, mais couleurs et sous-titres tirés parmi plusieurs habillages (`LOOKS` dans `server/plan.mjs`).
- **Comme un exemple** — le créateur envoie aussi une vidéo modèle. Le serveur en tire des planches d'images
  (`referenceSheets`), l'IA les regarde et reprend le rythme, l'ordre des éléments, la couleur d'accent et le style des sous-titres.
  Elle reste limitée aux éléments que le moteur sait dessiner.

## Lancer

```bash
npm install
npm run assets          # télécharge les emojis
ELEVENLABS_API_KEY=… ADMIN_EMAIL=… ADMIN_PASSWORD=… npm start
```

Une vidéo en ligne de commande : `npm run edit -- video.mp4 [musique.mp3]`.

## Réglages (variables d'environnement)

| Variable | Rôle |
|---|---|
| `ELEVENLABS_API_KEY` | Transcription. Obligatoire. |
| `ANTHROPIC_API_KEY` | Plan de montage par l'API Claude (`claude-opus-5-5`, modifiable avec `PLAN_MODEL`). |
| `CLAUDE_CODE_OAUTH_TOKEN` | À la place de la clé API : plan de montage par Claude Code, sur un abonnement Claude (jeton créé avec `claude setup-token`). Claude Code travaille alors dans le dossier du vault Motion-Brain, avec la skill `motion-brain`. |
| `BRAIN_DIR` | Dossier qui contient `Motion-Brain/` et `.claude/skills/motion-brain`. Par défaut : `./brain`, sinon la racine du dépôt. |
| `PLAN_BACKEND` | Force `api`, `claude-code` ou `keywords`. Par défaut : l'API si une clé est là, sinon Claude Code s'il est installé. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Le compte administrateur, créé au démarrage. C'est lui qui valide les comptes des créateurs. Sans ces deux variables, personne ne peut valider de compte. |
| `KEEP_HOURS` | Durée de conservation des montages (336 h, soit 14 jours, par défaut). |
| `PORT`, `DATA_DIR` | Port (3000) et dossier des montages (`./data`). |
| `MAX_SECONDS`, `MAX_MB`, `KEEP_HOURS` | Limites : 180 s, 300 Mo, montages gardés 48 h. |
| `RENDER_CONCURRENCY`, `CHROME_PATH` | Rendu : onglets en parallèle (par défaut selon la mémoire du serveur : 3 à partir de 7 Go, 2 à partir de 3,5 Go, sinon 1), navigateur à utiliser. |

## Ressources hors dépôt

`public/cap`, `public/clips`, `public/thumbs` (captures du site Builblox et miniatures), `public/sfx` et
`public/emo` ne sont pas versionnés. Il faut les fournir au serveur avant de construire l'image.

## Mettre en ligne

Une machine avec Docker, 4 cœurs et 8 Go suffit ; un seul montage tourne à la fois, les autres attendent.

```bash
docker build -t creator-studio .
docker run -d -p 3000:3000 -v studio-data:/data -e ELEVENLABS_API_KEY=… -e ANTHROPIC_API_KEY=… -e ADMIN_EMAIL=… -e ADMIN_PASSWORD=… creator-studio
```

### Sur Railway

1. New Project → Deploy from GitHub repo → choisir ce dépôt (le `Dockerfile` est détecté par `railway.json`).
2. Variables : `ELEVENLABS_API_KEY`, `CLAUDE_CODE_OAUTH_TOKEN` (ou `ANTHROPIC_API_KEY`), `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. Ajouter un volume monté sur `/data` : sans lui, les comptes, les montages et les b-rolls des créateurs sont effacés à chaque déploiement.
3. Settings → Networking → Generate Domain : c'est le lien à donner aux créateurs.
4. Prévoir au moins 4 vCPU / 8 Go pour le rendu. Un volume monté sur `/data` garde les montages entre deux déploiements (facultatif).

## Comptes

- Chaque créateur crée son compte ; il reste « en attente » et ne peut rien faire tant que l'administrateur ne l'a pas validé (onglet Comptes).
- Mots de passe hachés avec scrypt, sessions en cookie `HttpOnly` / `SameSite=Lax` (et `Secure` en HTTPS), limite de tentatives de connexion, requêtes de modification refusées si elles ne viennent pas de la page du site.
- Chaque créateur ne voit que ses montages (version d'avant et montage) et ses b-rolls ; l'administrateur voit tout.
- Les b-rolls personnels sont réencodés à l'envoi (30 s maximum, sans son) et proposés à l'IA pour les montages de leur propriétaire.
