---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/explainer-default
licence: MIT
tags: [motion, explainer, demo-produit, saas, camera, ui, html, playwright]
---
# Explainer default (démo produit calme)

> Démo produit « premium » de 45–90 s (60 s par défaut) façon page d'accueil de startup bien financée : canvas clair et aéré, une seule ligne de texte à la fois dans laquelle la caméra pousse, puis l'UI réelle du produit reconstruite en vectoriel et filmée **de près pendant qu'on l'utilise**. Toute la force est dans la retenue.

## Quand l'utiliser
- Vidéo de lancement, walkthrough de features, « how it works » d'une app, d'un SaaS, d'un outil.
- Quand le produit a une UI montrable (champ de saisie, tableau, résultats, agent qui coche des étapes).
- Pas pour un teaser de 15 s (→ [[Explainer high-energy (promo hype)]]) ni pour une boucle narrative (→ [[Explainer engaging (plan-séquence)]]).

## Règles clés
**Brief (un seul message)** : produit (URL idéale, lue par web fetch pour vrais libellés, couleurs, polices), *the one thing* à retenir, marque, format 16:9 1920×1080 ou 9:16 1080×1920, durée, musique (fichier ou synthèse), direction. Optionnel : 3–5 features, intégrations.

**Budget par durée**
| Durée | Features | Sections optionnelles |
|---|---|---|
| 45 s | 2–3, ~9 s chacune | preuve **ou** intégrations |
| 60 s | 3–4, ~10 s | une des deux |
| 90 s | 4–5, ~12 s | les deux |

**Structure**
1. **Open 0–5 s** : canvas uni, « Introducing » en fondu, puis gradient de marque en bandes de soie diagonales (dessinées sur canvas) + nom/logo petit.
2. **Problème ou demande (~5 s)** : une ligne reconnaissable ou directement le grand champ de saisie vide avec chips.
3. **Chapitres features (3–5, 8–15 s)** : ligne titre (~28 px à 1080p, centrée, tapée ou mot par mot) → **push caméra** jusqu'à ~75 % de la largeur → surlignage d'un mot clé (boîte accent à 15–20 % d'opacité balayant de gauche à droite) → **moment UI** recadré serré, la caméra suit le caret (`measureText`) → **pull-back** pour montrer l'écran entier, puis glisse.
4. **Preuve** (seulement chiffres réels) : nombre qui compte, sur globe/grille pointillé.
5. **Intégrations** : 8–12 tuiles qui flottent depuis les bords en parallaxe (proches = grandes et légèrement floues, lointaines = petites et nettes) ; ici le texte grossit seul, sans push caméra.
6. **Closer** sur gradient : phrase à mot surligné rotatif (`Do all your [prospecting / research / outreach] in Product.`), puis tagline.
7. **End card 3 s** : logo/nom + URL/CTA petit.

**Caméra & transitions** : chaque scène a sa propre caméra ; entre scènes, dissolve flou de **0.3–0.4 s** vers la scène suivante déjà en mouvement. Mouvements = `ease` (easeInOutCubic) sur **0.6–1.2 s** ou ressorts très amortis **ζ ≥ 0.95**. Rien ne rebondit. Aucun cut sec.

**Rythme** : chaque ligne titre tient **~2 s** après arrivée ; frappe à **~25 caractères/s** ; **0.5 s** de pause après chaque résultat.

**Palette par défaut** : canvas `#F7F7F8`, texte `#111114`, secondaire `#8A8A94`, surfaces blanches bordées `#E7E7EC`, accent `#2E6BFF`, surlignage = accent 15–20 %. Typo : police de marque sinon Inter ou Geist, graisse regular pour les titres (ils grossissent par la caméra, pas par la taille de police), interlettrage serré sur les grands textes.

**Curseur** : flèche macOS, trajectoires courbes douces, arrive un temps *avant* de cliquer, petit enfoncement + ripple sur le contrôle cliqué, états hover.

**Son** : nappe enjouée et douce **100–110 BPM** (piano/pluck, percus légères après l'open, montée vers le closer) ; SFX petits : ticks de frappe, clics doux, « tick » par étape, whoosh doux sur gros mouvements caméra, carillon sur l'end card.

## Patterns / Code
Moteur, helpers et `render.mjs` : [[Moteur HTML seek(t) (Playwright + FFmpeg)]]. Spécifique au style :
```js
// caméra qui pousse dans une ligne de titre puis se retire (valeurs indicatives)
const camS = kf([[0, 1], [1.2, 2.6], [3.4, 2.6], [4.3, 1, ease]]);   // push ~1.2 s, tenue ~2 s, pull-back
const hl   = t => ease(seg(t, 1.4, 1.9));                             // surlignage gauche→droite
// stage.style.transform = `scale(${camS(t)})`; mark.style.transform = `scaleX(${hl(t)})`
```
Final : `node render.mjs demo.html demo.mp4 60 4 8` (4 sous-frames).

## Pièges à éviter
- **Bannis** : fonds chargés derrière l'UI, plus d'un accent, easing qui rebondit, emoji, grosses ombres, glassmorphism partout, métriques ou témoignages inventés.
- Texte et UI ne partagent presque jamais le cadre : scène texte, *puis* scène UI.
- Captures d'écran interdites : l'UI est reconstruite en vectoriel propre (ombres douces, bordures 1 px).
- Logos tiers seulement s'ils sont fournis ; sinon tuiles neutres arrondies avec le nom.
- Le son est synthétisé dans la page : contredit la skill son du même dépôt → voir [[Sound effects (passe son mesurée)]].

## Liens
[[Explainer - Du brief au MP4]] · [[Easing]] · [[Timing et durées]] · [[Typographie animée]] · [[Rythme et sync audio]] · [[Remotion]] · [[Explainer high-energy (promo hype)]] · [[Explainer engaging (plan-séquence)]]

## 💎 À retenir
« **La caméra est le monteur** » : une ligne courte à la fois, push dedans, l'UI réelle en très gros plan pendant l'usage, pull-back pour situer. Ressorts ζ ≥ 0.95, eases 0.6–1.2 s, dissolves floutés 0.3–0.4 s, 2 s de tenue par ligne, 25 car/s. C'est la recette la plus directement réutilisable pour une démo SaaS.
