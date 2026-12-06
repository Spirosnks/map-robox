---
type: outil
source: synthèse (complément)
url: https://api.openverse.org/v1/
licence: variable selon la banque
tags: [motion, assets, sfx, musique, images, icônes, lottie, licences, creative-commons]
---
# Banques d'assets libres

> Panorama des sources d'images, sons, musiques, icônes et animations **gratuites ou libres** utiles en motion design, avec la question qui compte : **puis-je l'utiliser pour un client, le modifier, sans créditer ?** ⚠️ Note de **(complément)** : licences et conditions évoluent, **toujours vérifier la page de licence au moment du téléchargement**.

## Quand l'utiliser
- Maquettes, animatics, projets perso/éducatifs, et livrables clients **après vérification de licence**.
- Pour l'automatisation de la recherche multi-sources sous CC : [[Openverse API]].

## Règles clés

### Lire une licence en 10 secondes
| Licence | Commercial | Modifier | Créditer | Verdict motion client |
|---|---|---|---|---|
| CC0 / Domaine public (PDM) | ✅ | ✅ | non requis | idéal |
| CC BY | ✅ | ✅ | **oui** | OK si crédit dans le livrable |
| CC BY-SA | ✅ | ✅ | oui + même licence pour l'œuvre dérivée | délicat (le film devient BY-SA ?) → éviter |
| CC BY-ND | ✅ | ❌ | oui | inutilisable dès qu'on anime/recadre |
| CC BY-NC (-SA/-ND) | ❌ | selon | oui | interdit pour pub / client / chaîne monétisée |
| Licence maison (Pixabay, Unsplash, Pexels, Mixkit…) | généralement ✅ | ✅ | non requis | lire les exclusions (revente brute, marques, personnes identifiables) |

### Sources par type (complément, à vérifier)
| Type | Sources | Licence typique / remarque |
|---|---|---|
| Recherche multi-sources CC | **Openverse** | voir [[Openverse API]] ; filtrer `license_type=commercial,modification` |
| Photos / vidéos | Unsplash, Pexels, Pixabay, Wikimedia Commons | licences maison permissives ; Commons = CC variées |
| SFX | Freesound (CC0/BY/BY-NC par son), Pixabay Sound Effects, Mixkit, Sonniss GDC bundles, BBC Sound Effects (RemArc, usage non commercial) | Freesound : **filtrer CC0** pour éviter les crédits |
| Musique | Free Music Archive, Pixabay Music, YouTube Audio Library, Incompetech (CC BY), ccMixter | vérifier Content ID et l'attribution exigée |
| Icônes / vecteurs | Heroicons, Lucide, Phosphor, Tabler (MIT/ISC), Material Symbols (Apache 2.0), unDraw | open source : conserver la notice de licence |
| Animations Lottie | LottieFiles (free animations, licence « Lottie Simple License »), IconScout (variable) | vérifier la licence par animation ; voir [[Lottie]] |
| Polices | Google Fonts (OFL), Fontshare (licence ITF gratuite) | OFL : usage commercial OK, ne pas revendre la police |
| Textures / 3D / HDRI | Poly Haven (CC0), ambientCG (CC0), Kenney (CC0) | parfait pour [[Blender]] / [[Three.js]] |

### Hygiène de projet
- Dossier `assets/_licences/` : pour chaque fichier, URL d'origine + capture/texte de licence + date + crédit.
- Fichier `CREDITS.md` / description vidéo générés depuis ces métadonnées.
- Normaliser les sons avant montage (WAV 48 kHz, crête −1 dBTP) avec [[FFmpeg]].

## Patterns / Code
```bash
# Convertir et normaliser un SFX téléchargé
ffmpeg -i whoosh.mp3 -ar 48000 -ac 2 -af "loudnorm=I=-16:TP=-1" whoosh.wav
# Couper le silence de début (seuil -50 dB)
ffmpeg -i hit.wav -af "silenceremove=start_periods=1:start_threshold=-50dB" hit_trim.wav
```

## Pièges à éviter
- « Gratuit » ≠ « libre » : beaucoup de sites gratuits interdisent la revente « en l'état » ou l'usage dans des logos/marques.
- Musique « libre » pouvant déclencher un **Content ID** YouTube (artistes ayant enregistré leurs titres) → garder la preuve de licence.
- Personnes reconnaissables, marques, œuvres d'art dans des photos libres : droits séparés de la licence photo.
- CC BY-SA dans un film : effet « viral » discutable → préférer CC0/BY.
- Licences qui changent (ex. plateformes qui passent d'un modèle libre à un modèle freemium) : la licence applicable est celle **au moment du téléchargement** → archiver la preuve.

## Liens
- [[Openverse API]]
- [[Rythme et sync audio]], [[Sync animation sur la musique (pipeline librosa)]]
- Outils : [[FFmpeg]], [[Lottie]], [[After Effects]], [[Blender]], [[Remotion]]
- Source : [[Openverse]]

## 💎 À retenir
- Client = **CC0 / PDM / CC BY / licences maison permissives** uniquement ; jamais NC, jamais ND si on anime.
- Freesound : filtrer CC0. Textures/HDRI : Poly Haven / ambientCG (CC0).
- Archiver URL + licence + date pour chaque asset ; générer les crédits automatiquement.
- Toutes les infos de cette note sont à revalider (complément).
