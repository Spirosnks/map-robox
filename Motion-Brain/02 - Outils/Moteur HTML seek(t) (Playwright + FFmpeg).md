---
type: outil
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics
licence: MIT
tags: [outil, html, playwright, ffmpeg, rendu, motion-blur, web-audio, ressorts]
---
# Moteur HTML seek(t) (Playwright + FFmpeg)

> Une stack « maison » sans framework : une page HTML autonome expose `seek(t)` qui dessine n'importe quelle frame à partir du seul temps ; Chromium headless (Playwright) la photographie frame par frame et FFmpeg assemble, floute (motion blur) et mixe. C'est le moteur de toutes les skills [[Barty-Bart Motion Graphics - Index|Barty-Bart]] ; équivalent artisanal de [[Remotion]] sans React.

## Quand l'utiliser
- Animations vidéo générées par un LLM en **un seul fichier HTML** (pas de projet npm, pas de bundler).
- Quand on veut du **motion blur réel** et un rendu déterministe, rejouable dans n'importe quel ordre, parallélisable.
- Préférer [[Remotion]] si l'on veut composants React, timeline multi-séquences, Studio et rendu cloud.

## Règles clés
**Contrat de page (explainers)**
- `window.VIDEO = {w, h, duration}` + `window.seek(t)` (t en secondes), **fonction pure du temps**. Interdits : transitions/animations CSS, `setTimeout`, état gardé d'une frame à l'autre. Mesurer la mise en page dans `seek` (`offsetLeft`, `measureText`) est permis (déterministe).
- Aléatoire : générateur seedé (`rng`), jamais `Math.random`.
- Tout ce qui a besoin d'historique (caméra qui suit en retard, simulation) est **pré-calculé au chargement** à 1/240 s puis relu avec interpolation.
- Boucles : `seek(t)` utilise `t % duration` ; les effets qui chevauchent la couture sont dessinés/mixés aux deux bouts.
- `?render` dans l'URL : pas de contrôles, stage exactement `w × h` en haut à gauche. Sans : preview mise à l'échelle + contrôles.
- **Polices embarquées en base64** (`@font-face` woff2), sinon fallback silencieux au rendu ; variable font (`wght@100..900`) pour un morph de graisse.
- Calques de scène à fond transparent, un seul fond de stage dessous ; texte positionné en absolu = `white-space: nowrap`.
- **Perf** : gros `filter: blur()` et dégradés flous = capture très lente → les dessiner une fois sur un canvas au chargement et déplacer l'image.

**Contrat motion-broll** (variante) : `window.seek` + `window.DURATION`, stage `#stage`, classe `alpha` sur `<html>` si fond transparent. Voir [[Motion B-roll - API du moteur]].

**Rendu**
| Paramètre | Explainers (`render.mjs`) | motion-broll (`engine/render.js`) |
|---|---|---|
| Appel | `node render.mjs page.html out.mp4 [fps=60] [subframes=4] [workers=4]` | `NODE_PATH=./motion/node_modules node render.js clip.html out.mp4 30000/1001` |
| Sous-frames | `(f + s/sub·0.5)/fps` → réparties sur la ½ frame *après* t | `f/FPS + (k−1.5)·sub`, `sub = 1/(FPS·2·4)` → centrées sur t |
| Capture | JPEG q95 | PNG (alpha possible) |
| Blur | `tmix=frames=N` + `select` 1 frame sur N | `tmix=frames=4:weights='1 1 1 1'` |
| Sortie | x264 crf 16, segments parallèles concaténés | x264 crf 14 ou **ProRes 4444** `yuva444p10le` si fond transparent |
| Audio | `buildAudio(OfflineAudioContext)` 48 kHz → PCM → `loudnorm=I=-16:TP=-1.5:LRA=11`, AAC 192k | aucun (son d'origine au composite) |

- Brouillon : `30 1 4` (30 fps, pas de blur, 4 workers). Final : `60 4 8` ou `60 8 8`. Le blur multiplie le temps de rendu par le nombre de sous-frames : **20–60 min pour 60 s** sur un portable.
- Stills de contrôle : `node render.mjs page.html sheet.png --stills 0.5,1.2,3` (planche 3 colonnes) ou `beats.js` (4 colonnes, 640 px) pour motion-broll.

## Patterns / Code
Helpers à coller tels quels (repris des SKILL.md, corrects) :
```js
// réponse indicielle d'un ressort amorti 0→1. w = vitesse (8 lent, 14 normal, 22 vif), z = amortissement (1 = pas de dépassement)
function spring(t, w = 14, z = 0.82) {
  if (t <= 0) return 0;
  if (z >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
}
// valeur qui change de cible plusieurs fois = somme d'un ressort par changement
const track = (v0, keys) => t => { let v = v0, p = v0; for (const [tk, val, w, z] of keys) { v += (val - p) * spring(t - tk, w, z); p = val; } return v; };
// keyframes easés (caméra) : kf([[t0, v0], [t1, v1, easeFn?], ...])
const kf = keys => t => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, va] = keys[i - 1], [b, vb, e = ease] = keys[i]; if (t <= b) return lerp(va, vb, e((t - a) / (b - a))); } return keys[keys.length - 1][1]; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); // easeInOutCubic
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
```
- Frappe clavier : `full.slice(0, n(t))` + caret ; compteur : `lerp(a, b, ease(seg(t, …)))`.
- Caméra = wrapper avec `transform: translate() scale() rotate()` piloté par `kf` ou `track`.
- Preview avec son : rendre `buildAudio` une fois dans un `OfflineAudioContext(2, 48000·dur, 48000)`, puis jouer le buffer depuis l'offset scrubé ; la boucle rAF appelle `seek(now())`.
- Motion blur FFmpeg (principe) : `-framerate fps·sub -i - -vf "tmix=frames=sub,select='eq(mod(n\,sub)\,sub-1)',setpts=N/(fps*TB)" -r fps`.

## Pièges à éviter
- Pas de `will-change` sur un élément que la caméra agrandit : texte flou (motion-broll).
- Tout effet dépendant du temps réel (CSS `@keyframes`, vidéo `<video>` qui joue) casse le rendu frame par frame.
- Une police non chargée passe inaperçue en preview : `render.mjs` avertit (`fonts did not load`) — l'embarquer en base64.
- `render.mjs` lit la taille sur une page sonde puis rouvre chaque worker à la bonne taille : une page qui se mesure au chargement doit le faire depuis `VIDEO`, pas depuis la fenêtre.
- (complément) Le `loudnorm` en une passe vise −16 LUFS mais peut s'écarter d'environ ±1 LU ; pour une cible stricte, mesurer ensuite avec `ebur128` comme dans [[Sound effects (passe son mesurée)]].

## Liens
[[Remotion]] · [[FFmpeg]] · [[GSAP]] (alternative : timeline `seek()` ou `progress()`) · [[Easing]] · [[Timing et durées]] · [[Explainer - Du brief au MP4]] · [[Motion B-roll - API du moteur]]

## 💎 À retenir
Trois idées valent de l'or et sont portables partout : **(1)** frame = f(t) pure, **(2)** ressorts en forme fermée sommés (`track`) au lieu d'états, **(3)** motion blur = N sous-frames sur une demi-frame + `tmix`. Avec ça, n'importe quelle page HTML devient un moteur de rendu vidéo déterministe et parallélisable.
