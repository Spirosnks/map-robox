---
type: skill
source: iart-ai/freelance-motion-skills
url: https://github.com/iart-ai/freelance-motion-skills
licence: MIT
tags: [freelance, brief, devis, tarif, day-rate, revisions, scope-creep, change-order, client]
---
# iArt — Brief, devis et révisions (`creative-brief`, `motion-pricing`, `client-revisions`)

> Le versant « métier » du pack freelance : transformer une demande floue en brief signé, chiffrer en jours puis présenter un forfait, et tenir le périmètre quand les retours s'accumulent. Les sorties sont des documents et des e-mails, pas du code.

## Quand l'utiliser
Démarrage de tout projet motion, demande « faites quelque chose de cool », devis à produire ou à vérifier, retours vagues (« il faut que ça claque »), demandes hors périmètre.

## Règles clés
### Brief : un document de décision
Onze dimensions, chacune avec une réponse concrète ou une hypothèse marquée `[ASSUMPTION — confirm]` :

| # | Dimension | Question qui débloque |
|---|---|---|
| 1 | Objectif business (mesurable) | « Si ça marche, quel chiffre bouge sur un tableau de bord ? » |
| 2 | Audience | « Qui doit agir en premier ? » |
| 3 | Message central (**un seul**) | « Classez-les de 1 à 3 ; le brief porte le n° 1. » |
| 4 | Ton : 3-5 adjectifs + un « **mais pas** » | « Que ne doit-il surtout PAS évoquer ? » |
| 5 | Obligatoires (logo, charte, mentions) | « Envoyez logos, charte, polices, mentions légales. » |
| 6 | Livrables (nombre × durée × format) | « Combien de vidéos, quelles durées, quels ratios ? » |
| 7 | Diffusion (placements exacts) | « Reels, TikTok, pre-roll, hero web, TV ? » |
| 8 | Références (2-4 + une anti-référence) | « Une ligne par référence : quoi y prendre. » |
| 9 | Calendrier (à rebours depuis la diffusion) | « Date ferme, et qui donne le oui final ? » |
| 10 | Budget (chiffre ou fourchette) | « Ce type de projet se situe entre X et Y : de quel côté ? » |
| 11 | Critère de succès à 30 jours | « Dans 30 jours, qu'est-ce qui en fait une réussite ? » |

- Les trous qui changent le **prix ou la spec** bloquent ; ceux qui ne changent que l'exécution deviennent des hypothèses signalées.
- Client qui « ne sait pas » : proposer des **choix bornés** (« plutôt A calme, premium, lent ou B percutant, rapide ? »), jamais de question ouverte.
- Toutes les questions dans **un seul** e-mail ; un seul décisionnaire nommé ; bloc de validation signé avant tout design. Le brief tient sur une page.

### Devis : estimer en jours, présenter un forfait
- **Taux journalier = (revenu visé + coûts annuels) ÷ jours facturables**. Un indépendant facture **120 à 150 jours par an**, pas 260. Exemple de la skill : (55 000 + 20 000) ÷ 130 = 577 → 600 £/jour.

| Modèle | Facturé sur | Pour | Risque |
|---|---|---|---|
| Journée | jours | exploratoire, brief non verrouillé | pénalise la vitesse |
| Forfait projet | livrable | brief verrouillé | dérive sans plafond de révisions |
| À la minute finie | durée | séries, style répétable | ignore la complexité |
| À la valeur | enjeu client | pub de marque, campagne | suppose de connaître l'enjeu |

- Facteurs de coût : durée (non linéaire) · complexité (2D plat < 2D détaillé < personnage < 3D < 3D simulée) · création d'assets (**une ligne chacun** : design, modélisation, son, voix, musique) · révisions (2 incluses ; chaque tour en plus ≈ **10-20 %** de l'effort d'animation) · urgence **+25-50 %** (week-end ou nuit +50-100 %) · droits d'usage.
- Majoration d'usage sur la base « social organique » : paid social +15-50 % · diffusion régionale ou affichage +50-100 % · national +100-200 % · perpétuel ou exclusif +100-300 %.
- Clauses : acompte non remboursable, **solde avant remise des fichiers**, frais d'annulation 25-50 %, définition d'un « tour » dans le devis, validité 30 jours, aléas +10-15 % si le brief est flou.
- Ordres de grandeur 2026 donnés par la skill (marchés occidentaux, **à localiser**, non sourcés) : journée confirmée 400-750, senior 750-1 500 ; explainer 2D simple 1 000-3 000 par minute finie, 2D détaillé ou personnage 3 000-8 000, 3D 8 000-20 000+ ; bumper 6 s 500-2 000 ; sting de logo 800-4 000 ; pack lower thirds 600-3 000.
- Présenter un total ; garder le détail des jours en interne (sinon le client négocie les jours).

### Révisions : classer chaque retour avant d'ouvrir le fichier
- **Révision** = modifier ce qui figure déjà dans le brief ou le storyboard validé. **Nouvelle demande** = tout le reste (scène en plus, seconde en plus, nouveau ratio, concept différent, décision validée qu'on renverse) → avenant chiffré.
- Test : « cela avait-il déjà été décidé et approuvé ? »
- Un **tour** = un seul document consolidé, tous les décideurs réunis, conflits tranchés par le client ; les retours tardifs passent au tour suivant.
- Déroulé : s'arrêter → consolider → classer → traduire le vague → avenant pour le neuf → noter le numéro du tour.

| Le client dit | Répondre |
|---|---|
| « Il faut que ça claque » | « Couleur plus saturée, rythme plus rapide, mouvements plus amples ou son plus fort ? Montrez une seconde qui claque déjà. » |
| « Quelque chose cloche » | « Rythme, couleur, typo ou message ? Quelles 2 secondes gênent le plus ? » |
| « Plus premium » | « Easing plus lent, plus d'espace, palette retenue ou typo affinée ? » |
| « Plus dynamique » | « Plus de mouvement de caméra, des coupes plus rapides ou plus d'éléments en mouvement ? » |

- Avenant : ton collaboratif, **un prix, un impact sur le planning, le choix** de lancer ou de mettre de côté.

## Patterns / Code
```
RÉVISIONS — Ce projet inclut [2] tours. Un « tour » est un ensemble consolidé de retours,
recueilli auprès de tous les décideurs, remis en un seul document puis traité en entier.
Inclus : modifications d'éléments déjà validés (brief, storyboard).
Hors périmètre (avenant chiffré) : scène, durée, format ou concept ajouté ; décision validée renversée.
Tour supplémentaire : facturé au taux journalier.
```
(Formulation française adaptée du modèle anglais de la skill.)

## Pièges à éviter
- Diviser par 260 jours : le taux obtenu fait perdre de l'argent.
- Forfait sur un brief non verrouillé ; design « absorbé » dans la ligne animation.
- Absorber en silence un format carré ou une scène de fin : le client apprend que le périmètre est gratuit.
- Exécuter un retour vague au pied de la lettre.
- **Recoupement** : le vault traite le brief côté production dans [[Général - Brief à rendu motion design]] et [[Explainer - Du brief au MP4]] ; ces skills ajoutent la couche contractuelle (prix, tours, avenants) qui n'existait pas. Les fourchettes de prix sont des ancres déclarées par la source, pas des données de marché vérifiées.

## Liens
[[Général - Brief à rendu motion design]] · [[Explainer - Du brief au MP4]] · [[iArt - Motion design - Direction, composition et couleur]] · [[iArt - Freelance - Système de motion et specs de livraison]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Brief : onze réponses concrètes, un seul message, un ton avec son « mais pas », un décisionnaire, une signature. Devis : (revenu + coûts) ÷ ~130 jours, estimé en jours, vendu au forfait avec 2 tours, urgence et usage en lignes séparées. Révisions : tout retour est classé révision, nouvelle demande ou vague avant d'ouvrir le projet.
