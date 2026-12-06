---
type: outil
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/blob/main/skills/sound-effects/LICENSES.md
licence: MIT (doc) · CC0 1.0 (sons fournis)
tags: [audio, sfx, musique, licences, cc0, mixkit, content-id, droits]
---
# SFX - Licences

> Ce qu'on peut faire avec chaque source de sons et de musique gratuite (Freesound, Kenney, Mixkit, Pixabay, Sonniss, YouTube Audio Library), selon le cas d'usage, et la procédure de vérification à refaire **à chaque vidéo**. Synthèse de `LICENSES.md`, `MUSIC.md` et de l'étape 0 de [[Sound effects (passe son mesurée)]] (vérifié par l'auteur le 13 oct. 2026 — les termes peuvent changer).

## Quand l'utiliser
Avant tout export final, et dès qu'on ajoute un son ou une musique hors kit ; indispensable pour du client, de la pub, de la TV, un jeu ou un template redistribué.

## Règles clés
| Source | Autorise | N'autorise pas |
|---|---|---|
| **Freesound CC0** | tout, sans crédit (vérifier la page *de chaque son*) | — (CC-BY = crédit obligatoire ; **CC-BY-NC jamais en commercial**, exclu du dépôt) |
| **Kenney** (packs audio) | tout (CC0, License.txt du pack) | — |
| **Mixkit SFX** (`mixkit.co/license/#sfxFree`) | web, réseaux, podcasts, jeux, films, CD/DVD, TV/radio ; YouTube monétisé ; pas de crédit | redistribuer le fichier seul **ou dans un outil/template** ; l'enregistrer auprès d'un service de droits |
| **Mixkit musique** (`mixkit.co/license/#musicFree`) | YouTube, réseaux, pubs en ligne, podcasts, éducation, commercial | **CD/DVD, TV/radio, jeux vidéo**, remix / piste musique seule, s'en déclarer l'auteur, **Content ID** |
| **Pixabay sons** | vidéos commerciales sans crédit | redistribution autonome ; bloque les téléchargements non-navigateur → l'utilisateur télécharge lui-même |
| **Sonniss #GameAudioGDC** | libre de droits, YouTube monétisé, sans crédit | redistribution brute, **entraînement IA/ML** ; usage local uniquement |
| **YouTube Audio Library** | vidéos YouTube (monétisées) ; crédit parfois requis (indiqué à côté de la piste) | redistribution ; accessible uniquement dans YouTube Studio |
| **Epidemic, Artlist…** (payants) | ce que couvre l'abonnement (chaînes, période) | hors abonnement |

**Politique du dépôt**
- Seuls **CC0** et **Mixkit Free License** comptent comme « libres et sûrs » ; le script signale tout le reste comme LICENCE UNKNOWN.
- Les fichiers Mixkit ne sont **jamais stockés** dans la skill : téléchargés dans le projet de l'utilisateur à l'exécution (car Mixkit interdit la redistribution « dans un outil ou template »).
- Musique : demander d'où vient la piste ; sans `--music-license`, `SOUND.md` marque **LICENCE NOT CONFIRMED**.
- Conflits détectés automatiquement par `--use-case` : musique Mixkit + TV/radio/jeu/CD/DVD ; SFX Mixkit + template/outil/asset pack/stock.

**Procédure (étape 0, à chaque vidéo)**
1. Demander le cas d'usage (YouTube, Instagram, TikTok, pub en ligne, podcast, client, TV/radio, jeu, CD/DVD, template/outil).
2. Ouvrir la page de licence **actuelle** de chaque source réellement utilisée (celles de `CREDITS.txt` + la musique) ; pour Freesound, la page de chaque son.
3. Une ligne par source : « Vérifié aujourd'hui : Mixkit Stock Music Free License, inchangée, YouTube autorisé. » Si changement ou usage non autorisé : nommer le son/la piste et le remplacer **avant** export.

## Patterns / Code
Ligne de crédit suggérée (description YouTube/Instagram/TikTok) :
```
Sound effects: "Whoosh" by qubodup (https://freesound.org/people/qubodup/sounds/60013/), CC0; …
Sound-pass approach: Vox (@Voxyz_ai).
```
`CREDITS.txt` est généré à chaque passe : crédit optionnel pour CC0, mais **preuve d'origine** si une plateforme signale l'audio. Réclamation Content ID sur un son libre → contester en liant la page source ; pour Mixkit, transférer la réclamation à Mixkit (adresse donnée dans `MUSIC.md`).

## Pièges à éviter
- Considérer une licence inconnue comme « probablement OK » : interdit, on nomme le son et on bloque la publication.
- Utiliser de la musique Mixkit dans une **pub TV**, un **jeu** ou un **CD** : interdit.
- Livrer un template/kit client contenant des SFX Mixkit : interdit (redistribution).
- Oublier que CC-BY exige un crédit en description.
- (complément) Ces tableaux reflètent les termes au 13 oct. 2026 selon l'auteur du dépôt ; ce ne sont pas des conseils juridiques.

## Liens
[[SFX - Bibliothèque et top picks]] · [[SFX - Musiques libres suggérées]] · [[Sound effects (passe son mesurée)]] · [[SFX - Placement des bruitages sur une animation]]

## 💎 À retenir
**CC0 (Freesound filtré, Kenney) = zéro souci, même dans un repo. Mixkit = OK en vidéo web/réseaux mais jamais redistribué, et sa musique jamais en TV/jeu/CD ni Content ID.** Vérifier la page de licence de chaque source utilisée à chaque vidéo, et garder `CREDITS.txt` comme preuve.
