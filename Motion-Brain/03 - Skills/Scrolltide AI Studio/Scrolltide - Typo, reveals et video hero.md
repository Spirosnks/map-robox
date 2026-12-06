---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/tree/main/skills/scrolltide-ai-studio/patterns
licence: MIT
tags: [web, typographie, reveal, intersection-observer, video, hero, mix-blend-mode, accessibilite]
---
# Scrolltide - Typo, reveals et video hero

> Le « soutien silencieux » autour du moment de scroll : quatre gestes typographiques (wordmark ajusté au pixel, titre qui se résout, readouts vivants, nav en `difference`, le mot serif), des **reveals qui ne laissent jamais de page blanche**, et le **hero vidéo en boucle** (Aurora, Monsoon, Glacier, Fluxora).

## Quand l'utiliser
- Typo : gros titres, texture « tableau de bord », nav au-dessus de fonds changeants.
- Reveals : toutes les sections entre et sous les stages épinglés (jamais à l'intérieur d'un stage).
- Video hero : page d'un écran ou film ambiant (non piloté par le scroll ; sinon → [[Scrolltide - Scroll film (séquence d'images)]]).

## Règles clés
**Wordmark bord à bord** : mesurer à une taille sonde de **100 px**, puis `fontSize = 100 × largeurDispo / largeurNaturelle` ; relire `offsetWidth` (pas `scrollWidth`, faussé par les transforms par lettre) ; refaire au `document.fonts.ready` et via `ResizeObserver`. CSS : `inline-block; nowrap; line-height: 0.8; letter-spacing: -0.04em`. Wordmark très tracké : `margin-right` négative = tracking (ex. `-0.24em` pour `0.24em`) pour le centrer optiquement.

**Titre qui se résout** : `letter-spacing 0.6em → 0.24em` et `blur 10px → 0` sur une fenêtre `[0.08, 0.24]` ; remettre `filter = ''` à 0 pour arrêter la composition.

**Readouts** : petits nombres mono (horloge de mission `T+ hh:mm:ss` mappée sur le scroll, élévation qui suit la même fenêtre que le sujet, heure locale chaque minute) ; `.hud { font-size: 0.625rem; letter-spacing: 0.14em; uppercase; opacity: 0.75; tabular-nums }` ; `aria-hidden="true"` s'ils changent à chaque frame.

**Nav universelle** : `color: #fff; mix-blend-mode: difference` → blanche sur sombre, quasi noire sur clair ; fond transparent ; vérifier que le CTA reste lisible (sinon son propre calque non blendé).

**Le mot serif** : `<em class="serif">` en Instrument Serif italique 400, même taille, souvent accent ou teinte adoucie ; **un mot par titre**.

**Reveals** (`data-reveal`)
- `<script>document.documentElement.classList.add('js')</script>` **en premier dans `<head>`** : on ne cache que si JS tourne.
- `opacity 0 → 1`, `translate3d(0, 24px, 0) → none`, **0.8 s** `cubic-bezier(0.16, 1, 0.3, 1)`, stagger **70 ms** × `--i`.
- `IntersectionObserver` `rootMargin: '0px 0px -10% 0px'`, **une seule fois** (`unobserve`), `MutationObserver` pour les éléments ajoutés plus tard ; pas d'IO → tout afficher.
- Reduced motion : visible, sans transition.

**Video hero**
- `<video autoplay muted loop playsinline preload="auto" poster>` WebM + MP4, `aria-hidden`.
- Démarre **invisible** sur la couleur de fond, fondu **0.9 s** quand `canplay` (ou `readyState >= 3`) → jamais de boîte noire.
- Entrée : un seul `@keyframes rise` (`opacity 0, translateY 18px → none`, **0.8 s** `cubic-bezier(0.16,1,0.3,1)`), délais `--d` 0.1 / 0.2 / 0.35 / 0.5 s.
- Boucle **< ~6 Mo** ; si première et dernière frame diffèrent, couper là où elles coïncident ou faire aller-retour (ping-pong).
- Lisibilité : choisir une zone calme du film pour la copie, déplacer `object-position` avant d'assombrir ; au pire `text-shadow: 0 2px 18px rgb(0 0 0 / 0.4)` ou dégradé sous la copie seulement, **jamais un voile sombre plein**.

## Patterns / Code
```js
export function fitText(el) {
  const parent = el.parentElement, PROBE = 100;
  const fit = () => {
    el.style.fontSize = `${PROBE}px`;
    const cs = getComputedStyle(parent);
    const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const natural = el.offsetWidth;
    if (natural > 0) el.style.fontSize = `${(PROBE * available) / natural}px`;
  };
  fit(); document.fonts?.ready.then(fit);
  const ro = new ResizeObserver(fit); ro.observe(parent);
  return () => ro.disconnect();
}
```
```bash
ffmpeg -i in.mp4 -an -vf "scale=1920:-2" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart public/media/hero.mp4
ffmpeg -i in.mp4 -an -vf "scale=1920:-2" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 public/media/hero.webm
ffmpeg -i public/media/hero.mp4 -frames:v 1 -c:v libwebp -quality 80 public/media/hero-poster.webp
```

## Pièges à éviter
- Wordmark en `vw` : déborde sur un écran, trop court sur l'autre (les chasses diffèrent par police).
- Script de reveal qui plante après l'ajout de la classe `js` : contenu caché à jamais → charger tôt ou fallback 2 s qui force `.is-in`.
- Hover transform + reveal : `.is-in` met `transform: none`, donc les règles hover sur l'élément restent valides.
- Fluxora : sous reduced-motion, la vidéo est mise en pause et `ready` forcé à `true` (sinon `<video>` transparente pour toujours).
- (complément) `mix-blend-mode: difference` sur une couleur d'accent donne sa complémentaire : réserver la nav blendée à du blanc pur.

## Liens
[[Typographie animée]] · [[Easing]] · [[Timing et durées]] · [[FFmpeg]] · [[Scrolltide - House style mesuré]] · [[Scrolltide - Scène en calques (parallaxe)]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Reveal canonique : **24 px, 0.8 s, `cubic-bezier(0.16,1,0.3,1)`, stagger 70 ms, une fois, caché seulement si `html.js`**. Wordmark : **mesurer à 100 px puis mettre à l'échelle**. Hero vidéo : **invisible jusqu'à `canplay`, fondu 0.9 s, < 6 Mo, jamais de voile sombre global**.
