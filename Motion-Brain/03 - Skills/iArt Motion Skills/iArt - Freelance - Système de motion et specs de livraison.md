---
type: skill
source: iart-ai/freelance-motion-skills
url: https://github.com/iart-ai/freelance-motion-skills
licence: MIT
tags: [motion-system, tokens, brand, guidelines, delivery, specs, safe-area, captions, qc, broadcast, loudness]
---
# iArt — Système de motion de marque et specs de livraison (`brand-motion-guidelines`, `video-delivery-specs`)

> Les deux documents qui encadrent la production : en amont, la charte de mouvement d'une marque (principes, **tokens** de durée et d'easing, bibliothèque de patterns) ; en aval, la fiche de livraison par plateforme, la stratégie « un master, tous les ratios » et le contrôle qualité.

## Quand l'utiliser
- Motion incohérent d'un écran ou d'une équipe à l'autre ; besoin de tokens nommés pour designers et développeurs.
- Export multi-plateformes, zones sûres, stratégie de sous-titres, dossier de remise.

## Règles clés
### Charte de mouvement
- Dimensionner : un site ou une campagne → version légère (principes + tokens + courte bibliothèque) ; un produit → document complet en 7 parties ; une marque produit + marketing + broadcast → complet plus une personnalité de mouvement déclarée en tête.
- Sept parties, dans l'ordre : principes (3-5, chacun avec une règle chiffrée) · tokens · bibliothèque · règles du logo · états et feedback · accessibilité · à faire / à éviter.
- **Si un mouvement ne peut pas nommer son token, c'est un cas isolé**, et les cas isolés font l'incohérence.

| Token | Valeur | Usage |
|---|---|---|
| `duration-instant` | 100 ms | micro-feedback |
| `duration-fast` | 150 ms | survol, petit changement d'état |
| `duration-base` | 250 ms | transition d'interface par défaut |
| `duration-slow` | 400 ms | grandes surfaces, modales |
| `duration-slower` | 600 ms | moments de marque, plein écran |

| Token | cubic-bezier | Usage |
|---|---|---|
| `ease-standard` | (0.4, 0, 0.2, 1) | déplacement dans la vue |
| `ease-decelerate` | (0, 0, 0.2, 1) | entrées |
| `ease-accelerate` | (0.4, 0, 1, 1) | sorties |
| `ease-emphasized` | (0.2, 0, 0, 1) | moments expressifs |
| `ease-spring` | ressort | dépassement ludique, avec parcimonie |

- Entrées en décélération, sorties en accélération et **un cran plus courtes** ; linéaire réservé aux boucles (spinner, progression) ; cascade de liste 30-50 ms par élément.
- Bibliothèque : fondu = base + decelerate · scale + fondu 0,96 → 1 · slide up 8-16 px en slow · modale = slow + emphasized à l'ouverture, base + accelerate à la fermeture.
- Nommer par **rôle** (`duration-base`), pas par valeur (`duration-250`).
- Logo : une révélation signature, cohérente partout ; jamais déformé, tourné librement, recoloré hors palette, ni animé à chaque apparition.
- États : squelettes pour le contenu, spinner pour les attentes courtes, progression au-delà de ~1 s ; mouvement toujours doublé d'un libellé ou d'une icône.
- Accessibilité obligatoire : reduced motion (transformations remplacées par fondus ou changement instantané), **≤ 3 flashs par seconde**, focus jamais masqué.

### Livraison
| Plateforme | Ratio / pixels | Durée | Codec |
|---|---|---|---|
| IG Reels | 9:16, 1080×1920 | ≤ 90 s (jusqu'à 3 min) | MP4/MOV H.264 |
| IG Feed | 4:5 1080×1350 ou 1:1 | ≤ 60 s | MP4 H.264 |
| IG Story | 9:16 | ≤ 60 s par carte | MP4 H.264 |
| TikTok | 9:16 | 15 s à 10 min | MP4/MOV H.264 |
| YouTube | 16:9, 1920×1080 ou 3840×2160 | libre | H.264 / H.265 |
| Shorts | 9:16 | ≤ 60 s | MP4 H.264 |
| Broadcast HD | 16:9, 1920×1080 | exacte | ProRes 422 HQ, selon diffuseur |
| Affichage numérique | selon site | boucle 10-15 s, sans son | selon régie |
| Web (hero) | 16:9 ou sur mesure | boucle courte | MP4 + WebM, image poster, muet |

- Débits H.264 : 1080p social **8-12 Mbps** · 1080p haute qualité 16-20 · 4K 35-45. Audio AAC 320 kbps, 48 kHz.
- Broadcast : title-safe 90 %, action-safe 93 % ; loudness **EBU R128 (−23 LUFS)** ou **ATSC A/85 (−24 LKFS)** ; clap, mire et version sans texte souvent exigés.
- Zones 9:16 : haut ~250 px, bas ~250-400 px, colonne droite ~120 px sur TikTok ; texte essentiel dans le carré central ~1080×1080.
- **Un master 16:9 avec une « épine » title-safe 1:1 au centre**, décidée avant d'animer. 16:9 → 1:1 : recadrage ; → 4:5 : léger recadrage ; → 9:16 : **remise en page**, pas un recadrage (prévoir le temps). Déclinaison 6 s / 15 s : garder hook et payoff, **re-timer** plutôt que tronquer.
- Sous-titres : **incrustés** pour Reels/TikTok/Shorts ; fichier `.srt`/`.vtt` pour YouTube long et le broadcast ; 1-2 lignes, au-dessus de la bande d'UI, ~1-2 s minimum par ligne.
- Contrôle avant remise : dimensions, ratio, durée ; première et dernière images propres ; audio présent sans saturation ; orthographe et mentions ; logo et couleurs ; zones sûres ; sous-titres ; le fichier se lit sur une machine vierge ; nommage.
- Nommage : minuscules, sans espaces, date ISO `AAAAMMJJ`, versions à zéros (`v03`), mentions `CAPTIONED` / `TEXTLESS` / `BROADCAST`. Dossier de remise : exports finaux, versions sous-titrées + sidecars, masters sans texte, images fixes, README listant specs et **licences** (polices, musique, stock).

## Patterns / Code
```css
:root {
  --duration-fast: 150ms; --duration-base: 250ms; --duration-slow: 400ms;
  --ease-decelerate: cubic-bezier(0, 0, 0.2, 1); --ease-accelerate: cubic-bezier(0.4, 0, 1, 1);
}
.modal        { transition: transform var(--duration-slow) cubic-bezier(0.2, 0, 0, 1), opacity var(--duration-slow); }
.modal.closing{ transition-duration: var(--duration-base); transition-timing-function: var(--ease-accelerate); }
```
(Traduction en CSS, complément : la skill ne livre qu'un gabarit de document.)

## Pièges à éviter
- Charte en adjectifs (« fluide, moderne, vif ») : rien d'implémentable, chacun interprète.
- Ressort partout ; sortie aussi longue que l'entrée.
- Export basse qualité : la plateforme recompresse ; téléverser en débit élevé ou ProRes.
- Image noire parasite en début ou fin ; hero web avec piste audio (pas d'autoplay).
- **Recoupements** : les tokens reprennent les courbes Material (complément) ; ils concordent avec [[Emil - Easing, durées et springs (référentiel)]] et [[LottieFiles - Timing, easing et springs]] sur « sortie plus courte que l'entrée », mais `duration-base` 250 ms est dans le haut de la fourchette 100-250 ms que [[iArt - Web - Micro-interactions et transitions de page]] donne pour les micro-interactions : garder `fast` pour celles-ci. Zones 9:16 : encore une autre valeur (~250-400 px en bas), voir le tableau comparatif de [[iArt Motion Skills - index]]. Loudness et encodage : [[Audio - ducking, loudness et beat sync]], [[Pipeline - Export final multi-formats avec FFmpeg]].

## Liens
[[Easing]] · [[Timing et durées]] · [[Accessibilité du mouvement]] · [[Pipeline - Export final multi-formats avec FFmpeg]] · [[FFmpeg]] · [[Motion Video Director - Son, couleur et QA]] · [[iArt - Motion design - Direction, composition et couleur]] · [[iArt - Freelance - Brief, devis et révisions]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Charte : cinq durées (100 à 600 ms) et cinq courbes nommées par rôle, entrées en décélération, sorties plus courtes en accélération, tout pattern relié à un token. Livraison : master 16:9 à épine centrale 1:1, 9:16 remis en page, 8-12 Mbps en H.264 pour le social, ProRes 422 HQ et −23 LUFS pour le broadcast, sous-titres incrustés sur le vertical.
