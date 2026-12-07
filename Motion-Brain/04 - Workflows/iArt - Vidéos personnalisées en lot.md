---
type: workflow
source: iart-ai/explainer-video-skills (wrapped-video) + iart-ai/ad-video-skills + iart-ai/text-message-video-skills + iart-ai/ecommerce-video-skills
url: https://github.com/iart-ai/ad-video-skills
licence: MIT
tags: [workflow, batch, csv, remotion, props, calculateMetadata, variantes, lambda]
---
# iArt - Vidéos personnalisées en lot
> Le motif commun à cinq skills iArt (wrapped, pubs, témoignages, promos, conversations SMS) : **un gabarit × une table de données = N vidéos**. Procédure unique, quel que soit le contenu.

## Quand l'utiliser
Récap annuel par utilisateur, variantes publicitaires, un spot par produit, un clip par avis client, série de « text stories ».

## Règles clés
- Rien de ce qui varie n'est codé en dur : tout passe par les props, validés par un schéma.
- La marque (polices, couleurs, timing, mise en page) vit dans un objet `theme` unique ; la donnée ne porte que le contenu.
- La durée et les dimensions se calculent dans `calculateMetadata`.
- **Vérifier un cas représentatif dans chaque format avant de lancer le lot.**

## Patterns / Code
1. **Écrire le schéma** (zod) de la ligne : champs, types, bornes.
2. **Construire le gabarit** avec des `defaultProps` réalistes ; toute valeur animée dérive de `useCurrentFrame()`.
3. **Parser et valider** le CSV ou le JSON : une ligne invalide (hex faux, CTA vide, `now ≥ was`, image absente) **échoue bruyamment** ; écrire un `props/<id>.json` par ligne.
4. **Choisir les cas limites** : nom le plus long, plus grand nombre, liste la plus courte, texte multi-lignes.
5. **Stills** de ces cas à trois instants (début, action, fin) et dans chaque ratio, avec les props livrés et non les `defaultProps`.
6. **Rendre** : boucle shell sur `props/*.json` pour quelques dizaines ; `bundle()` une fois puis `renderMedia` par ligne pour des centaines ; Remotion Lambda au-delà ([[Remotion - Rendu, Lambda et export]]).
7. **Sonder un échantillon** des MP4 (durée, dimensions, piste audio) : [[iArt - Boucle deliver-and-verify]].
8. Pour des **tests publicitaires** : une seule colonne varie par vague (hook, puis offre, puis CTA) : [[iArt - Publicité - Créas en lot et specs plateformes]].

```bash
node csv-to-props.js data.csv ./props
for f in props/*.json; do id=$(basename "$f" .json)
  npx remotion render Template "out/${id}.mp4" --props="$f"
done
```

## Pièges à éviter
- `Math.random()` ou `Date.now()` dans le gabarit : deux rendus de la même ligne diffèrent.
- Polices et sons hors de `public/` : introuvables en rendu par lot.
- Données personnelles dans les noms de fichiers ou les journaux.
- Licence : pour une organisation de plus de 3 personnes, le rendu automatisé relève de la formule « Automators » de la Company License de Remotion, facturée au rendu ([[Remotion - Licence]], complément).

## Liens
[[iArt - Explainer - Wrapped et vidéos personnalisées]] · [[iArt - Publicité - Launch film et témoignage]] · [[iArt - E-commerce - Slideshow, démo produit et promo]] · [[iArt - Social - Conversation SMS animée]] · [[Remotion - Séquences, timing et Track]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Schéma, gabarit, validation bruyante, stills des cas limites dans chaque format, puis seulement la boucle de rendu. Une erreur de mise en page coûte une image fixe au lieu de N vidéos.
