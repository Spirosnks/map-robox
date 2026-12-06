---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/performance-audit
licence: MIT (skill) — méthodologie servie Motion+
tags: [motion, performance, audit, motionscore, jank, ci]
---
# Motion — `performance-audit` (MotionScore / Performance Doctor) + agent `motion-reviewer`
> Noter chaque animation selon son coût dans le pipeline de rendu, de **S** (compositor seul) à **F** (layout synchrone forcé à chaque frame), puis corriger. Méthodologie Motion+ servie par le MCP ; s'applique aussi à CSS, GSAP, react-spring, anime.js, Lottie.

## Quand l'utiliser
- « Audite / profile / accélère les animations », jank, frames perdues, layout thrash.

## Règles clés
- **Lire la méthodologie servie** (`skill://motion/performance-audit/plus/methodology.md`) en entier avant tout audit ; ne **jamais** improviser une note MotionScore de mémoire. Sans Motion+ → le dire, donner des conseils généraux étiquetés comme tels (skill `animate`).
- Échelle : **S** compositor-only → **F** forced synchronous layout chaque frame. Une animation prend le **pire tier** atteint par une de ses valeurs.
- Exemple de la doc : transition de `height` sur un panneau = **Tier D** (layout → paint → composite à chaque frame) ; upgrade : `layout` de Motion (**B**) ou `scaleY` (**S**).
- Rapport : carte « Performance Doctor » (`open-performance-report`) avec bouton Fix par finding ; corriger **un finding à la fois** (`update-performance-report` : Fixing / Fixed / Rolled back). Si la demande est « corrige », auditer puis tout corriger du pire au meilleur.
- **Runtime** : `npx motionscore <url> --agent` ; combiner statique + runtime.
- **Agent `motion-reviewer`** : un par zone quand le périmètre est un dossier/projet (audit inline si un seul fichier). Il greppe CSS `transition/animation/will-change`, écritures `element.style` dans rAF, `element.animate()`, imports Motion/GSAP/react-spring/anime.js/Lottie ; détecte d'abord le **layout thrashing** ; propose un upgrade concret pour tout ce qui est sous S ; renvoie des données (grade, grade cible, fichier:ligne, quoi/pourquoi/fix, diff ≤ 8 lignes), pas de prose.
- Ton : **décisif, spécifique, quantifié** (« layout sur ~50 éléments par frame »), **zéro faux positif**.
- **Performance Guard** (CI) : action GitHub `motiondivision/motionscore-guard@v1` qui note les pages de la preview à chaque PR, `threshold: A` peut faire échouer le build (seuil = plan payant ; commentaires gratuits).

## Patterns / Code
```yaml
# .github/workflows/motionscore.yml (extrait de la doc)
on: deployment_status
jobs:
  guard:
    runs-on: ubuntu-latest
    steps:
      - uses: motiondivision/motionscore-guard@v1
        with:
          pages: |
            /
            /pricing
          threshold: A
          token: ${{ secrets.MOTIONSCORE_TOKEN }}
```
(complément) Grille de lecture approximative utilisable sans Motion+ : S = transform/opacity/filter/clipPath accélérés ; A–B = accéléré mais main thread (layout anims, SVG, onUpdate) ; C–D = paint ou layout chaque frame (`box-shadow`, `background`, `width/height`) ; F = lectures/écritures DOM entrelacées. **Non officiel.**

## Pièges à éviter
- Rapport « gonflé » de faux positifs (un transform déjà S n'est pas un finding).
- Grades inventés sans la méthodologie.

## Liens
[[Motion - animate (règles universelles)]] · [[GSAP - Performance]] · [[Motion AI Kit - Index]] · [[Lottie]]

## 💎 À retenir
Vocabulaire puissant : **pire tier gagne**, S = compositor seul, F = layout forcé. Même sans Motion+, raisonner « quel est l'upgrade vers S ? » pour chaque animation (height → scaleY / layout).
