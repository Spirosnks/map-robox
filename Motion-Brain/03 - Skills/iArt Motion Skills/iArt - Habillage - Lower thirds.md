---
type: skill
source: iart-ai/lower-thirds-skills + iart-ai/tiktok-video-skills
url: https://github.com/iart-ai/lower-thirds-skills
licence: MIT
tags: [lower-third, synthe, habillage, alpha, prores-4444, webm, obs, stream, remotion, canvas]
---
# iArt — Lower thirds (`lower-thirds` ×2)

> Deux skills du même nom : celle du pack TikTok (règles de design et de timing, CSS/Remotion) et le dépôt dédié `lower-thirds-skills` (gabarit canvas + script de rendu qui livre une **vidéo transparente** par carte, pour OBS, le web ou un logiciel de montage).

## Quand l'utiliser
Synthé nom + fonction d'un intervenant, d'un invité de podcast ou d'un streamer ; bandeau à poser dans Premiere, Resolve, Final Cut ou OBS.

## Règles clés
### Design et timing (pack TikTok)
- Deux lignes : nom, puis rôle à **45-60 %** de la taille du nom (contraste de taille ≥ 1,6×) ; barre de fond à 70-85 % d'opacité.
- Jamais de coupe franche : cascade barre → nom → rôle décalée de **3-6 frames**.
- Entrée 12-18 frames · maintien **90-150 frames** (3-5 s, le temps de lire deux fois) · sortie 8-12 frames (≈ ⅔ de l'entrée).
- Entrée `cubic-bezier(.22,1,.36,1)`, glissement de 24-40 px ; révélation par masque `clip-path: inset(0 100% 0 0)` → `inset(0)` en 0,5 s.
- Ancré à gauche, title-safe 5 % ; ligne de base à 80-85 % en 16:9 ; en 9:16 remonter la bande (0,80 → 0,70) et éviter les 18 % du bas.
- Plusieurs intervenants : liste en props, `startFrame = i * 150`.

### Dépôt `lower-thirds-skills` (canvas + rendu)
- Brief : les **mots exacts**, la liste `CARDS` (un fichier par carte) et la **destination**, qui fixe le format :

| Destination | Format |
|---|---|
| OBS, stream | WebM VP9 alpha |
| Web | WebM + HEVC alpha pour Safari (encodable seulement sur macOS, `hevc_videotoolbox`) |
| Premiere, Resolve, Final Cut | ProRes 4444 `.mov` (Premiere ne lit pas l'alpha WebM) |
| Monteur sans alpha | MP4 sur fond vert `--ground '#00ff00'` |
| Non précisé | WebM + `.mov` |

- Défauts : 1920×1080, 30 fps, ~8 s (moins de 1 s d'entrée, 5-6 s de maintien **immobile**, 0,5 s de sortie), en bas à gauche.
- Le bandeau porte **son propre fond** (lisible sur n'importe quelle image) ; marge `SAFE` 6 % (title-safe ≥ 5 %) ; nom 50-80 px à 1080p, rôle environ moitié.
- Première et dernière frames **vides** (`LEAD` / `TAIL`) pour que le monteur puisse couper.
- `fit()` réduit les noms longs ; polices déclarées dans `FONTS`.
- Contrôles : `--check`, `--stills 3s`, `--sheet 0.1 --in/--out` (planche des phases d'entrée et de sortie) ; rendu `--card 1`, `--scale 2`.
- OBS : *Media Source* (pas de boucle, redémarrer à l'activation, raccourci Afficher/Masquer) ou *Browser Source* `page.html?obs&card=0` (`&loop`).

## Patterns / Code
```css
.lt { clip-path: inset(0 100% 0 0); animation: reveal .5s cubic-bezier(.22,1,.36,1) forwards; }
@keyframes reveal { to { clip-path: inset(0); } }
```
Export alpha Remotion : `npx remotion render … --codec=prores --prores-profile=4444` (avec `--image-format=png --pixel-format=yuva444p10le`, complément, voir [[Remotion - Overlay transparent pour monteur]]).

## Pièges à éviter
- Polices à chiffres elzéviriens (Playfair Display, etc.) : les chiffres d'une date ou d'un score dansent sur la ligne de base.
- Halo clair autour du bandeau dans Resolve : passer le mode alpha du clip en **Straight**.
- Animer pendant le maintien : l'œil quitte l'orateur.
- **Contradictions internes** : maintien 3-5 s (TikTok) contre 5-6 s (dépôt dédié) ; title-safe 5 % contre `SAFE` 6 % ; marge basse 9:16 de 18 % ici contre 280-340 px dans les autres skills du pack. Prendre le maintien long pour un nom + fonction lu une seule fois à l'antenne, le court pour du contenu social.
- **Recoupement** : le format de livraison concorde avec [[Remotion - Overlay transparent pour monteur]] ; l'approche « page HTML dessinée frame par frame + Playwright + ffmpeg » est celle de [[Moteur HTML seek(t) (Playwright + FFmpeg)]].

## Liens
[[Remotion - Overlay transparent pour monteur]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Composition et hiérarchie]] · [[Chorégraphie et stagger]] · [[Timing et durées]] · [[FFmpeg]] · [[iArt - Face caméra - B-roll et talking head]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Nom + rôle à moitié de taille, cascade barre → nom → rôle de 3-6 frames, entrée courte, maintien immobile, sortie aux ⅔ de l'entrée, frames vides aux deux bouts. Le format se choisit par la destination : WebM VP9 pour OBS, ProRes 4444 pour le montage, fond vert en dernier recours.
