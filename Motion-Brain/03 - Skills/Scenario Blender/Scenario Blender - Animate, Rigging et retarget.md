---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/scenario/blender/motion_retarget.py
licence: GPL-3.0-or-later
tags: [motion, blender, animation, rigging, retarget, text-to-motion, mixamo, nla, scenario]
---
# Scenario Blender - Animate, Rigging et retarget

> Le lane 3D > mode **Edit** de l'extension sait **rigger** un mesh sélectionné puis l'**animer par texte** (« walks forward four steps then waves ») via des modèles text-to-motion, et **retargeter** le clip obtenu sur ton propre rig humanoïde (noms Meshy, Mixamo, SMPL ou Unreal), pieds au sol et root motion compris. Utile pour peupler un plan de motion design 3D d'un personnage qui bouge sans passer par la mocap.

## Quand l'utiliser
- Un personnage statique (généré ou modélisé) doit marcher/saluer/sauter dans un plan court.
- On a déjà un rig humanoïde et on veut lui appliquer un mouvement décrit en texte.
- Pré-visualiser une action de personnage avant animation à la main.

## Règles clés
### Étapes
1. Sélectionner le mesh → lane **3D** > **Edit** → tâche **Rigging** → **Upload selected mesh** (snapshot : modificateurs appliqués, matériaux intégrés ; les éditions ultérieures ne le changent pas) → Generate.
2. **Apply mesh edit (N)** > **Attach rig** : ajoute l'armature + poids au mesh (si même surface). Les os sont dessinés *dans* le personnage ; activer **In Front** dans Viewport Display de l'armature pour les voir.
3. Tâche **Animate** :
   - **Uthana Text to Motion 3.0** et **Viggle Text to Motion** : rien n'est uploadé, il faut un mesh **déjà riggé**. Durée initialisée à la longueur de la scène ; fps Uthana = celui de la scène s'il est proposé (**24, 30 ou 60 fps**). Uthana démarre sur **Animation only**.
   - **Meshy Animation** : bibliothèque nommée (**Walk, Run, Wave hello, Jump**…) ou **Other ID** (n'importe quel ID de la bibliothèque Meshy) sur le personnage uploadé.
   - **Cartwheel Text to Motion** : anime le personnage uploadé depuis un prompt.
4. **Apply animation** : bouge ton rig avec le clip, **y compris le déplacement au sol**.

### Ce que fait « Apply animation »
- **Même squelette** (mêmes noms, mêmes parents, rest pose à **≤ 15° par os**) → clés copiées et corrigées de l'écart de rest pose ; clés de location remises à l'échelle du rig.
- **Squelette différent mais humanoïde** (Meshy / Mixamo / SMPL / Unreal) → **retarget sur 22 slots corporels** :
  - alignement des rest poses via un repère personnage (gauche = cuisse droite → cuisse gauche ; haut = hanches → tête) → un clip en **T-pose joue sur un rig en A-pose** ;
  - la première frame du clip définit l'orientation au sol ;
  - **root motion** = déplacement des hanches depuis la frame 1 × **ratio des longueurs de jambes** ;
  - hauteur des hanches recalée une fois pour tout le clip (médiane) pour poser les pieds sur le sol de la rest pose ;
  - **chaque frame échantillonnée et keyée en LINEAR** (hanches : loc + rot ; autres slots : rot).
- **Doigts et os du visage ne sont pas retargetés** (gardent leur pose).
- Le premier clip devient l'action active ; les autres et l'ancienne animation vont dans des **pistes NLA mutées**. Si le frame range est encore au défaut Blender **1–250**, il prend celui du clip ; un range personnalisé est conservé.

## Patterns / Code
Après un retarget, pour retrouver de la souplesse d'animateur (complément) :
```python
import bpy
# Le retarget keye CHAQUE frame en LINEAR : alléger avant de retoucher.
arm = bpy.context.active_object
bpy.ops.object.mode_set(mode="POSE")
bpy.ops.pose.select_all(action="SELECT")
# Graph Editor > Key > Decimate (Ratio ou Allowed Change) pour réduire la densité,
# puis repasser les clés en BEZIER pour des courbes éditables.
```
Accès robuste aux F-curves en Blender 4.4+/5.x (actions « layered »), repris du plugin :
```python
def fcurves_of(idblock):
    anim = getattr(idblock, "animation_data", None)
    if anim is None or anim.action is None:
        return []
    action = anim.action
    if hasattr(action, "fcurves"):          # API héritée
        return list(action.fcurves)
    out = []
    for layer in getattr(action, "layers", ()):
        for strip in layer.strips:
            for bag in getattr(strip, "channelbags", ()):
                out.extend(bag.fcurves)
    return out
```

## Pièges à éviter
- **« Rig the selected mesh first »** : les modèles text-to-motion exigent une armature → passer par **Rigging**.
- **« Animation not applied; the rig is unchanged »** + « Rig the mesh again » : ton rig n'est pas reconnu comme humanoïde retargetable → re-rigger via **Rigging**.
- **Root motion** suppose que la **première frame est debout** ; un clip qui démarre accroupi décale tout.
- **FBX** : le clip garde **le fps du fichier** même si la scène est à un autre fps (`frame_rate_mismatch` côté MCP). Vérifier avant montage.
- Attach rig : **un seul modificateur Armature par vertex groups** ; armature-deform, bone parenting, autres modificateurs et **shape keys** sont refusés.
- Le timeline n'est pas prolongé à l'import d'un modèle animé : étendre le range pour voir tout le clip.
- Un mesh trop dense pour les autres éditions peut quand même recevoir **Apply animation** (ne touche que le rig).
- Le retarget ne gère que des humanoïdes ; quadrupèdes et créatures sont refusés.

## 💎 À retenir
- Chaîne : **Rigging → Attach rig → Animate (texte) → Apply animation**.
- Rest pose ≤ 15° d'écart = copie directe ; sinon retarget humanoïde 22 slots, root motion × ratio de jambes.
- Clips retargetés = clés linéaires à chaque frame → **Decimate** avant retouche.
- Fps : 24/30/60 côté Uthana ; FBX garde son fps natif.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Unity - Animator Mecanim]] · [[Three.js - glTF et animation]] · [[12 principes de l'animation]] · [[Index Scenario Blender]]
