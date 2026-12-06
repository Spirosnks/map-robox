---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-timeline
licence: MIT
tags: [motion, gsap, timeline, sequencage, choregraphie]
---
# GSAP — Timeline
> Séquencer et chorégraphier plusieurs tweens avec un placement précis (position parameter), des labels et des timelines imbriquées — l'outil central du motion design en GSAP.

## Quand l'utiliser
- Toute animation en plusieurs temps (intro de hero, chorégraphie de logo, storytelling au scroll).
- Dès qu'on serait tenté d'enchaîner des `delay` : c'est le signe qu'il faut une timeline.

## Règles clés
**Position parameter** (3ᵉ argument) :
| Syntaxe | Effet |
|---|---|
| `1` | à 1 s absolue |
| `"+=0.5"` / `"-=0.2"` | 0.5 s après / 0.2 s avant la **fin de la timeline** |
| `"label"` / `"label+=0.3"` | sur un label / décalé |
| `"<"` | même départ que l'anim précédente |
| `">"` | à la fin de l'anim précédente (défaut) |
| `"<0.2"` | 0.2 s après le **début** de la précédente |

- Constructeur : `defaults` (hérités par les enfants), `paused: true`, `repeat`, `yoyo`, callbacks.
- La durée d'une timeline = celle de ses enfants (pas de `duration` « maître »).
- Playback : `play / pause / reverse / restart / time(2) / progress(0.5) / kill()` ; `tl.play("outro")` ; `tl.tweenFromTo("intro", "outro")` (met la tl en pause et renvoie un tween linéaire du playhead).

## Patterns / Code
```js
const tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });
tl.addLabel("intro")
  .from(".title", { y: 40, autoAlpha: 0 }, "intro")
  .from(".subtitle", { y: 20, autoAlpha: 0 }, "<0.15")   // chevauchement = fluidité
  .from(".cta", { scale: 0.8, autoAlpha: 0, ease: "back.out(1.7)" }, "-=0.1")
  .addLabel("outro", "+=1");

// Imbrication : construire des scènes via des fonctions qui renvoient une timeline
function scene1() { return gsap.timeline().to(".a", { x: 100 }).to(".b", { y: 50 }); }
const master = gsap.timeline();
master.add(scene1(), 0).to(".c", { autoAlpha: 0 }, "+=0.2");
```
(complément) Le pattern « une fonction = une scène qui retourne sa timeline » est la façon standard de structurer une vidéo/hero complexe et rend chaque scène testable isolément (avec GSDevTools).

## Pièges à éviter
- Chaîner des `delay` au lieu d'utiliser la position.
- Oublier `defaults` quand tous les enfants partagent durée/ease.
- Mettre un `scrollTrigger` sur un tween **enfant** : il va sur la timeline (ou un tween top-level). Ne jamais imbriquer une animation qui porte un ScrollTrigger.
- `"+=0.5"` est relatif à la **fin de la timeline**, pas au tween précédent quand on a déjà utilisé `"<"` (le précédent peut finir avant la fin globale) — (complément) utiliser `">0.5"` pour « 0.5 s après la fin du précédent ».

## Liens
[[GSAP]] · [[GSAP - Core (tweens, eases, stagger)]] · [[GSAP - ScrollTrigger]] · [[Rythme et sync audio]] · [[Timing et durées]] · [[GSAP Skills - Index]]

## 💎 À retenir
Le **position parameter** (`"<"`, `"<0.2"`, `"-=0.1"`, labels) est l'équivalent GSAP de la timeline After Effects : c'est lui qui crée le rythme par chevauchements. Défauts au constructeur, labels pour la lisibilité, une fonction par scène.
