---
type: principe
source: multi (mattypark/Motion-graphics-skill, whaleyxbt/claude-motion, iart-ai/motion-skills) + complément
url: https://github.com/mattypark/Motion-graphics-skill
licence: notes originales
tags: [principe, kinetic-typography, text-animation, captions, gsap, remotion]
---
# Kinetic typography

> Le texte comme acteur : comment faire entrer, vivre et sortir des lettres et des mots, avec les valeurs relevées dans les sources. Complète [[Typographie animée]] (choix, tailles, hiérarchie).

## Quand l'utiliser
Titres, reels à sous-titres dynamiques, promos typographiques, lyric videos, lockups de logo.

## Règles clés

### Vocabulaire d'effets (valeurs)
| Effet | Valeurs | Source |
|---|---|---|
| **Mask slide-up** (mot qui sort d'un clip) | translateY 118 % → 0 + tilt 5° → 0, ~0,8 s, easeOut (0.16,1,0.3,1) | claude-motion |
| **Blur-in par mot** | blur 12 → 0 px, opacité 0 → 1, y +20 → 0, 180-250 ms, easeOutCubic | mattypark |
| **Lettres en 3D** | yPercent 120, rotateX −90°, stagger 0,05 s, 0,7 s, `back.out(1.6)` | iArt |
| Stagger par lettre | 20-40 ms (mattypark), 20-60 ms (iArt) | |
| Stagger par mot | ~0,09 s | claude-motion |
| **Tracking collapse** | 0,6 em → 0 (lockup logo) ; inverse : ouverture à +0,02 em pour faire respirer un titre | mattypark, iArt |
| **Word swap** | un mot remplacé au même emplacement (Roll vertical) | mattypark, claude-motion `Roll` |
| **Scramble / decode** | glyphes aléatoires → texte, en mono | mattypark |
| **Compteur** | 38 → 48 → 50, ease-out, tick SFX | mattypark |
| **Typewriter** | 0,035 s/caractère, curseur 2,4 Hz | claude-motion |
| **Echo trail** | 3-6 copies décalées, couleur d'accent, opacité décroissante | mattypark |
| Karaoke / highlight | le mot prononcé change de couleur/graisse | mattypark |
| Texte derrière le sujet | matte de détourage (RVM) | mattypark |
| Texte sur chemin / anneau 3D | orbite autour du sujet | mattypark |
| Sortie | dissolution lettre par lettre, ou `power3.in` depuis les bords (stagger 0,02-0,03, 0,3-0,5 s) | mattypark, iArt |
| Variable font | animer `wght`/`wdth` | mattypark |

### Principes
- **Mot-clé traité, liaison discrète** ; une seule couleur d'accent porte l'emphase.
- **Synchronisation à la voix** : chaque mot apparaît sur son timestamp (faster-whisper / WhisperX) ; cut sur la première syllabe → [[Rythme et sync audio]].
- **Entrée expressive, tenue immobile, sortie rapide** (sortie ≈ 50 % de l'entrée).
- Varier l'ordre du stagger (`start`, `center`, `edges`, `random`) selon l'énergie ; mais **un seul ordre et un seul easing par groupe**.
- Respecter le temps de lecture : la cinétique ne doit pas manger la tenue ([[Timing et durées]]).

## Patterns / Code
GSAP + SplitText (complément ; SplitText est gratuit depuis GSAP 3.13) :
```js
const split = SplitText.create('.title', { type: 'words,chars', mask: 'words' });
gsap.from(split.words, { yPercent: 110, rotate: 5, duration: 0.8, ease: 'expo.out', stagger: 0.09 });
```
Remotion (esprit claude-motion) :
```tsx
{words.map((w, i) => {
  const k = prog(frame / fps, start + i * 0.09, start + i * 0.09 + 0.8, easeOut);
  return <Mask key={i} k={k}>{w}&nbsp;</Mask>;
})}
```
Blur-in CSS par mot :
```css
@keyframes blurIn { from { filter: blur(12px); opacity: 0; transform: translateY(20px); } }
.word { animation: blurIn 220ms cubic-bezier(.33,1,.68,1) both; animation-delay: calc(var(--i) * 90ms); }
```

## Pièges à éviter
- Animer chaque lettre d'une phrase longue : illisible ; réserver le par-lettre aux titres courts.
- Bounce sur tout le texte en contexte corporate.
- Blur animé lourd en temps réel (OK en rendu frame par frame).
- Captions qui sautent de position à chaque mot (un groupe = une position).

## Liens
[[Typographie animée]] · [[GSAP]] · [[Remotion]] · [[After Effects]] · [[Motion Video Director - Recettes de références]] · [[iArt - Anatomie du showcase GSAP]] · [[Principes - index]]

## 💎 À retenir
Mask slide-up 0,8 s ou blur-in 200 ms par mot à ~90 ms d'écart, mot-clé seul à recevoir l'accent, calé sur les timestamps de la voix.
