---
type: skill
source: iart-ai/tiktok-video-skills
url: https://github.com/iart-ai/tiktok-video-skills
licence: MIT
tags: [tiktok, reels, shorts, 9x16, hook, retention, loop, safe-zone, remotion]
---
# iArt — Format court, hook et rétention (`short-form-video`)

> La skill « structure » du pack TikTok : un contrat de rétention (une idée, une boucle ouverte dans les 3 premières secondes, zéro temps mort), un arc minuté, des interruptions visuelles irrégulières et une table de lecture de la courbe de rétention.

## Quand l'utiliser
Vidéo verticale 9:16 de 7 à 60 s pour TikTok, Reels ou Shorts ; réécriture d'un hook ; vidéo qui « décroche » à un endroit précis de la courbe de rétention.

## Règles clés
- **Contrat de rétention** : une seule idée par vidéo ; une boucle ouverte posée dans les ~3 premières secondes et refermée **en dernier** ; aucun temps mort.
- **Arc pour 20 s** : hook 0-1 s · mise en place 1-4 s · corps 4-17 s · payoff et boucle 17-20 s.
- **Types de hook** : boucle ouverte, promesse directe, rupture de pattern, négation, enjeu, liste.
- Le texte du hook est à l'écran **dès la frame 1** : pas de fondu depuis le noir, pas de logo d'ouverture.
- **Changement visuel toutes les 2 à 4 s**, à intervalles irréguliers (ex. `cuts = [0, 1.2, 3.0, 5.4, 8.0, 11.2, 14.0]`) : un rythme métronomique se devine et lasse.
- Punch-in : `spring({ damping: 12, stiffness: 200 })`, échelle 1 → 1,12, origine `50% 45%` (visage).
- Sous-titres : 4 à 7 mots par ligne (détail dans [[iArt - TikTok - Captions mot à mot]]).
- **Boucle** : raccorder dernière et première frame, ou finir sur une phrase qui se complète par le début ; durée la plus favorable 7-15 s.
- **Zone sûre (1080×1920)** : cœur 900×1400 centré ; marges haut 120, bas 320, droite 120 px (bas 370 px en TikTok Ads).

### Lire la courbe de rétention
| Symptôme | Cause | Correctif |
|---|---|---|
| Falaise entre 0 et 2 s | hook faible ou tardif | hook à l'écran frame 1, promesse plus précise |
| Plat puis chute au milieu | pas d'interruption | ajouter cut, punch-in ou changement de fond |
| Bosse à la fin | la boucle fonctionne (revisionnages) | garder, raccourcir encore |

## Patterns / Code
```tsx
const cuts = [0, 1.2, 3.0, 5.4, 8.0, 11.2, 14.0];          // secondes, irrégulières
const idx = cuts.findLastIndex((c) => frame / fps >= c);
const local = frame - Math.round(cuts[idx] * fps);
const punch = spring({ frame: local, fps, config: { damping: 12, stiffness: 200 } });
const scale = interpolate(punch, [0, 1], [1, 1.12]);
```

## Pièges à éviter
- Poser le hook après une intro de marque : la décision de rester se prend avant.
- Refermer la boucle au milieu : plus aucune raison de finir.
- UI de plateforme : rien d'important sous la marge basse ni dans la colonne droite.
- **Chiffres non sourcés** : la skill cite « ~87 % décident en 3 s », un objectif de ≥ 70 % de complétion (Shorts ~73, TikTok ~78, Reels ~65) et « interruption toutes les ~4 s = ~58 % de rétention contre ~41 % ». Aucune source n'est donnée : à traiter comme des ordres de grandeur marketing, pas comme des mesures.
- **Contradictions sur la marge basse 9:16** : 320 px ici, 280-340 px selon la plateforme dans `caption-animation`, 18 % dans `lower-thirds`, « 20-35 % » dans les checklists de vérification du pack. Le vault retient plus prudent (haut 220, bas 420, droite 140) dans [[Motion Video Director - Son, couleur et QA]] : en cas de doute, prendre la valeur la plus stricte.

## Liens
- Recoupe [[Storytelling et structure d'une vidéo motion]] et [[Timing et durées]] (le « changement toutes les 2-4 s » rejoint les durées de plan du vault) ; version hype dans [[Explainer high-energy (promo hype)]].
- [[Remotion]] · [[Remotion - Sous-titres animés TikTok]] · [[iArt - TikTok - Captions mot à mot]] · [[iArt - TikTok - Compte à rebours]] · [[iArt - Habillage - Lower thirds]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Hook lisible à la frame 1, boucle ouverte refermée à la toute fin, un changement visuel toutes les 2-4 s à intervalles irréguliers, tout le contenu dans le cœur 900×1400. Les pourcentages de rétention cités par la skill ne sont pas sourcés.
