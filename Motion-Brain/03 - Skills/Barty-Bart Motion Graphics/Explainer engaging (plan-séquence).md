---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/explainer-engaging
licence: MIT
tags: [motion, explainer, plan-sequence, boucle, physique, camera, storytelling, html]
---
# Explainer engaging (plan-séquence)

> Une histoire visuelle en **un seul plan**, 10–30 s (12 s en boucle parfaite par défaut) : un **élément héros** (balle, curseur, fichier, bulle) traverse le workflow du produit disposé en « stations » sur une grande toile ; chaque station réagit à son passage, puis la caméra recule pour révéler tout le parcours avant de replonger au départ.

## Quand l'utiliser
- Explainer narratif, « comment ça marche » ludique, animation produit bouclable (landing, réseaux).
- Quand le produit a un workflow en 3–6 étapes (action utilisateur → ce que fait le produit → résultat).
- Plus long = **plus de stations, pas des stations plus lentes**.

## Règles clés
**1. Le héros** : un objet simple et lisible, qui ne disparaît jamais (il peut changer de forme un instant). Il doit s'insérer naturellement dans les stations (bouton de toggle, curseur de slider, touche, pin). Par défaut : balle blanche qui commence comme bouton d'un toggle.

**2. Stations (mécaniques)**
| Station | Le héros… | La station réagit |
|---|---|---|
| Toggle / bouton | est le bouton, ou appuie dessus | bascule, la couleur se remplit |
| Slider / progression | roule dessus comme curseur | valeur qui compte dans une tooltip, piste qui se remplit |
| Pile de notifications | tombe et rebondit sur chaque carte | chaque carte pop quand touchée, message qui raconte |
| Clavier / input | rebondit de touche en touche | touche enfoncée, lettres dans l'input |
| Liste / tableau | glisse le long des lignes | ligne surlignée, cochée ou triée |
| Graphique | devient le point de tête de la ligne | la ligne se trace derrière, barres qui montent |
| Chat | arrive comme bulle | la réponse se tape |
| Deploy / envoyer | est lancé par lui | toast ou URL |

Labels courts avec de l'esprit (`Slider · Reached 100`, `Gravity · Something is falling`, `Messages · What now?` puis `retry`).

**3. Le monde** : une toile ~**3× le cadre**, stations en zig-zag (droite en haut, descente au milieu, retour en bas), positions fixes ; fond sombre avec grille de points discrète **qui bouge avec la caméra** (c'est elle qui rend les mouvements lisibles). Gravité vue de profil : les cartes de notification forment un escalier (décalage latéral > largeur de carte) ; clavier vu de face, petits arcs entre touches.

**4. Trajectoire du héros** (pure fonction de t, segments entre **points de contact calés sur les temps**)
- Roulé/glissé : `ease` ou ressort le long de la piste ; la valeur de la station dérive de la position.
- Sauts/chutes : parabole, `x` linéaire, `y = y0 + v·t + ½·g·t²`, résoudre `v` pour atterrir sur le temps suivant. **g constant** sur toute la vidéo.
- **Impacts** : squash **1.25 × 0.8 pendant ~60 ms** puis ressort ; stretch en vol selon la vitesse jusqu'à **1.15 × 0.9** ; petit enfoncement de l'objet touché.
- **Lancement final** : un long arc vers le départ, au **ralenti** : choisir la hauteur d'apex (le haut du parcours) → durée réelle de vol, puis déformer le temps pour remplir la fenêtre de révélation, le plus lent à l'apex (souvent 5–10×), p. ex. vitesse `1 − 0.9·sin(πu)^0.6`. Les stations se **réinitialisent à l'envers** pendant la tenue de révélation (valeurs qui redescendent, notifications qui partent, input qui s'efface), pas au moment du lancement.
- **Couture** : point de boucle = atterrissage sur la première station ; `seek(duration)` ≡ `seek(0)` (le squash d'atterrissage et la touche enfoncée apparaissent aussi à t=0). Son : rendu dans un `OfflineAudioContext` un peu plus long, queue au-delà de `duration` repliée au début.
- **Slot vide** : quand le héros quitte une station dont il faisait partie, la station garde un contour atténué de sa place, qui se remplit à son retour.

**5. Caméra** (« la partie difficile, à régler avant tout polish »)
- **Suivi** : cible = mélange de la position du héros (+ anticipation de ~**0.15 s** de sa vitesse) et d'une **ancre fixe** par station, lissé par un ressort critique (**ω ≈ 6**). Poids vers l'ancre : **0.7** pendant une interaction, **0.15** en chute/saut, **0.85** sur la tenue finale. Lissage = historique → **pré-calculé au chargement** (cadrage fixe de la 1re station à t=0, fondu vers le suivi sur 0.8 s). Le héros ne sort jamais de la moitié centrale.
- **Zoom** : serré pendant chaque interaction (station ≈ moitié de la largeur, héros **50–70 px à l'écran** en 1080p) ; un peu plus large en chute pour voir la station suivante.
- **Tenue payoff** : 0.4–0.6 s sur le résultat final (toast, URL) entièrement cadré.
- **Révélation** : au lancement, la caméra arrête de suivre et glisse vers un cadrage de tout le parcours (**~0.3×**) avec tilt 3D (`perspective` + `rotateX` **15–25°**) ; tenue ~**1 s** ; héros agrandi avec halo, ≥ **24 px** à l'écran ; puis **plongée** vers la 1re station, l'atterrissage coïncidant avec l'arrivée caméra.

**Look** : sombre type iOS — canvas `#0C0C0E`, grille `#1E1E22`, surfaces `#1C1C1F`/`#2C2C2E`, texte `#F2F2F7`, secondaire `#8E8E93`, accent `#0A84FF`, héros `#FFFFFF` (toujours l'élément le plus lumineux). Variante claire : canvas `#F2F2F4`, héros = accent. UI système réaliste, Inter ou Geist.

**Son** : groove minimal **110–120 BPM** (kick doux, hats cliquants, basse pluck étouffée) ; **les contacts du héros sont l'instrument principal** : tick ou note de marimba par impact (hauteur qui monte avec l'histoire), clics de touches, ticks fins de slider qui accélèrent avec la valeur, pop doux par notification, whoosh montant au lancement et descendant à la plongée. Chaque son tombe exactement sur son contact.

## Patterns / Code
```js
// saut entre deux contacts calés sur le beat (g constant)
const G = 4200; // px/s², choisi une fois pour toute la vidéo
function hop(t, t0, t1, [x0, y0], [x1, y1]) {
  const T = t1 - t0, u = clamp((t - t0) / T), dt = u * T;
  const vy = (y1 - y0 - 0.5 * G * T * T) / T;           // vitesse initiale pour atterrir à t1
  return { x: lerp(x0, x1, u), y: y0 + vy * dt + 0.5 * G * dt * dt };
}
// squash à l'impact : 1.25 × 0.8 pendant ~60 ms, retour en ressort
const sq = t => 1 - spring(t - tImpact, 22, 0.6);         // 1 → 0
const sx = 1 + 0.25 * sq(t), sy = 1 - 0.2 * sq(t);
```
(Le code ci-dessus est une transcription des règles, pas un extrait du dépôt.)
Final : `node render.mjs demo.html demo.mp4 60 8 8`.

## Pièges à éviter
- **Bannis** : cuts, fondus au noir, textes explicatifs en overlay (seuls les labels des stations parlent), plus d'un héros, stations qui ne réagissent pas, physique « flottante ».
- Ne pas lisser la caméra en temps réel dans `seek` : c'est de l'état → pré-calcul à 1/240 s.
- Réinitialiser les stations au lancement gâche la révélation : les remettre à zéro **pendant** la tenue vue de loin.
- Oublier de dessiner les effets de couture aux deux extrémités = saut visible à chaque boucle.

## Liens
[[12 principes de l'animation]] (squash & stretch, arcs, slow-in/slow-out, anticipation) · [[Timing et durées]] · [[Rythme et sync audio]] · [[Easing]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Explainer - Du brief au MP4]] · [[Explainer default (démo produit calme)]]

## 💎 À retenir
Le plus « animation » des trois : physique honnête (g constant, contacts sur le beat, squash 1.25×0.8 / 60 ms), **caméra = mélange héros/ancre lissé et pré-calculé**, et le grand moment pédagogique = **le pull-out à 0.3× avec tilt 15–25° pendant un lancement ralenti 5–10× à l'apex**. Boucle parfaite exigée : `seek(duration) == seek(0)`.
