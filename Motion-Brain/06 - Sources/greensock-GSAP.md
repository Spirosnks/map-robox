---
type: source
source: greensock/GSAP
url: https://github.com/greensock/GSAP
licence: Standard « no charge » license (https://gsap.com/standard-license) — gratuit y compris plugins bonus et usage commercial ; pas une licence open source
tags: [source, gsap, librairie]
---
# greensock/GSAP
> Dépôt public de la librairie GSAP. Version clonée : **3.15.1** (commit du 2026-11-03).

## Contenu
- `src/` (sources, `SplitText.ts`), `esm/` (modules ES), `dist/` (UMD + `.min.js`), `types/` (définitions TS par plugin — utiles pour vérifier les options exactes).
- **Tous les plugins, y compris les ex-« bonus » Club** : SplitText, MorphSVG, DrawSVG, ScrollSmoother, InertiaPlugin, GSDevTools, Physics2D, PhysicsProps, ScrambleText, CustomBounce, CustomWiggle, MotionPathHelper… + ScrollTrigger, Flip, Draggable, Observer, MotionPath, CustomEase, EasePack, Text, CSSRule, Easel, Pixi.
- README : « GSAP is now 100% FREE including ALL of the bonus plugins… even for commercial use » (grâce à Webflow) ; CDN `gsap@3.15`, `npm install gsap`, import via `gsap/all`.
- `package.json` : `"license": "Standard 'no charge' license"`, `sideEffects: false`, exports ESM/CJS/types.

## Qualité : 5/5
Code de production éprouvé (12 M+ sites selon le README), types complets. Pas de doc détaillée dans le dépôt (elle est sur gsap.com/docs).

## À quoi ça sert pour nous
Confirmer la licence, la liste des plugins et les options réelles (via `types/*.d.ts`, ex. `scramble-text-plugin.d.ts`, `flip.d.ts`, `scroll-smoother.d.ts`). Note outil : [[GSAP]].

## Liens
[[GSAP]] · [[greensock-gsap-skills]] · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
**Tout GSAP est gratuit et dans le paquet npm public** — mais sous licence propriétaire GreenSock, à relire avant de l'intégrer dans un produit concurrent de Webflow.
