---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/object-separation
licence: MIT (modèles SAM 2.1 téléchargés depuis Hugging Face, licence propre à Meta)
tags: [rotoscopie, detourage, masque, sam2, python, video, local]
---
# Object separation (SAM 2)

> Détoure un sujet (personne, produit, main) dans une vidéo **en local** avec SAM 2.1 (Segment Anything 2, Meta) via `transformers`. Sortie : la vidéo avec le sujet teinté en vert (pour vérifier ce qui a été pris) + **un masque PNG par frame**, réutilisable ensuite (changement de fond, texte derrière le sujet, effets).

## Quand l'utiliser
- Rotoscopie rapide sans After Effects / Roto Brush, sans upload.
- Préparer un composite « texte derrière la personne », un fond remplacé, un glow sur un produit.
- Masques durs : très propres sur objets et mains, moins sur les cheveux fins.

## Règles clés
**Installation** (dans un dossier jetable) : Python 3.10+, FFmpeg ; `python3 -m venv .object-separation` puis `pip install torch transformers opencv-python-headless pillow numpy`. Windows + NVIDIA : installer d'abord le torch CUDA depuis pytorch.org.

**Choix du modèle selon la machine (scan obligatoire, annoncé à l'utilisateur)**
| Machine | Modèle | Téléchargement |
|---|---|---|
| GPU NVIDIA ≥ 12 Go | `facebook/sam2.1-hiera-large` | 898 Mo |
| GPU NVIDIA < 12 Go, ou Apple Silicon (MPS) | `facebook/sam2.1-hiera-base-plus` | 323 Mo |
| CPU seul | `facebook/sam2.1-hiera-tiny` | 156 Mo |
- CPU : **~5 s par frame** (10 s à 30 fps ≈ 30 min), < 2 Go de RAM. Sur clip long sans GPU, proposer de ne traiter que la partie utile.
- Largeur de travail **W = 960** : SAM 2 redimensionne lui-même à 1024, donc réduire davantage n'accélère pas.

**Points de clic** sur la frame START (grille annotée tous les 80 px / 60 px pour les choisir) : 2–3 points label `1` sur le sujet, points label `0` sur ce qui doit être exclu (doigts qui tiennent le produit, emballage, table). Coordonnées en pixels de l'image 960 de large.

**Propagation par blocs de 60 frames** pour limiter la mémoire ; chaque bloc repart du **dernier masque** du précédent (`input_masks`). Tester d'abord ~20 frames, vérifier, puis lancer tout.

**Rendu de contrôle** : teinte verte BGR `(20, 255, 57)` à 35 %, glow (gradient morphologique 7×7, flou 37×37 ×2.5), liseré clair `(220, 255, 200)` ; audio d'origine remuxé.

## Patterns / Code
```python
VIDEO = "clip.mp4"
START, END = 0, 89            # frames (vidéo à fréquence constante obligatoire)
PTS = [[480, 270], [100, 60]] # en pixels sur l'image 960 de large
LBL = [1, 0]                  # 1 = sujet, 0 = PAS le sujet

model = Sam2VideoModel.from_pretrained(MODEL).to(dev).eval()
proc  = Sam2VideoProcessor.from_pretrained(MODEL)
s = proc.init_video_session(video=frames, inference_device=dev, video_storage_device="cpu",
                            inference_state_device="cpu", dtype=torch.float32)
proc.add_inputs_to_inference_session(inference_session=s, frame_idx=0, obj_ids=1,
                                     input_points=[[PTS]], input_labels=[[LBL]])
with torch.inference_mode():
    model(inference_session=s, frame_idx=0)
    for o in model.propagate_in_video_iterator(s, start_frame_idx=0):
        m = proc.post_process_masks([o.pred_masks], original_sizes=[[H, W]], binarize=True)[0]
```
Masques écrits dans `work/masks/subject/00000.png` (blanc = sujet) ; vidéo de contrôle `work/separated.mp4`.

## Pièges à éviter
- **Vidéo à fréquence variable** (smartphone) : convertir d'abord. Le dépôt donne `ffmpeg -i in.mp4 -vsync cfr -r 30 out.mp4` ; (complément) `-vsync` est déprécié dans les FFmpeg récents → `-fps_mode cfr`.
- Tout ce qui est attaché au sujet compte comme sujet (emballage, film plastique) → point label 0 dessus.
- Vert qui déborde → ajouter un point 0 et relancer ; partie manquante → ajouter un point 1.
- Vérifier début, milieu et chaque moment où une main/objet passe devant.
- **Contradiction README/SKILL** : le README annonce « le sujet séparé sur un nouveau fond », le SKILL.md ne produit qu'une **surbrillance verte** + masques ; le nouveau fond est une étape suivante à demander.
- Nettoyage : supprimer `.object-separation/` et `~/.cache/huggingface/hub/models--facebook--sam2.1-hiera-*`.
- (complément) Pour un composite propre (cheveux, flou de bougé), adoucir/éroder le masque ou passer par un matting dédié ; le masque binaire SAM 2 crénelle sur les bords fins.

## Liens
[[Motion B-roll]] · [[FFmpeg]] · [[After Effects]] (Roto Brush, alternative manuelle) · [[Blender]] (compositing avec masques) · [[Remotion]] (incruster les masques en `<Img>` par frame)

## 💎 À retenir
Rotoscopie locale « deux clics » : 2–3 points positifs + points négatifs sur les intrus, propagation par blocs de 60 frames reseedés par le dernier masque, modèle choisi selon le GPU (large / base-plus / tiny). Les **masques PNG par frame** sont le vrai livrable : ils transforment la vidéo en deux calques pour tout effet ultérieur.
