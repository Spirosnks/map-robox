---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/SKILL.md
licence: MIT
tags: [motion, illustration-technique, isometrique, metaphore, concept, explainer, craft]
---
# Anatomy - L'objet est l'explication

> La seule idée qui compte dans Anatomy : **ne pas dessiner de boîtes, de flèches et d'étiquettes. Inventer une vraie chose physique, bien faite, dont le fonctionnement *est* le concept.** Le lecteur comprend parce qu'il reconnaît la machine.

## Quand l'utiliser
- Au tout début d'un explainer (figure, mais aussi scène de vidéo motion) : avant toute géométrie, trouver l'objet.
- Quand un schéma « ne dit rien » : il est probablement trop abstrait ou trop plat.

## Règles clés

### Table concept → objet (figures déjà faites)
| Concept | Objet |
|---|---|
| Un contexte GPU partagé servant plusieurs canvas | Un traceur à portique : une tête d'impression qui visite 16 puits |
| Une clé de cache qui évite le travail si rien n'a changé | Une serrure à goupilles : quand toutes les goupilles correspondent, le barillet tourne et rien n'est redessiné |
| Sept render targets avec des octets par texel différents | Un meuble de sept tiroirs, chacun aussi profond que ses octets |
| Un flou séparable (49 × 49 échantillons contre 49 + 49) | Un tampon à clous à côté de deux peignes sur rails |
| Un ressort qui presse et penche | Un banc d'essai avec ressorts, palpeur et comparateur |
| Un profil de hauteur | Un gabarit de profil pressé contre le bord |
| Une lumière qui dépend de l'orientation | Un petit studio photo : lampes autour d'un plateau tournant |

### Les deux échecs
- **Trop abstrait** : plaques empilées, dalles flottantes, boîtes étiquetées. Ça ne se lit comme rien.
- **Trop plat et fade** : une grande dalle avec quelques lignes, sans volume ni pièces.
- Même remède : une machine reconnaissable, faite de nombreuses petites pièces **précises et utiles**.

### Cinq qualités d'une figure « craftée » (`craft.md`)
1. **Un vrai objet qu'on pourrait fabriquer**, inventé pour le sujet, jamais décalqué d'une référence (on prend sa finition, pas son objet).
2. **Beaucoup de petites pièces précises** : 30–60 solides et 300–500 paths pour une figure en ligne (le Raptor : ~270 solides en 478 items triés). La densité vient de la **structure** (pieds, rails, butées, bagues, molettes), pas de la texture.
3. **Du volume** : épaisseur réelle, côtés en 4 tons, dessus plus clairs, chanfreins, halo doux dessous.
4. **Du calme** : traits de **0,6 px**, palette retenue, un seul accent, mouvement lent et amorti.
5. **De la vérité** : le readout affiche des nombres justes, le mouvement suit le vrai modèle.

### Toute création est très détaillée
- **Lire le vrai objet** : chaque vis, joint, chanfrein, bague, plaque signalétique, câble avec son connecteur.
- **Deux lectures** : à **1×** une machine claire ; à **4×** chaque région a encore quelque chose de vrai à trouver. Une face nue est du travail non fini, pas du calme.
- **Utile, jamais du bruit** : chaque détail appartient à une pièce, repose sur une autre, finit sur une arête, et **s'estompe plutôt que de s'arrêter**.

### Détails chiffrés
Chanfreins **0,4–1,6** · rainures à **3–5** d'un bord · vis = points **0,4–0,55** avec un anneau, aux coins des plaques · graduations tous les **4–5** unités, une majeure toutes les 5 · plaque signalétique à trois traits · unités monde ≈ 1 px de l'objet réel.

### La liste de pièces (avant toute géométrie)
Au moins **40** pièces, groupées : **base** (plaque, pieds, rainure, vis de coin, plaque signalétique, réglet) · **structure** (montants, rails, barres, butées) · **mécanisme** (chariot, bagues, ressorts, piston, aiguille) · **commandes** (molette, vis de serrage) · **le sujet** (la seule pièce éclairée). Chaque pièce repose sur une autre.

### La carte
`Fig n` en haut à gauche, titre court en haut à droite, indice d'interaction en bas à gauche, **readout live** en bas à droite. Légende et légende-texte vraie **sous** la carte. Dans le dessin : au plus **une** petite étiquette gravée. La figure occupe **55–65 %** de la carte et doit se lire à **390 px**.

## Patterns / Code
Une phrase-test avant de construire : *« Ce qui bouge est X, et ce mouvement veut dire Y. »* Si on ne peut pas l'écrire, l'objet n'est pas le bon.

Exemple (banc d'essai, `walkthrough.md`) : modèle pur `rig.ts` copié du code de la librairie (taille de repos 120 × 32, gonflement 8 % plafonné à 6 px par côté, penché « élastique » `give·(1 − 1/(1 + 0.55·d/give))` avec `give` = 14 px, trois ressorts raideur/frottement : press **700/32**, hold **540/40**, release **320/16**). Readout, texte aria, légende et pièces lisent tous ce modèle.

## Pièges à éviter
Anti-patterns rejetés en revue :
- **Mobilier de plan technique** : lignes de rappel, bulles numérotées, cotes, hachures, arêtes cachées en pointillés, étiquettes flottantes.
- **Fil de fer** : boîtes transparentes dont on voit l'arrière.
- **Couleur partout** : monochrome sauf si la couleur *est* le sujet (canaux RVB). Un fluide est une teinte des encres de la figure, pas un orange saturé.
- **Lignes qui s'arrêtent en l'air**, **textures qui s'arrêtent net** (« on préfère les estomper qu'un arrêt instantané »).
- **Tuyaux à travers des tuyaux** : invisible à 1×, évident à 4×.
- **Formes de substitution** pour faire taire l'audit (un disque de 0,45 d'épaisseur à la place d'une tige).
- **Sauts bruts au pointeur** : tout est amorti.
- **Corriger un gros plan à l'œil** : ça casse une autre frame ou l'autre thème. Mesurer, puis regarder.

## Liens
[[Anatomy - Index]] · [[Anatomy - Flux de travail]] · [[Anatomy - Ordre de peinture et ombrage 4 tons]] · [[Hairline - hairline-create]] (même principe : « un objet, pas un diagramme ») · [[Storytelling et structure d'une vidéo motion]] · [[Composition et hiérarchie]] · [[Couleur et contraste]]

## 💎 À retenir
- Chercher la **machine dont le mécanisme correspond un à un au concept**, pas une illustration du concept.
- Écrire le **modèle vrai** et la **liste de ≥ 40 pièces** avant de dessiner : l'essentiel de la qualité se décide là.
- Test final : au premier regard c'est un objet réel ; à 4×, aucune face nue, aucune ligne en l'air.
