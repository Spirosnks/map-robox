---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/unreal/unreal-niagara
licence: Apache-2.0
tags: [motion, vfx, particules, unreal, niagara, gpu, temps-reel]
---
# Unreal - Niagara VFX

> La skill `unreal-niagara` (UE 5.8) : systèmes (`NS_`) et émetteurs (`NE_`) Niagara, User parameters, spawn depuis C++/Blueprint, bounds, sim CPU vs GPU, pooling. Seule skill du dépôt dédiée aux **particules** ; utile pour du motion design temps réel/virtual production sous Unreal, et ses règles (ordre des modules, bounds, cycle de vie) valent pour tout système de particules.

## Quand l'utiliser
Créer/éditer un effet Niagara (impact, muzzle flash, feu, magie), le piloter depuis le gameplay, ou déboguer un effet invisible, coupé au bord de l'écran ou qui ne s'arrête jamais.

## Règles clés
- **Seuls les paramètres `User`** sont réglables depuis Blueprint/C++ (`System`, `Emitter`, `Particle` sont internes).
- **Modules exécutés de haut en bas** par étage : une force placée avant l'initialisation de la vélocité agit sur zéro.
- **CPU** pour petits nombres et tout ce à quoi le gameplay réagit (events, collisions) ; **GPU** pour de grands nombres purement visuels, **avec bounds fixes**.
- Spawn depuis BeginPlay ou après, **jamais le Construction Script**.
- One-shots : système non bouclé + auto-destroy / **pooling `ENCPoolMethod::AutoRelease`** ; effets en boucle : garder le composant et `Deactivate()`.
- C++ : ajouter `"Niagara"` au `*.Build.cs` (sinon erreurs de link).
- Nouveautés 5.8 : module **Spawn By Trigger**, dynamic inputs **Random Jitter** et **Ramp In/Out**, tri bitonique GPU.

## Patterns / Code
```cpp
// One-shot poolé
UNiagaraFunctionLibrary::SpawnSystemAtLocation(GetWorld(), ImpactSystem, Loc, Rot,
    FVector(1.f), /*bAutoDestroy*/ true, /*bAutoActivate*/ true, ENCPoolMethod::AutoRelease);
// Effet attaché et piloté
Fire = UNiagaraFunctionLibrary::SpawnSystemAttached(FireSystem, RootComponent, NAME_None,
    FVector::ZeroVector, FRotator::ZeroRotator, EAttachLocation::KeepRelativeOffset, false);
if (Fire) { Fire->SetVariableFloat(TEXT("SpawnRate"), 250.f);
            Fire->SetVariableLinearColor(TEXT("FireColor"), FLinearColor::Red); }
```
Debug : Niagara Debugger (Tools > Debug), `fx.Niagara.Debug.Hud Enabled=1`, `fx.Niagara.DumpComponents`, `stat Niagara`. Tests automatisés avec `-RenderOffscreen` (pas `-nullrhi`, Niagara a besoin d'un renderer).

## Pièges à éviter
- Paramètre sans effet : pas dans `User` ou nom différent.
- Pointeur nul : pas d'asset, serveur dédié, ou effet pré-culled par la scalabilité → null-check.
- **Effet qui disparaît quand son origine sort de l'écran** : bounds trop petits / non calculés (GPU = bounds fixes).
- Effet en boucle qui s'accumule : auto-destroy off jamais désactivé.
- Composant poolé `AutoRelease` réutilisé sous vos pieds → `ManualRelease` si on doit continuer à le piloter.
- Les données de particules GPU ne remontent pas au CPU.
- Tutos Cascade = autre système (déprécié).
- Deux surcharges de `SpawnSystemAttached` avec des ordres d'arguments différents.

## 💎 À retenir
- User params pour l'exposition, ordre des modules = ordre d'exécution.
- GPU = beaucoup de particules + bounds fixes ; CPU = interaction gameplay.
- Pooler les one-shots fréquents.
- Hors Unreal, aucune skill du dépôt ne couvre les particules (Unity VFX Graph, Godot GPUParticles non traités) — voir [[Three.js]] / three.quarks pour le web.

## Liens
[[Shaders - dissolve, rim, outline et post]] · [[Game feel - trauma, hit-stop et squash]] · [[Index Gamedev]]
