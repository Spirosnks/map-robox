---
type: skill
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/macrostructures.md
licence: MIT
tags: [hallmark, landing-page, layout, macrostructure, genre, reveal, saas, composition]
---
# Hallmark - Macrostructures (21) et genres

> 21 formes nommées de landing page, chacune une **empreinte complète** (placement des titres, composition du corps, langage des séparateurs, voix des boutons, traitement de l'image, **pattern de reveal**). C'est **un vocabulaire, pas un menu** : on dessine la page que le prompt demande, puis on nomme la forme obtenue. Plus les 4 genres et leur voix (dont le motion), et le « deck » de sections SaaS. Source : `references/macrostructures.md`, `macrostructures/*.md`, `genres/*.md`.

## Quand l'utiliser
Pour structurer une landing page, ou choisir le **type de reveal** cohérent avec une forme de page. Utile aussi pour découper un explainer en « sections » (un site en vidéo de scroll, par exemple dans [[Remotion]]).

## Règles clés
### Les 21 formes et leur reveal
| # | Forme | Quand | Reveal prescrit |
|---|---|---|---|
| 01 | Bento Grid | blocs de tailles variées (feature, chiffre, image, citation fournis) | aucun, ou un fondu unique à l'entrée de la grille |
| 02 | Long Document | mémo, lettre, journal ; prose continue | aucun : « la page est simplement là » |
| 03 | Marquee Hero | une déclaration ou un visuel remplit le viewport | le fold est statique ; sous le fold, balayage horizontal possible |
| 04 | Stat-Led | un chiffre **fourni** + ce qu'il veut dire | **number-tick** de 0 à la cible sur `--dur-long`, légal seulement parce que le chiffre est réel ; le markup contient la valeur finale |
| 05 | Workbench | vraies captures du produit, visite guidée | un **type-unmask** sur la 1re légende ; captures instantanées |
| 06 | Conversational FAQ | questions en gras, réponses franches | aucun au chargement ; disclosure sur `--dur-long` via `grid-template-rows: 0fr → 1fr` |
| 07 | Manifesto | grande typo polémique | **un** balayage horizontal sur la 1re affirmation sous le fold |
| 08 | Photographic | une image énorme par fold | aucun mouvement spatial : les photos font le travail |
| 09 | Quote-Led | une citation fournie en hero | aucun dans le fold ; stagger possible dessous |
| 10 | Specimen | grand serif, filets, CTA typographique (type, édition) | fade-up stagger au premier chargement |
| 11 | Catalogue | grille uniforme de variations (fontes, SKU) | aucun |
| 12 | Letter | première personne, intime, ouvre sur une salutation | aucun |
| 13 | Index-First | la page est une liste de liens | aucun |
| 14 | Narrative Workflow | étapes numérotées dans le temps | un balayage sur la 1re étape, **ou** le Pinned chapter de [[Hallmark - Scroll choreography]] |
| 15 | Split Studio | diptyque texte / preuve | les deux moitiés du hero en fondu, **60–100 ms** d'écart ; le reste est là |
| 16 | Feature Stack | panneau gauche sticky, captures synchronisées au scroll, « rythmé comme un film » | pas de fondu : **le sticky scroll est le motion** (Sticky diptych ou Pinned chapter) |
| 17 | Type Specimen | la fonte est le design | un type-unmask sur le premier spécimen |
| 18 | Portfolio Grid | cartes de projets filtrables | fondu des cartes au changement de filtre |
| 19 | Map / Diagram | un grand diagramme spatial organise la page | encrage nœud par nœud à l'entrée, **5 nœuds max**, une fois |
| 20 | Ecosystem Index | plusieurs surfaces de découverte | aucun |
| 21 | Component Playground | blocs code + preview interactifs | aucun |
Sur 21 formes, **10 n'ont aucun reveal** et aucune n'en a plus d'un.

### L'empreinte en 6 axes
1. Placement des titres (marge gauche, suspendu, centré display, aligné en bas, superposé, sticky, numéroté, inline). 2. Composition du corps. 3. Langage des séparateurs (filet 0,5–1 px, ornement, espace négatif, bloc de couleur, double filet). 4. Voix des boutons. 5. Traitement de l'image. 6. **Pattern de reveal** : fade-up stagger (une fois) · balayage horizontal · type-unmask (`clip-path` qui s'ouvre sur du texte) · number-tick (chiffres réels) · typewriter (**terminal seulement**, caret dans une commande tapée) · aucun.
Écrite `Hanging|Asymmetric spans|Hairline|Outlined|Margin-aligned|None` ; **au plus 3 axes sur 6 partagés** avec chacune des 3 dernières pages du log (anti-répétition).

### Deck de sections SaaS (Bento, Stat-Led, Workbench, Marquee Hero)
- **Cartes de base** (honnêtes sans rien inventer) : spec sheet, worked example, changelog (3–4 entrées datées), comparaison, pricing (2–3 paliers ; « Contact sales » partout = la marque ne fait pas confiance à l'acheteur), FAQ, bande CTA, footer.
- **Cartes « matériel »** (seulement si fourni) : visuel hero (vraie capture), rangée de logos (avec permission), trois features (avec capture), témoignages (verbatim, nom, rôle, société). Sans matériel → **la carte n'existe pas**.
- **Chaque deal dévie deux fois** : retirer au moins une carte de base, et promouvoir une carte en hero ou inverser une paire adjacente (`deck: -cta +changelog`). Au moins 5 cartes.

### Domaine → trio (quand rien n'est imposé)
musique/podcast → Photographic · Quote-Led · Letter ; docs/CLI/API → Workbench · Long Document · Component Playground ; produit SaaS → Bento Grid · Workbench · Stat-Led ; évènement → Marquee Hero · Manifesto · Photographic ; aucun signal → Bento Grid · Long Document · Manifesto. Choisir celle **la plus éloignée** des formes récentes du log.

### Les 4 genres : voix et motion
| Genre | Prompts | Motion | Autres traits |
|---|---|---|---|
| **editorial** (défaut) | portfolios, manifestes, magazines, podcasts, marques grand public | **calme, une entrée orchestrée** | asymétrique, filets plutôt que bordures de carte, typo grande ; refuse le hero tout centré et le verre |
| **modern-minimal** | SaaS, API, infra, B2B, dashboards | **minimal ; reveals coupés, la page est composée** | hero en deux colonnes, bordures fines, rayon 8 px ; refuse l'overshoot, le texte en dégradé, le verre |
| **playful** | fun, kids, jeux, communauté | **réactif au pointeur ; une petite entrée** (le reveal unique) ; ressort seulement sous posture spring déclarée, sur le CTA primaire et un moment de caractère | surfaces arrondies (cartes 12 px, inputs 8 px), ombres décalées ; refuse le rebond ailleurs |
| **atmospheric** | IA créative, musique, vidéo, voix, dark | **fondu seulement ; l'atmosphère fait le travail** | au plus 2 blooms radiaux fixes (20–30 % du canvas, **jamais animés**) ; refuse glow coloré, spotlight, mesh gradient, 3e teinte |

## Patterns / Code
Disclosure de FAQ (forme 06, complément de syntaxe) :
```css
.faq__panel { display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows var(--dur-long) var(--ease-out); }
.faq__item[open] .faq__panel { grid-template-rows: 1fr; }
.faq__panel > div { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .faq__panel { transition: none; } }
```
(Structure `grid-template-rows` 0fr → 1fr prescrite par la source ; le markup exact est un complément.)

## Pièges à éviter
- Partir du catalogue et construire « ce qui sort » : c'est ainsi que 21 formes s'effondrent en trois.
- Un number-tick sur un chiffre inventé ou sans valeur finale dans le markup (lecture sans script, reduced motion).
- Typewriter hors d'un terminal.
- Le genre atmospheric « fondu seulement » contraste avec certains thèmes atmospheric qui ont une boucle ambiante : **le thème gagne** sur le genre.

## Liens
[[Hallmark - Index]] · [[Hallmark - Thèmes (50) par famille]] · [[Hallmark - Scroll choreography]] · [[Hallmark - Landing page avec motion maîtrisé]] · [[Typographie animée]]

## 💎 À retenir
La forme de page dicte le reveal : la moitié des 21 formes n'en ont aucun, les autres un seul (fade-up, balayage, type-unmask, number-tick sur chiffre réel, encrage de 5 nœuds max). Le genre règle le volume : editorial = une entrée, modern-minimal = rien, playful = réactif + un ressort déclaré, atmospheric = fondu.
