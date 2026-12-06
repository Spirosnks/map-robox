---
type: workflow
source: CloudAI-X/threejs-skills + pmndrs/react-postprocessing + remotion-dev (three) + synthèse
url: https://github.com/CloudAI-X/threejs-skills
licence: MIT / Remotion License
tags: [motion, 3d, packshot, produit, remotion, r3f, gltf, workflow]
---
# 3D - Scène produit 3D animée pour vidéo
> Recette d'un **packshot produit** de 5 à 8 s : modèle glTF optimisé, éclairage studio HDR, mouvement de caméra « hero », finition post‑process, rendu Remotion puis export [[FFmpeg]]. Les durées et les valeurs de cadrage sont un **complément** à ajuster.

## Quand l'utiliser
- Pub produit, lancement e‑commerce, plan « reveal » d'un objet (bouteille, sneaker, téléphone, packaging), intégré dans un montage Remotion.
- Si le rendu doit être photoréaliste (caustiques, verre complexe), on passe par le path tracing de [[Blender]] Cycles. Three.js reste plus rapide et paramétrable (couleurs, textes, data).

## Règles clés
1. **Modèle** : exporter en glTF/GLB depuis [[Blender]] (Y‑up, échelle en mètres, transforms appliquées : complément), puis :
   - `npx @gltf-transform/cli inspect model.glb` pour contrôler triangles, textures et VRAM ;
   - `npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp --texture-size 2048` ;
   - ou `npx gltfjsx model.glb --transform`, qui produit le composant R3F et l'asset optimisé.
   Les textures 4K sont inutiles pour un rendu 1080p. Pour la vidéo, la VRAM compte plus que le poids du téléchargement, donc privilégier KTX2 si la scène est lourde ([[Three.js - Asset pipeline (gltf-transform)]]).
2. **Matériaux** : `MeshPhysicalMaterial` pour le verre et le vernis (`transmission`, `clearcoat`, `ior`). Les maps couleur doivent être en `SRGBColorSpace`, les autres en linéaire ([[Three.js - Matériaux]], [[Three.js - Textures]]).
3. **Lumière** : un HDR d'environnement (drei `<Environment preset="studio|city">` ou `files` en `.hdr` via `HDRLoader`) suffit pour les reflets. On ajoute une key light directionnelle avec ombre `PCFShadowMap` et, si besoin, des `<Lightformer>` rectangulaires pour des reflets « softbox » ([[Three.js - Éclairage et ombres]]).
4. **Sol** : `<ContactShadows opacity={0.6} blur={2.4} far={4} />` (valeurs de la skill). Sans `frames={1}` si le produit bouge.
5. **Caméra** : focale serrée (`fov` 25 à 35) pour limiter la déformation (complément). Le mouvement est un **arc lent + push‑in** piloté par `interpolate`, avec un [[Easing]] « expo out » (`Easing.bezier(0.16, 1, 0.3, 1)`).
6. **Finition** ([[React Postprocessing]]) : DOF léger sur le produit, bloom seulement sur les émissifs (`luminanceThreshold 1` et `toneMapped={false}`), vignette et `<ToneMapping />` en fin de chaîne. Le composer coupe l'ACES de fiber.
7. **Rendu** : dans Remotion, sous `<ThreeCanvas>` ([[3D - Three.js dans Remotion]]), avec `gl: "angle"`, puis export MP4 et ProRes via [[Pipeline - Export final multi-formats avec FFmpeg]].

## Patterns / Code
Découpage type d'un plan de 6 s à 30 fps (complément) :
| Frames | Action |
|---|---|
| 0–30 | Fondu ou montée de l'exposition, produit en contre‑jour |
| 15–120 | Arc de caméra de −35° à +10° autour du produit, push‑in de 6 → 4,2 m |
| 90–150 | Rotation du produit de 0 → 20°, apparition du logo ou du claim (texte 2D Remotion par‑dessus) |
| 150–180 | Tenue (« hold ») pour le packshot final |

```tsx
const Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const o = { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const angle = interpolate(frame, [15, 120], [-0.61, 0.17], o);    // radians
  const dist  = interpolate(frame, [15, 120], [6, 4.2], o);
  return (
    <ThreeCanvas width={width} height={height} shadows="percentage" camera={{ fov: 30 }}>
      <CameraRig angle={angle} dist={dist} target={[0, 0.6, 0]} />
      <Suspense fallback={null}>
        <Environment preset="studio" />
        <Product rotation={[0, interpolate(frame, [90, 150], [0, 0.35], o), 0]} />
        <ContactShadows position={[0, 0, 0]} opacity={0.6} scale={8} blur={2.4} far={4} />
      </Suspense>
      <EffectComposer multisampling={4}>
        <DepthOfField target={[0, 0.6, 0]} focusRange={2} bokehScale={1.5} />
        <Bloom mipmapBlur luminanceThreshold={1} intensity={0.6} />
        <Vignette offset={0.3} darkness={0.5} />
        <ToneMapping />
      </EffectComposer>
    </ThreeCanvas>
  );
};
function CameraRig({ angle, dist, target }) {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(Math.sin(angle) * dist, 1.2, Math.cos(angle) * dist);
    camera.lookAt(...target);
  }, [angle, dist]);
  return null;
}
```
(`CameraRig` est un complément : on positionne la caméra de façon pure à chaque frame, sans `OrbitControls`.)

## Pièges à éviter
- Copier un tutoriel avec `RGBELoader`, `sRGBEncoding`, `PCFSoftShadowMap` ou `examples/jsm` : ces API sont périmées → [[Three.js - Migration r160 à r186]].
- Fond blanc « pur » qui sort gris : c'est le tone mapping. Mettre `toneMapped={false}` sur le fond ou utiliser `scene.background` (complément).
- Un bloom qui fait tout baver parce que le seuil est sous 1 ou que les matériaux ne sont pas en `toneMapped={false}`.
- `OrbitControls` ou `<Float>` laissés dans la scène → mouvement non déterministe au rendu.
- Un glTF animé compressé en Draco perd la compression des animations. Préférer meshopt.
- Grain (`Noise`) qui varie entre deux rendus : on peut l'accepter ou l'ajouter en post.

## Liens
- Outils : [[Three.js]], [[React Three Fiber]], [[React Postprocessing]], [[Remotion]], [[Blender]], [[FFmpeg]]
- Skills : [[Three.js - Asset pipeline (gltf-transform)]], [[Three.js - Loaders]], [[Three.js - Matériaux]], [[Three.js - Éclairage et ombres]], [[Three.js - Post-processing]]
- Workflows : [[3D - Three.js dans Remotion]], [[Pipeline - Export final multi-formats avec FFmpeg]]
- Principes : [[Easing]]

## 💎 À retenir
- On optimise d'abord le modèle : `gltf-transform optimize` ou `gltfjsx --transform`.
- HDR studio, une key light et ContactShadows suffisent à rendre un produit crédible.
- Une caméra lente, avec arc, push‑in et easing expo out, toujours calculée depuis `frame`.
- Finition : DOF, bloom sélectif, vignette, puis `<ToneMapping />` en dernier.
