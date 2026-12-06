---
type: skill
source: remotion-dev/remotion (LICENSE.md, skill remotion-license, docs license/faq, 5-0-migration)
url: https://github.com/remotion-dev/remotion/blob/main/LICENSE.md
licence: Remotion License (source-available)
tags: [remotion, licence, pricing, entreprise, legal]
---
# Remotion - Licence
> Remotion n'est **pas** MIT : c'est une licence « source-available » à deux niveaux. Gratuit pour les individus et petites structures (même en commercial), payant pour les entreprises plus grandes. Sources : `LICENSE.md` du monorepo, skill `remotion-license` (version monorepo plus riche), docs `license/faq.mdx`, `5-0-migration.mdx`.

## Quand l'utiliser
- Avant tout usage client/agence/entreprise, avant de lancer un SaaS ou une automatisation.

## Règles clés
- **Free License** si : individu (perso ou commercial) ; organisation à but lucratif de **≤ 3 personnes** ; association à but non lucratif (certaines — secteur public, établissements d'enseignement, filiales commerciales, fédérations — doivent demander une permission écrite) ; phase d'évaluation non commerciale.
  - Aucune restriction fonctionnelle, pas de compte requis, automatisations illimitées autorisées.
  - Interdit à tous : revendre/relicencier un dérivé de Remotion.
- **Company License** sinon (l'effectif **total** de l'entreprise compte, pas seulement les utilisateurs de Remotion). Deux formules cumulables (minimum combiné 100 $/mois) :
  - **Remotion for Creators** : **25 $/mois par personne** qui fabrique des vidéos (code, agent IA, Studio). Pas de siège pour les agents IA eux-mêmes, ni pour ceux qui ne font que relire.
  - **Remotion for Automators** : **0,01 $ par rendu**, minimum **100 $/mois**. Concerne qui possède du code appelant `renderMedia`, `renderStill`, `renderMediaOnLambda`, `npx remotion render` en automatisation, **ou le `<Player>`**. Dans la skill : packs de 1 000 rendus/mois ; Player seul = Automators activé avec 0 pack.
  - 1 rendu = une vidéo / audio / GIF / séquence d'images réussie ; **les stills ne comptent plus** (depuis nov. 2026) ; les previews Studio/Player ne comptent pas.
- **Télémétrie** : passer `licenseKey` (`--license-key`) à chaque rendu ; `--is-production=false` pour les tests (non facturés). En v5, la télémétrie devient **obligatoire** pour les clients Company License.
- **Remotion 5.0** : les **contractuels comptent dans l'effectif** (avant, une boîte travaillant uniquement avec des freelances échappait à la licence) ; licence rattachée aux nouvelles CGU.
- Achat : Remotion Dashboard (remotion.dev/dashboard) ou, côté agent, le **serveur MCP Remotion** (`list_projects`, `buy_license` avec `acceptedTerms` uniquement après accord explicite, gestion d'équipe `invite_team_member`, `update_team_member_role`…). Ce volet MCP n'existe que dans la version monorepo de la skill.

## Patterns / Code
```bash
npx remotion render MyComp out.mp4 --license-key=$REMOTION_LICENSE_KEY            # prod
npx remotion render MyComp out.mp4 --license-key=$REMOTION_LICENSE_KEY --is-production=false  # test
npx remotion render MyComp out.mp4 --license-key=free-license                    # éligible gratuit
```

## Pièges à éviter
- « Une seule personne utilise Remotion dans ma boîte de 20 » → licence requise quand même (1 siège Creator à 25 $ si pas d'automation).
- Passer une chaîne vide comme clé → invalide ; ne pas passer le flag ou passer `null`.
- Confondre « entreprise non rentable » et « non-profit » : être déficitaire ne rend pas éligible.
- **Pour nous (complément)** : en freelance solo ou studio ≤ 3 personnes, gratuit, y compris pour livrer des clients ; dès qu'on construit un outil/SaaS pour un client > 3 personnes, c'est a priori **le client** (qui exploite l'automation) qui doit être licencié — interprétation à vérifier dans les CGU/FAQ ou auprès de Remotion.

## Liens
[[Remotion]] · [[Remotion - Rendu, Lambda et export]] · [[Remotion - SaaS et Player]] · [[remotion-dev-remotion]]

## 💎 À retenir
- ≤ 3 personnes (contractuels inclus en v5) = gratuit, même commercial.
- Sinon : 25 $/mois/créateur ou 0,01 $/rendu (min 100 $/mois) ; le `<Player>` compte comme automation.
- `--license-key` partout, `--is-production=false` en test.
