---
type: workflow
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark
licence: MIT
tags: [workflow, landing-page, web, motion, reveal, scroll, reduced-motion, css, tokens]
---
# Hallmark - Landing page avec motion maîtrisé

> Recette pour donner à une landing page **juste assez** de motion, selon la discipline Hallmark : genre → thème (qui fixe le volume) → forme de page (qui fixe le reveal) → tokens → hero → un reveal → éventuellement un pattern de scroll → microinteractions → Floor et vérification.

## Quand l'utiliser
Landing page, page produit, site vitrine où le motion doit servir sans « faire template ». Pour une page qui veut **beaucoup** de scroll animé, comparer avec [[Web - Landing page animée au scroll]] (approche plus démonstrative) : Hallmark est la voix de la retenue.

## Règles clés
1. **Genre** (déduit du prompt) : editorial (une entrée orchestrée), modern-minimal (reveals coupés), playful (réactif + un petit reveal, ressort seulement s'il est déclaré), atmospheric (fondu seulement).
2. **Thème** : lire sa section Motion ; c'est elle qui décide (environ la moitié du catalogue = « l'état seulement »). Déclarer un **caractère** : still / severe (× 0,7–0,75) / brisk (× 0,85–0,9) / calm (× 1–1,3).
3. **Forme de page** : prendre le reveal qu'elle prescrit (Stat-Led → number-tick sur chiffre réel ; Workbench → type-unmask de la 1re légende ; Feature Stack → le sticky scroll est le motion ; Long Document, Catalogue, Letter… → aucun).
4. **Tokens** : `--ease-out (0.16,1,0.3,1)`, `--ease-in (0.7,0,0.84,0)`, `--ease-in-out (0.65,0,0.35,1)`, `--dur-micro 120ms`, `--dur-short 220ms`, `--dur-long 420ms`, multipliés par le caractère.
5. **Hero** : un settle de **0,4–0,8 s** (stagger compris) depuis un état visible ; fondu + montée de 8 px = un mouvement ; titre, phrase et CTA visibles à 1280 × 800.
6. **Un reveal** au plus pour la page : `[data-reveal]` caché seulement sous `.js`, IntersectionObserver, une fois, stagger 30–50 ms (lignes) / 60–100 ms (blocs), **500 ms au total max**.
7. **Scroll** (optionnel) : **un** pattern parmi pinned chapter, wipe de titre, spine de progression, sticky diptych ; CSS scroll-driven en `linear`, dans `@supports` + `prefers-reduced-motion: no-preference` + `min-width: 40rem`.
8. **Microinteractions** : survol = un signal (couleur), press `translateY(1px)`, focus instantané, tooltip 800–1000 ms / 0 au focus, modale `<dialog>` scale 0.96 → 1, menus via Popover API, onglets en `transform`.
9. **Budget** : ≤ **3 primitives** (reveal + signal de survol + une boucle fonctionnelle) ; une boucle > 5 s a un bouton pause.
10. **Floor et vérification** : jamais `transition: all`, rien de layout animé, reduced motion partout, contenu visible sans JS ; tester sans JS, en reduced motion, à 390 px et 1920 px ; lancer `sloplint --render` si on utilise la skill.

## Patterns / Code
Squelette CSS (tokens + hero + reveal + reduced motion) :
```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
}
/* Hero : un settle depuis un état déjà visible (complément : animation CSS autonome, acceptée par la gate 62 ;
   départ à 0.6 d'opacité comme le thème Midnight, jamais depuis 0) */
@media (prefers-reduced-motion: no-preference) {
  .hero > * { animation: settle var(--dur-long) var(--ease-out) both;
    animation-delay: calc(var(--i, 0) * 60ms); }
  @keyframes settle { from { opacity: 0.6; transform: translateY(8px); } }
}
/* Un reveal par page, visible sans JS */
.js [data-reveal] { opacity: 0; transform: translateY(8px);
  transition: opacity var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out);
  transition-delay: calc(var(--i, 0) * 40ms); }
.js [data-reveal].is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .js [data-reveal] { opacity: 1; transform: none; transition: none; } }
/* Press */
.btn { transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out); }
.btn:active { transform: translateY(1px); }
```
Le hero et le reveal ne doivent pas viser le même élément ; avec 3 éléments en hero à 60 ms d'écart et 420 ms chacun, l'entrée dure ~540 ms (dans la plage 0,4–0,8 s).

## Pièges à éviter
- Empiler fondu + balayage + scale sur un élément ; rebond ; parallax souris ; carrousel automatique.
- Faire un number-tick sur un chiffre inventé.
- Mettre un easing sur un scrub de scroll (doit être `linear`).
- Prendre les 0,8–1 s de Stageshow (démo **regardée**) ou les springs d'Emil (app **utilisée**) pour une landing Hallmark sans le décider explicitement.

## Liens
[[Hallmark - Index]] · [[Hallmark - Motion et microinteractions]] · [[Hallmark - Scroll choreography]] · [[Hallmark - Thèmes (50) par famille]] · [[Hallmark - Macrostructures (21) et genres]] · [[CSS Animations et View Transitions]] · [[Web - Landing page animée au scroll]] · [[GSAP]]

## 💎 À retenir
Le thème fixe le volume, la forme fixe le reveal, et le budget est strict : un settle de hero (0,4–0,8 s), un reveal visible sans JS, au plus un pattern de scroll en `linear`, trois primitives en tout, et le Floor (jamais `transition: all`, reduced motion, focus instantané).
