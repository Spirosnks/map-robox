---
type: outil
source: WordPress/openverse (API publique api.openverse.org)
url: https://api.openverse.org/v1/
licence: code MIT (complément) ; chaque média a sa propre licence CC/PD
tags: [motion, assets, images, audio, sfx, creative-commons, api, licences]
---
# Openverse API

> ⚠️ **Note entièrement (complément) et « à vérifier »** : l'API n'était pas accessible depuis l'environnement de rédaction. Tout ce qui suit vient de connaissances antérieures ; vérifier endpoints, paramètres et quotas sur https://api.openverse.org/v1/ (documentation interactive) avant usage.

> Openverse (projet WordPress, ex-CC Search) est un **moteur de recherche d'images et de sons sous licences ouvertes** (Creative Commons, domaine public) agrégés depuis Flickr, Wikimedia Commons, Freesound, Jamendo, musées, etc. L'API permet d'automatiser la recherche d'assets **avec l'attribution prête à copier**.

## Quand l'utiliser
- Trouver vite des textures, photos d'illustration, sons d'ambiance/SFX libres pour maquettes, explainers, projets éducatifs.
- Construire un outil interne qui récupère un asset **et** son texte d'attribution.
- **Pas** pour : musique de pub commerciale sans vérifier la licence exacte (NC/ND interdisent souvent l'usage), assets de marque.

## Règles clés (à vérifier)

### Endpoints principaux
| Endpoint | Rôle |
|---|---|
| `GET /v1/images/?q=…` | recherche d'images |
| `GET /v1/audio/?q=…` | recherche de sons |
| `GET /v1/images/{id}/` , `/v1/audio/{id}/` | détail d'un média |
| `GET /v1/images/{id}/related/` | médias similaires |
| `GET /v1/audio/{id}/waveform/` | forme d'onde (peaks) d'un son |
| `GET /v1/images/{id}/thumb/` | miniature |
| `POST /v1/auth_tokens/register/` puis `POST /v1/auth_tokens/token/` | clé OAuth2 (client_credentials) pour quotas plus élevés |

### Paramètres de recherche courants
- `q` (texte), `page`, `page_size` (≈20 par défaut ; plafonné pour l'anonyme).
- `license` : `by`, `by-sa`, `by-nd`, `by-nc`, `by-nc-sa`, `by-nc-nd`, `cc0`, `pdm` (liste séparée par virgules).
- `license_type` : `commercial` (usage commercial autorisé) et/ou `modification` (dérivés autorisés). **Pour du motion design client : `license_type=commercial,modification`.**
- `source` / `excluded_source` (ex. `wikimedia`, `flickr`, `freesound`, `jamendo`).
- Images : `category` (`photograph`, `illustration`, `digitized_artwork`), `aspect_ratio` (`tall`, `wide`, `square`), `size` (`small`, `medium`, `large`), `extension` (`jpg`, `png`, `svg`…).
- Audio : `category` (`music`, `sound_effect`, `podcast`…), `length` (`shortest`, `short`, `medium`, `long`), `extension`.
- `mature=false` (défaut) ; `filter_dead=true` (défaut) écarte les liens morts.

### Champs utiles de la réponse
`results[]` : `id`, `title`, `url` (fichier), `thumbnail`, `foreign_landing_url` (page d'origine), `creator`, `creator_url`, `license`, `license_version`, `license_url`, **`attribution`** (texte d'attribution prêt à l'emploi), `provider`, `source`, `tags`, `width`/`height` (images), `duration` en **ms** (audio), `filetype`.

### Quotas (à vérifier)
Accès anonyme possible mais limité (rafales/jour) ; enregistrer une application pour un token Bearer et des limites plus hautes. Mettre en cache les résultats.

## Patterns / Code

```bash
# Images libres pour usage commercial et modifiable, format paysage
curl -s "https://api.openverse.org/v1/images/?q=paper%20texture&license_type=commercial,modification&aspect_ratio=wide&page_size=10" \
  | jq '.results[] | {title, url, license, attribution}'

# SFX courts
curl -s "https://api.openverse.org/v1/audio/?q=whoosh&category=sound_effect&length=shortest&license_type=commercial" \
  | jq '.results[] | {title, url, duration, license, attribution}'
```

```python
import requests
r = requests.get("https://api.openverse.org/v1/audio/",
                 params={"q": "whoosh", "category": "sound_effect",
                         "license_type": "commercial,modification", "page_size": 20},
                 headers={"User-Agent": "motion-pipeline/1.0"}, timeout=20)
for a in r.json()["results"]:
    print(a["title"], a["license"], a.get("duration"), a["url"])
    # conserver a["attribution"] dans credits.txt
```

## Pièges à éviter
- **La licence est celle déclarée par la source** : Openverse ne garantit pas les droits (vérifier la page `foreign_landing_url`, surtout Flickr).
- `NC` = pas d'usage commercial (pub, client, chaîne monétisée = commercial) ; `ND` = pas de modification (un montage/recadrage/animation est une modification).
- `BY` impose l'attribution **dans le livrable** (description, générique) : stocker `attribution` dès le téléchargement.
- Droits voisins : une photo libre peut montrer une personne (droit à l'image) ou une marque/œuvre protégée.
- `duration` audio en millisecondes ; certains sons Freesound/Jamendo ne sont qu'en aperçu MP3 basse qualité.
- Les fichiers sont hébergés chez les sources : liens qui meurent → télécharger et archiver.

## Liens
- [[Banques d'assets libres]]
- [[Sync animation sur la musique (pipeline librosa)]], [[Rythme et sync audio]]
- Outils : [[FFmpeg]] (normaliser/convertir les sons), [[After Effects]], [[Remotion]]
- Source : [[Openverse]]

## 💎 À retenir
- `GET /v1/images/` ou `/v1/audio/` avec `q` + **`license_type=commercial,modification`** pour un usage client sûr… sous réserve de vérifier la source.
- Le champ `attribution` donne le crédit prêt à coller : le sauvegarder systématiquement.
- Tout ici est **à vérifier** sur la doc live de l'API (non consultée).
