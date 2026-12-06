---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-maps)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-maps
licence: Remotion License (source-available) ; fournisseurs de tuiles soumis à leurs propres CGU
tags: [motion, remotion, maps, mapbox, maplibre, maptiler, cesium, turf, geojson]
---
# Remotion - Cartes (maps)
> Animer des cartes (itinéraires, marqueurs, explainers géographiques, survols 3D) de façon déterministe dans Remotion. Choisir **une** technique selon le plan. Sources : `remotion-maps/SKILL.md` + `techniques/{static-map,mapbox,maplibre,maptiler,cesium}`.

## Quand l'utiliser
| Technique | Quand | Coût/clé |
|---|---|---|
| Static map | Simple contexte de lieu, caméra fixe | Aucune ; image dans `public/` + `<CanvasImage>` |
| MapLibre GL | Routes, marqueurs, caméra 2D | Gratuit, sans clé ; pas de bâtiments 3D |
| Mapbox GL | Styles soignés, globe, bâtiments 3D (tour Eiffel) | Token Mapbox |
| MapTiler SDK | Annoter des entités géo (frontières, rivières, labels POI) | Clé MapTiler |
| CesiumJS | Survol terrain/montagnes, « simulateur de vol », villes photoréalistes | Clé MapTiler (paysage) ou Google Map Tiles (ville, facturation) |

## Règles clés
- Coordonnées toujours `[longitude, latitude]` (Mapbox, MapLibre, Turf, GeoJSON).
- Calculs géo avec `@turf/turf` (great-circle, distance, découpe de ligne pour révéler une route).
- Lignes/marqueurs/labels via sources GeoJSON + layers (pas de `Marker` DOM).
- Déterminisme : `interactive: false`, `fadeDuration: 0`, `preserveDrawingBuffer: true`, rendu `--gl=angle`, `delayRender` jusqu'à `map.once('idle')` après avoir posé la caméra frame 0 (`jumpTo`). Pas de `map.remove()` en cleanup.
- **Caméra 2D qui bouge = shimmer** au rendu headless. Pattern « **fixed map plate** » : rendre la carte une fois au zoom max dans un conteneur surdimensionné (≤ 4096 px ; 3840×2160 pour du 1920×1080, ~2700×3840 pour du 1080×1920), caméra figée, puis déplacer/zoomer le canvas en CSS (`translate` + `scale` ≤ 1) et appliquer la même transformation aux overlays.
- Valider par un MP4 court (concurrency 1), pas seulement le Studio.
- Garder l'attribution du fournisseur visible ; noter source et date des frontières contestées.
- Cesium : route en `[lon, lat][]` avec peu de points, `pathSmoothingPasses={3}` (Chaikin ; 4 = plus doux, 2 = couloir serré), caméra parcourue à longueur d'arc constante, visée sur un point en avant (`lookAheadKm`), roulis dérivé de la variation de cap. Rendre une frame du milieu avant la vidéo complète.
- MapTiler : ne pas passer `filter: undefined` à un layer (casse le remplissage) → `...(layer.filter ? {filter: layer.filter} : {})`.

## Patterns / Code
```ts
// Projection d'un label avec le même transform que la plaque fixe
const scale = 2 ** (camera.zoom - baseZoom);
const projected = map.project(camera.center);
const plate = {transform: `translate(${width/2 - projected.x*scale}px, ${height/2 - projected.y*scale}px) scale(${scale})`, transformOrigin: '0 0'};
```

## Pièges à éviter
- `jumpTo()` à chaque frame avec imagerie satellite/hillshade → scintillement.
- Plaque > 4096 px → Chromium sous-échantillonne en silence (flou).
- Installer `@types/mapbox-gl` ou `@types/maplibre-gl` : inutile (types inclus).

## Liens
[[Remotion]] · [[Remotion - 3D (Three.js et R3F)]] · [[Remotion - Rendu, Lambda et export]] · [[Three.js]]

## 💎 À retenir
- MapLibre par défaut (gratuit), Mapbox pour le joli, Cesium pour le vol 3D.
- Caméra 2D animée → plaque fixe + transform CSS, jamais `jumpTo()` par frame.
