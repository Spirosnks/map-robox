---
type: skill
source: remotion-dev/remotion (skills remotion-markup + remotion-interactivity)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-interactivity
licence: Remotion License (source-available)
tags: [motion, remotion, composition, studio, interactive, zod, calculateMetadata]
---
# Remotion - Markup, compositions et interactivité Studio
> Comment écrire le JSX Remotion pour qu'il soit **éditable visuellement dans le Studio** (calques, timing, styles, keyframes) : `<Composition>`, `defaultProps` inline, `calculateMetadata`, schémas Zod, `Interactive.*` et `Interactive.create()`, compositions connectées. Sources : `remotion-markup/SKILL.md`, `compositions.md`, `calculate-metadata.md`, `connected-compositions.md`, `parameters.md`, `remotion-interactivity/*`.

## Quand l'utiliser
- Dès qu'on crée/restructure une composition, surtout si un humain doit retoucher dans le Studio après l'agent.

## Règles clés
### Compositions
- `<Composition id="Launch" component={…} durationInFrames={180} fps={30} width={1920} height={1080} defaultProps={{title: 'Launch'}} />` — `id` en **littéral**, métadonnées et `defaultProps` **inline** (pas de variable, import, spread, helper, `satisfies`, `as Props`), sinon le Studio ne peut pas réécrire le code.
- `defaultProps` JSON-sérialisables (`Date`, `Map`, `Set`, `staticFile()` acceptés). Typer les props avec `type`, pas `interface`.
- `<Folder name="Social">` pour ranger (lettres, chiffres, tirets uniquement). `<Still>` pour une image (pas de `fps`/`durationInFrames`).
- Imbriquer une compo dans une autre : `<Sequence width={1920} height={1080}>`.
### `calculateMetadata`
- Seulement pour la partie **dynamique** : `durationInFrames`, `width`, `height`, `fps`, `props` transformés, `defaultOutName`, `defaultCodec` (et `defaultPixelFormat`, `defaultVideoImageFormat`, `defaultProResProfile`). `abortSignal` pour annuler les fetch obsolètes.
### Paramètres (Zod)
- `npx remotion add zod` ; `schema={MySchema}` sur `<Composition>` → formulaire dans la sidebar. Top-level = `z.object()`. `zColor()` (`@remotion/zod-types`) pour un color picker.
- Props invalides : **avertissement en v4, échec du rendu en v5**.
### Interactivité Studio (v4.0.5xx)
- Par défaut tout doit être éditable ; ne garder programmatique que ce qui vient de données externes ou est calculé par frame (et le dire à l'utilisateur).
- `<Interactive.Div name="Hero title" style={{…}}>` pour tout élément HTML/SVG (`<Img>` l'est déjà). **Noms littéraux** descriptifs.
- Styles inline sans constantes, spreads ni maths ; texte fixe écrit directement dans le JSX.
- Animations : `interpolate(frame, …)` inline ; input range = littéraux ou `fps`, `durationInFrames`, `width`, `height` (`2 * fps`, `durationInFrames - 30`).
- SVG : `<Interactive.Svg>` + `<Interactive.Path d="M…">` ; morphing avec `interpolatePaths(frame, [0,30,60], [p1,p2,p3], opts)` de `@remotion/paths` inline ; tracé progressif via `strokeDasharray`/`strokeDashoffset`.
- **Composants réutilisables** : `Interactive.create({Component, layout: 'absolute-fill' | 'none', schema})`. `absolute-fill` pour une scène (rend un fragment ; fond/alignement sur l'instance), `none` pour un élément borné (forwarder `style` à sa racine). Ajoute automatiquement `style.translate/scale/rotate/transformOrigin/opacity` + timing props.
- Schémas : types `string, number (min/max/step), boolean, color, enum, array, asset, font-family, font-weight, translate, scale, rotation-css, rotation-degrees, transform-origin, uv-coordinate, svg-path, remotion-captions, hidden` ; chaque champ a `default` + `description`. Fragments : `Interactive.textSchema`, `backgroundSchema`, `borderRadiusSchema`, `borderSchema`, `captionsSchema`, `childrenSchema`.
- **Composition connectée** : exporter avec `Interactive.create()`, l'utiliser dans le parent ET enregistrer **la même référence** dans `<Composition component={…}>` → double-clic dans le parent = ouvre sa timeline. Le composant doit être autonome (charger ses polices lui-même, defaults représentatifs, même fps/dimensions).
- Effets : tableau `effects` inline, forme stable (pas conditionnel).
- Préserver les modifications faites par l'utilisateur hors conversation (ne pas écraser un changement « surprenant »).

## Patterns / Code
```tsx
// Chapter.tsx — scène réutilisable, éditable et connectée
import {Interactive} from 'remotion';
const ChapterInner = ({title}: {readonly title: string}) => (
  <Interactive.Div name="Chapter title" style={{fontFamily: 'Inter', fontSize: 96, color: 'white'}}>
    {title}
  </Interactive.Div>
);
export const Chapter = Interactive.create({
  Component: ChapterInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema, title: {type: 'string', default: '', description: 'Title'}},
});

// Root.tsx
<Folder name="Scenes">
  <Composition id="Chapter" component={Chapter} width={1920} height={1080} fps={30} durationInFrames={90}
    defaultProps={{title: 'Introduction', style: {backgroundColor: '#111111', justifyContent: 'center', alignItems: 'center'}}} />
</Folder>
```
```tsx
// calculateMetadata : durée calée sur une vidéo
const calculateMetadata: CalculateMetadataFunction<Props> = async ({props}) => {
  const seconds = await getVideoDuration(props.videoSrc); // Mediabunny
  return {durationInFrames: Math.ceil(seconds * 30)};
};
```

## Pièges à éviter
- `defaultProps={defaultProps}` (variable) → le Studio ne peut pas sauvegarder.
- `calculateMetadata` qui renvoie des valeurs statiques → inutile, mettre inline.
- Les exemples officiels codent `* 30` en dur dans `calculateMetadata` : à aligner sur la fps réelle de la compo (complément).
- `transform: \`translateY(${y}px)\`` → non éditable ; utiliser `translate`.
- Penser qu'une composition connectée réduit le nombre de lignes du Studio : non, c'est une frontière d'édition.

## Liens
[[Remotion]] · [[Remotion - Animations, interpolate et spring]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Create, Studio, Elements et Upgrade]] · [[Remotion - Polices et texte]]

## 💎 À retenir
- Tout inline et littéral : ids, noms, styles, `defaultProps`, `interpolate()`, `effects`.
- `Interactive.create()` = l'unité de base (scène ou élément) éditable, réutilisable et connectable.
- Zod `schema` = formulaire de paramètres ; obligatoire pour du rendu paramétré propre (échec en v5 si invalide).
