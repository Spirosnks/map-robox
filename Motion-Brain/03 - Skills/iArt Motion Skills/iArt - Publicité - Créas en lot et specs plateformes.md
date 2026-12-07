---
type: skill
source: iart-ai/ad-video-skills
url: https://github.com/iart-ai/ad-video-skills
licence: MIT
tags: [ads, publicite, ab-test, batch, csv, remotion, safe-zone, meta, tiktok, hook, cta]
---
# iArt — Créas publicitaires en lot et specs plateformes (`ad-creative-video`)

> Un **seul gabarit** de pub motion, rendu contre une table de variantes (hook, offre, CTA) et dans chaque format de placement, pour des tests A/B propres : une variable par vague, CTA qui tient la promesse du hook.

## Quand l'utiliser
Pub performance de 15-30 s, production de dizaines de variantes depuis un CSV, export Meta Feed / Reels / Stories / TikTok / YouTube. Pas pour une promo prix ([[iArt - E-commerce - Slideshow, démo produit et promo]]) ni un témoignage ([[iArt - Publicité - Launch film et témoignage]]).

## Règles clés
- **Une variable par variante** : mise en page, motion, couleurs et timing constants ; seul le champ testé change.
- **Message-match** : la promesse des 3 premières secondes est celle que paie le bouton (« Marre de perdre 2 h par jour ? » → « Gagnez 2 h, essai gratuit », pas « Acheter »).

| Temps | Rôle | Fenêtre |
|---|---|---|
| Hook | arrêter le scroll | 0-3 s (déclencheur avant 2 s) |
| Contexte | faire sentir le problème | 3-8 s |
| Payoff | le produit, un bénéfice | 8-18 s |
| Preuve | un chiffre ou une démo | 18-25 s |
| CTA | une action, tenue ≥ 2 s | 3 dernières secondes |

- Types de hook : problème d'abord, rupture de pattern, curiosité, bénéfice immédiat, interpellation directe. Garder 5 à 10 hooks en colonne ; hook ≤ ~60 caractères en 9:16.
- **Ordre des tests** : hook (5-8 contre un corps identique) → offre → CTA → format.
- **Tout est prop** : `type Variant = { hook, benefit, proof, cta, bg, accent }` ; un objet `theme` verrouille la marque ; l'aspect est un prop et `calculateMetadata` en déduit les dimensions.
- Validation des lignes avant rendu : un hex invalide ou un CTA vide doit **échouer bruyamment**.
- Composer hook, produit et CTA dans le **carré central 1:1** : il survit à tous les recadrages. Recentrer, ne jamais ajouter de bandes.

| Format | Placements | Pixels | Zones à libérer |
|---|---|---|---|
| 9:16 | Reels, Stories, TikTok, Shorts | 1080×1920 | Meta : haut ~14 % (~270 px), bas ~20-35 % (~384-672 px), côtés ~6 % · TikTok : haut ~130 px, bas ~484 px, droite ~140 px |
| 4:5 | Meta Feed | 1080×1350 | haut ~5 %, bas ~10 % |
| 1:1 | Feed, X | 1080×1080 | 90 % centraux |
| 16:9 | YouTube in-stream | 1920×1080 | 90 % centraux |

| Placement | Durée conseillée | Limites citées |
|---|---|---|
| Meta Feed | 6-15 s | jusqu'à 240 min, ≤ 4 Go, H.264 |
| Reels / Stories | 8-15 s | Reels ≤ 90 s, Stories ≤ 2 min |
| TikTok In-Feed | 15-30 s (TikTok cite 21-34 s) | jusqu'à 10 min, ≥ 540×960 |
| YouTube in-stream | 15-30 s | passable après 5 s |

## Patterns / Code
```bash
node csv-to-props.js variants.csv ./props            # un props/<id>.json par ligne, validé
for f in props/*.json; do id=$(basename "$f" .json)
  for ar in 9x16 4x5 1x1; do
    npx remotion render Ad "out/${id}-${ar}.mp4" --props="$f"   # l'aspect passe par les props
  done
done
```
5 hooks × 3 formats = 15 MP4 depuis un gabarit. Vérifier d'abord **une** variante dans **chaque** format en stills (hook, milieu, CTA).

## Pièges à éviter
- Deux variables changées à la fois : le gagnant est ininterprétable.
- CTA dans le tiers bas du 9:16 : masqué par légende, bouton et pseudo.
- Transitions CSS ou minuteurs de bibliothèque : scintillement à l'export ; tout dérive de `useCurrentFrame()`.
- **Chiffres non sourcés** : « jugement en ~1,7 s », « l'attention s'effondre après ~15 s », répartition budgétaire 60/30/10, « quelques centaines d'impressions par variante ». La référence elle-même demande de revérifier les specs dans la documentation publicitaire de chaque plateforme.
- **Contradictions** : marge basse 9:16 donnée ici à 20-35 % (Meta) et ~484 px (TikTok), contre 320-340 px dans le pack TikTok du même auteur ([[iArt - TikTok - Format court, hook et rétention]]) et 420 px dans [[Motion Video Director - Son, couleur et QA]]. Pour une **pub** (bouton CTA natif en plus), la valeur haute est la bonne.

## Liens
[[Remotion - Rendu, Lambda et export]] · [[Remotion - Séquences, timing et Track]] · [[Pipeline - Export final multi-formats avec FFmpeg]] · [[Explainer high-energy (promo hype)]] · [[iArt - Vidéos personnalisées en lot]] · [[iArt - Freelance - Système de motion et specs de livraison]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Un gabarit, un CSV validé, un prop d'aspect : N variantes × M formats. Une seule variable par vague de test, hook d'abord. Contenu critique dans le carré central et hors du tiers bas en 9:16.
