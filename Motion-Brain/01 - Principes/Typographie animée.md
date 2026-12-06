---
type: principe
source: multi (whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, iart-ai/motion-skills) + complément
url: https://github.com/whaleyxbt/claude-motion
licence: MIT / notes originales
tags: [principe, typography, captions, hierarchy, fonts, legibility]
---
# Typographie animée

> Règles de typo pour la vidéo et le motion : choix et nombre de polices, tailles, hiérarchie mot-clé/mots de liaison, lisibilité mobile, placement des sous-titres. Le « comment animer les lettres » est dans [[Kinetic typography]].

## Quand l'utiliser
Style board, sous-titres, titres, lower thirds, toute vidéo où le texte porte le message.

## Règles clés

### Choix des polices
- **Max 2 familles + 1 accent script** (mattypark) ; **max 3** : display + sans UI + mono (claude-motion : Instrument Serif / Inter / JetBrains Mono).
- Systèmes qui marchent : grotesk ultra-fine (liaison) + grotesk black (mot-clé) ; grotesk black + marqueur manuscrit ; une seule display géométrique avec contraste par la taille ; serif titre + petits labels sans (SaaS premium).
- Hiérarchie par **taille, graisse, couleur**, pas par le nombre de polices.
- Variable fonts : animer `wght`/`wdth` (tester sur Font Playground).
- Sources licites : Fontshare, Open Foundry (OFL), Google Fonts, Typedump… **toujours vérifier la licence commerciale**.

### Tailles et réglages
| Paramètre | Valeur | Source |
|---|---|---|
| Display sur canvas 1080 | ≈ 138 px, tracking −0,02 em, line-height 1 | claude-motion |
| Gros titres bold | tracking resserré | mattypark |
| Mot-clé vs liaison | **2-4×** plus gros | mattypark |
| Labels mono | capitales, letter-spacing 0,2-0,24 em, couleur atténuée | claude-motion |
| Kicker (sur-titre) | capitales, tracking ~0,45 em, petit | iArt showcase |
| Texte à l'écran | ≤ 6-8 mots par plan | mattypark |
| Sous-titres 1080×1920 (complément) | 60-90 px, 1-3 mots par groupe en reel, ≤ 2 lignes en explainer | — |
| Lower third 1920×1080 (complément) | nom 48-60 px, fonction 28-36 px, dans le title safe | — |

### Hiérarchie et accent
- **Un seul accent par ligne / groupe** : un mot en italique ou en couleur d'accent porte l'idée (claude-motion « Same *prompt.* ») ; ≤ 1 mot-clé par groupe de caption (mattypark).
- Les mots de liaison restent discrets (fins, blanc 80 %), les mots-clés reçoivent dégradé/glow/biseau.
- Les labels décoratifs peuvent être petits ; **ce qui doit être lu est gros**.

### Lisibilité
- **Test téléphone** : réduire l'image à 360 px de large, le message clé doit rester lisible.
- Contraste ≥ 4,5:1 (≥ 3:1 gros texte) → [[Couleur et contraste]].
- Le texte ne bouge pas pendant qu'on le lit ; temps de tenue → [[Timing et durées]].
- Finitions vidéo : ombre `0 4px 12px rgba(0,0,0,.35)`, glow = copie floutée 8-24 px à 60-80 %, grain 3-6 % sur la typo pour un look film.

### Placement
- Captions autour du sujet (visage/mains), jamais sur les yeux/la bouche ; changer de position par groupe pour guider l'œil.
- 9:16 : captions vers **60-70 % de la hauteur**, hors des zones d'UI (haut ~220 px, bas ~420 px, droite ~140 px) → [[Composition et hiérarchie]].
- Marge de sécurité générale ≥ 60 px sur 1080 (claude-motion).

### Technique
- Charger les polices **avant** de rendre la frame 0 (`await document.fonts.ready`) — sinon FOUC dans le rendu.
- En Remotion : `@remotion/google-fonts` ou `loadFont` + `delayRender` (complément).

## Patterns / Code
```tsx
// Accent unique par ligne (esprit claude-motion)
<h1 style={{fontFamily: F.serif, fontSize: 138, letterSpacing: '-0.02em', lineHeight: 1, color: C.cream}}>
  Same <em style={{color: C.coral}}>prompt.</em>
</h1>
<span style={{fontFamily: F.mono, textTransform: 'uppercase', letterSpacing: '0.22em', color: C.muted, fontSize: 22}}>EFFORT · LOW</span>
```

## Pièges à éviter
- 4 polices dans une vidéo de 20 s.
- Mot-clé et liaison de même taille : aucune hiérarchie.
- Typo fine sur fond chargé sans ombre/voile : illisible sur mobile.
- Police non licenciée en commercial.

## Liens
[[Kinetic typography]] · [[Composition et hiérarchie]] · [[Couleur et contraste]] · [[Motion Video Director - Typo, 3D et catalogue d'effets]] · [[Claude Motion - Règles de motion design]] · [[Principes - index]]

## 💎 À retenir
2-3 familles, un accent par ligne, mot-clé 2-4× plus gros, test à 360 px de large, polices chargées avant la frame 0.
