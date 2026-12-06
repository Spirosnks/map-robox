---
type: workflow
source: multi (whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, iart-ai/motion-skills)
url: https://github.com/whaleyxbt/claude-motion
licence: notes originales
tags: [workflow, rendering, deterministic, playwright, ffmpeg, headless]
---
# Général — Rendu déterministe image par image

> Le contrat technique commun à toutes les sources « motion en code » : chaque image est une **fonction pure du temps**, le navigateur headless avance le temps frame par frame (pas en temps réel), et ffmpeg assemble. Résultat : preview = final, frame-exact quelle que soit la lenteur du rendu.

## Quand l'utiliser
Toute animation en code (Canvas, SVG, [[Three.js]], [[GSAP]], [[Remotion]]) destinée à devenir une vidéo.

## Règles clés
- **Pureté** : `render(t)` / `drawFrame(t)` / `useCurrentFrame()` ne dépend que de `t`. Interdits : `Math.random()` non seedé, `Date`, timers, CSS animations/transitions, état accumulé entre frames.
- **Aléatoire seedé** : `rand(n) = frac(sin(n·127.1 + 311.7)·43758.5453)` (claude-motion, pixel-plays) ou `rng(seed)`.
- **Simulation précalculée** : tout ce qui a un historique (agents, collisions) est simulé une fois au chargement (60 Hz) dans des typed arrays ; le rendu lit.
- **Polices prêtes** avant la frame 0 (`document.fonts.ready`).
- **CLI de rendu** dès le jour 1 : `--from --to --fps --scale --out [--jpg]` (mattypark) → même code pour preview et final.
- **Timeline unique** (`timeline.json`) lue par image, son et revue.
- GSAP : mettre la timeline (ou `gsap.globalTimeline`) en pause et la positionner (`tl.seek(t)` / `globalTimeline.time(t)`) ; les tweens infinis aussi (iArt).
- Flou de mouvement : moyenner 4-8 sous-frames (mattypark).
- WebGL sans GPU : `--use-angle=swiftshader`.

## Patterns / Code
Boucle de capture (esprit `capture.mjs` / `render.js`) :
```js
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const fps = 30, from = 0, to = 10;
const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
  '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'out/silent.mp4']);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto('file://' + process.cwd() + '/dist/anim.html');
await page.evaluate(() => document.fonts.ready);
for (let i = 0; i < Math.round((to - from) * fps); i++) {
  await page.evaluate(t => window.render(t), from + i / fps);   // ou window.tl.seek(t)
  ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 95 }));
}
ff.stdin.end(); await browser.close();
```
Paramètres de sortie relevés : claude-motion sims 60 fps, crf 16, `-preset slow`, dpr 4/3 (1080×1350 → 1440×1800) ; mattypark 30 fps, crf 18.

## Pièges à éviter
- Capturer une page qui joue en temps réel : frames sautées ou dupliquées.
- Un NaN dans un shader avec bloom = frame noire (borner `pow()`).
- Oublier `-pix_fmt yuv420p` : MP4 illisible sur certains lecteurs/réseaux.

## Liens
[[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Claude Motion - Web sims vers vidéo 60 fps]] · [[Motion Video Director - Pipeline de production]] · [[FFmpeg]] · [[Remotion]] · [[GSAP]] · [[Three.js]]

## 💎 À retenir
Fonction pure de `t` + horloge pilotée par le capteur + ffmpeg en pipe = preview identique au final et rendu frame-exact, même pour une scène qui met 2 s par image.
