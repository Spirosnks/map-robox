---
type: skill
source: iart-ai/motion-design-skills
url: https://github.com/iart-ai/motion-design-skills
licence: MIT
tags: [after-effects, expressions, export, prores, alpha, remotion, rendu, verify-loop]
---
# iArt — After Effects et Remotion (`after-effects`, `remotion-video`)

> Les deux skills « outil » du pack motion-design : un hub After Effects (expressions, exports, perf, hygiène de projet, scripts .jsx) et un guide Remotion centré sur le rendu déterministe et la boucle *stills → MP4*.

## Quand l'utiliser
- AE : écrire/déboguer une expression, rigger avec des nulls, choisir un codec, exporter avec alpha, débloquer un preview lent ou un crash.
- Remotion : vidéo templatisée ou pilotée par la donnée, rendue en CI.

## Règles clés
### After Effects
- **Expressions** : `value`, `time`, `index`, `thisLayer`, `thisComp` en portée ; une expression écrase les clés sauf si elle utilise `value`. Base : `wiggle(2, 30)`, `loopOut("cycle"|"pingpong"|"offset"|"continue")`, `seedRandom(index, true)` avant `random()`, écho décalé `thisComp.layer("Lead").transform.position.valueAtTime(time - 0.2*index)`.
- **Rig** : null « Controls » avec effets Slider/Checkbox/Color/Angle/Point ; exposer via Essential Graphics → `.mogrt`.
- **Deux moteurs d'export** : Render Queue pour masters/intermédiaires (ProRes, séquences, alpha) ; **Media Encoder** pour la diffusion (H.264/H.265). Le module H.264 a été retiré de la RQ (CC 2014/2015).
- **H.264 ne stocke pas d'alpha** → fond noir « mystère ». Alpha : ProRes 4444, séquence PNG/TIFF, HEVC-alpha (Safari) + VP9/WebM-alpha (Chrome, `yuva420p`, CRF ~30), Channels RGB + Alpha.
- Cibles : monteur → ProRes 422 HQ ; master/étalonnage/alpha → ProRes 4444 ; web/réseaux → H.264 via AME en **VBR 2 passes**.

| Débit H.264 (VBR 2 passes) | Cible | Max |
|---|---|---|
| 720p30 | 5-8 Mb/s | 10 |
| 1080p30 | 10-16 | 20 |
| 1080p60 | 16-24 | 30 |
| 4K30 | 35-45 | 55 |
| 4K60 | 50-68 | 80 |
YouTube 1080p : cible 16 / max 20 Mb/s, AAC 320 kb/s 48 kHz ; Reels/TikTok 1080×1920 ~12-14 Mb/s.

- **Perf, dans l'ordre** : résolution ½ ou ⅓ → Multi-Frame Rendering → RAM (laisser ~6 Go à l'OS) → purge cache → cache disque sur SSD/NVMe → solo des calques lourds → proxys. Crash : purge → pilotes **NVIDIA Studio** (pas Game Ready) → reset prefs (`Ctrl/Cmd+Alt+Shift` au lancement) → retirer plugins tiers.
- **Hygiène** : dossiers numérotés `01_Comps`, `02_Precomps`, `03_Footage` … `99_Old` ; nommage `PROJET_section_descripteur_v01`, precomps `PRE_`, nulls `CTRL_master` ; livrer via **File > Dependencies > Collect Files**. ExtendScript : `app.beginUndoGroup/endUndoGroup`, effets par **matchName** (`"ADBE Gaussian Blur 2"`).

### Remotion
- Tout dérive de `useCurrentFrame()` ; **clamper** `interpolate` (sinon extrapolation : opacité > 1).
- `<Sequence from durationInFrames>` remet le frame local à 0 ; `<Series>` enchaîne, `offset={-15}` pour un chevauchement (fondu).
- `<Composition>` + schéma **zod** + `defaultProps` ; durée dépendante des données via `calculateMetadata`.
- Beat-sync : détecter les temps **hors ligne** (aubio, `web-audio-beat-detector`) et les passer en props ; jamais d'analyse audio au rendu.
- Interdits : `Math.random()` (utiliser `random(seed)`), `Date.now()`, timers. Polices via `staticFile()` + `delayRender/continueRender`.
- Boucle de vérif : `npx remotion still` à 0, milieu et **durationInFrames − 1** avec les props réellement livrées → inspection → `npx remotion render`. En batch : valider **un** jeu de props avant de tout rendre. GIF de README : `--codec=gif`.

## Patterns / Code
```jsx
const opacity = interpolate(frame, [0, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const scale = spring({frame, fps, config: {damping: 200, mass: 1, stiffness: 100}});
```
```bash
npx remotion still Promo out/f-end.png --frame=149 --props='{"title":"Launch"}'
npx remotion render Promo out/promo.mp4 --props='{"title":"Launch"}'
```

## Pièges à éviter
- L'exemple de beat-sync de la skill (`Math.abs(t - b) < 1/fps` → `scale 1.06`) produit un « clignotement » d'une frame sans easing : préférer une enveloppe (attaque 2-3 f, décroissance 6-10 f) — voir [[Rythme et sync audio]] (complément).
- (complément) Dans Remotion ≥ 4.0.3xx, la doc recommande `<Audio>` de `@remotion/media` ; l'import `remotion` reste fonctionnel. Vérifier la version — voir [[Remotion - Audio, SFX et visualisation]].
- AE : livrer un `.aep` nu (liens cassés) ; valider un export dans QuickTime (voir [[iArt - Motion design - Direction, composition et couleur]]).

## Liens
[[After Effects]] · [[Remotion]] · [[FFmpeg]] · [[Lottie]] · [[Remotion - Animations, interpolate et spring]] · [[Remotion - Rendu, Lambda et export]] · [[Pipeline - After Effects vers Lottie]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
AE : RQ pour les masters (ProRes 422 HQ / 4444), AME pour le H.264 en VBR 2 passes ; jamais d'alpha en H.264. Remotion : frame-pur, `interpolate` clampé, stills aux frames 0 / milieu / fin avant d'encoder.
