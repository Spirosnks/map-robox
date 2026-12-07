---
type: skill
source: iart-ai/ad-video-skills
url: https://github.com/iart-ai/ad-video-skills
licence: MIT
tags: [launch, teaser, reveal, beat-sync, montage, testimonial, quote, star-rating, remotion, gsap]
---
# iArt — Launch film et témoignage (`launch-video`, `testimonial-video`)

> Deux registres opposés du pack publicité : le film de lancement (énergie, révélation sur le drop de la musique) et la carte de témoignage (retenue typographique, la crédibilité avant le mouvement).

## Quand l'utiliser
- Lancement produit, annonce de fonctionnalité, trailer, « sizzle » de landing page (15-60 s).
- Avis client en clip de 6-12 s, citation avec auteur, note en étoiles fractionnaire, lot d'avis depuis un CSV.

## Règles clés
### Launch film
| Temps | Rôle | Sur 30 s | Sur 15 s |
|---|---|---|---|
| Hook | image ou mouvement frappant, sans montrer le produit | 0-3 s | 0-2 s |
| Tease | suggérer, monter la tension | 3-9 s | 2-5 s |
| Reveal | produit ou logo **sur le drop** | 9-13 s | 5-7 s |
| Montage | un bénéfice par plan | 13-25 s | 7-12 s (4-5 plans) |
| End card | logo + accroche + CTA, tenue ≥ 2 s | 25-30 s | 12-15 s |

- 60 s : même hook (≤ 3 s), montage de 14-16 plans par vagues, end card ≥ 3 s. **Le hook ne s'allonge jamais, seul le montage grandit.**
- **Le son mène l'image** : verrouiller la piste, marquer temps et drop, monter sur ces marques. Ne jamais mettre en musique un montage fini.
- Reveal sur la frame exacte du drop, avec micro-dépassement et flash ; accélérer les ~0,5 dernières secondes du tease puis coupe franche.
- Couper sur les transitoires (kick, caisse claire), pas sur une grille fixe.
- Montage : plans de **0,6-1,0 s**, un mot-clé + un visuel ; **une** courbe d'entrée et **une** de sortie (ex. `pop .35s cubic-bezier(.22,1,.36,1)`, montée de 24 px) ; alterner plein cadre et détail.
- Mixage en dernier : riser vers le drop, impact sur le reveal, end card qui respire.
- Formats : master 16:9 avec tout dans le carré central 1:1 ; 9:16 = **recadrer plan par plan**, texte dans 80 % de la hauteur, hors des 12 % du haut et 18 % du bas.
- En rendu vidéo, temps et drop sont **figés dans les props** : pas de timing GSAP ni de callback audio.

### Témoignage
- **Confiance avant mouvement** : la retenue se lit comme de la crédibilité, la sur-animation comme une pub qu'on saute.
- Révéler **dans l'ordre de lecture**, ligne par ligne (ou proposition), jamais tous les mots à la fois.
- **Citer exactement** : pas de paraphrase, pas de coupe en milieu de phrase, pas de note inventée ; la phrase mise en avant est celle du client.
- **L'auteur est la preuve** : nom + rôle + entreprise ; un vrai avatar ou aucun (un visage générique détruit la confiance).

| Élément | Moment |
|---|---|
| Guillemet décoratif | frame 0 |
| Corps de la citation | lignes décalées de ~6-10 frames, même montée de 14 px |
| Emphase (une seule) | après stabilisation de sa ligne : surlignage balayé de gauche à droite |
| Étoiles | après la citation, remplissage gauche → droite |
| Bloc auteur | en dernier, glisse vers le haut puis reste immobile |

- Étoiles fractionnaires : une rangée de glyphes en fond, une rangée pleine par-dessus en `overflow: hidden`, largeur = `rating / max` (4,5 sans sprite de demi-étoile) ; `aria-label` avec la vraie valeur.
- Lot : un JSON par avis, un objet `theme` pour la marque ; vérifier un avis par format avant de lancer la série.

## Patterns / Code
```css
.stars { position: relative; display: inline-block; font-size: 40px; letter-spacing: 4px; }
.track { color: rgba(255,255,255,.22); }
.fill  { position: absolute; inset: 0; overflow: hidden; white-space: nowrap; width: calc(var(--rating) / 5 * 100%); }
```
```js
const DROP = 9.0;                                       // seconde du drop, mesurée dans la piste
tl.to(".tease", { opacity: 1, scale: 1.05, duration: DROP, ease: "power1.in" })
  .set(".reveal", { opacity: 1, scale: 1.12 }, DROP)
  .to(".reveal", { scale: 1, duration: 0.4, ease: "back.out(2)" }, DROP);
```
(La variante GSAP sert aux embeds web ; en Remotion, mêmes instants convertis en frames. Les valeurs `1.12` et `back.out(2)` sont un complément illustrant le « micro-dépassement » demandé.)

## Pièges à éviter
- Deux surlignages dans une citation : plus aucun n'accroche.
- Étoiles animées avant les mots : la note doit se mériter.
- Trop de plans moyens dans un launch film : couper tout ce qui n'est pas premium.
- **Recoupements** : « le son mène l'image » et la coupe sur transitoires concordent avec [[Rythme et sync audio]], [[iArt - Motion design - Logo, fonds animés et montage au beat]] et [[Sync animation sur la musique (pipeline librosa)]] (détection automatique). L'arc recoupe [[Explainer high-energy (promo hype)]] et [[Anatomy Reveal - Pipeline du film de révélation produit]]. Révélation ligne par ligne : [[Typographie animée]].

## Liens
[[Rythme et sync audio]] · [[Transitions]] · [[Typographie animée]] · [[Storytelling et structure d'une vidéo motion]] · [[iArt - Publicité - Créas en lot et specs plateformes]] · [[iArt - YouTube - Audiogramme, intro et outro]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Launch : la piste d'abord, reveal sur la frame du drop, plans de 0,6-1 s avec une seule grammaire de mouvement, end card immobile ≥ 2 s. Témoignage : mot pour mot, ligne par ligne, une seule emphase, étoiles à la vraie note, auteur réel en dernier.
