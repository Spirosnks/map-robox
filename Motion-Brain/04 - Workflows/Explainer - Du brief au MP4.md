---
type: workflow
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics
licence: MIT
tags: [workflow, explainer, html, playwright, ffmpeg, sound-design, produit]
---
# Explainer - Du brief au MP4

> Recette complète pour produire un explainer produit en code avec les skills Barty-Bart : brief en un message → script/beat sheet → page HTML `seek(t)` → planche de stills → brouillon → final 60 fps avec motion blur → passe son mesurée. Valable pour les trois styles.

## Quand l'utiliser
Pour toute vidéo produit de 10 à 90 s sans tournage. Choisir d'abord le style :
| Style | Durée | Énergie | Note |
|---|---|---|---|
| Default | 60 s (45–90) | calme, premium | [[Explainer default (démo produit calme)]] |
| High-energy | 15 s (12–20), 128 BPM | showreel | [[Explainer high-energy (promo hype)]] |
| Engaging | 12 s boucle (10–30) | ludique, un plan | [[Explainer engaging (plan-séquence)]] |

## Règles clés
1. **Brief en un seul message** : produit (+ URL, lue par web fetch pour vrais mots/couleurs/polices), *the one thing*, marque, format (16:9 1920×1080 / 9:16 1080×1920), durée, musique, direction. Ensuite : autonomie, et dire ce qu'on a décidé.
2. **Faits** : aucun chiffre, client, note, témoignage, offre (« free ») inventé. Contenu d'exemple *dans l'UI* (nom de fichier, prompt) = OK. CTA = seulement URL/offre fournie ; sinon finir sur nom + tagline. Logos : seulement fournis.
3. **Beat sheet d'abord**, en commentaire en tête du script : une ligne par moment avec temps, action, son. Additionner les durées contre le budget du style.
4. **Construire la page** : contrat `VIDEO` + `seek(t)` pur, helpers `spring/track/kf/ease/seg/rng`, polices base64, `buildAudio(ctx)` — voir [[Moteur HTML seek(t) (Playwright + FFmpeg)]].
5. **Contrôle** : `npm i playwright` (+ `npx playwright install chromium`), FFmpeg dans le PATH, coller `render.mjs` depuis la SKILL.md.
6. **Stills** : `node render.mjs demo.html check.png --stills 0.5,1.2,…` (un temps par ligne du beat sheet, 3 par rangée). Corriger tout ce qui est coupé, superposé, illisible, hors marque, mal cadré ou vide. Recommencer.
7. **Brouillon** : `node render.mjs demo.html draft.mp4 30 1 4` → l'envoyer avec le HTML, demander les retours.
8. **Final** : `60 4 8` (default) ou `60 8 8` (high-energy, engaging). Prévenir : **20–60 min pour 60 s** sur un portable. Sortie `demo.mp4` (audio ≈ −16 LUFS) + `demo_silent.mp4`.
9. **Son pro (recommandé)** : partir de `demo_silent.mp4`, écrire `cues.json` depuis le beat sheet, lancer la passe [[Sound effects (passe son mesurée)]] (vrais SFX, −16 LUFS, TP < −4 dBFS).
10. **Livrer** : HTML (scrubbable), MP4, beat sheet, ce qui est placeholder, pistes pour une V2, et une direction alternative en une phrase.

## Patterns / Code
Beat sheet type (default, 60 s) :
```js
/* BEAT SHEET
 0.0  "Introducing" fade              | —
 1.5  gradient soie + nom             | pad entre
 5.0  input vide + chips              | —
 7.0  ligne titre 1, push x2.6        | whoosh doux
 9.5  UI : frappe 25 car/s, caméra suit le caret | ticks clavier
14.0  pull-back écran entier          | whoosh doux
...
57.0  end card                        | carillon
*/
```
Conversion en cues (étape 9) : `whoosh doux` → `movement`, `ticks clavier` → `typing` (avec `dur`), apparition d'une carte → `appear`, end card → `reveal` ou `success`.

## Pièges à éviter
- Lancer le final sans planche de stills validée : une heure perdue pour une ligne coupée.
- Le son synthétisé des explainers et la règle « jamais de synthèse » de la skill son se contredisent : choisir l'un des deux, ne pas superposer.
- Pages qui utilisent des transitions CSS « parce que ça marche en preview » : elles cassent au rendu.
- Polices non embarquées → fallback silencieux (le renderer avertit, lire la console).

## Liens
[[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Sound effects (passe son mesurée)]] · [[SFX - Placement des bruitages sur une animation]] · [[Remotion]] (même chaîne possible en React) · [[Timing et durées]] · [[Rythme et sync audio]] · [[Barty-Bart Motion Graphics - Index]]

## 💎 À retenir
**Brief unique → beat sheet chiffré → page f(t) → stills → brouillon 30 fps → final 60 fps blur → passe son mesurée.** Les deux garde-fous qui évitent 80 % des retours : la planche de stills avant rendu, et l'interdiction absolue d'inventer des faits.
