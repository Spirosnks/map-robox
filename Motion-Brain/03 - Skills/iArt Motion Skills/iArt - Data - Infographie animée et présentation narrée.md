---
type: skill
source: iart-ai/data-animation-skills
url: https://github.com/iart-ai/data-animation-skills
licence: MIT
tags: [data, infographie, deck, slides, pitch, voix-off, remotion, stagger, compteur, transitions]
---
# iArt — Infographie animée et présentation narrée (`animated-infographic`, `presentation-video`)

> Deux formats « composés » : l'infographie conçue d'abord comme une image fixe puis révélée en cascade (icône → chiffre → libellé → connecteur), et le deck reconstruit en motion design dont chaque slide dure exactement le temps de sa narration.

## Quand l'utiliser
« X en 3 étapes », « en chiffres », grille de cartes statistiques ; pitch deck, webinaire ou module de cours à transformer en vidéo qui avance toute seule.

## Règles clés
### Infographie
- **Concevoir l'image fixe d'abord** : chaque élément à sa position finale avant le premier keyframe. L'animation ne décide que du *quand*, jamais du *où*.
- Périmètre : une idée centrale, **3 à 5 points de données**, 30 à 90 s.
- **L'ordre de révélation est la hiérarchie** (l'œil suit ce qui apparaît) :

| Rang | Élément | Mouvement |
|---|---|---|
| 1 | Titre / idée centrale, seul | fondu + légère montée |
| 2 | Icône (ancre de chaque item) | pop : scale avec dépassement |
| 3 | Chiffre clé | compteur ease-out |
| 4 | Libellé | fondu sobre |
| 5 | Connecteur | tracé, qui amène l'œil vers l'item suivant |

- Cascade : **6 à 10 frames** entre frères (au-delà de ~15, ça traîne), une seule courbe d'entrée. Entrée standard `spring({ damping: 14, mass: 0.6 })` avec montée de 24 px ; pop d'icône `spring({ damping: 10, stiffness: 180, mass: 0.5 })`.
- Dans un item : icône à 0, compteur à +6 frames, libellé à +12 à 14 frames. Compteur sur 30 frames en `Easing.out(Easing.cubic)`, tenu ~0,5 s. **Un seul chiffre compte à la fois.**
- Budgets : titre 0,8-1,2 s · par item 1,2-2,0 s (pas de 48 frames dans l'exemple) · connecteur 0,4-0,6 s (18 frames), à cheval sur l'item suivant · **image finale tenue 2-3 s**.
- Pictogrammes (« 7 personnes sur 10 ») : révéler les unités sur la même cascade, masquer l'unité partielle plutôt que la mettre à l'échelle.

### Présentation narrée
- **Reconstruire, ne pas enregistrer** : pas de capture d'écran de PowerPoint. Le deck devient le script.
- Récit : un fil conducteur en une phrase ; **un message par slide**, dont le titre est une affirmation (« Le churn est notre vraie taxe de croissance »), pas une étiquette. Arc de pitch : problème → insight → solution → preuve → demande. Ouvrir sur un hook en ~5 s (pas d'agenda ni de logo), finir sur une seule action, image fixe.
- **La narration possède l'horloge** : durée du slide = durée réelle de son audio + **0,4 s**. Jamais d'estimation à l'œil.
- Builds : fondu + montée de **12 à 24 px**, 0,25-0,5 s par élément, **0,15-0,4 s** entre puces (8 frames à 30 fps), `spring({ damping: 200 })` sur 12 frames. Titres, logos et fonds restent fixes. À éviter : fly-in, rotation, rebond, machine à écrire.
- Transitions : fondu discret de **10 à 18 frames** entre slides de contenu ; transition marquée (push/slide, 24 frames) réservée aux intercalaires de section, tenus 1,5-2 s.
- Lisibilité : corps **≥ 28-32 px à 1080p**, titres 56-80 px, contraste ≥ 4,5:1, contenu dans les 90 % centraux (marge 96 px sur 1920). Si le texte déborde, on **scinde** le slide, on ne réduit pas le corps.
- L'audio de chaque slide est monté **dans** son composant : voix et image ne peuvent plus se décaler.

## Patterns / Code
```ts
import { getAudioDurationInSeconds } from "@remotion/media-utils";
const sec = await getAudioDurationInSeconds(slide.audioUrl);      // dans calculateMetadata
slide.durationInFrames = Math.ceil((sec + 0.4) * fps);
```
```tsx
const useEnter = (delay = 0, durationInFrames = 12) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, durationInFrames, config: { damping: 200 } });
  return { opacity: p, transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)` };
};
```
Schéma de deck : `{ kind: "title" | "section" | "content", id, title, bullets?, audioUrl }`, assemblé par `<TransitionSeries>` en choisissant la transition selon le type du voisin.

## Pièges à éviter
- Une transition `TransitionSeries` **n'ajoute pas de temps** : elle chevauche ses voisines (un fondu de 15 frames en retire 7 à 8 à chacune). Si la narration doit jouer en entier, rajouter la longueur de la transition au budget du slide.
- Audio monté au niveau du deck : un réordonnancement désaligne toutes les voix.
- Polices non chargées (`@remotion/google-fonts` ou `staticFile`) : le texte se recompose entre aperçu et rendu.
- Le connecteur de l'exemple mesure sa longueur par `ref.current?.getTotalLength()`, qui vaut 0 au premier rendu : préférer `pathLength={1}` ou `@remotion/paths` (complément).
- `getAudioDurationInSeconds` de `@remotion/media-utils` : vérifier l'API à jour, le vault documente la voie Mediabunny dans [[Remotion - Multimedia (Mediabunny)]].
- Valider les données : 3 à 5 étapes, valeurs finies, icône connue ; une mauvaise donnée doit échouer, pas produire une image cassée.
- **Recoupements** : la tenue finale de 2-3 s et « un chiffre à la fois » rejoignent [[Composition et hiérarchie]] et [[Chorégraphie et stagger]]. Le rebond des icônes (`damping: 10`) contredit la sobriété demandée pour les slides (`damping: 200`) : c'est voulu, l'infographie tolère un accent ludique, le deck non ; à comparer aux personnalités de [[LottieFiles - Personnalités et cadre de décision]]. Durée pilotée par l'audio : même principe que [[Pipeline - Audio vers vidéo synchronisée]] et [[Remotion - Audio, SFX et visualisation]].

## Liens
[[Remotion - Transitions et overlays]] · [[Remotion - Séquences, timing et Track]] · [[Storytelling et structure d'une vidéo motion]] · [[Couleur et contraste]] · [[iArt - Data - Charts animés et bar chart race]] · [[iArt - Explainer - Script, storyboard et diagrammes]] · [[iArt - Explainer narré du script au MP4]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Infographie : dessiner l'image finale, puis révéler dans l'ordre d'importance avec 6 à 10 frames d'écart et un seul compteur actif. Deck : mesurer chaque audio, en déduire la durée du slide (+0,4 s), builds sobres en fondu-montée, et scinder plutôt que rapetisser.
