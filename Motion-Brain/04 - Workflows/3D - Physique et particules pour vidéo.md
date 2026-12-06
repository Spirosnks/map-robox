---
type: workflow
source: pmndrs/react-three-rapier (Physics.tsx, readme) + Alchemist0823/three.quarks (ParticleSystem.ts, IntervalValue.ts, QuarksContext.tsx) + remotion-dev (ThreeCanvas) + synthèse
url: https://github.com/pmndrs/react-three-rapier
licence: MIT / Remotion License
tags: [motion, 3d, physique, particules, vfx, rapier, quarks, remotion, determinisme, workflow]
---
# 3D - Physique et particules pour vidéo
> Rendre **reproductibles image par image** des simulations conçues pour le temps réel : la physique [[React Three Rapier]] et les particules [[three.quarks]]. Le problème et ses causes viennent des sources. Les solutions (bake, re‑simulation seedée, particules analytiques) sont une **synthèse et un complément**, à valider sur un rendu test.

## Quand l'utiliser
- Lettres ou objets qui tombent et rebondissent, pile qui s'effondre, logo qui explose puis se reforme, billes attirées par un point.
- Étincelles, confettis, fumée, poussière d'impact, explosion dans un plan [[Remotion]].

## Règles clés
- **Pourquoi ça casse** :
  - Les trois libs avancent dans `useFrame` avec le **delta réel** : `<Physics>` utilise un accumulateur à pas fixe 1/60 avec delta clampé à 0,5 s, `QuarksProvider` fait `useFrame((_, delta) => batchRenderer.update(delta))`, et le composer de [[React Postprocessing]] rend lui aussi avec le delta.
  - three.quarks tire ses valeurs avec **`Math.random()` non seedé** : `IntervalValue` fait `memory.push(Math.random())` à l'émission, et les émetteurs, les bursts (`probability`), `TurbulenceField`, `SimplexNoise` et `MeshSurfaceEmitter` en dépendent aussi.
  - Remotion rend les frames **dans le désordre et dans plusieurs onglets en parallèle**. `<ThreeCanvas>` appelle `advance(performance.now())` à chaque frame, donc le delta est du temps mur.
  - Conséquence : deux rendus donnent deux vidéos différentes, avec des sauts entre les morceaux rendus par chaque onglet.
- **Règle d'or** : l'état affiché à la frame `n` doit être une fonction **pure** de `n` et d'une graine.
- Trois stratégies, de la plus robuste à la plus « live » :
  1. **Bake** (physique) : simuler une fois, en pas fixe `1/fps`, tout le plan au montage du composant, stocker les transforms par frame, puis les lire avec `useCurrentFrame()`.
  2. **Re‑simulation seedée** (particules quarks) : à chaque frame, `restart()` puis `n` pas de `update(1/fps)` avec un `Math.random` seedé. Le coût est en O(n), acceptable pour des plans de quelques secondes.
  3. **Particules analytiques** : pour les confettis ou étincelles simples, une formule fermée par particule (`p = p0 + v·t + ½·g·t²`) sur un `instancedMesh`. C'est exact, gratuit et sans dépendance.
- Fixer `fps` du pas de simulation = fps de la composition (30 ou 60). Pour la physique à 30 fps, faire 2 sous‑pas de 1/60 par frame, ce qui donne plus de stabilité (complément).
- Rester en WebGL : `<ThreeWebGPUCanvas>` est expérimental ([[3D - Three.js dans Remotion]]).

## Patterns / Code
### 1. Physique « bakée » avec Rapier
On utilise directement `@dimforge/rapier3d-compat`, le moteur sur lequel repose `@react-three/rapier` (dépendance 0.19.2 dans son package.json). L'API ci‑dessous est un complément, non couverte par les sources lues.
```tsx
import RAPIER from "@dimforge/rapier3d-compat";
import { delayRender, continueRender, useCurrentFrame, useVideoConfig } from "remotion";

type Pose = { p: [number, number, number]; q: [number, number, number, number] };

async function bake(n: number, fps: number, starts: [number, number, number][]) {
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = 1 / (fps * 2);                                   // 2 sous-pas par frame
  world.createCollider(RAPIER.ColliderDesc.cuboid(20, 0.5, 20).setTranslation(0, -2.5, 0));   // sol
  const bodies = starts.map(([x, y, z]) => {
    const b = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(x, y, z));
    world.createCollider(RAPIER.ColliderDesc.cuboid(0.3, 0.4, 0.1).setRestitution(0.4).setFriction(0.8), b);
    return b;
  });
  const frames: Pose[][] = [];
  for (let f = 0; f < n; f++) {
    frames.push(bodies.map((b) => { const t = b.translation(), r = b.rotation();
      return { p: [t.x, t.y, t.z], q: [r.x, r.y, r.z, r.w] }; }));
    world.step(); world.step();
  }
  world.free();
  return frames;
}

export const FallingLetters: React.FC<{ chars: string[] }> = ({ chars }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [baked, setBaked] = useState<Pose[][] | null>(null);
  const [handle] = useState(() => delayRender("bake physics"));
  useEffect(() => {
    bake(durationInFrames, fps, chars.map((_, i) => [i * 0.8 - chars.length * 0.4, 4 + i * 0.3, 0]))
      .then((f) => { setBaked(f); continueRender(handle); });
  }, []);
  if (!baked) return null;
  return <>{chars.map((c, i) => { const s = baked[frame][i];
    return <Letter key={i} char={c} position={s.p} quaternion={s.q} />; })}</>;
};
```
- Chaque onglet de rendu refait le même bake. C'est déterministe à code, entrées et build identiques (complément : Rapier annonce un déterminisme multiplateforme seulement avec ses builds dédiés).
- Variante « 100 % `@react-three/rapier` » : `<Physics paused>` et un `step(1/fps)` par frame via `useRapier()`, avec `takeSnapshot()` / `restoreSnapshot()` pour revenir en arrière. Elle ne fonctionne que si les frames arrivent **dans l'ordre**, ce qui suppose de rendre ce plan avec `--concurrency=1` (complément, à vérifier). Le bake est plus simple.
- Pour le son : on peut repérer les impacts pendant le bake, par un changement brusque de vitesse verticale (complément), pour générer une liste de frames où poser des SFX ([[Rythme et sync audio]]). C'est l'équivalent offline de `onContactForce`.

### 2. Particules three.quarks re‑simulées et seedées
```ts
// PRNG seedé (mulberry32 — complément)
const mulberry32 = (a: number) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function withSeed<T>(seed: number, fn: () => T): T {
  const orig = Math.random; Math.random = mulberry32(seed);
  try { return fn(); } finally { Math.random = orig; }
}

// à chaque frame (useLayoutEffect([frame]) dans un composant SANS QuarksProvider, qui avancerait en temps réel)
withSeed(42, () => {
  system.restart();                           // vide les particules, remet emissionState.time à 0, reset des behaviors
  for (let i = 0; i < frame; i++) batch.update(1 / fps);
});
```
- Il faut aussi construire le système (et donc `SimplexNoise` / `TurbulenceField`, qui tirent au hasard à la construction) dans un `withSeed`.
- Ne pas monter `<QuarksProvider>`. On crée le `BatchedRenderer` soi‑même (`<primitive object={batch} />`) pour que rien n'appelle `update(delta)` en temps réel. Dans `<ThreeCanvas>`, `advance()` déclencherait sinon le `useFrame` du provider.
- Éviter `prewarm`, qui simule en interne à 60 fps (`PREWARM_FPS`). Démarrer plutôt la boucle à `frame + offset`.
- Coût : à 60 fps, un plan de 5 s fait 300 pas à la dernière frame. C'est acceptable pour quelques centaines de particules. Au‑delà, faire un « checkpoint » tous les N frames, ce qui suppose un clonage d'état non fourni par la lib, ou baisser le nombre de pas (complément).
- `Math.random` est global : ce patch touche tout code qui tourne pendant la simulation. Il doit rester court et synchrone (complément).

### 3. Particules analytiques (confettis)
```tsx
const N = 300;
const seeds = useMemo(() => { const r = mulberry32(7);
  return Array.from({ length: N }, () => ({ v: [r() * 4 - 2, 3 + r() * 4, r() * 2 - 1], spin: r() * 10, hue: r() })); }, []);
useLayoutEffect(() => {
  const t = frame / fps, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  seeds.forEach((s, i) => {
    const p = new THREE.Vector3(s.v[0] * t, s.v[1] * t - 0.5 * 9.81 * t * t, s.v[2] * t);
    q.setFromEuler(e.set(s.spin * t, s.spin * 0.7 * t, 0));
    mesh.current.setMatrixAt(i, m.compose(p, q, new THREE.Vector3(1, 1, 1)));
  });
  mesh.current.instanceMatrix.needsUpdate = true;
}, [frame]);
```
On ajoute une traînée de l'air (`v·e^{-k·t}`) pour un rendu plus naturel (complément).

## Pièges à éviter
- `<Physics>` ou `<QuarksProvider>` laissés « live » dans `<ThreeCanvas>` → chaque onglet de rendu simule de son côté et la vidéo saute à chaque frontière de morceau.
- `timeStep="vary"` dans `<Physics>` : instable et non déterministe.
- Oublier `delayRender` pendant le bake → les premières frames sont rendues vides.
- Prop `interpolation` (README) au lieu d'`interpolate` (code) : elle est ignorée silencieusement.
- Construire des systèmes quarks hors `withSeed` → bruit et turbulence différents à chaque onglet.
- Bloom très fort sur des particules additives : il sature vite. Garder `luminanceThreshold 1` et doser les couleurs au‑dessus de 1 ([[React Postprocessing]]).
- Alternative quand rien n'est déterministe : rendre la couche particules **une seule fois** dans l'ordre (`--concurrency=1`), en séquence PNG avec alpha, puis la composer comme une vidéo. On perd l'éditabilité, mais c'est sûr (complément, à vérifier).

## Liens
- Outils : [[React Three Rapier]], [[three.quarks]], [[React Three Fiber]], [[Remotion]], [[React Postprocessing]], [[FFmpeg]]
- Workflows : [[3D - Three.js dans Remotion]], [[3D - Scène produit 3D animée pour vidéo]]
- Principes : [[12 principes de l'animation]], [[Rythme et sync audio]]
- Sources : [[pmndrs-react-three-rapier]], [[Alchemist0823-three.quarks]]

## 💎 À retenir
- Simulation temps réel et rendu vidéo ne vont pas ensemble : l'état à la frame n doit dépendre seulement de n et d'une graine.
- Physique : faire un bake en pas fixe au montage, puis lire les transforms par frame.
- Particules quarks : `restart()` puis re‑simulation jusqu'à n avec `Math.random` seedé, sans `QuarksProvider`.
- Pour les effets simples, la formule analytique bat toute simulation.
