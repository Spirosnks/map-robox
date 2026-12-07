---
type: skill
source: iart-ai/explainer-video-skills
url: https://github.com/iart-ai/explainer-video-skills
licence: MIT
tags: [explainer, wrapped, data-video, personnalisation, remotion, batch, zod, 9x16, count-up, lambda]
---
# iArt — Wrapped et vidéos personnalisées (`wrapped-video`)

> Le récap « à la Spotify Wrapped » : **un gabarit × une table de données → une vidéo verticale par ligne**. Grammaire de scènes fixe, crescendo vers le chiffre le plus personnel, carte de partage figée, rendu en lot avec Remotion.

## Quand l'utiliser
Bilan annuel par utilisateur (sport, lecture, dépenses, jeu, ventes, progression d'élève), ou toute commande du type « la même vidéo, avec les chiffres de chacun », de 1 à 100 000 exemplaires. Sans table de données par enregistrement, ce n'est pas la bonne skill.

## Règles clés
- **Les données pilotent tout** : chaque titre, chiffre, nom et couleur vient des props. Une scène impossible à remplir depuis une ligne n'a pas sa place.
- **Fait pour la capture d'écran** : chaque scène se lit en moins de 2 s et tient debout figée. On conçoit pour la pause.
- **Crescendo** : contexte d'abord, puis listes, puis **le** chiffre héros tenu le plus gros et le plus longtemps, puis la carte de partage. Ne jamais ouvrir sur le plus gros chiffre ; ne jamais finir sur du mouvement.
- **Le hook est « c'est à propos de toi »** : prénom dans les 2 premières secondes, couleur `accent` par utilisateur, deuxième personne partout, lignes de **7 mots maximum**. Si une image serait identique pour deux utilisateurs, elle ne fait pas son travail.
- **Carte de fin** : superlatif ou chiffre héros rappelé, nom et @identifiant, logo, un CTA court, **totalement immobile ≥ 2 s**. La décider en premier.

### Storyboard type : 22 s à 30 fps (660 frames), 1080×1920
| # | Scène | Frames | Donnée |
|---|---|---|---|
| 1 | Intro « {name}, ton {year} » | 0-90 | nom, année, accent |
| 2 | Grand chiffre (compteur) | 90-210 | nombre + unité + libellé |
| 3 | Top 5 en cascade | 210-330 | `{rank, label, value}[]` |
| 4 | Persona / genre dominant | 330-420 | libellé calculé par seuils |
| 5 | Percentile (barre + compteur), le climax | 420-540 | 0-100 |
| 6 | Mois record (12 barres, le pic en accent) | 540-600 | série |
| 7 | Carte de partage figée | 600-660 | nom, identifiant |

5 à 7 scènes de 2,5 à 4 s. Pour 15 s, retirer 4 et 6 ; pour 45 s, ajouter une seconde liste et une comparaison. On étire les scènes 3 à 6, jamais l'intro ni les compteurs.

- Motion : `spring({ frame, fps, config: { damping: 200 } })` partout (0 → 1 sans dépassement), échelle d'entrée 0,6 → 1, chiffres de 180 à 240 px en graisse 800-900 avec **`tabular-nums`**, cascade de **8 frames** entre lignes, transitions de **8 à 15 frames** (fondu ou glissement vertical, un seul type).
- Copie générée depuis la donnée : paliers (`percentile <= 1` → « Top 1 % »), persona par seuil franchi, comparaison toujours formulée « plus que X % des {pairs} ».

## Patterns / Code
```ts
export const wrappedSchema = z.object({
  name: z.string(), year: z.number(), minutesListened: z.number(),
  topArtists: z.array(z.object({ rank: z.number(), label: z.string(), value: z.number() })),
  topGenre: z.string(), percentile: z.number(), accent: z.string(),
});
```
```tsx
const progress = spring({ frame, fps, config: { damping: 200 } });
const shown = Math.round(interpolate(progress, [0, 1], [0, value])).toLocaleString();
```
Lot : **bundler une fois**, rendre N fois.
```ts
const serveUrl = await bundle({ entryPoint: "./src/index.ts" });
for (const user of users) {
  const props = wrappedSchema.parse(user);
  const composition = await selectComposition({ serveUrl, id: "Wrapped", inputProps: props });
  await renderMedia({ composition, serveUrl, codec: "h264", inputProps: props,
                      outputLocation: `out/wrapped-${user.id}.mp4` });
}
```
Parallélisme de vidéos : `pLimit(4)`, à régler sur le nombre de cœurs. Milliers de lignes : `renderMediaOnLambda`, dédoublonnage par hash des props, noms stables `wrapped-<id>.mp4` (relances idempotentes), `safeParse` de toute la table avant le premier rendu, et un `renderStill` de la carte de fin par utilisateur.

## Pièges à éviter
- `setState`, `setInterval`, `Date.now()`, `@keyframes` ou `transition` CSS : le moteur de rendu photographie des frames discrètes, l'horloge murale scintille ou se fige.
- Une ligne invalide se **saute et se journalise** ; on ne rend jamais un Wrapped à moitié rempli.
- Vérifier une ligne représentative en stills (début, milieu, fin) : le compteur doit tomber sur la valeur **exacte**.
- Sans `@remotion/google-fonts`, risque de glyphes manquants en rendu headless.
- **Incohérence de la source sur les zones sûres** : elle demande de garder le contenu « dans les 80 % centraux de la hauteur » tout en évitant les 12 % du haut (0-230 px) et les 18 % du bas (1575-1920 px), ce qui laisse 70 %. Surtout, le vault retient un bas de **420 px** ([[Motion Video Director - Son, couleur et QA]] : haut 220 / bas 420 / droite 140), plus strict que les 345 px d'iArt : suivre la valeur du vault pour TikTok et Reels, et réserver aussi la marge droite, absente ici.
- Avant tout lot commercial, vérifier la licence Remotion ([[Remotion - Licence]]).

## Liens
- Complète [[Remotion - Rendu, Lambda et export]] et [[Remotion - SaaS et Player]] par un cas d'usage concret ; même logique de gabarit que [[iArt - Publicité - Créas en lot et specs plateformes]].
- [[Remotion - Séquences, timing et Track]] · [[Remotion - Transitions et overlays]] · [[Remotion - Polices et texte]] · [[Storytelling et structure d'une vidéo motion]] · [[iArt - Data - Charts animés et bar chart race]] · [[iArt - Vidéos personnalisées en lot]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Un schéma Zod, un gabarit en fonction pure des props, des compteurs en `spring` à `damping: 200` avec `tabular-nums`, un crescendo vers le chiffre le plus flatteur, et une carte de fin immobile deux secondes. Bundler une fois, valider chaque ligne, nommer par identifiant.
