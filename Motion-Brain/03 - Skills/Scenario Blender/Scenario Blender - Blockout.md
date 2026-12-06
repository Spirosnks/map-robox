---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/USER_GUIDE.md#blockout
licence: GPL-3.0-or-later
tags: [motion, blender, blockout, greybox, layout, previs, llm, scenario]
---
# Scenario Blender - Blockout

> Transforme une **description de scène** (ou une image de référence) en **greybox** de primitives colorées dans une collection `Blockout`, avec caméra cadrant l'ensemble et une lumière soleil. C'est la première étape d'une previs : on valide composition et échelle avant de remplacer les blocs par des assets générés ou modélisés.

## Quand l'utiliser
- Poser rapidement un décor (rue, intérieur, pavillon, île) pour tester cadrages et mouvements de caméra.
- Donner une base « grey clay » au lane Render Image/Video (fidélité de composition maximale).
- Explorer plusieurs layouts d'une même idée à bas coût.

## Règles clés
1. Décrire la scène ; option **Reference image** + **Upload** (la description devient facultative).
2. **Density** : Simple, Medium, Advanced, Expert (plus de primitives, plus de détail).
3. Modèle : **Best** (Claude Opus : plans les plus riches, **3–4 min**, 1–2 min pour un raffinement) ou **Fast** (Gemini Flash : plus grossier, **< 1 min**, moins cher).
4. **Colours, camera and light** (activé par défaut) : couleurs par groupe + caméra qui cadre tout + un sun si la scène n'a pas de lumière. Désactivé : couleurs par catégorie (Floor, Wall, Prop, Furniture, Vegetation).
5. **Generate blockout** (prix affiché, payé une fois) → **Build blockout** crée la géométrie. Raffiner : décrire le changement → **Get refinement price** → approuver → rebuild.
6. **Clear** supprime collection + plan (Undo supporté pour Build et Clear).

Le même schéma de primitives sert aux scènes de [[Scenario Blender - Film recipe|Film]] : box 2×2×2, sphere r=1, cylinder r=1 h=2, cone r=1 h=2, torus R=1 r=0.2, plane 2×2 ; **Z en haut** ; rotation en degrés ; 1 à 150 objets ; caméra lens 18–120 mm.

## Patterns / Code
Prompt de blockout efficace (complément, déduit du schéma) : nommer les **rôles** (hero, environment, character, prop), les **échelles réelles** en mètres et la **direction de caméra**, ex. :
```text
Small lakeside pavilion, 6 m square roof on 4 thin columns, wooden deck 10 x 6 m
extending over water, two benches facing the lake, reeds on the left bank.
Hero = pavilion. Camera low from the deck corner looking at the water, 35 mm.
```

## Pièges à éviter
- **Rebuild = remplacement** de la collection `Blockout` de la scène : les retouches manuelles sur ses objets sont perdues. Déplacer ses propres objets hors de la collection (sinon ils **bloquent** rebuild et clear).
- Caméra et lumière ajoutées restent au rebuild ; tes propres caméras/lumières ne sont jamais déplacées.
- Issue incertaine (réseau) : **ne pas régénérer** → *Inspect saved jobs* > *Read saved Blockout plan* > *Use saved Blockout plan*.
- Changer les champs, la scène ou les credentials annule l'approbation de prix.
- Un blockout n'est pas un asset fini (le prompt système le rappelle) : remplacer les blocs au fil du projet.

## 💎 À retenir
- Best = riche mais 3–4 min ; Fast = < 1 min, brouillon.
- Travailler **hors** de la collection `Blockout` pour tout ajout personnel.
- Enchaînement naturel : Blockout → [[Scenario Blender - Camera path planner|camera path]] → [[Scenario Blender - Render Image et Render Video|Render Image/Video]].

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Film recipe]] · [[Scenario Blender - Agents MCP]] · [[Blender - Previs greybox vers plan IA avec Scenario]] · [[Index Scenario Blender]]
