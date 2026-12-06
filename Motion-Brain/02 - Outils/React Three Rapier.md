---
type: outil
source: pmndrs/react-three-rapier
url: https://github.com/pmndrs/react-three-rapier
licence: MIT
tags: [motion, 3d, physics, rapier, r3f, simulation, outil]
---
# React Three Rapier (`@react-three/rapier`)
> Wrapper React Three Fiber du moteur physique **Rapier** (Rust → WASM) : `<Physics>`, `<RigidBody>`, colliders auto ou manuels, joints, événements de collision, capteurs, instancing. Version lue : `@react-three/rapier` 2.2.0 (fiber 9 / React 19 ; v1 pour React 18) + `@react-three/rapier-addons` 5.0.0 (Attractor).

## Quand l'utiliser
- Plans « physiques » en motion design : objets/lettres qui tombent et rebondissent, piles qui s'effondrent, logo qui se reconstruit, chaînes/ressorts, billes attirées par un point.
- Interaction web avec physique.
- Pas pour : du mouvement purement chorégraphié (keyframes/[[Easing]] plus contrôlables), ni du soft‑body/tissu.

## Règles clés
- `<Physics>` charge Rapier paresseusement → **doit être dans `<Suspense>`**.
- Défauts de `<Physics>` (lus dans `Physics.tsx`) : `gravity [0, -9.81, 0]`, `timeStep 1/60`, `interpolate true`, `paused false`, `updateLoop "follow"`, `colliders "cuboid"`, `numSolverIterations 4`, `numInternalPgsIterations 1`, `allowedLinearError 0.001`, `predictionDistance 0.002`, `maxCcdSubsteps 1`, `contactNaturalFrequency 30`, `lengthUnit 1`, `debug false`.
- **Pas fixe** : accumulateur « Fix your timestep » ; delta clampé à **0,5 s** ; `timeStep="vary"` = un pas par frame (instable, non déterministe). Interpolation alpha = `accumulator / timeStep` (désactivée si `vary` ou `paused`).
- `updateLoop="independent"` : boucle rAF propre + `invalidate()` seulement s'il y a des corps actifs (pour `frameloop="demand"`).
- **Colliders auto** (`colliders` sur Physics ou RigidBody) : `"cuboid"` (bbox), `"ball"` (bounding sphere), `"hull"` (enveloppe convexe), `"trimesh"` (géométrie exacte), `false`. `includeInvisible` pour inclure des meshes cachés.
- Colliders manuels pour des formes composées : `BallCollider args={[r]}`, `CuboidCollider args={[hx, hy, hz]}` (**demi‑dimensions**), `CapsuleCollider`, `MeshCollider type="trimesh|hull"`.
- Types de corps : `"dynamic"` (défaut), `"fixed"`, `"kinematicPosition"`, `"kinematicVelocity"`.
- Props utiles : `restitution` (rebond), `friction` (0 = glisse, ≥ 1 forte), `density` **ou** `mass` (pas les deux), `linearDamping`, `angularDamping`, `gravityScale` (1), `ccd` (false ; anti‑tunneling objets rapides), `canSleep` (true), `lockRotations`, `enabledRotations`, `dominanceGroup`, `linearVelocity` / `angularVelocity` initiales.
- Centre de gravité au centre de l'objet, sinon interpolation bizarre.
- Groupes : `interactionGroups(membre(s), filtre(s))`, groupes 0–15 ; une collision exige que **les deux** colliders se correspondent ; par défaut tout le monde interagit.
- Joints (hooks) : `useFixedJoint`, `useSphericalJoint`, `useRevoluteJoint` (axe ≠ [0,0,0], moteur `configureMotorVelocity(v, factor)`), `usePrismaticJoint`, `useRopeJoint` (longueur max), `useSpringJoint` (restLength, stiffness, damping ; amortissement critique `2√(k·m)`).

## Patterns / Code
Chute + rebond de titres :
```jsx
<Suspense>
  <Physics gravity={[0, -9.81, 0]}>
    {letters.map((l, i) => (
      <RigidBody key={i} colliders="hull" restitution={0.4} friction={0.8} position={[i * 0.8, 4 + i * 0.3, 0]}>
        <Letter char={l} />
      </RigidBody>
    ))}
    <CuboidCollider position={[0, -2, 0]} args={[20, 0.5, 20]} />   {/* sol : 40 × 1 × 40 */}
  </Physics>
</Suspense>
```
Forces par ref : `applyImpulse({x,y,z}, true)` (coup unique), `addForce` (continu), `applyTorqueImpulse`, `addTorque`, `setTranslation`, `setRotation`, `setLinvel`, `setAngvel`. Conversions Rapier → three : `vec3(rb.translation())`, `quat(rb.rotation())`, `euler()`.
Événements : `onCollisionEnter({ manifold, target, other })` (`manifold.solverContactPoint(0)` = point monde), `onCollisionExit`, `onContactForce({ totalForce, totalForceMagnitude, … })` (→ déclencher un SFX proportionnel à l'impact), `onSleep/onWake`, capteur `sensor` + `onIntersectionEnter/Exit`.
Instancing : `<InstancedRigidBodies instances={[{ key, position, rotation }…]} colliders="ball">` autour d'**un** `<instancedMesh>` ; ref = tableau de corps ; `colliderNodes` pour composer.
Attractor (addons) : `<Attractor range={10} strength={5} type="linear" position={[5,-5,0]} />` ; `strength < 0` repousse ; types `static` (force constante), `linear`, `newtonian` (`G · strength · m / d²`, G = 6.673e‑11).
Pas manuel et snapshot :
```jsx
const { step, world, setWorld, rapier } = useRapier();
step(1 / 60);                                   // avance d'exactement un pas
const snap = world.takeSnapshot();              // Uint8Array
setWorld(rapier.World.restoreSnapshot(snap));   // monde identique requis, sinon corps mélangés
```
Hooks avancés : `useBeforePhysicsStep`, `useAfterPhysicsStep`, filtrage `useFilterContactPair` (retourne `SolverFlags.COMPUTE_IMPULSE` / `EMPTY` / `null`) et `useFilterIntersectionPair` (+ `collider.setActiveHooks(...)`) — ne pas lire `translation()`/`linvel()` pendant le pas (aliasing Rust) : mettre en cache dans `useBeforePhysicsStep` (ex. plateforme à sens unique).

## Pièges à éviter
- **Contradiction doc/code** : le README montre `<Physics interpolation={false}>` mais la prop réelle est **`interpolate`** (`interpolation` est ignorée).
- **Contradiction addons** : le README dit que la gravité `linear` « diminue avec la distance », mais le code calcule `strength * distance / range` → la force **augmente** avec la distance (nulle au centre, max au bord du `range`).
- Le README utilise encore `<boxBufferGeometry />` (supprimé de three) dans ses exemples → `<boxGeometry />`.
- `timeStep="vary"` : simulation non déterministe et instable.
- `trimesh` sur un corps dynamique : coûteux et peu fiable (complément : préférer `hull` ou des primitives).
- **Vidéo** : par défaut la simulation avance dans `useFrame` avec le delta réel → deux rendus donnent deux résultats, et un rendu Remotion parallèle/désordonné casse l'état. Voir [[3D - Physique et particules pour vidéo]].

## Liens
- Outils : [[React Three Fiber]], [[Three.js]], [[Remotion]], [[three.quarks]]
- Principes : [[12 principes de l'animation]] (squash & stretch, follow‑through : la physique les donne « gratuitement »), [[Rythme et sync audio]] (impacts → SFX)
- Workflow : [[3D - Physique et particules pour vidéo]]
- Source : [[pmndrs-react-three-rapier]]

## 💎 À retenir
- `<Suspense><Physics>` + `<RigidBody colliders="hull">` = physique crédible en 5 lignes.
- Défauts : g = −9.81, pas 1/60 avec interpolation, colliders cuboid.
- Pour la vidéo : `paused` + `step(1/fps)` séquentiel, ou **pré‑calcul** (« bake ») des transforms par frame, puis lecture par `useCurrentFrame()`.
- `onContactForce` est la passerelle idéale vers le sound design d'impacts.
