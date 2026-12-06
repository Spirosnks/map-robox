---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/motion-broll
licence: MIT (Geist OFL, icônes Lucide ISC)
tags: [motion, b-roll, talking-head, cutaway, transcription, prores, alpha, morph, curseur]
---
# Motion B-roll

> Transforme une vidéo face caméra + sa transcription en **clips motion graphics calés sur les mots** de l'orateur, dans un style « une seule forme qui ne coupe jamais » : une forme qui morphe (taille, rayons, couleur) d'état en état, contenu échangé par un court flou, et un **curseur** qui déclenche chaque changement par de vrais clics et drags.

## Quand l'utiliser
- YouTube/podcast/tuto face caméra à enrichir de cutaways (produit, process, comparaison, chiffre, chapitre).
- Montage déjà en PiP (orateur dans une boîte) : panneau transparent dans l'espace vide.
- Pas pour une vidéo autonome sans orateur (→ explainers).

## Règles clés
**Interview (un seul tour)** : vidéo, transcription (SRT/VTT idéal ; sinon `faster-whisper` pour des timestamps par mot), **densité**, look, à éviter/inclure.
| Densité | Clips par minute |
|---|---|
| Light | 2–4, seulement les meilleurs moments |
| Medium (défaut) | 4–7 |
| Heavy | la plupart des lignes, courts retours au visage |

**Inspection** : `inspect_video.py` → `contact.png` (planche 4×4) + `video.json` (résolution, fps, sections `full` / `pip` / `black`, boîte du sujet, alerte si la boîte change). Les clips doivent avoir **la résolution et le fps de la vidéo**. Les temps de mots issus d'un SRT sont des **estimations ±0.2 s**.

**Plan validé avant tout code** : tableau `# | In–Out | ligne couverte | ce que fait la forme, sur quels mots | traitement | pourquoi`. Décision clé par clip :
- **Cutaway plein cadre** : l'orateur remplit le cadre et la ligne décrit quelque chose *à voir*. Durée = celle de l'idée (**3–10 s**), puis on rend le visage. Jamais dans **la première seconde du hook** ni sur une ligne personnelle/émotionnelle/d'opinion. **≥ ~2 s de visage** entre deux cutaways.
- **Panneau dans l'espace vide** : rendu transparent (`bg:null`) centré dans la zone libre, dimensionné pour éviter la boîte du sujet à tout instant. Peut durer **15 s+** en un morph continu.
- **Rien** : la ligne parle de l'orateur, ou trop près d'un autre clip.

**Contenu** : objets réels du sujet (dossier, terminal, fichier, produit, résultat) tirés des mots, mappés sur le vocabulaire d'interactions (pill + clic, progression, check, island de statut, carte avec drag, slider, toggle, onglets, chart + tooltip, recherche/filtre, fichier → drop, terminal qui tape, comparaison côte à côte, carte de chapitre). **Une idée par clip.** Rythme = la parole : **un changement par temps parlé, ~0.4–1.2 s d'écart**.

**Calage** : temps local du clip = temps du mot − in-point du clip. Changements importants sur le **premier ou dernier mot d'une cue** (l'estimation dérive à l'intérieur d'une cue).

**Style par défaut** : canvas `#E9E7E2`, encre `#0B0B0B`, composants blancs, un accent `#FF5A1F` ; panneaux sur vidéo sombre en formes claires `#F4F2EE`. Geist (UI), Geist Mono (code, fichiers, terminal), un seul jeu d'icônes à épaisseur unique. Ressorts avec au plus un minuscule dépassement ; bords avant et arrière sur ressorts différents (indicateurs qui s'étirent) ; la caméra zoome pour que chaque état remplisse le cadre.

**Rendu** : fps de la vidéo (`30000/1001` etc.), **4 sous-frames** par frame ; panneaux transparents → **`.mov` ProRes 4444 avec alpha** ; fichiers nommés par in-point (`04-master-prompt_0m32s40.mp4` = 0:32.40). Deux clips en parallèle sur machine multi-cœurs.

**Livrables** (`motion/out/`) : clips, `TIMING.md`, `preview.mp4` (vidéo + clips en cuts secs, audio d'origine), `viewer.html` (parcourir les clips), `compare.html` (avant/après synchronisé : côte à côte, empilé, ou wipe). Le preview est **pour relecture** : le montage final se fait dans l'éditeur de l'utilisateur.

## Patterns / Code
Exemple réel du dépôt (`examples/opus-aoe2/plan.json`, vidéo de 54 s, 6 clips) :
```json
{"id":"03","title":"Effort slider builds the castle","line":"“The results are gonna vary quite a lot…”",
 "in":25.8,"out":29.6,"kind":"full","file":"out/03-effort-slider_0m25s80.mp4"}
```
Clip 03 : le curseur drague un slider Low→Max de 2.15 à 3.3 s ; `M.crossTimes` calcule quand la valeur franchit chaque seuil, et chacune des 15 pièces d'un château pousse avec `M.S(t − CT[i], 17, 0.62)` (ressort vif à dépassement). Voir [[Motion B-roll - API du moteur]].

## Pièges à éviter
- Pas de `will-change` sur ce que la caméra agrandit (texte flou).
- Texte qui change dans un conteneur qui morphe : timings d'entrée/sortie propres (`M.vis` `din/lin/lout`), sinon ancien et nouveau se superposent.
- Labels en `mix-blend-mode: difference` : le blend doit être sur leur propre calque ; un parent filtré les isole.
- Éléments qui glissent sous un surlignage : ressorts `M.FAST`, sinon la ligne surlignée reste vide un instant.
- Curseur toujours dans le cadre, à tous les zooms, y compris pendant les morphs.
- Un clip se termine en tenant son dernier état ; le composite tient la dernière frame si le slot est plus long.
- **Bannis** : easing rebondissant, particules, glows, dégradés sur l'UI, icônes d'épaisseurs mixtes, temps mort, look template, données inventées.
- `setup.sh` exige un FFmpeg avec `prores_ks` (standard sous Homebrew) sinon les panneaux échouent.

## Liens
[[B-roll - Cutaways motion sur une vidéo face caméra]] · [[Motion B-roll - API du moteur]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[FFmpeg]] · [[Rythme et sync audio]] · [[Sound effects (passe son mesurée)]] (cue list depuis `plan.json`) · [[Object separation (SAM 2)]]

## 💎 À retenir
La décision éditoriale compte plus que l'anim : **cutaway plein cadre seulement quand la ligne montre quelque chose**, jamais dans la 1re seconde du hook ni sur l'émotion, ≥ 2 s de visage entre deux, panneau alpha quand le montage laisse de la place. Côté anim : **une forme, jamais de cut, un changement par temps parlé (0.4–1.2 s), le curseur comme moteur narratif**.
