---
type: source
source: WordPress/openverse
url: https://api.openverse.org/v1/
licence: médias sous licences CC ou domaine public individuelles ; code MIT (complément, dépôt non consulté)
tags: [source, openverse, assets, creative-commons, cc0, api, sfx]
---
# Openverse

> Moteur de recherche et API publique de médias sous licences ouvertes (images, audio), projet WordPress (ex-CC Search). **API consultée en direct le 7 déc. 2026** : requêtes anonymes de recherche (audio et images), détail, forme d'onde, statistiques, erreurs de limites, et lecture du schéma OpenAPI (`/v1/schema/`).

## Quand l'utiliser
Recherche automatisée d'images et de sons libres **avec crédit prêt à coller**, pour maquettes, explainers et B-roll ; en particulier des bruitages CC0 venant de Freesound.

## Règles clés
**Contenu**
| Élément | Détail vérifié |
|---|---|
| Documentation | `https://api.openverse.org/v1/` (ReDoc), schéma à `/v1/schema/` |
| Recherche | `/v1/audio/`, `/v1/images/` ; filtres `license`, `license_type`, `source`, `extension`, `category`, `length` (audio), `aspect_ratio` et `size` (images) |
| Par média | détail, `related`, `thumb`, `waveform` (audio, ≈ 1 000 points) |
| Sources audio | 3 : `wikimedia_audio` ≈ 4,0 M, `jamendo` ≈ 645 k, `freesound` ≈ 592 k |
| Sources images | 52 : `flickr` ≈ 537 M, `inaturalist` ≈ 266 M, `wikimedia` ≈ 91 M, `rawpixel` ≈ 1,3 M… |
| Accès anonyme | 20 par page, 240 résultats par requête, 100 requêtes/min, 1 000/jour **par IP** |
| Authentification | OAuth2 `client_credentials` (`/v1/auth_tokens/register/` puis `/token/`), e-mail à vérifier ; lue dans le schéma, non exécutée |
| Conditions | scraping interdit ; accès élargi sur demande |

**Qualité : 4/5**
- ➕ Sans clé, rapide, filtres de licence fiables (une licence inconnue renvoie un 400 clair), champ `attribution` prêt à l'emploi, en-têtes de quota explicites.
- ➖ Seulement 3 sources audio ; pas de filtre de durée exacte ; `category=sound_effect` inutilisable pour Freesound (catégorie nulle) ; le fichier Freesound exposé est un aperçu MP3 128 kb/s ; métadonnées de licence dépendantes des sources ; quota par IP vite épuisé sur une IP partagée ; chiffres des limites authentifiées non publiés.

## Patterns / Code
```bash
curl -s 'https://api.openverse.org/v1/audio/?q=whoosh&license=cc0&length=shortest&page_size=5'
```
Script testé du vault : `05 - Audio & Assets/scripts/openverse_sfx.py` (recherche, téléchargement, `CREDITS.md` + `credits.json`).

## Pièges à éviter
- Les fichiers sont hébergés par les sources (`cdn.freesound.org`, Wikimedia, Jamendo, Flickr) : un réseau restreint peut autoriser l'API et bloquer le téléchargement (cas de l'environnement de rédaction : téléchargement Freesound non validé de bout en bout).
- Openverse ne garantit pas les droits : relire la page d'origine.

## Liens
Notes dérivées : [[Openverse API]] · [[Banques d'assets libres]] · [[SFX - Licences]] · [[SFX - Bibliothèque et top picks]] · [[Liens web à compléter]]

## 💎 À retenir
**À quoi ça sert pour nous** : la voie la plus simple pour des **SFX CC0 crédités automatiquement** (Freesound via Openverse, sans compte), et des textures CC0 (rawpixel). Limites anonymes : 20 / 240 / 100 par minute / 1 000 par jour. Note 4/5.
