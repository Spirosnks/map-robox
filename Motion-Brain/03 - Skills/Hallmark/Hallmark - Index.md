---
type: skill
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark
licence: MIT
tags: [hallmark, index, landing-page, anti-slop, floor, gates, sloplint, motion]
---
# Hallmark - Index

> **Hallmark** (Nutlope, « Powered by Together AI », v2.0.0) est une skill de design pour que les pages générées par un assistant aient l'air **faites, pas générées** : un **plancher** (Floor) non négociable contre les réflexes des modèles, un thème distribué parmi 50 pour que deux builds ne convergent pas, une idée par écran, puis un linter (`sloplint`) et une revue en contexte neuf. Le motion y est secondaire mais très discipliné. Source : `skills/hallmark/SKILL.md`, `references/`.

## Quand l'utiliser
Construire ou auditer une landing page / un site neuf, et surtout **calibrer le motion d'une page web** (combien, où, avec quels tokens). La skill ne s'applique pas à un design existant sauf si on la nomme (`/hallmark redesign <path>`, `audit <path>`).

## Règles clés
### Le Floor (16 règles, jamais dérogeables)
1. Toute couleur et toute police passent par un **token** déclaré à `:root` (48).
2. **Jamais `transition: all`** ; jamais animer `width`, `height`, `top`, `left` (10a).
3. Jamais un mot italique dans un titre romain (38i).
4. `overflow-x: clip` sur `html` et `body` (jamais `hidden`, jamais `100vw`) (34).
5. Pistes d'images en `minmax(0, 1fr)` ; titres display `overflow-wrap: break-word; min-width: 0` (50).
6. Chaque élément interactif a un `:focus-visible` **instantané** (26a, 15).
7. **Chaque animation a un fallback `prefers-reduced-motion: reduce`, et le contenu est visible sans script** (27, 62).
8. Jamais de métrique, témoignage, mur de logos ou cas client inventés (46a).
9. **Jamais d'eyebrow**, jamais de label en capitales espacées ou petites capitales (54, 67).
10. Pas de méta jointes par des points médians, de flèches collées aux liens, de points de statut décoratifs (63).
11. Jamais de dégradé violet → bleu, de carte dans une carte, d'emoji en icône, de fenêtre de navigateur/OS dessinée à la main (2a, 4, 30a, 47a).
12. Titre, phrase et action primaire du hero visibles à **1280 × 800** sans scroller (44b).
13. Environ **80 mots par écran** ; hero = titre, une phrase, ses actions (58).
14. Conteneur plafonné et centré : à 1920 les gouttières grandissent, pas la mesure (44d).
15. Première ligne du CSS = le **tampon** Hallmark, puis la ligne de critique, puis les dérogations (20).
16. Lancer `sloplint --render` si Node est disponible ; corriger chaque `FAIL`, corriger ou déroger chaque `REFLEX`.

### Tiers des gates
- **Floor** : jamais dérogeable (correction, accès, honnêteté, interdits, + 4 « règles maison » : eyebrow, budget d'écran, ponctuation de template, label en capitales).
- **Reflex** : un défaut dans lequel tombe un modèle ; dérogeable « au dossier » avec une vraie raison (au-delà de 3 dérogations, sloplint note un style maison).
- **Finish** : détail de craft, signalé et répondu, jamais bloquant.
- **Ledger** : comptabilité de répétition, jamais dans le verdict.
Notes : `FAIL`, `REFLEX`, `WAIVED`, `WARN`, `ANSWERED`, `NOTE`. **« Un pass fabriqué est lui-même du slop. »**

### Le flow (0–7)
0. Pré-vol : lire le projet (`design.md`, marque, fonts, palette, libs de motion) avant toute question.
1. **Demander une fois** : matériel (captures, photos, vrais chiffres, citations, logos), audience, usage, ton. Le genre est déduit en silence.
2. **Forme** : inventaire (réel / images / absent), le « job » du visiteur, la page dessinée puis nommée ([[Hallmark - Macrostructures (21) et genres]]) ; `theme.mjs draw` distribue l'anatomie ; une **signature** (la chose dont on se souviendra).
3. **Direction** : thème nommé, ou custom sur demande, sinon `theme.mjs deal` → 3 thèmes, en choisir un ([[Hallmark - Thèmes (50) par famille]]).
4. Charger layout, anatomy, imagery, craft, genre, thème, `gates.md` § 1–4 (+ `microinteractions.md`, `scroll-choreography.md` seulement si besoin).
5. Le bloc **Picks**, une fois (forme, thème, chrome, hero, signature, sections, matériel).
6. **Build** : scaffold `tokens.css` + `base.css`, **hero d'abord** puis revue du hero, 6 à 9 sections, ≤ 450 mots visibles, tampon, log.
7. **Sweep** : `sloplint --render` jusqu'à propre, gates jugés, revue finale en contexte neuf (`recapture`, `rebuild`, `fix`, `ship`), demande de matériel.

### Ce que dit Hallmark du motion (résumé)
- Tokens : `--ease-out (0.16,1,0.3,1)`, `--ease-in (0.7,0,0.84,0)`, `--ease-in-out (0.65,0,0.35,1)` ; **120 / 220 / 420 ms** ; sorties à 60–75 %.
- **Le thème décide** combien bouge ; **un reveal par page** au plus ; **trois primitives** au plus ; **un pattern de scroll** au plus.
- Chaque système déclare un **caractère** : still, severe (× 0,7), brisk (× 0,85), calm (× 1–1,3).
- Détails : [[Hallmark - Motion et microinteractions]] et [[Hallmark - Scroll choreography]].

## Patterns / Code
Notes du dossier :
| Note | Contenu |
|---|---|
| [[Hallmark - Motion et microinteractions]] | tokens, caractère de motion, recettes (press, modale, menu, tooltip, onglets, toast, drag…), gates motion, reveal sans script |
| [[Hallmark - Scroll choreography]] | les 4 patterns scroll-driven avec code + fallback |
| [[Hallmark - Thèmes (50) par famille]] | tableaux par genre : posture, papier, display, accent, motion |
| [[Hallmark - Macrostructures (21) et genres]] | 21 formes avec leur reveal, empreinte 6 axes, deck SaaS, voix des genres |
| [[Hallmark - Landing page avec motion maîtrisé]] | workflow pas à pas |

Outils de la skill (documentés, **non exécutés** ici) : `scripts/theme.mjs deal | draw | scaffold | photos | log`, `scripts/sloplint.mjs <file> --render` (8 largeurs, nécessite puppeteer-core + Chrome), `scripts/capture.mjs`.

## Pièges à éviter
- Lire Hallmark comme une bibliothèque de styles : c'est d'abord un **plancher** et un **processus** ; les thèmes ne décident pas du contenu.
- Le motion « par défaut » de Hallmark est souvent **zéro** : beaucoup de thèmes et de formes n'ont aucun reveal. Ne pas importer les durées d'Emil ou de Stageshow (démo regardée) dans une landing Hallmark sans le dire.
- Ne jamais thémer une vraie marque de mémoire (`brand-truth.md`).

## Liens
[[Nutlope-hallmark]] · [[Emil Kowalski - Index]] · [[Stageshow - Index]] · [[CSS Animations et View Transitions]] · [[Easing]] · [[Timing et durées]]

## 💎 À retenir
Hallmark = un Floor de 16 règles (dont : jamais `transition: all`, reduced motion obligatoire, contenu visible sans JS, focus instantané), un thème qui fixe le volume de motion, un reveal par page au plus, et un linter + une revue neuve avant de livrer. Pour le motion de landing, c'est la voix de la retenue.
