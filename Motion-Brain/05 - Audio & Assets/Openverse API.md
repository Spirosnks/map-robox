---
type: outil
source: WordPress/openverse (API publique api.openverse.org)
url: https://api.openverse.org/v1/
licence: chaque média a sa propre licence CC ou domaine public ; code de l'API MIT (complément, non vérifié ici)
tags: [motion, assets, images, audio, sfx, creative-commons, cc0, api, licences]
---
# Openverse API

> Openverse (projet WordPress, ex-CC Search) est un **moteur de recherche d'images et de sons sous licences ouvertes** (Creative Commons, domaine public). Son API REST publique, utilisable **sans clé**, renvoie pour chaque média l'URL du fichier, la licence et un **texte d'attribution prêt à coller**. Note **vérifiée sur l'API réelle le 7 déc. 2026** (requêtes anonymes + schéma OpenAPI) ; les rares points non vérifiés sont marqués.

## Quand l'utiliser
- Trouver vite des **SFX CC0** (whoosh, impact, clic) ou des textures et photos libres pour un explainer, une maquette, un B-roll.
- Automatiser « chercher + télécharger + créditer » dans un pipeline (script fourni plus bas).
- **Pas** pour : de la musique de pub sans relire la licence exacte, un volume massif (le scraping est interdit par les conditions d'utilisation), ni comme garantie juridique (la licence est celle déclarée par la source).

## Règles clés

### Endpoints (schéma OpenAPI : `https://api.openverse.org/v1/schema/`)
| Endpoint | Rôle | Vérifié |
|---|---|---|
| `GET /v1/audio/?q=…` | recherche de sons | oui (200) |
| `GET /v1/images/?q=…` | recherche d'images | oui (200) |
| `GET /v1/audio/{id}/`, `/v1/images/{id}/` | détail d'un média | oui |
| `GET /v1/audio/{id}/waveform/` | forme d'onde : `{ "len": 1004, "points": [0…1] }` | oui |
| `GET /v1/audio/{id}/related/`, `/v1/images/{id}/related/` | médias proches | dans le schéma |
| `GET /v1/images/{id}/thumb/`, `/v1/audio/{id}/thumb/` | miniature (JPEG, servie par Openverse) | oui pour les images |
| `GET /v1/audio/stats/`, `/v1/images/stats/` | liste des sources et volumes | oui |
| `GET /v1/images/oembed/` | oEmbed | dans le schéma |
| `POST /v1/auth_tokens/register/`, `POST /v1/auth_tokens/token/` | clé OAuth2 | dans le schéma, non exécuté |
| `GET /v1/rate_limit/` | consommation de sa clé ; **401 sans jeton** | oui (401) |

`GET /v1/` renvoie la documentation interactive (ReDoc), pas du JSON.

### Sources (endpoint `stats`, déc. 2026)
- **Audio, 3 sources seulement** : `wikimedia_audio` (≈ 4,0 M), `jamendo` (≈ 645 k, musique), `freesound` (≈ 592 k, **la source des SFX**).
- **Images, 52 sources** : `flickr` (≈ 537 M), `inaturalist` (≈ 266 M), `wikimedia` (≈ 91 M), `europeana`, `rawpixel` (≈ 1,3 M, bonnes textures CC0), `met`…

### Paramètres de recherche (communs)
| Paramètre | Valeurs |
|---|---|
| `q` | texte, 200 caractères max. Alternatives exclusives : `title=`, `tags=` (recherche floue), `creator=` (ignoré si `q` est présent) |
| `page`, `page_size` | anonyme : `page_size` ≤ **20** ; voir limites |
| `license` | liste à virgules : `by`, `by-sa`, `by-nd`, `by-nc`, `by-nc-sa`, `by-nc-nd`, `cc0`, `pdm`, `sampling+`, `nc-sampling+` |
| `license_type` | `commercial`, `modification`, `all`, `all-cc` (liste à virgules) |
| `source`, `excluded_source` | noms `source_name` de l'endpoint `stats` |
| `extension` | liste à virgules (`mp3`, `wav`, `jpg`, `png`, `svg`…) |
| `filter_dead` | booléen, écarte les liens 404 |
| `mature` | booléen, contenu sensible |
| `unstable__sort_by` | `relevance` \| `indexed_on` ; `unstable__sort_dir` `desc` \| `asc` (paramètres expérimentaux, hors politique de version) |

**Audio en plus** : `category` = `audiobook`, `music`, `news`, `podcast`, `pronunciation`, `sound_effect` · `length` = `shortest`, `short`, `medium`, `long` · `peaks=true` (ajoute ≈ 1 000 points de forme d'onde à chaque résultat).

**Images en plus** : `category` = `photograph`, `illustration`, `digitized_artwork` · `aspect_ratio` = `tall`, `wide`, `square` · `size` = `small`, `medium`, `large`.

Constats de terrain :
- **Il n'existe pas de paramètre `duration`** : `?duration=5` est **ignoré sans erreur** (mêmes résultats que sans). Seul `length` filtre la durée, par tranches. Tranches observées : `shortest` = quelques secondes (0,4 à 5,8 s sur « whoosh »), `medium` = 154 à 580 s, `long` = 621 à 828 s ; bornes officielles < 30 s, 30 s–2 min, 2–10 min, > 10 min (complément, cohérent avec ces observations).
- **`category=sound_effect` vide les résultats de bruitages** : `q=whoosh&license=cc0&category=sound_effect` → **0 résultat**, alors que la même requête sans `category` en renvoie 240. Les sons Freesound ont `category: null`. Pour des SFX : ne **pas** filtrer par catégorie, utiliser `length=shortest` et éventuellement `source=freesound`.
- Une valeur de licence inconnue donne un **400** explicite : `{"detail":{"license":["License 'zzz' does not exist."]}}`. Un paramètre inconnu, lui, est ignoré en silence.
- `result_count` est **plafonné à 240** : ce n'est pas le nombre réel de correspondances.

### Champs de la réponse
Enveloppe : `result_count`, `page_count`, `page_size`, `page`, `results[]`.

Commun : `id` (UUID), `title`, `url` (le fichier, hébergé **chez la source**), `foreign_landing_url` (page d'origine), `creator`, `creator_url`, `license`, `license_version`, `license_url`, **`attribution`**, `provider`, `source`, `category`, `filesize`, `filetype`, `tags[]`, `thumbnail`, `detail_url`, `related_url`, `indexed_on`, `mature`, `fields_matched`.

Audio : `duration` en **millisecondes**, `bit_rate`, `sample_rate`, `genres`, `audio_set` (le pack), `waveform` (URL), **`alt_files[]`** (autres encodages). Images : `width`, `height`.

Exemple réel : « Deep Whoosh #1 » de Kinoton, `license: cc0`, `duration: 3155`, `filetype: mp3`, `bit_rate: 128000`, `url: https://cdn.freesound.org/previews/351/351256_2247456-hq.mp3`, et `alt_files: [{ filetype: "wav", sample_rate: 44100, filesize: 841236, url: "https://freesound.org/apiv2/sounds/351256/download/" }]`.

### Limites anonymes (lues dans les en-têtes et les erreurs)
| Limite | Valeur | Preuve |
|---|---|---|
| Rafale | **100 requêtes / minute** | en-tête `x-ratelimit-limit-anon_burst: 100/min` |
| Soutenu | **1 000 requêtes / jour** | en-tête `x-ratelimit-limit-anon_sustained: 1000/day` |
| Taille de page | **20** max | 401 `page_size may not exceed 20 for anonymous requests` |
| Profondeur | **240 résultats** max par requête (12 pages de 20) | 401 `pagination depth may not exceed 240 for anonymous requests` |
| Dépassement | **429** `Request was throttled. Expected available in N seconds.` + en-tête `retry-after` | observé (N jusqu'à ≈ 55 000 s quand le quota journalier est vide) |

- Les compteurs restants sont dans `x-ratelimit-available-anon_burst` et `-anon_sustained`.
- Le quota est compté **par adresse IP** : depuis une IP partagée (cloud, CI, VPN, NAT d'entreprise) il peut être **déjà épuisé par d'autres**. Constaté ici : 429 journalier dès les premières requêtes non mises en cache.
- Les réponses identiques sont servies par le cache Cloudflare (`cf-cache-status: HIT`), avec des en-têtes de quota périmés : ne pas s'y fier pour connaître son solde.

### Authentification (schéma OpenAPI ; non exécutée ici)
1. `POST /v1/auth_tokens/register/` avec `name` (unique), `description`, `email` → `client_id`, `client_secret` (**affichés une seule fois**). Cliquer le lien de vérification reçu par e-mail ; tant que ce n'est pas fait, les limites restent celles d'un anonyme.
2. `POST /v1/auth_tokens/token/` en **`application/x-www-form-urlencoded` uniquement** : `grant_type=client_credentials&client_id=…&client_secret=…` → `access_token`, `token_type`, `expires_in`, `scope`.
3. Envoyer `Authorization: Bearer <access_token>` ; redemander un jeton à expiration.
4. `GET /v1/rate_limit/` → `requests_this_minute`, `requests_today`, `rate_limit_model`, `verified`.

Selon la doc de l'API : un compte enregistré obtient des limites « légèrement plus hautes » et des **pages plus grandes**, mais **la même profondeur totale** ; davantage sur demande, au cas par cas. Les chiffres exacts des limites authentifiées ne sont pas publiés dans le schéma (non vérifiés).

## Patterns / Code

```bash
# SFX CC0 courts (testé : 240 résultats, tous Freesound)
curl -s 'https://api.openverse.org/v1/audio/?q=whoosh&license=cc0&length=shortest&page_size=5' \
  | jq -r '.results[] | [.title, .license, (.duration/1000|tostring)+" s", .url] | @tsv'

# SFX utilisables en commercial et modifiables, MP3 (testé : renvoie surtout du CC BY 4.0 → attribution obligatoire)
curl -s 'https://api.openverse.org/v1/audio/?q=whoosh&license_type=commercial,modification&length=shortest&extension=mp3&page_size=3'

# Texture papier, photo large, grand format, JPG (testé : résultats rawpixel CC0)
curl -s 'https://api.openverse.org/v1/images/?q=paper%20texture&license_type=commercial,modification&aspect_ratio=wide&size=large&category=photograph&extension=jpg&page_size=3' \
  | jq '.results[] | {title, url, width, height, license, attribution}'

# Quota restant (lire les en-têtes d'une réponse non mise en cache)
curl -sI 'https://api.openverse.org/v1/audio/?q=click&license=cc0&page_size=1' | grep -i ratelimit

# Jeton (non exécuté ici)
curl -s -X POST https://api.openverse.org/v1/auth_tokens/token/ \
  -d 'grant_type=client_credentials' -d "client_id=$OV_ID" -d "client_secret=$OV_SECRET"
```

### Script : chercher et télécharger des SFX CC0 avec crédits
Fichier du vault : `05 - Audio & Assets/scripts/openverse_sfx.py` (Python 3.9+, **bibliothèque standard uniquement**).

```bash
python3 openverse_sfx.py whoosh                          # 5 SFX CC0 de moins de 30 s → ./sfx
python3 openverse_sfx.py "door slam" -n 10 -o sfx/door
python3 openverse_sfx.py whoosh --max-seconds 3          # filtre de durée côté client
python3 openverse_sfx.py impact --license cc0,pdm --dry-run
python3 openverse_sfx.py riser --license-type commercial,modification   # inclut du CC BY : créditer
OPENVERSE_TOKEN=… python3 openverse_sfx.py click         # avec jeton Bearer
```
Ce qu'il fait : une requête par page de 20, respect du plafond de 240, nouvel essai sur 429 court (`Retry-After` ≤ 120 s) et message clair si le quota journalier est vide, téléchargement de `url`, puis écriture de **`CREDITS.md`** (une ligne par fichier avec le texte `attribution` et la page source) et **`credits.json`** (titre, auteur, licence, URL de licence, page, URL du fichier, durée, identifiant Openverse, statut du téléchargement).

Tests effectués (7 déc. 2026) :
| Test | Résultat |
|---|---|
| Appel live `swoosh -n 2 --dry-run` | 2 résultats CC0 Freesound, crédits écrits |
| Réponse API réelle sauvegardée + `--max-seconds 3` | 3 sons ≤ 3 s retenus sur 5 |
| Téléchargement réel (fichier servi par `api.openverse.org`) | fichier écrit, statut `ok` |
| Téléchargement depuis `cdn.freesound.org` | **hôte bloqué par le réseau de cet environnement** : échec capturé, noté dans les crédits, pas de fichier partiel |
| Chemin `OPENVERSE_TOKEN` | non testé (pas de compte créé) |

Le téléchargement d'un MP3 Freesound n'a donc **pas pu être validé de bout en bout ici** ; il faut un réseau qui autorise `cdn.freesound.org` (et `upload.wikimedia.org`, `prod-1.storage.jamendo.com` selon la source).

## Pièges à éviter
- **`url` Freesound = l'aperçu MP3 « hq » (≈ 128 kb/s)**, pas l'original. L'original (souvent WAV) est dans `alt_files`, mais son URL `freesound.org/apiv2/sounds/<id>/download/` exige un compte Freesound (OAuth2) (complément). Pour un mix final exigeant, récupérer l'original depuis la page `foreign_landing_url`.
- **La licence est celle déclarée par la source** : Openverse ne garantit rien. Relire la page d'origine, surtout pour Flickr.
- `NC` = pas d'usage commercial (pub, client, chaîne monétisée) ; `ND` = pas de modification (un recadrage, un montage, une animation en sont) ; `SA` = partage à l'identique du dérivé. `sampling+` et `nc-sampling+` sont d'anciennes licences à éviter.
- `license_type=commercial,modification` **inclut les licences BY et BY-SA** : l'attribution reste obligatoire dans le livrable. Pour zéro obligation : `license=cc0,pdm`.
- CC0 ne couvre que le droit d'auteur : droit à l'image d'une personne, marque ou œuvre visible dans une photo restent à vérifier.
- `duration` est en **millisecondes**.
- Les fichiers vivent chez les sources : liens qui meurent → **télécharger et archiver** avec le fichier de crédits.
- Ne pas boucler sur l'API : 1 000 requêtes par jour et par IP, scraping interdit. Mettre les réponses en cache.

## Liens
- [[SFX - Licences]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Placement des bruitages sur une animation]] · [[SFX - Musiques libres suggérées]] · [[Banques d'assets libres]]
- [[Sync animation sur la musique (pipeline librosa)]] · [[Rythme et sync audio]]
- Outils : [[FFmpeg]] (normaliser et convertir les sons), [[Remotion]], [[After Effects]]
- Source : [[Openverse]]

## 💎 À retenir
- SFX libres : `GET /v1/audio/?q=<mot>&license=cc0&length=shortest` ; **ne pas** mettre `category=sound_effect` (0 résultat sur Freesound).
- Anonyme : **20 par page, 240 résultats, 100/min, 1 000/jour par IP** ; 429 avec `retry-after` au-delà.
- Garder systématiquement `attribution` + `foreign_landing_url` + `license_url` à côté du fichier : le script `openverse_sfx.py` le fait.
- `url` Freesound = aperçu MP3 128 kb/s ; l'original est ailleurs.
