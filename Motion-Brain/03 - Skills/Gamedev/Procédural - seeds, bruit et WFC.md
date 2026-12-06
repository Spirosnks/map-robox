---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/procedural-gen
licence: Apache-2.0
tags: [motion, procedural, generatif, noise, fbm, perlin, seed, wfc, poisson, determinisme]
---
# Procédural - seeds, bruit et WFC

> La skill `procedural-gen` : génération procédurale **déterministe** (un seed = un résultat) — RNG seedé, bruit fBm, redistribution, biomes, scatter Poisson, WFC, salles/BSP/grottes, tables pondérées. Pour le motion design génératif (fonds animés, motifs, scatter d'éléments, « même visuel à chaque rendu »), la discipline du **seed** et les recettes de bruit sont directement transposables (Blender Geometry Nodes, p5/canvas, shaders, Remotion `random(seed)`).

## Quand l'utiliser
- Générer motifs, terrains, dispositions d'objets, variations — et pouvoir **rejouer exactement** un rendu.
- Disperser des éléments sans amas (arbres, particules statiques, confettis de fond).
- Valider une génération sur de nombreux seeds (taux d'échec, distribution).

## Règles clés
1. **Posséder l'aléatoire** : une instance RNG seedée passée à chaque fonction ; jamais le RNG global.
2. **Sous-flux par système** (layout, décor, loot) : ajouter un tirage de décor ne doit pas rebattre le layout.
3. Choisir la technique : continu → **bruit** ; salles → BSP / placement + arbre couvrant ; grottes → random walk / automate cellulaire ; règles d'adjacence → **WFC** ; raretés → tables pondérées.
4. Générer en **données pures**, séparées du rendu.
5. Régler avec le seed **fixe**, puis balayer ≥ **200 seeds**.

### Bruit (fBm)
- Fréquence : `noise(freq·x, freq·y)` ; normaliser les coordonnées (`nx = x / width`) ; `wavelength = taille / fréquence`.
- **Octaves** : lacunarité **2.0**, gain (persistence) **0.5** ; diviser par la somme des amplitudes.
- Plages : FastNoiseLite / `snoise` ≈ **-1..1** ; `Mathf.PerlinNoise` ≈ **0..1** (peut dépasser). FastNoiseLite `frequency` par défaut **0.01**.
- **Redistribution** : `pow(e, k)` (k > 1 = vallées/plateaux), **ridges** `1 - abs(2n - 1)`, **terrasses** `round(e·levels)/levels`.
- Deux champs **décorrélés** (seeds différents) pour élévation × humidité.
- **Scatter naturel** : Poisson disc ou grille jitterée (espacement minimum garanti), **pas** un seuil sur du bruit haute fréquence.
- **Boucle sans couture** : x → angle, échantillonner `cos/sin` dans un bruit 3D (cylindre) ; deux axes = 4D (tore) ; remesurer min/max ensuite.

## Patterns / Code
```python
import random
rng = random.Random(seed)                    # instance dédiée
sub = random.Random(rng.getrandbits(64))     # sous-flux par système

def fbm(noise, x, y, octaves=5, lacunarity=2.0, gain=0.5):
    total, amp, freq, norm = 0.0, 1.0, 1.0, 0.0
    for _ in range(octaves):
        total += amp * noise(x * freq, y * freq)
        norm += amp; amp *= gain; freq *= lacunarity
    return total / norm
```
PRNG à séquence garantie (SplitMix64) quand le résultat doit survivre aux mises à jour de runtime : constantes `0x9E3779B97F4A7C15`, `0xBF58476D1CE4E5B9`, `0x94D049BB133111EB` ; épingler les 3 premières sorties de `SplitMix64(0)` dans un test (`0xE220A8397B1DCDAF, 0x6E789E6AA1B965F4, 0x06C45D188009454F`).
WFC : observer la cellule au **moins d'options**, la collapser par poids, **propager** ; contradiction = restart ; trier les options (`sorted`) car l'ordre des sets n'est pas stable.
Automate cellulaire de grotte : 4 passes, mur si ≥ **5/9** voisins murs.

## Pièges à éviter
- RNG global → irreproductible dès que l'ordre d'appel change.
- **Itérer un set/dict de chaînes** en Python : ordre différent par processus (hash randomization) → trier.
- Seeds qui changent après mise à jour : Python ne garantit que `random()` (pas `randint`/`choice`), .NET `System.Random` peut changer, PCG32 de Godot = détail d'implémentation → PRNG maison ou sauver le résultat.
- **Perlin vaut 0 à chaque point entier** : échantillonner aux coordonnées entières donne une constante → fréquence non entière.
- Champs corrélés (même seed/offset) → bandes alignées.
- Boucles de placement non bornées ; règles WFC asymétriques (si B à l'est de A, A doit être autorisé à l'ouest de B).

## 💎 À retenir
- **Un seed, des sous-flux, des données pures** : condition pour des rendus motion reproductibles (re-render identique, variantes contrôlées).
- fBm : 5 octaves, lacunarité 2, gain 0.5, normalisé.
- Poisson disc pour disperser ; bruit 3D sur cylindre pour boucler.
- Jamais de bruit aux coordonnées entières.

## Liens
[[Shaders - dissolve, rim, outline et post]] · [[Blender]] · [[Remotion]] · [[Three.js]] · [[Index Gamedev]]
