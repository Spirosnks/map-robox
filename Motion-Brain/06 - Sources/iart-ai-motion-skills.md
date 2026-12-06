---
type: source
source: iart-ai/motion-skills
url: https://github.com/iart-ai/motion-skills
licence: MIT
tags: [source, catalogue, gsap, verify-loop, iart]
---
# iart-ai / motion-skills

> Dépôt « vitrine » d'iArt (agent d'animation commercial) : README catalogue de **19 packs / 56 skills** hébergés dans des dépôts séparés, un showcase GSAP de 9 s, et 3 petits scripts de vérification (seek-shot, contact-sheet, probe-mp4).

## Fiche
- **URL** : https://github.com/iart-ai/motion-skills (commit vu : 2026-11-17)
- **Licence** : MIT (© 2026 iart.ai)
- **Contenu réel de CE dépôt** : `README.md` (catalogue + promo), `showcase.html` (reel GSAP), `tools/showcase-to-gif.mjs`, `tools/verify/{seek-shot,contact-sheet,probe-mp4}.sh`.
- ⚠️ **Les 56 skills ne sont pas dans ce dépôt** : chaque pack est un repo à part (`iart-ai/tiktok-video-skills`, `iart-ai/kinetic-typography-skills`, `iart-ai/manim-skills`…). Non clonés ici.

## Qualité : 2.5/5
- ✅ Les scripts de vérification sont petits, propres, réutilisables (contrat « le fichier ne ment pas »).
- ✅ Le showcase est un bon exemple de timeline GSAP dense (splits de caractères, `stagger.from`, transitions par bandes/stores, flash, shake).
- ⚠️ Majoritairement marketing (tarifs, MCP payant, affirmations de coût « 1/5 » invérifiables).
- ⚠️ Le savoir-faire annoncé (56 skills) n'est pas lisible ici → à cloner séparément.

## À quoi ça sert pour nous
- Carte des packs à explorer plus tard (voir [[iArt Motion Skills - index]]).
- Pattern `?t=N` pour figer une page GSAP et la capturer → [[Général - Boucle de revue par planches contact]].
- Décorticage du showcase → [[iArt - Anatomie du showcase GSAP]].

## 💎 À retenir
Utile surtout comme **index** et pour ses scripts de vérification. Lacune : cloner `kinetic-typography-skills`, `motion-design-skills`, `explainer-video-skills` et `lower-thirds-skills` pour en extraire la vraie matière.
