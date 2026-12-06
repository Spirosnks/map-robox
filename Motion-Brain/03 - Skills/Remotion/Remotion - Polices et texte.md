---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-markup)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup
licence: Remotion License (source-available)
tags: [motion, remotion, fonts, typographie, texte, rtl, rough-notation, layout]
---
# Remotion - Polices et texte
> Charger des polices sans « flash » au rendu, mesurer/ajuster du texte, annoter (surlignage, cercles dessinés), et gérer l'arabe/RTL. Sources : `google-fonts.md`, `local-fonts.md`, `measuring-text.md`, `measuring-dom-nodes.md`, `text-highlights.md`, `arabic-text.md`, `remotion-create/video-layout.md`.

## Quand l'utiliser
- Tout titre, lower third, sous-titre, kinetic typography.

## Règles clés
### Tailles et zones sûres (`video-layout.md`)
- « Tu conçois une vidéo, pas une page web » : une seule chose à remarquer par scène.
- Pour une compo **1080 px de large** : marges sûres ≥ **80 px** sur les côtés, ≥ **100 px** en haut/bas ; titre principal ≥ **84 px**, texte secondaire important ≥ **44 px**. Mettre à l'échelle avec la largeur (×1,78 en 1920 de large → titre ≈ 150 px, complément calculé).
### Google Fonts (méthode recommandée)
- `npx remotion add @remotion/google-fonts` ; `import {loadFont} from '@remotion/google-fonts/Montserrat'` ; `const {fontFamily} = loadFont('normal', {weights: ['400','700'], subsets: ['latin']})` **au niveau module** (hors composant). Bloque le rendu automatiquement jusqu'au chargement.
- `waitUntilDone()` disponible pour attendre avant de mesurer.
### Polices locales
- `@remotion/fonts` : `await loadFont({family, url: staticFile('X.woff2'), weight?, style?, format?, display?})` ; une ligne par graisse avec la même `family`.
- URL venant des props → `loadFont` dans un `useEffect` encadré par `useDelayRender()` (`delayRender`/`continueRender`/`cancelRender`) ; passer `format` si l'URL n'a pas d'extension.
### Mesure (`@remotion/layout-utils`)
- `measureText({text, fontFamily, fontSize, fontWeight, letterSpacing?})` (résultats cachés), `fitText({text, withinWidth, fontFamily, fontWeight})` → `fontSize` (plafonner, ex. `Math.min(fontSize, 80)`), `fillTextBox({maxBoxWidth, maxLines})` → `.add()` renvoie `exceedsBox`.
- Mesurer **après** chargement des polices ; `validateFontIsLoaded: true` (défaut en v5) ; mêmes propriétés pour mesurer et afficher ; `outline` plutôt que `border`.
- DOM : Remotion applique un `scale()` au conteneur → diviser `getBoundingClientRect()` par `useCurrentScale()`.
### Annotations (`@remotion/rough-notation`)
- Composants : `<Highlight>`, `<Circle>`, `<Underline>`, `<StrikeThrough>`, `<CrossedOff>`, `<Box>`, `<Bracket>` ; `progress` piloté par `interpolate(frame, [15, 40], [0, 1], clamp)` inline.
### Arabe / RTL
- `dir="rtl"` + `lang` sur le conteneur. Les mots en `inline-block` (nécessaire pour `translate/scale/rotate`) sont neutres pour l'algorithme bidi → sans `dir`, la phrase s'affiche **à l'envers**.
- Détecter la direction en comptant les mots RTL (> 50 %), pas sur la 1re lettre (marques latines fréquentes en tête).
- Animer **par mot**, pas par lettre (les lettres arabes changent de forme selon leurs voisines). Si par lettre : garder harakat avec leur lettre, `لا` en un bloc, chiffres/latin en un bloc, et entourer de ZWJ (`‍`) — la skill fournit `splitArabicLetters()`.
- Polices : `NotoSansArabic`, `IBMPlexSansArabic`, `Cairo`, `Tajawal`. Pas de `letterSpacing` ni `textTransform`. Safari (Player sur iPhone) : seules Noto Sans/Naskh Arabic ont un glyphe ZWJ → les autres mélangent deux polices dans un mot (le rendu vidéo n'est pas affecté).

## Patterns / Code
```tsx
import {loadFont} from '@remotion/google-fonts/Inter';
import {Highlight} from '@remotion/rough-notation';
import {interpolate, useCurrentFrame} from 'remotion';

const {fontFamily} = loadFont('normal', {weights: ['400', '800'], subsets: ['latin']});

export const Headline = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{fontFamily, fontSize: 84, fontWeight: 800}}>
      Le motion,{' '}
      <Highlight color="rgba(255, 236, 79, 0.62)"
        progress={interpolate(frame, [15, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>
        c'est du timing
      </Highlight>
    </div>
  );
};
```

## Pièges à éviter
- Appeler `loadFont()` dans le composant à chaque rendu, ou utiliser un `@import` CSS non bloquant → texte en police de secours sur les premières frames.
- Charger toutes les graisses/subsets d'une Google Font → lent. **En Remotion 5, `weights` et `subsets` deviennent obligatoires** (la skill les présente seulement comme « préférables » : divergence).
- Composition connectée ouverte seule : le parent n'est pas monté → charger la police **dans** le composant ou un module importé.
- `fitText()` lève une erreur en v5 pour un texte de largeur 0.

## Liens
[[Remotion]] · [[Typographie animée]] · [[Remotion - Captions et sous-titres]] · [[Remotion - Animations, interpolate et spring]] · [[Remotion - Markup, compositions et interactivité Studio]]

## 💎 À retenir
- `loadFont` Google au niveau module, avec weights + subsets explicites.
- 1080 px : titre ≥ 84 px, texte ≥ 44 px, marges 80/100 px.
- RTL : `dir="rtl"` obligatoire, animation par mot.
