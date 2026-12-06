---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [sound-design, loudness, color, composition, safe-zones, qa]
---
# Motion Video Director — Son, couleur et QA

> Règles de sound design et de mix (−14 LUFS), de couleur et de composition (60-30-10, contraste, safe zones 9:16) et la checklist de livraison.

## Quand l'utiliser
Mix final, style board, et juste avant d'envoyer le fichier.

## Règles clés

### Sound design
- **Trio** : riser (montée) → impact (coup) → whoosh (mouvement/transition). Superposer sub/grave + médium punch + aigu « air ».
- Gros/lourd = plus grave et plus lent ; petit/rapide = plus aigu et court. Longueur du SFX = durée du mouvement ; **transitoire sur la frame de pic visuel (±1 frame)**.
- Mapping : clics/pops/ticks → interface ; swish/whoosh → mouvement et textes qui volent ; riser → avant une révélation ; sub drop/boom → gros coup/logo ; glitch → effets glitch ; obturateur → flash/freeze ; papier/sticker → papier déchiré ; stinger → changement de section ; ambiance → réalisme.
- Intensité 1-2 : pas de SFX partout ; intensité 5 : presque chaque temps, avec des échantillons variés.
- **Mix** : VO **10-15 dB au-dessus** de la musique ; ducking (sidechain) ; passe-haut sur les SFX qui encombrent la voix ; couper la musique sur les barres de mesure.
- **Loudness** : −14 LUFS intégré (réseaux/YouTube), true peak ≤ −1,5 dBTP, en 2 passes : `loudnorm=I=-14:TP=-1.5:LRA=11`. Sources : Freesound (CC0 d'abord), ElevenLabs SFX.

### Couleur & composition
- **60-30-10** : dominante / secondaire / accent (accent réservé aux CTA et surlignages).
- Contraste texte **≥ 4,5:1** (WCAG AA ; ≥ 3:1 gros texte) ; vérifier en niveaux de gris.
- Complémentaires pour le punch (teal/orange), analogues pour le calme, monochrome + 1 accent pour le premium ; dériver teintes/ombres de la marque plutôt qu'inventer des teintes.
- Peaux naturelles à l'étalonnage ; un seul LUT/courbe pour tout le projet.
- Règle des tiers, headroom, espace dans la direction du regard, espace négatif pour le texte, symétrie pour les plans héros.
- **Safe zones 9:16 (1080×1920)** : rien d'important dans les **~220 px du haut, ~420 px du bas, ~140 px à droite** (UI des plateformes) ; captions vers **60-70 % de la hauteur**.

### Checklist QA
- [ ] Plan et preview approuvés (consignés)
- [ ] Hook ≤ 3 s ; CTA visible ≥ 2 s
- [ ] VO = MP3 final ; diff transcript/script propre
- [ ] Captions = VO, sans faute, en safe zone, contraste ≥ 4,5:1
- [ ] SFX synchro ±1 frame, VO intelligible, −14 LUFS / −1,5 dBTP
- [ ] Pas de halo de détourage, pas de flicker, pas de frame perdue ; `ffprobe` durée/fps/résolution OK
- [ ] H.264 yuv420p, AAC 48 kHz, `-movflags +faststart`
- [ ] Planches contact vérifiées sur toute la durée
- [ ] Licences complètes dans `manifest.json` (aucun `reference-only` sans accord) ; licences de polices à côté des polices et dans les crédits
- [ ] Aucune clé API dans un log, manifest, script ou crédit
- [ ] Versions verticales = re-mises en page natives
- [ ] `PROGRESS.md` en `Phase: DONE` ; proposer de mettre `cache/` à la corbeille (jamais de suppression définitive)

## Patterns / Code
```bash
# Mesure (passe 1) puis normalisation (passe 2) — complément sur la syntaxe 2 passes
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=<..>:measured_TP=<..>:measured_LRA=<..>:measured_thresh=<..>:offset=<..>:linear=true out.wav
# Export final
ffmpeg -i video.mp4 -i out.wav -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -ar 48000 -b:a 192k -movflags +faststart final.mp4
```

## Pièges à éviter
- Mettre un SFX sur chaque mot en intensité 1-2.
- Viser −14 LUFS avec un true peak à 0 : l'encodage AAC dépasse (garder de la marge, voir [[Claude Motion - Sound design procédural]] qui vise −2 dBFS avant AAC).

## Liens
[[Rythme et sync audio]] · [[Couleur et contraste]] · [[Composition et hiérarchie]] · [[FFmpeg]] · [[Motion Video Director - index]]

## 💎 À retenir
VO +10-15 dB sur la musique, −14 LUFS / −1,5 dBTP, accent = 10 % de l'image, safe zones 9:16 haut 220 / bas 420 / droite 140 px.
