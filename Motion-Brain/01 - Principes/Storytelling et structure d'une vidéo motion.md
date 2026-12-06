---
type: principe
source: multi (mattypark/Motion-graphics-skill, whaleyxbt/claude-motion, LottieFiles/motion-design-skill) + complément
url: https://github.com/mattypark/Motion-graphics-skill
licence: notes originales
tags: [principe, storytelling, structure, hook, cta, storyboard, explainer]
---
# Storytelling et structure d'une vidéo motion

> Comment structurer une vidéo motion design de 15 à 90 s : hook, problème, solution, preuve, CTA ; un moment héros ; un budget de secondes et de mots ; et la micro-narration à l'échelle d'un seul mouvement.

## Quand l'utiliser
Au brief et au storyboard, avant toute animation.

## Règles clés

### Macro-structure (vidéo courte)
**Hook (0-3 s) → Problème → Solution → Preuve → CTA** (mattypark).
| Bloc | Part d'une vidéo de 30 s (complément) | Contenu |
|---|---|---|
| Hook | 0-3 s | affirmation forte, question, résultat d'abord, rupture de pattern, surprise visuelle frame 1 ; **pas d'intro logo** |
| Problème | 3-8 s | la douleur, concrète |
| Solution | 8-18 s | le produit/l'idée, en **résultats** (« gagnez 5 h/semaine ») |
| Preuve | 18-26 s | vraie UI, chiffres, témoignages, avant/après |
| CTA | 26-30 s | une seule action, montrée + dite, ≥ 2 s à l'écran, logo tenu ~1,5 s |

### Un moment héros
- **Un seul moment héros par vidéo** ; on y construit, on ne le grille pas tôt (claude-motion : l'iris + l'impact à 16,4 s sur 22 s, soit ~75 %).
- Un seul accent élastique, un seul riser, un seul impact (claude-motion).
- En sim musicale : placer le drop vers **~40 %** du clip (claude-motion `beats.py`).
- Construction en **build-up** : bas → montée → pic → retombée (LottieFiles).

### Budget
- Une idée par plan ; texte ≤ 6-8 mots/plan.
- VO ≈ 2,3-2,6 mots/s : 15 s ≈ 35 mots, 30 s ≈ 70, 60 s ≈ 140 → [[Motion Video Director - Voix off ElevenLabs]].
- Rythme : reels 0,5-2 s/plan, explainers 2-5 s/idée ; varier rapide-rapide-tenu.
- **Dans le doute, plus long et moins animé** : la version 15 s de claude-motion flashait le texte, la 22 s fonctionne.

### Storyboard en nombres
Écrire les beats en secondes dans un fichier (`timeline.json` / `beats.json`) **avant** de coder : `s1.title 0.4`, `s1.exit 3.2`… C'est le storyboard, et image + son + revue le lisent (claude-motion). Shot list par plan : temps, ligne VO, visuel, mouvement, transition, SFX, texte (mattypark).

### Micro-narration (chaque mouvement)
Même une animation de 200 ms a **setup → action → résolution** ; version 4 actes : anticipation (10-20 %) → action (30-50 %) → réaction (10-20 %) → résolution (20-30 %) (LottieFiles).

### Faire comprendre
- Chapitres + une légende d'une ligne par étape + **labels avec de vrais chiffres** = une explication, pas juste du « eye candy » (claude-motion sims).
- Montrer la vraie UI simplifiée (zoom, masque, surlignage) plutôt qu'une UI inventée (mattypark).
- Objets persistants qui changent de rôle = continuité narrative (claude-motion).

### Frame 0 et premier contact
Frame 0 = vignette en autoplay muet : déjà pleine et belle, jamais noire (claude-motion). Les 3 premières secondes décident du visionnage.

## Patterns / Code
Exemple de timeline (claude-motion, 22 s) :
```json
{ "fps": 60, "duration": 22,
  "s1": { "spark": 0.15, "line1": 0.4, "line2": 0.9, "exit": 3.2, "flipEnd": 4.4 },
  "s2": { "drawOn": 4.02, "steps": [5.6, 6.7, 7.8, 8.9], "exit": 11.0 },
  "s3": { "rewind": 11.25, "climb": 13.1, "arrive": 14.1, "exit": 16.0 },
  "s4": { "merge": 16.1, "irisIn": 16.4, "irisOut": 16.95, "line1": 17.5, "footer": 18.9 } }
```

## Pièges à éviter
- Logo en ouverture.
- Lister des fonctionnalités au lieu de bénéfices.
- Plusieurs climax.
- Coder avant d'avoir la VO / la timeline.

## Liens
[[Transitions]] · [[Rythme et sync audio]] · [[Timing et durées]] · [[Général - Brief à rendu motion design]] · [[Motion Video Director - Direction, montage et intensité]] · [[Principes - index]]

## 💎 À retenir
Hook ≤ 3 s, une idée par plan, un seul moment héros vers les 2/3-3/4, CTA ≥ 2 s ; le storyboard s'écrit en secondes dans un JSON avant tout code.
