---
type: skill
source: iart-ai/map-animation-skills
url: https://github.com/iart-ai/map-animation-skills
licence: MIT
tags: [map, carte, geojson, d3-geo, earth-studio, after-effects, 12fps, posterize, remotion, route]
---
# iArt — Cartes animées style éditorial (`map-animation`)

> Cartes « à la Vox » : caméra qui zoome et panote, épingles qui tombent, itinéraires qui se tracent, régions surlignées. Signature : les **graphismes à 12 fps dans un montage à 24 fps**. Deux chemins : Google Earth Studio → After Effects (photoréaliste) ou vectoriel GeoJSON/SVG (code).

## Quand l'utiliser
Plan d'établissement d'un lieu, trajet, chaîne logistique, migration, mise en évidence d'un pays, séquence géographique pilotée par une liste de coordonnées.

## Règles clés
| Besoin | Chemin | Sortie |
|---|---|---|
| Relief réel, bâtiments 3D, caméra cinéma | Earth Studio → [[After Effects]] | séquence d'images + caméra `.jsx` |
| Rendu éditorial net, piloté par les données | GeoJSON/SVG dans [[Remotion]] ou D3 | MP4, GIF ou SVG web |
| Épingles, routes, libellés | calque d'overlay par-dessus l'un ou l'autre | calques AE ou composants React/SVG |

- **Saccade 12 fps, sur l'overlay uniquement** : à 24 fps chaque valeur graphique tient 2 frames ; la base (plaque, caméra) reste fluide. Tout saccader ressemble à des frames perdues. AE : effet *Posterize Time* à 12 sur la précomp d'overlay (ou expression `posterizeTime(12); value`), ou précomp à 12 fps dans un master à 24.
- **Earth Studio** : keyframes position (lat, long, altitude), inclinaison, cap, focale ; mouvements lents ; marquer les coordonnées à épingler (elles deviennent des *track points*) ; rendre plus grand que le final (4K pour du 1080p) ; **cocher « 3D Camera Export »**, sinon pas de `.jsx`.
- **Import AE** : importer la séquence (cadence interprétée = cadence d'export), *Fichier → Scripts → Exécuter le fichier de script* : caméra 3D + nuls de tracking. Parenter épingles et libellés aux nuls (ou lire `toComp([0,0,0])`).
- **Vectoriel** : une seule projection pour tout. `geoMercator` (aspect carte web), `geoEqualEarth` / `geoNaturalEarth1` (surfaces honnêtes), `geoOrthographic` (globe, `.rotate()` animable). `fitSize([1920,1080], geojson)` plutôt qu'un `scale` réglé à la main. Fonds : Natural Earth ou TopoJSON world-atlas.
- **Caméra vectorielle** : transform sur le groupe carte, centré sur la cible projetée. Libellés à contre-échelle `1/scale` ou hors du groupe transformé.
- **Épingle** : `spring({ damping: 12 })`, cascade quantifiée (`i * STEP * 4`). **Route** : `pathLength="1"` + `strokeDashoffset = 1 − progress` ; arc de grand cercle en densifiant avec `geoInterpolate(a, b)` ; point voyageur par `offset-distance` ou `getPointAtLength`. **Région** : cible à 100 %, le reste à **0,35**.
- Libellés horizontaux, jamais tournés avec la carte, un ou deux mots par épingle.
- **Séquence pilotée par les données** : un tableau `beats = [{ lng, lat, label, hold, route }]` donne cibles caméra, ordre des épingles, segments et durée.

## Patterns / Code
```js
const STEP = Math.max(1, Math.round(fps / 12));     // 2 à 24 fps
const f = Math.floor(frame / STEP) * STEP;          // utiliser f pour l'overlay, frame pour la base
const projection = geoMercator().fitSize([1920, 1080], geojson);
const [tx, ty] = projection([lng, lat]);            // ordre [lng, lat]
const scale = interpolate(f, [0, 36], [1, 4], { extrapolateRight: "clamp" });
const transform = `translate(${960 - tx * scale}px, ${540 - ty * scale}px) scale(${scale})`;
```

## Pièges à éviter
- **Ordre `[lng, lat]`** dans GeoJSON et `projection()` ; l'inverse envoie tout au mauvais endroit.
- Mercator coupe près des pôles et déchire ce qui traverse ±180° : projection à surfaces égales ou rotation.
- Cadence de la séquence ≠ cadence de la caméra importée → dérive progressive ; ne jamais retimer l'une sans l'autre.
- Imagerie Earth Studio : conserver l'attribution Google incrustée et respecter ses conditions d'usage.
- Vérifier **deux frames adjacentes** dans un mouvement : l'overlay doit tenir 2 frames pendant que la base avance.
- « Vox-style » n'est qu'un raccourci esthétique, sans affiliation.
- **Recoupement** : [[Remotion - Cartes (maps)]] couvre les cartes à tuiles (Mapbox, MapLibre, MapTiler, Cesium) et impose de n'en choisir qu'une ; cette skill ajoute le chemin **d3-geo sans tuiles** (aucune clé d'API) et le chemin Earth Studio → AE, absents du vault. La saccade 12 fps rejoint le « on twos » de [[Timing et durées]] et l'option `posterize` de [[Remotion - Animations, interpolate et spring]] (alternative au calcul manuel de `f`, complément).

## Liens
[[Remotion - Cartes (maps)]] · [[After Effects]] · [[iArt - Motion design - After Effects et Remotion]] · [[iArt - Web - SVG et Lottie]] · [[Général - Rendu déterministe image par image]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Base fluide à 24 fps, overlay quantifié à 12 fps (`f = floor(frame / STEP) * STEP`). Une projection unique en `[lng, lat]`, routes en `pathLength="1"`, contexte à 0,35 d'opacité, et un tableau `beats` comme source unique de la séquence.
