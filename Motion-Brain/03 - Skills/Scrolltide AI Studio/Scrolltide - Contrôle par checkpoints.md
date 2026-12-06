---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/checks.md
licence: MIT
tags: [web, qa, playwright, screenshots, scroll, accessibilite, performance]
---
# Scrolltide - Contrôle par checkpoints

> Une page scroll peut être parfaite en haut et cassée trois écrans plus bas : on la vérifie **là où elle change**. `scripts/scrollshot.mjs` (Node + Playwright) photographie la page à des pourcentages de scroll sur desktop et mobile, signale les blocages, et repère un **stage figé** (deux checkpoints identiques à l'octet près).

## Quand l'utiliser
Après la reconstruction de la base, après chaque série de modifications, et avant toute livraison ; aussi sur une page existante qu'on veut « améliorer ».

## Règles clés
**Commande**
```bash
node <skill>/scripts/scrollshot.mjs http://localhost:5173 shots      # serveur de dev
node <skill>/scripts/scrollshot.mjs dist shots --reduced              # build servi automatiquement + passe reduced-motion
node <skill>/scripts/scrollshot.mjs index.html shots --stops 0,10,20,30,40,50,60,70,80,90,100
```
Options : `--stops` (défaut `0,25,50,75,100`), `--wait 900` ms par checkpoint, `--settle 1500` ms après chargement, `--only desktop|mobile`, `--reduced`. Viewports : desktop **1440×900**, mobile **390×844** (touch). Sorties : `desktop-first-paint.png`, `desktop-000…100.png`, `mobile-…`, `reduced-…`, `report.json`. **Code de sortie 1** si bloquant.
Le script **descend par demi-écrans, deux frames rAF par pas** (max 60 pas), pour que films, tracés et compteurs voient les positions intermédiaires comme une vraie visite.

**1. Bloquants (tout corriger)** : erreurs JS/console, requêtes échouées, HTTP en erreur, images cassées ; vidéo jamais jouable ; **scroll horizontal** (le script liste jusqu'à 6 coupables) ; `<h1>` en police système faute de web font ; flash blanc au premier paint d'une page sombre ; `npm run build`/`lint` pas propres ; placeholder (« Lorem », « Your headline », « Feature 1 ») ou marque inventée du build restante ; URL de téléchargement de la bibliothèque dans le code (le rapport liste les médias d'autres hôtes).

**2. Le scroll, checkpoint par checkpoint** (desktop puis mobile)
- Quelque chose a-t-il changé depuis le checkpoint précédent ? Identique dans un stage = stage coincé (pas d'épinglage, boucle arrêtée, frames non chargées).
- Le sujet est-il dans le cadre (surtout sur mobile) ?
- Chaque ligne est-elle lisible, rien n'est coupé ?
- **Les tenues tiennent-elles ?** Au moins un checkpoint doit capturer chaque carte/copie entièrement ; sinon ajouter des stops dans la fenêtre (`--stops 30,33,36`).
- Passage propre en fin de stage : pas de bande vide, pas de couture, pas de saut de couleur (apron).
- Reduced motion : tout ce qui doit être visible l'est.

**3. House style : corriger les 3 pires écarts**, dans l'ordre de fréquence : plus d'un accent / glows colorés ; display trop petit ou trop lâche (tracking à 0) ; fond `#000`/`#fff` pur ; deux choses qui bougent pour l'attention dans le même viewport ; easing par défaut (`ease`, `linear`) sur les entrées ; copie vague là où un nombre ou un nom suffirait.

**4. Re-shooter** une fois ; si un bloquant persiste après ce tour, le dire précisément plutôt que tourner en rond.

## Patterns / Code
Rapport : chaque shot porte `scrollY`, `reached` (|écart| ≤ max(4 px, 1 %)) et `sameAsPrevious` (hash SHA-1 du PNG) ; une note « identical to the previous checkpoint at … : a stage that should move may be stuck ». Détection police : famille calculée du `<h1>` comparée aux `document.fonts` chargées.

À rapporter : checkpoints regardés, la capture desktop et mobile qui montrent le mieux le moment de scroll, ce que le script a signalé et ce qui a été changé, ce qui n'a pas pu être vérifié et pourquoi.

## Pièges à éviter
- Ne jamais affirmer une vérification visuelle non faite ; sans navigateur, le dire et vérifier le code contre les listes.
- Un `scrollTo` direct vers 50 % sauterait les positions intermédiaires : les sections qui accumulent un état (frames en chargement progressif) auraient l'air cassées.
- Le hash identique est un *indice*, pas une preuve : une tenue voulue (film arrêté sur une carte) peut aussi donner deux captures quasi identiques — vérifier les fenêtres.
- (complément) Même logique que la planche de stills des explainers Barty-Bart (`--stills`) : contrôler aux temps/positions clés avant de déclarer fini → [[Moteur HTML seek(t) (Playwright + FFmpeg)]].

## Liens
[[Scrolltide - Workflow de la skill]] · [[Scrolltide - House style mesuré]] · [[Scrolltide - Moteur de scroll]] · [[Scrolltide AI Studio - Index]]

## 💎 À retenir
**Captures à 0/25/50/75/100 % (plus si film long) en 1440×900 et 390×844, scroll progressif, hash pour détecter un stage figé, passe reduced-motion** ; corriger tous les bloquants + les 3 pires écarts de style, re-shooter une fois.
