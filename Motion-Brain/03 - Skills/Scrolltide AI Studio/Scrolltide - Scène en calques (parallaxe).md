---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/patterns/layers.md
licence: MIT
tags: [web, scroll, parallaxe, calques, profondeur, webp, sticky]
---
# Scrolltide - Scène en calques (parallaxe)

> De la profondeur sans film ni WebGL : **un seul rendu découpé en calques**, empilés dans un stage épinglé, chacun déplacé à sa vitesse par le scroll. Le hero de SELENE : 6 calques (ciel, Terre, sol lunaire, bord de cratère, astronaute, sol) sur **440svh** — la Terre sort de derrière l'horizon pendant que le premier plan monte devant.

## Quand l'utiliser
Hero « la scène s'ouvre » à partir d'images fixes (générées ou illustrées), quand on veut de la profondeur légère et robuste sur mobile.

## Règles clés
- **Un seul rendu source** (SELENE : 2688×1520) ; chaque calque a **exactement la même taille de canvas**, tout transparent sauf son élément → calques **toujours recalés** quel que soit le viewport.
- Ordre lointain → proche : fond, sujet, plan moyen, cadre/premier plan, personnage, sol.
- Set portrait `m/` (rendu portrait ou recomposition) + paysage `d/` ; **WebP alpha** ; le calque lointain peut être petit et compressé, les proches portent le détail.
- **Un seul recadrage pour tous** (`object-fit: cover` + même `object-position`), sinon ils dérivent.
- **Le titre est DANS la pile**, entre plan moyen et premier plan : le premier plan passe devant lui → c'est l'essentiel de l'effet « espace ».
- **Lointain lent, proche rapide**. Multiplicateurs de sortie croissants (SELENE : **12, 26, 44, 78 vh**) → la scène bascule au lieu de glisser comme une seule feuille.
- **Apron** sur le calque sol : bloc de la couleur de la section suivante (`top: 100%; height: 110vh`).
- Unités en `vh` ; garder le déplacement de chaque calque sous sa marge transparente (sinon le bord se voit).
- `will-change: transform` sur les calques seulement, jamais sur la section.

## Patterns / Code
```js
drive(stage, p => {
  const settle = easeOutCubic(range(p, 0, 0.5)), exit = range(p, 0.7, 1);
  set('sky', lerp(0, -6, p), lerp(1.14, 1, settle));                    // bouge à peine, se pose depuis 1.14
  const rise = easeOutCubic(range(p, 0.04, 0.5));
  set('subject', lerp(34, 0, rise) - exit * 12, lerp(0.92, 1, rise));    // monte en place
  set('midground', lerp(9, 0, settle) - exit * 26);
  const rim = easeOutCubic(range(p, 0.28, 0.58));
  set('foreground', -exit * 44, lerp(1.6, 1, rim), rim);                 // se referme autour de la vue
  const up = easeOutCubic(range(p, 0.34, 0.6));
  set('ground', lerp(36, 0, up) - exit * 78);                            // le plus proche, le plus rapide
  const tIn = easeOutCubic(range(p, 0.08, 0.24));
  title.style.opacity = String(tIn * (1 - range(p, 0.42, 0.52)));
  title.style.letterSpacing = `${lerp(0.6, 0.24, tIn)}em`;               // l'interlettrage se resserre
  title.style.filter = tIn < 0.99 ? `blur(${(1 - tIn) * 10}px)` : '';
});
// set(name, yVh, scale, opacity) → transform: translate3d(0, y vh, 0) scale(s)
```
```css
.layer { position: absolute; inset: 0; will-change: transform; }
.layer img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 58% 50%; }
@media (min-width: 768px) { .layer img { object-position: center; } }
.apron { position: absolute; left: 0; right: 0; top: 100%; height: 110vh; background: var(--ground); }
```

## Pièges à éviter
- Calques découpés dans des images différentes ou recadrés différemment : décalage à certains ratios.
- Titre posé au-dessus de toute la pile : effet « image plate avec texte ».
- Translation plus grande que la marge transparente : le bord du calque apparaît.
- Reduced motion : garder le mapping (piloté par la scrollbar), supprimer les dérives ambiantes (poussière, flottement).
- Accessibilité : calques décoratifs `alt=""` + `aria-hidden="true"`, `aria-label` sur la section.
- (complément) Pour générer les calques avec une IA image : générer la scène complète, puis détourer chaque plan (outpainting pour combler derrière) plutôt que générer les calques séparément.

## Liens
[[Scrolltide - Moteur de scroll]] · [[Scrolltide - Typo, reveals et video hero]] (titre qui se résout) · [[12 principes de l'animation]] (parallaxe / profondeur) · [[After Effects]] (équivalent 2.5D en compositing) · [[Scrolltide - House style mesuré]]

## 💎 À retenir
**Un rendu → N calques de même taille → un recadrage commun → vitesses croissantes du fond vers l'avant (sortie 12/26/44/78 vh) → titre inséré entre plan moyen et premier plan.** Profondeur crédible avec seulement des WebP et des `translate3d`.
