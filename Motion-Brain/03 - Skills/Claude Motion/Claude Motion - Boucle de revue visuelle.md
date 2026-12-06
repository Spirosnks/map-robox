---
type: skill
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT
tags: [review-loop, contact-sheet, qa, remotion]
---
# Claude Motion — Boucle de revue visuelle

> Un agent ne peut pas regarder une vidéo, mais il peut regarder des images : rendre un draft, générer une planche contact avec une vignette par beat, la passer à une checklist, corriger, recommencer. Obligatoire avant de dire « c'est fini ».

## Quand l'utiliser
Après chaque changement visuel ou de timing, et avant toute livraison.

## Règles clés
**Boucle**
1. `npm run draft` → rendu demi-résolution `out/draft.mp4`.
2. `npm run sheet` → une frame par beat de la timeline, **0,3 s après le beat** (mouvement stabilisé), tuiles 4×2 dans `out/sheets/beats-N.png`, horodatées.
3. Ouvrir chaque planche, passer la checklist.
4. Zoomer : `npm run sheet -- --from 3 --to 5 --every 0.2` (scrubber une transition), `npm run sheet -- 3.7 3.75 3.8` (instants exacts), `npm run still -- out/still.png --frame=222` (pleine résolution).
5. Corriger → retour en 1. S'arrêter quand un passage complet ne trouve rien.
6. Final : `npm run build`, planche sur le MP4 final, `npm run wave`.

**Checklist**
- *Composition* : un point focal par frame (si deux se disputent, l'un attend) ; aucune collision, surtout pendant les transitions (sortant + entrant) ; safe area ~60 px ; frame 0 = vraie image.
- *Type* : rien de rogné par un masque/conteneur/bord ; message clé lisible en vignette réduite à largeur de téléphone ; texte immobile quand il doit être lu.
- *Timing* : chaque état lisible tient assez (une tuile en milieu de hold où le texte bouge encore = hold trop court) ; scènes qui se chevauchent ; sorties plus rapides que les entrées.
- *Cohérence* : couleurs de la palette uniquement ; même élément = même apparence partout.
- *Son* : transitoires sur les lignes de beat ; **−14 LUFS ±1, true peak ≤ −1 dBFS**.

**Rapport** : dire ce qui a été vérifié, ce qui a été corrigé, quelle planche le montre. Ne jamais revendiquer une correction non re-rendue et non regardée.

## Patterns / Code
Exemple réel (galerie « 01 · Effort ») : après l'allongement 15 → 22 s, la revue a détecté la barre de prompt qui heurtait le titre sortant à 3,7 s → corrigé avant livraison.

## Pièges à éviter
- Capturer pile sur le beat : on voit le mouvement en cours, pas l'état posé (d'où +0,3 s).
- Se contenter de la planche par beat : les collisions arrivent souvent *entre* deux beats → `--every 0.2` sur les transitions.

## Liens
[[Général - Boucle de revue par planches contact]] · [[Composition et hiérarchie]] · [[Claude Motion - index]] · [[Motion Video Director - Pipeline de production]]

## 💎 À retenir
Une tuile par beat à +0,3 s, une checklist en 5 blocs, et la règle d'honnêteté : rien n'est corrigé tant que ce n'est pas re-rendu et regardé.
