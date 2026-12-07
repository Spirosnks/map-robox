---
type: workflow
source: iart-ai/lower-thirds-skills
url: https://github.com/iart-ai/lower-thirds-skills
licence: MIT
tags: [workflow, lower-third, alpha, obs, prores-4444, webm, stream, playwright, ffmpeg]
---
# iArt - Lower third transparent pour OBS et montage
> Du nom de l'intervenant au fichier vidéo transparent posé dans OBS, Premiere, Resolve ou Final Cut. Règles de design : [[iArt - Habillage - Lower thirds]].

## Quand l'utiliser
Podcast filmé, live, interview : une carte nom + fonction par intervenant, réutilisable.

## Règles clés
- La **destination** fixe le format : OBS → WebM VP9 alpha ; logiciel de montage → ProRes 4444 `.mov` ; monteur sans alpha → MP4 sur fond vert.
- Première et dernière images vides ; maintien immobile.

## Patterns / Code
1. **Recueillir** : orthographe exacte des noms et fonctions, destination, résolution et cadence du programme (défaut 1920×1080, 30 fps).
2. **Remplir `CARDS`** dans le gabarit (une entrée par intervenant) ; déclarer les polices dans `FONTS` ; marge `SAFE` 6 %.
3. **Contrôler sans rendre** : `--check` (texte qui déborde, zone sûre), `--stills 3s` (image pendant le maintien), `--sheet 0.1 --in/--out` (planche de l'entrée et de la sortie).
4. **Regarder les images** : nom lisible sur fond clair et sombre, rien hors zone, noms longs réduits par `fit()`, chiffres alignés.
5. **Rendre** chaque carte (`--card N`, `--scale 2` pour de la 4K).
6. **Intégrer** :
   - OBS, *Media Source* : pas de boucle, « redémarrer à l'activation », raccourci Afficher/Masquer.
   - OBS, *Browser Source* : `page.html?obs&card=0`.
   - Premiere / Final Cut : importer le `.mov` ProRes 4444 sur une piste au-dessus.
   - Resolve : même fichier ; si un halo apparaît, mode alpha du clip sur *Straight*.
7. **Archiver** le gabarit rempli avec le projet : une correction de nom = une ligne modifiée et un nouveau rendu.

Équivalent en Remotion : [[Remotion - Overlay transparent pour monteur]].

## Pièges à éviter
- Livrer du WebM alpha à Premiere : il ne le lit pas.
- HEVC alpha pour Safari : encodable seulement sur macOS.
- Police à chiffres elzéviriens pour une date ou un score.

## Liens
[[Remotion - Overlay transparent pour monteur]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[FFmpeg]] · [[iArt - Face caméra - B-roll et talking head]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Demander la destination avant tout, contrôler par `--check` et planche d'entrée/sortie, livrer WebM VP9 pour OBS et ProRes 4444 pour le montage, avec des images vides aux deux bouts.
