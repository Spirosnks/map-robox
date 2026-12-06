---
type: skill
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT
tags: [remotion, motion-design, review-loop, sound-design, web-sims, index]
---
# Claude Motion — index

> Couche « goût » au-dessus des skills API de [[Remotion]] : règles chiffrées issues d'une pièce livrée, boucle d'auto-revue par planches contact, moteur de son procédural Python, et pipeline de simulations web capturées à 60 fps.

## Quand l'utiliser
- Motion graphics courts (15-25 s) pour réseaux sociaux en Remotion (React → vidéo).
- Quand on veut un **son synchro sans samples ni licences**.
- Simulations (agents, particules), objets 3D qu'on traverse → pipeline `sims/`.

## Règles clés (AGENTS.md)
1. S'accorder sur le message, le storyboard et **le moment héros unique** ; format (1:1, 16:9, 9:16), durée, couleurs, polices.
2. Écrire **tous les beats dans un `timeline.json`** avant le moindre composant.
3. Une `<Composition>` dans `src/Root.tsx`, scènes dans leur dossier ; réutiliser `Mask`, `Roll`, `Grain`, `Background`, `WobbleFilter`, `Spark` et `lib.ts` (`prog`, `band`, `sp`).
4. Palette et polices définies à un seul endroit (`C`, `F`).
5. Boucle de revue jusqu'à un passage propre.
6. Cue sheet `sfx/cues/<name>.py` sur la même timeline.
7. Rendu, mux, contrôle loudness sur le fichier final.
Conventions : animation = fonction pure de `useCurrentFrame()` ; pas de CSS animations, `Math.random()`, `Date` ; aucun temps en dur ; couleurs uniquement depuis la palette.

## Sous-notes
| Note | Contenu |
|---|---|
| [[Claude Motion - Règles de motion design]] | easing, springs, timing, typo, couleur, texture, transitions, anti-patterns |
| [[Claude Motion - Boucle de revue visuelle]] | draft → planches par beat → checklist → fix |
| [[Claude Motion - Sound design procédural]] | cue sheets, mapping visuel → son, niveaux, mastering −14 LUFS |
| [[Claude Motion - Web sims vers vidéo 60 fps]] | `render(t)` pur, capture Playwright, beats.py, leçons three.js |

## Patterns / Code
```
idée → storyboard → timeline.json ─┬─ scènes → draft → planche → regarder, corriger ↺
                                   └─ cue sheet → python3 -m sfx → forme d'onde + LUFS
                                                 → rendu + mux → MP4 final
```
| Commande | Rôle |
|---|---|
| `npm run studio` | preview live |
| `npx remotion render <Id> out/x-silent.mp4 --scale=0.5` | draft rapide |
| `npm run sheet -- --video <mp4> --timeline <json>` | planches à chaque beat |
| `python3 -m sfx sfx/cues/<name>.py` | cue sheet → WAV masterisé |
| `npm run wave -- <wav/mp4>` | forme d'onde + beats + LUFS |
Mux : `ffmpeg -y -i silent.mp4 -i sfx.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out.mp4`

**Effort conseillé (Claude Code `/effort`)** : storyboard `low`, construction `medium`, revue/retiming/polish `high`, autonome de bout en bout `xhigh`/`max`.

## Pièges à éviter
- Coder les scènes avant la timeline : impossible de re-timer proprement.
- Oublier la licence Remotion pour une entreprise au-dessus du seuil.

## Liens
[[Remotion]] · [[Three.js]] · [[FFmpeg]] · [[Rythme et sync audio]] · [[Général - Rendu déterministe image par image]] · [[whaleyxbt-claude-motion]]

## 💎 À retenir
Une timeline JSON unique pilote image, son et revue : re-timer = éditer un fichier.
