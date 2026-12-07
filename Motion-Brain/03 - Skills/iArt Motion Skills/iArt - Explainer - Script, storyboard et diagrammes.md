---
type: skill
source: iart-ai/explainer-video-skills
url: https://github.com/iart-ai/explainer-video-skills
licence: MIT
tags: [explainer, script, storyboard, voix-off, captions, diagramme, chart, count-up, gsap, remotion, d3]
---
# iArt — Script, storyboard et diagrammes (`explainer-video`, `diagram-animation`)

> La colonne vertébrale d'un explainer de 30 à 90 s (une idée, script d'abord, arc problème → enjeu → solution → comment → bénéfice, durées dérivées de la voix off) et la grammaire d'animation des schémas et graphiques (nœuds → arêtes → libellés, barres, courbes, compteurs).

## Quand l'utiliser
Vidéo produit, « comment ça marche », onboarding, concept ; schéma d'architecture ou de flux qui se construit pas à pas ; graphique qui s'anime ; donnée qui circule le long d'un connecteur.

## Règles clés
### Histoire (à verrouiller avant tout)
- **Une idée centrale**, formulable en une phrase que le spectateur pourra répéter. Ce qui ne la sert pas est supprimé, pas rétréci.
- **Script d'abord** : la voix off est la colonne, l'image illustre la phrase en cours et ne la devance jamais. Couper une phrase coûte moins cher que couper une scène construite.
- **Mériter le « comment » par l'enjeu** : faire sentir le coût du problème avant de montrer le mécanisme.
- **Une seule analogie**, tirée du monde du spectateur (file d'attente, thermostat, chaîne de montage), tenue de bout en bout. Si elle demande une explication, ce n'est pas la bonne.

| Temps | Rôle | Part de la durée | Rythme |
|---|---|---|---|
| Problème (+ enjeu) | nommer la douleur avec ses mots, montrer ce qu'elle coûte | ~20 % | vif, coupes rapides, ouvrir en pleine tension (pas de logo en ouverture) |
| Solution | le produit comme réponse, en une phrase | ~15 % | une tenue claire |
| Comment | le mécanisme en 1 à 3 étapes concrètes, une scène par étape | ~45 % | le plus lent |
| Bénéfice + CTA | l'état d'après et **une** action | ~20 % | carton de fin tenu |

### Calcul de la voix off
- **2,3 mots/s** (≈ 140 mots/min) ; lignes techniques ou chiffrées ~2,0. Budgets : 30 s ≈ 69 mots, 60 s ≈ 138, 90 s ≈ 207.
- Durée d'une scène = `mots / 2,3 + 0,4 s` de respiration ; une scène sans voix dure au moins **1,0 s**.
- Sous-titres obligatoires (lecture muette par défaut) : **≤ 2 lignes, ≤ 42 caractères par ligne**, à l'écran ≥ 1,0 s, disparus avant le suivant, coupés aux propositions. Même tableau de timings pour les coupes et les sous-titres, sinon ils dérivent.

### Feuille de style à figer avant la scène 2
Type (ex. Inter 700 / 56 px, sous-titre 500 / 28 px) · couleur = sens, jamais réattribuée · entrée `cubic-bezier(.22,1,.36,1)` 0,4 s · sortie `cubic-bezier(.4,0,1,1)` · transition 0,25-0,4 s · coupe franche sur le mot accentué par défaut, match-cut entre scènes liées · texte dans les 90 % centraux.

### Diagrammes et graphiques
Ordre de révélation : régions (discrètes) → **nœuds → arêtes → libellés** → surbrillance du chemin actif (le reste à ~0,35 d'opacité). Chaque étape tenue **0,5-1,5 s** ; en narré, déclencher sur la phrase et non sur un minuteur.

| But | Mécanisme | Valeurs |
|---|---|---|
| Nœud | scale 0,8-0,85 → 1 + opacité, origine au centre | `back.out(1.5)`, 0,45 s, stagger 0,3 s |
| Arête | `stroke-dashoffset` → 0 (avec `pathLength="1"`) | ease in-out, 0,4-0,7 s |
| Flux de données | tirets qui défilent + point voyageur (`offset-path`) | linéaire, boucle 0,6-0,7 s ; décalage = somme tiret + espace |
| Barre | `scaleY` 0 → 1, origine en bas | 0,6 s `cubic-bezier(.22,1,.36,1)`, stagger 0,06-0,08 s |
| Courbe | tracé du chemin | ease in-out, 0,8-1,2 s ; points en `back.out(2)` après le passage |
| Compteur | interpolation avec `easeOutCubic` | 1,2 s |
| Surbrillance | actif à 100 %, autres à 0,35 | 0,3 s |

Choix d'outil : SVG + GSAP/CSS (sur mesure) · Motion (`variants`, `pathLength` animable nativement) · D3 (`transition().delay((d,i) => i*80)`, `tween` pour le compteur) · Mermaid/Excalidraw pour produire le SVG puis l'animer · [[Remotion]] pour la vidéo déterministe.

## Patterns / Code
```js
gsap.timeline({ defaults: { ease: "power2.out" } })
  .from(".node",  { opacity: 0, scale: .85, transformOrigin: "center", duration: .45, stagger: .3, ease: "back.out(1.5)" })
  .to(".edge",    { strokeDashoffset: 0, duration: .5, stagger: .3 }, "-=0.6")
  .from(".label", { opacity: 0, y: 6, duration: .3, stagger: .12 }, "-=0.4");
```
Remotion (barre et compteur pilotés par la frame) :
```jsx
const grow = spring({ frame: frame - index * 4, fps, config: { damping: 14 } });
const shown = interpolate(frame, [0, 36], [0, to], { extrapolateRight: "clamp", easing: t => 1 - Math.pow(1 - t, 3) });
```
Fiche de storyboard par scène : `SCENE / t / VO / VISUAL / KEY MOTION / TRANSITION (mot exact) / CAPTION / ASSET / NOTES`.
Vérification : `npx remotion still` à la frame 0, **dans la tenue de chaque scène** et à la dernière frame, avec les props réellement livrées, avant d'encoder.

## Pièges à éviter
- Tout afficher d'un coup ; changer d'analogie en cours de route ; trois CTA au lieu d'un.
- Barre SVG : animer `height` **et** `y` pour pousser depuis la base (ou `scaleY` avec origine en bas).
- Compteur : en reduced-motion, afficher directement la valeur finale.
- **Recoupements et écarts** : le vault donne 2,3-2,6 mots/s ([[Motion Video Director - Voix off ElevenLabs]]) et note qu'en français on compte plutôt 2,2-2,5 ; les 2,3 d'iArt sont la borne prudente, à garder. L'arc en quatre temps recoupe [[Storytelling et structure d'une vidéo motion]] et [[Explainer - Du brief au MP4]], mais place 45 % de la durée sur le « comment », alors que [[Explainer high-energy (promo hype)]] privilégie hook et preuve : choisir selon l'objectif (comprendre ou désirer). La limite de 42 caractères par ligne vaut pour des sous-titres classiques ; pour du mot à mot vertical, voir [[iArt - TikTok - Captions mot à mot]].

## Liens
[[Remotion - Explainer 30s de A à Z]] · [[Explainer default (démo produit calme)]] · [[Remotion - Captions et sous-titres]] · [[Chorégraphie et stagger]] · [[Timing et durées]] · [[iArt - Data - Charts animés et bar chart race]] · [[iArt - Explainer - Whiteboard et tracés]] · [[iArt - Explainer - Isométrique 2.5D]] · [[iArt - Explainer - Wrapped et vidéos personnalisées]] · [[iArt - Explainer narré du script au MP4]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Une phrase-idée, le script chronométré à 2,3 mots/s avant toute image, 45 % du temps sur le « comment », une analogie unique. Pour les schémas : nœuds, puis arêtes, puis libellés, chaque étape tenue assez longtemps pour être lue.
