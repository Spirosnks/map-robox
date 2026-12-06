---
type: outil
source: Alchemist0823/three.quarks
url: https://github.com/Alchemist0823/three.quarks
licence: MIT
tags: [motion, 3d, vfx, particules, threejs, r3f, webgpu, outil]
---
# three.quarks
> Système de particules / VFX haute performance pour [[Three.js]] (TypeScript) : rendu **batché** (peu de draw calls), billboards, stretched, mesh, trails, émetteurs (cône, sphère, surface de mesh…), comportements « over life », sous‑émetteurs, import Unity Shuriken, éditeur visuel (quarks.art) avec export JSON, intégration R3F (`quarks.r3f`) et renderer WebGPU. Version lue : 0.18.0 (three 0.187).

## Quand l'utiliser
- Feu, fumée, étincelles, explosions, magie, poussière, confettis, traînées, muzzle flash dans un plan 3D.
- Quand il faut des effets « authorés » (éditeur visuel → JSON) plutôt que des `Points` faits main.
- Alternative bas niveau : compute TSL ([[Three.js - Performance]]) pour des centaines de milliers de particules sans logique de vie.

## Règles clés
- Architecture : un **`BatchedRenderer`** (ajouté à la scène) gère tous les systèmes ; chaque `ParticleSystem` a un `emitter` (Object3D) à ajouter à la scène ; `batchRenderer.addSystem(system)` ; **`batchRenderer.update(delta)` chaque frame**.
- Paramètres de `ParticleSystem` : `duration` (s), `looping`, `prewarm` (paraît avoir déjà tourné un cycle ; simulé à 60 fps), `autoDestroy`, `shape`, `startLife`, `startSpeed`, `startRotation`, `startSize`, `startLength`, `startColor`, `emissionOverTime` (particules/s), `emissionOverDistance`, `emissionBursts`, `behaviors`, `material` (**requis**), `renderMode`, `speedFactor`, `startTileIndex`, `uTileCount`, `vTileCount`, `blendTiles`, `softParticles` (+ `softNearFade`, `softFarFade`), `renderOrder`, `worldSpace`, `layers`, `instancingGeometry`, `maxParticle`.
- Générateurs de valeurs : `ConstantValue(v)`, `IntervalValue(min, max)` (aléatoire), `PiecewiseBezier([[new Bezier(p0,p1,p2,p3), tStart]])` (courbe sur la vie, défaut linéaire `Bezier(0, 1/3, 2/3, 1)`), couleurs `ConstantColor(Vector4)`, `ColorRange(v4a, v4b)`, `RandomColor`, `Gradient(colorKeys, alphaKeys)`.
- Bursts : `{ time, count, cycle, interval, probability }` (ex. `time: 0, count: ConstantValue(1), cycle: 1, interval: 0.01, probability: 1`).
- `RenderMode` : `BillBoard` 0, `StretchedBillBoard` 1 (étiré selon la vitesse), `Mesh` 2, `Trail` 3, `HorizontalBillBoard` 4, `VerticalBillBoard` 5.
- Émetteurs (quarks.core) : Point, Sphere, Hemisphere, Cone, Circle, Donut, Grid, Rectangle, + MeshSurfaceEmitter.
- Comportements : `SizeOverLife`, `ColorOverLife`, `SpeedOverLife`, `RotationOverLife`, `Rotation3DOverLife`, `FrameOverLife` (sprite sheet), `ForceOverLife`, `ApplyForce(direction, magnitude)`, `GravityForce`, `OrbitOverLife(speed, axis)`, `Noise(frequency, power, …)`, `TurbulenceField(scale, octaves, velocityMultiplier, …)`, `LimitSpeedOverLife`, `ColorBySpeed`, `SizeBySpeed`, `RotationBySpeed`, `WidthOverLength` (trails), `ChangeEmitDirection`, `EmitSubParticleSystem`, `ApplyCollision`, `ApplySequences`.
- Matériaux : `MeshBasicMaterial` (unlit), `MeshStandard/Physical` (mesh particles éclairées) ; blending additif pour les lueurs.
- **WebGPU** (`three.quarks/webgpu`, même API de systèmes) : `new BatchedRenderer({ target: 'desktop' | 'mobile' | 'auto' })` ; soft particles automatiques ; `colorSpaceMode: 'webgl-compatible'` (défaut) ou `'linear'` ; `QuarksCompositor` pour un blending identique à WebGL (2 passes plein écran en plus). En WebGL, soft particles = pré‑passe depth + `setDepthTexture`.

## Patterns / Code
Système minimal (vanilla) :
```js
import { BatchedRenderer, ParticleSystem, ConstantValue, IntervalValue, ConstantColor, ConeEmitter,
         SizeOverLife, ColorOverLife, Gradient, PiecewiseBezier, Bezier, RenderMode } from "three.quarks";
const batch = new BatchedRenderer(); scene.add(batch);
const sparks = new ParticleSystem({
  duration: 2, looping: true,
  startLife: new IntervalValue(1, 2), startSpeed: new IntervalValue(2, 4), startSize: new IntervalValue(0.1, 0.3),
  startColor: new ConstantColor(new THREE.Vector4(1, 0.6, 0.2, 1)),
  emissionOverTime: new ConstantValue(40), maxParticle: 200,
  shape: new ConeEmitter({ angle: 0.3, radius: 0.2 }),
  material: new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending }),
  renderMode: RenderMode.StretchedBillBoard,
});
sparks.addBehavior(new SizeOverLife(new PiecewiseBezier([[new Bezier(1, 0.8, 0.4, 0), 0]]))); // rétrécit
sparks.addBehavior(new ColorOverLife(new Gradient(
  [[new THREE.Vector3(1, 0.8, 0.2), 0], [new THREE.Vector3(0.5, 0.1, 0.1), 1]],   // couleur (RGB, position)
  [[1, 0], [0, 1]],                                                               // alpha (valeur, position)
)));
scene.add(sparks.emitter); batch.addSystem(sparks);
renderer.setAnimationLoop(() => { timer.update(); batch.update(timer.getDelta()); renderer.render(scene, camera); });
```
Effet JSON (éditeur quarks.art ou export Unity) :
```js
new QuarksLoader().load("effects/explosion.json", (effect) => {
  const inst = effect.clone(true);
  QuarksUtil.addToBatchRenderer(inst, batch); QuarksUtil.setAutoDestroy(inst, true); QuarksUtil.play(inst);
  scene.add(inst);
});
```
R3F (`quarks.r3f`) :
```jsx
<QuarksProvider>
  <ParticleSystem duration={5} looping startLife={[1, 2]} startSpeed={[2, 4]} startSize={[0.3, 0.6]}
    startColor={{ r: 1, g: 0.5, b: 0.2, a: 1 }} emissionOverTime={40} shape={cone} behaviors={behaviors}
    renderMode={RenderMode.BillBoard} rotation={[-Math.PI / 2, 0, 0]} autoPlay />
</QuarksProvider>
```
Ref : `play()`, `pause()`, `restart()`, `stop()`, `.system`, `.emitter` ; `<QuarksEffect url=… />` (Suspense) ; hooks `useQuarks`, `useParticleSystem`, `useQuarksEffect`. Les valeurs acceptent `n`, `[min, max]` ou un générateur. WebGPU en R3F : `<QuarksProvider createBatchedRenderer={() => new WebGPUBatchedRenderer({ target: "auto" })}>`.

## Pièges à éviter
- **Contradiction doc/code** : le README de `quarks.r3f` construit `new Gradient([[new Vector4(...), 0], …])`, mais le constructeur réel est `Gradient(color: [Vector3, number][], alpha: [number, number][])` → utiliser deux tableaux (RGB + alpha) comme ci‑dessus (ou `ColorRange(v4, v4)` pour un simple dégradé début→fin).
- Le README principal liste encore « WebGPU rendering support » comme roadmap non cochée alors que la 0.18.0 le livre (`three.quarks/webgpu`).
- La démo muzzle flash utilise `RenderMode.LocalSpace`, absent de l'enum → `undefined` (complément : se comporte probablement comme BillBoard = 0 ; ne pas copier).
- Quick Start du README : `clock.getDelta()` + `requestAnimationFrame` → en three r186 préférer `Timer` + `setAnimationLoop`.
- Oublier `scene.add(system.emitter)` **et** `batch.addSystem(system)` → rien ne s'affiche.
- Soft particles en WebGL sans depth pre‑pass → bords durs sur le décor.
- WebGPU : overlaps semi‑transparents un peu plus clairs qu'en WebGL (blending linéaire) sauf `QuarksCompositor`.
- **Vidéo** : la simulation dépend de `update(delta)` (temps réel dans `quarks.r3f` : `useFrame((_, delta) => renderer.update(delta))`) et de **`Math.random()`** (non seedé, dans les générateurs `IntervalValue`, etc.) → non reproductible entre deux rendus et cassé par un rendu désordonné. Voir [[3D - Physique et particules pour vidéo]].

## Liens
- Outils : [[Three.js]], [[React Three Fiber]], [[React Postprocessing]] (bloom sur particules additives), [[Remotion]], [[After Effects]] (équivalent : Trapcode Particular — complément)
- Skills : [[Three.js - Performance]], [[Three.js - Textures]] (sprite sheets)
- Workflow : [[3D - Physique et particules pour vidéo]]
- Source : [[Alchemist0823-three.quarks]]

## 💎 À retenir
- `BatchedRenderer` unique + `addSystem` + `scene.add(emitter)` + `update(delta)`.
- Courbes de vie en `PiecewiseBezier` = l'[[Easing]] des particules (taille, vitesse, frames).
- Pour des VFX « dirigés », concevoir dans l'éditeur quarks.art et charger le JSON.
- Non déterministe par nature (Math.random, delta) : à maîtriser explicitement pour un rendu vidéo.
