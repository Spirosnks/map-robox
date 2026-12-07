---
type: skill
source: iart-ai/text-message-video-skills
url: https://github.com/iart-ai/text-message-video-skills
licence: MIT
tags: [text-message, imessage, whatsapp, chat, faceless, 9x16, remotion, batch, sfx]
---
# iArt — Conversation SMS animée (`text-message-animation`)

> Transformer un script de discussion en vidéo verticale : bulles une à une, indicateur de saisie avant chaque réponse, son à chaque message, défilement automatique. Tout dérive d'**un tableau de messages**, ce qui rend le format produisible en série.

## Quand l'utiliser
« Fake text story » pour TikTok/Reels/Shorts, conversation iMessage, WhatsApp ou SMS, révélation d'une chute message par message, production en lot depuis un CSV.

## Règles clés
- **Un message à la fois, sur un rythme** : saisie, bulle, pause de lecture. Jamais tout le fil à la frame 0.
- **L'habillage doit se lire comme la vraie application en une demi-seconde** : choisir **une** app et la respecter entièrement (ne pas mélanger bulles iMessage et coches WhatsApp).
- Modèle : `{ from: "me" | "them", text, typingMs?, delayMs?, status? }` ; seuls `from` et `text` sont requis (CSV `from,text,typingMs,delayMs,status`).
- **Timeline** : un curseur en ms parcourt le tableau : `+= delayMs ?? 500`, puis fenêtre de saisie `typingMs ?? 800` pour les messages reçus seulement, puis entrée de la bulle. Entrées, sons, défilement et durée lisent tous cette table.
- Réglages : fil nerveux `delayMs` 300-500, `typingMs` 500-900 ; suspense avant la chute `typingMs` 1500-2500.
- Seuls les messages **reçus** « tapent » ; un message envoyé apparaît directement.
- Bulle : `maxWidth: 74%`, `padding: 14px 18px`, rayon 18-22 px, corps 34 px sur 1080 de large ; la **queue** seulement sur la dernière bulle d'une série du même expéditeur.
- Accusé (« Distribué » / « Lu ») sous la dernière bulle envoyée, fondu ~300 ms après ; horodatage centré une fois par bloc ; réaction en scale-in à `enterMs + 400`.
- **Défilement** : translater tout le fil pour garder la dernière bulle dans le tiers bas de la bande utile, avec `spring({ damping: 200 })` à chaque arrivée ; mesurer les hauteurs (`measureElement` de `@remotion/layout-utils`).
- **Son** : un `<Audio>` par message dans un `<Sequence from={f(enterMs)}>` (« swoosh » à l'envoi, « ding » à la réception), repères < 300 ms ; jamais déclenché par un minuteur ou un gestionnaire d'événement.
- Durée calculée dans `calculateMetadata` depuis la timeline, jamais fixée à la main.

| Application | Envoyé | Reçu | Fond |
|---|---|---|---|
| iMessage sombre | `#0A84FF` | `#3B3B3D` | `#000` |
| iMessage clair | `#0A84FF` | `#E9E9EB` (texte `#000`) | `#fff` |
| SMS | `#37C24A` | `#E9E9EB` | `#fff` |
| WhatsApp sombre | `#005C4B` | `#202C33` | `#0B141A`, coches grises puis `#53BDEB` |

Zones 9:16 (1080×1920) : barre d'état ~120 px · en-tête contact ~150 px (épinglé, ne défile pas) · **bas ~360 px** (barre de saisie factice + UI de la plateforme) · bulles dans ~88 % de la largeur.

## Patterns / Code
```ts
let cursor = 0;
const timeline = thread.map((m) => {
  cursor += m.delayMs ?? 500;
  const typingLen = m.from === "them" ? (m.typingMs ?? 800) : 0;
  const typingStart = cursor; cursor += typingLen;
  return { ...m, typingStart, typingLen, enterMs: cursor };
});
const f = (ms: number) => Math.round((ms / 1000) * fps);
```
Lot : `bundle()` une fois, puis `renderMedia` par fil avec `inputProps` ; au-delà de quelques centaines, Remotion Lambda. Un LLM peut écrire les fils en JSON, validés par le schéma zod avant rendu.

## Pièges à éviter
- Bulle pleine largeur : la gouttière latérale est ce qui fait « téléphone ».
- Dernière bulle cachée sous la barre de saisie : vérifier un still en fin de fil.
- Vérifier **un** fil représentatif en stills (frame de saisie, milieu, fin) avant de lancer le lot.
- **Recoupements** : la marge basse de 360 px s'ajoute à la liste des valeurs divergentes du pack ([[iArt - TikTok - Format court, hook et rétention]]). Placement des sons conforme à [[SFX - Placement des bruitages sur une animation]]. Mécanique de lot identique à [[iArt - Explainer - Wrapped et vidéos personnalisées]].
- **Éthique (complément)** : une fausse conversation imitant une application réelle doit rester une fiction reconnaissable ; ne pas l'attribuer à une personne réelle.

## Liens
[[Remotion]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Rendu, Lambda et export]] · [[SFX - Placement des bruitages sur une animation]] · [[iArt - Vidéos personnalisées en lot]] · [[iArt - Boucle deliver-and-verify]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Le script est un tableau, la timeline un curseur en millisecondes : lecture 300-500 ms, saisie 500-900 ms (jusqu'à 2,5 s avant la chute), bulle à 74 % de largeur, queue sur la dernière d'une série, son et défilement accrochés à `enterMs`.
