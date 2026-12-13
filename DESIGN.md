---
name: Flashcards
description: Appli de flashcards personnelle, le standard du genre fini avec calme.
colors:
  ground: "#f2f2f6"
  ground-raised: "#e6e6eb"
  card: "#ffffff"
  card-verso: "#f4f7ff"
  ink: "#1c1c1f"
  ink-muted: "#6b6b73"
  hairline: "#dcdce2"
  stylo-blue: "#2b6be6"
  stylo-blue-text: "#2259c8"
  stylo-blue-wash: "#e7efff"
  found-green: "#1d8a4b"
  found-green-wash: "#e3f4ea"
  missed-red: "#d6343a"
  missed-red-wash: "#fde8e8"
  night-ground: "#111113"
  night-ground-raised: "#232327"
  night-card: "#1d1d21"
  night-card-verso: "#1b2235"
  night-ink: "#f2f2f5"
  night-ink-muted: "#9d9da7"
  night-hairline: "#34343a"
  night-blue-text: "#86abff"
  night-segment-on: "#3b3b42"
typography:
  title:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  card-word:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.625rem, 4.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
  key:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  chip: "999px"
  segment: "9px"
  field: "12px"
  button: "14px"
  dialog: "18px"
  card: "20px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.stylo-blue}"
    textColor: "{colors.card}"
    rounded: "{rounded.button}"
    height: "50px"
    padding: "0 18px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "50px"
  button-missed:
    backgroundColor: "{colors.missed-red-wash}"
    textColor: "{colors.missed-red}"
    rounded: "{rounded.button}"
  button-found:
    backgroundColor: "{colors.found-green-wash}"
    textColor: "{colors.found-green}"
    rounded: "{rounded.button}"
  chip-on:
    backgroundColor: "{colors.stylo-blue-wash}"
    textColor: "{colors.stylo-blue-text}"
    rounded: "{rounded.chip}"
    height: "34px"
  segmented:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.field}"
    height: "38px"
  flashcard:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.card-word}"
    rounded: "{rounded.card}"
  field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "46px"
---

# Design System: Flashcards

## Overview

**Creative North Star: "L'outil qu'on connaît déjà"**

Flashcards ressemble à ce qu'une appli de flashcards doit être : une carte, un geste, trois boutons. Le choix est assumé (« L'habituel », celui de l'utilisateur) : la main sait où tout se trouve avant même que l'œil ne remarque le style. L'ambition se joue dans la finition, au niveau de Things 3 : espacements justes, mouvements courts, chaque état soigné.

Rien ne doit faire scolaire ou austère, ni « appli tech » froide, ni chargé : ce sont les trois refus confirmés par l'utilisateur. La chaleur vient de la précision et du mouvement, jamais du décor.

**Key Characteristics:**
- Police du téléphone (SF sur iPhone), une seule famille, aucune police téléchargée.
- Un seul bleu pour agir ; le vert et le rouge réservés à trouvé / pas trouvé.
- Cartes blanches à coins de 20 px, ombre courte et douce ; le paquet dépasse sous la carte.
- Contrôles natifs : contrôle segmenté, pastilles, feuilles qui montent du bas.
- Clair et sombre, qui suivent le téléphone ; un bouton permet de forcer l'un ou l'autre.

## Colors

Une palette « Restrained » : neutres gris système, un bleu stylo, et deux couleurs d'état qui ont un vrai rôle.

### Primary
- **Bleu stylo** (#2b6be6) : bouton principal (Retourner, Enregistrer, Valider), barre de progression, anneau de focus. Texte bleu sur fond clair : #2259c8 ; sur fond sombre : #86abff.
- **Lavis bleu** (#e7efff, sombre #1c2a4a) : pastille active, bouton Mes flashcards, étiquette EN du verso.

### Neutral
- **Fond gris système** (#f2f2f6, sombre #111113) : fond de toutes les pages.
- **Gris relevé** (#e6e6eb, sombre #232327) : piste du contrôle segmenté et de la barre de progression.
- **Carte** (#ffffff, sombre #1d1d21) : recto, résultats, feuilles.
- **Verso** (#f4f7ff, sombre #1b2235) : le verso est teinté de bleu pour qu'on sache toujours de quel côté on est.
- **Encre** (#1c1c1f / #f2f2f5) et **encre douce** (#6b6b73 / #9d9da7) pour le secondaire.

### State
- **Vert trouvé** (#1d8a4b, sombre #35c072) et **rouge pas trouvé** (#d6343a, sombre #ff5f63), avec leurs lavis (#e3f4ea, #fde8e8).

### Named Rules
**The One Blue Rule.** Le bleu ne sert qu'à agir ou à montrer la sélection. Jamais en décor.
**The Verdict Colors Rule.** Le vert et le rouge ne veulent dire que trouvé / pas trouvé (et l'action destructive pour le rouge). Aucun autre usage.

## Typography

**Police :** la police système (`system-ui`, SF Pro sur iPhone, Roboto sur Android). C'est elle qui donne l'impression d'une appli native, et elle ne pèse rien hors ligne. La police à chasse fixe ne sert qu'aux touches du clavier dans l'aide.

### Hierarchy
- **Title** (700, 1.375rem, 1.2, -0.01em) : titre du paquet ; 1.0625rem sur téléphone, sur deux lignes au plus.
- **Card word** (600, clamp(1.625rem, 4.6vw, 2.25rem), 1.22, -0.015em) : le mot de la carte, 24ch au plus, équilibré.
- **Result title** (700, 1.5rem) : titre de l'écran de fin.
- **Body** (400, 0.9375rem, 1.45) : aide, textes des feuilles.
- **Label** (500, 0.8125rem) : compteur, catégories, pastilles, segments (600) ; chiffres tabulaires.

**The One Family Rule.** Une seule famille partout. Pas de serif d'affichage, pas de police « de caractère ».

## Layout

Colonne centrée de 640 px au plus (`--w`). Sur téléphone (≤ 560 px), la page ne défile pas pendant la révision : en-tête, modes, pastilles, progression, puis la carte qui prend toute la place restante, et enfin les boutons dans la zone du pouce. Les pastilles défilent horizontalement, avec un fondu en bord. Rythme d'espacement : 4, 8, 14, 20, 28 px, avec plus d'espace au-dessus d'un groupe qu'en dessous.

## Elevation & Depth

Des surfaces qui se lèvent un peu du fond, avec des ombres douces et courtes. Rien de dramatique.

**Shadow Vocabulary**
- **Repos** (`0 1px 2px rgba(22,22,34,.06), 0 10px 28px -10px rgba(22,22,34,.18)`) : cartes, écran de fin.
- **Feuille** (`0 2px 4px rgba(22,22,34,.06), 0 22px 44px -14px rgba(22,22,34,.28)`) : dialogues.
- En sombre : un liseré clair de 1 px en haut et une ombre noire plus profonde.

**The Deck Rule.** Sous la carte, deux cartes du paquet dépassent (7 px puis 14 px, plus étroites et plus proches du fond). Elles disparaissent quand il ne reste qu'une ou deux cartes.

## Shapes

Coins arrondis à chaque niveau : carte 20 px (22 px sur téléphone), dialogue 18 px, bouton 14 px (16 px pour la rangée du pouce), champ 12 px, segment 9 px. Les pastilles sont en pilule. Pas de bordures dessinées, juste des filets intérieurs de 1 px (`box-shadow inset`).

## Components

**Boutons.** Rectangles arrondis, texte en 600 de 0.9375rem. Principal en bleu plein ; secondaire blanc avec un filet ; « Pas trouvé » et « Trouvé » sur lavis rouge ou vert ; discrets (Annuler, Mélanger) sans fond. Au survol (souris seulement), le filet se renforce ; à l'appui, échelle 0.97 ; désactivé, opacité 0.38 ; au focus, un anneau bleu de 2 px.

**Contrôle segmenté.** Modes Libre / Apprentissage / Maîtrise, et onglets de Mes flashcards. Piste grise, segment actif blanc (sombre #3b3b42) avec une petite ombre.

**Pastilles.** Catégorie (liste déroulante), Réponse au clavier, Validation stricte. Une pastille active passe en lavis bleu, avec une coche dessinée en SVG.

**Carte (signature).** Catégorie en haut à gauche, étiquette FR / EN en haut à droite, mot au centre, note en lavis bleu sous le mot. Elle se retourne en 3D (0.5 s). Sous le doigt, elle suit 1:1 et se teinte en vert ou en rouge, avec une étiquette « Trouvé » ou « Pas trouvé ». Au lâcher, elle part si on a dépassé la distance OU si le geste était assez rapide, à la vitesse du doigt ; sinon elle revient vite avec un léger rebond. La carte suivante monte de la pile.

**Champs.** Fond gris, sans bordure ; au focus, ils passent en blanc avec un filet bleu et un halo léger. Réponse tapée : filet vert ou rouge après validation.

**Feuilles.** Sur téléphone, les dialogues montent du bas avec la courbe iOS (`cubic-bezier(.32,.72,0,1)`, 0.5 s) et ont une poignée en haut. Sur ordinateur, ils s'affichent centrés.

**Liste de l'éditeur.** Liste groupée façon iOS : recto en encre, verso en encre douce juste dessous, un filet entre les cartes.

## Do's and Don'ts

### Do:
- **Do** garder une seule famille de police, celle du système.
- **Do** réserver le bleu #2b6be6 aux actions et à la sélection.
- **Do** utiliser le vert et le rouge uniquement pour trouvé / pas trouvé (le rouge aussi pour effacer).
- **Do** garder tous les gestes au pouce : cibles de 44 px au moins, et la rangée ✗ / Retourner / ✓ en bas.
- **Do** limiter les transitions à 150–300 ms ; seul le retournement de carte va jusqu'à 0.5 s.

### Don't:
- **Don't** remettre un sélecteur de thèmes ou d'autres palettes : l'identité se décline seulement en clair et en sombre.
- **Don't** ajouter de décor dans la carte (pointillés, textures, dégradés).
- **Don't** utiliser de serif d'affichage ni de police « de personnalité ».
- **Don't** dessiner des icônes avec des caractères Unicode ou des emoji : SVG en trait de 2 px.
- **Don't** mettre de sur-titre au-dessus d'un titre.
