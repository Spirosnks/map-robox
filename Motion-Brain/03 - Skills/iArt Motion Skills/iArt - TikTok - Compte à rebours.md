---
type: skill
source: iart-ai/tiktok-video-skills
url: https://github.com/iart-ai/tiktok-video-skills
licence: MIT
tags: [countdown, timer, odometer, flip, remotion, stream, tabular-nums]
---
# iArt — Compte à rebours (`countdown-video`)

> Compteurs exacts : le temps restant se **dérive** de la frame (vidéo) ou de l'horloge (web), il ne se décrémente jamais. Deux habillages : rouleau odomètre et carte à volet.

## Quand l'utiliser
Écran d'attente de stream (« starting soon »), lancement, fin de promotion, minuteur de recette ou de sport, décompte avant une date fixe.

## Règles clés
- **Jamais `setInterval` pour compter** : dérive d'environ 1 s par minute.
- Vidéo : `remaining = Math.max(0, Math.ceil(durationInSeconds - frame / fps))` ; `durationInFrames = durationInSeconds × fps`.
- Web : `requestAnimationFrame` + `performance.now()`, et ne repeindre que lorsque la seconde change.
- Date cible : chaîne ISO **avec décalage horaire** (`2026-12-31T23:59:59+01:00`).
- Formats : `mm:ss`, `hh:mm:ss`, `dd:hh:mm:ss` ; chiffres en `font-variant-numeric: tabular-nums` pour que rien ne tremble.
- **Odomètre** : une bande 0-9 par chiffre, `translateY(-d × DIGIT_H)` (`DIGIT_H` 160 px), transition `.45s cubic-bezier(.22,1,.36,1)`.
- **Carte à volet (flip)** : à réserver à l'urgence commerciale.
- Fond en boucle : `frame % loopFrames`, cycles de 6-8 s. Écrans de stream : 300 ou 600 s en 1920×1080.

## Patterns / Code
```tsx
const remaining = Math.max(0, Math.ceil(durationInSeconds - frame / fps));
const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
const ss = String(remaining % 60).padStart(2, "0");
```
```js
const end = performance.now() + durationMs; let last = -1;
(function tick(now) {
  const s = Math.max(0, Math.ceil((end - now) / 1000));
  if (s !== last) { last = s; render(s); }
  if (s > 0) requestAnimationFrame(tick);
})(performance.now());
```

## Pièges à éviter
- Odomètre : le passage 9 → 0 fait **remonter** toute la bande ; dupliquer le 0 en fin de bande ou accepter le retour.
- `Math.floor` au lieu de `Math.ceil` : le compteur affiche 0 pendant toute la dernière seconde.
- Date sans fuseau : résultat différent selon la machine de rendu.
- **Recoupement** : même principe que [[Général - Rendu déterministe image par image]] (tout dériver de la frame) ; en Remotion, aucune horloge murale.

## Liens
[[Remotion]] · [[Typographie animée]] · [[Easing]] · [[iArt - TikTok - Format court, hook et rétention]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Le temps restant est une fonction pure de la frame ou de `performance.now()`, arrondie avec `Math.ceil` et bornée à 0 ; chiffres tabulaires ; odomètre pour l'élégance, volet pour l'urgence.
