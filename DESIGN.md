---
name: Flashcards
description: Appli de flashcards personnelle qui se joue comme un jeu, avec sa mascotte.
colors:
  ground: "#ffffff"
  ground-soft: "#f5f3fa"
  card: "#ffffff"
  card-verso: "#f4f0ff"
  ink: "#2b2838"
  ink-muted: "#7a7590"
  edge: "#e6e2ef"
  edge-verso: "#c9b8ff"
  electric-violet: "#6e4bf5"
  violet-ledge: "#4f2fd1"
  violet-text: "#5b37ea"
  violet-wash: "#efeaff"
  violet-edge: "#d4c8ff"
  found-green: "#1fa855"
  found-green-text: "#158a43"
  found-green-wash: "#e3f8ea"
  found-green-edge: "#a6e6be"
  missed-red: "#e5484d"
  missed-red-text: "#cf3036"
  missed-red-wash: "#ffe9e9"
  missed-red-edge: "#ffc2c2"
  streak-yellow: "#ffb020"
  streak-yellow-text: "#c26f00"
  streak-yellow-wash: "#fff3d6"
  night-ground: "#17141f"
  night-card: "#252134"
  night-card-verso: "#2b2443"
  night-ink: "#f4f2fa"
  night-ink-muted: "#a9a3bf"
  night-edge: "#3a3450"
  night-violet-text: "#a48cff"
typography:
  title:
    fontFamily: "Nunito, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1.15
  card-word:
    fontFamily: "Nunito, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 5vw, 2.5rem)"
    fontWeight: 900
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  button:
    fontFamily: "Nunito, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.03em"
  body:
    fontFamily: "Nunito, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.45
  label:
    fontFamily: "Nunito, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  tag: "10px"
  segment: "14px"
  button: "16px"
  field: "16px"
  tile: "18px"
  dialog: "24px"
  card: "26px"
  chip: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.electric-violet}"
    textColor: "{colors.card}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    height: "54px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    height: "54px"
  button-found:
    backgroundColor: "{colors.found-green-wash}"
    textColor: "{colors.found-green-text}"
    rounded: "{rounded.button}"
  button-missed:
    backgroundColor: "{colors.missed-red-wash}"
    textColor: "{colors.missed-red-text}"
    rounded: "{rounded.button}"
  segment-on:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet-text}"
    rounded: "{rounded.segment}"
    height: "42px"
  chip-on:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet-text}"
    rounded: "{rounded.chip}"
    height: "36px"
  flashcard:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.card-word}"
    rounded: "{rounded.card}"
  field:
    backgroundColor: "{colors.ground-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "52px"
---

# Design System: Flashcards

## Overview

**Creative North Star: "La révision qui se joue"**

Flashcards doit se reconnaître au premier coup d'œil. Réviser ressemble à une partie : des boutons épais qu'on enfonce comme des touches, une typo ronde et grasse, des couleurs franches, et une mascotte, une petite flashcard avec des yeux, qui réagit à ce que tu fais. C'est le genre des applis d'apprentissage ludiques, que l'utilisateur a demandé. L'identité reste propre : violet électrique, pas de hibou, pas de vert de marque.

La mascotte est l'emblème : elle est sur l'icône de l'appli, dans l'en-tête, sur l'écran de fin, et elle s'inquiète quand tu veux tout effacer. Le reste de l'écran reste un outil qu'on utilise au pouce : la carte au centre, trois boutons en bas.

**Key Characteristics:**
- Tout ce qu'on touche a une tranche (3 à 6 px) et s'enfonce quand on appuie.
- Violet électrique pour agir ; vert et rouge en lavis pour trouvé / pas trouvé ; jaune pour la série et les notes.
- Nunito de 700 à 900 ; majuscules espacées sur les boutons et les segments.
- Une couleur par catégorie sur la pastille de la carte.
- La mascotte change d'expression : contente, ravie, bof, inquiète, paniquée.

## Colors

Une palette engagée : un violet porte toute l'identité, et trois couleurs d'état ont chacune leur rôle.

### Primary
- **Violet électrique** (#6e4bf5, tranche #4f2fd1) : bouton principal, barre de progression, segment et pastille actifs (en lavis #efeaff, texte #5b37ea), étiquette EN du verso.

### Secondary
- **Jaune série** (#ffb020, texte #c26f00, lavis #fff3d6) : flamme des bonnes réponses d'affilée, notes de grammaire, tuile Score.

### State
- **Vert trouvé** (#1fa855, texte #158a43, lavis #e3f8ea, tranche #a6e6be) et **rouge pas trouvé** (#e5484d, texte #cf3036, lavis #ffe9e9, tranche #ffc2c2).

### Categories
Six couleurs (violet, orange #e8590c, cyan #0b8fb3, rose #d6336c, vert pomme #4f8a10, ocre #b7791f), toujours en texte foncé sur lavis clair, attribuées dans l'ordre des catégories du paquet.

### Neutral
- **Fond** blanc (#ffffff), **fond doux** (#f5f3fa) pour les champs, **tranche** (#e6e2ef), **encre** (#2b2838), **encre douce** (#7a7590). En sombre : fond #17141f, carte #252134, tranche #3a3450.

### Named Rules
**The Violet Acts Rule.** Le violet plein ne sert qu'à l'action principale et à la progression. Un état sélectionné utilise le lavis violet, jamais le plein.
**The Verdict Colors Rule.** Le vert et le rouge ne veulent dire que trouvé / pas trouvé (et l'action d'effacer pour le rouge).

## Typography

**Police :** Nunito, auto-hébergée (700, 800, 900, sous-ensemble latin, licence OFL dans `assets/fonts/`). Ronde, grasse, chaleureuse, et lisible même petite.

### Hierarchy
- **Title** (900, 1.5rem) : titre du paquet ; 1.1875rem sur téléphone.
- **Card word** (900, clamp(1.75rem, 5vw, 2.5rem), 1.18) : le mot de la carte, 22ch au plus.
- **Result title** (900, 1.875rem, violet) : titre de l'écran de fin.
- **Button** (800, 0.9375rem, majuscules, +0.03em) : boutons et segments.
- **Body** (700, 0.9375rem, 1.45) : textes d'aide.
- **Label** (900, 0.75rem, majuscules, +0.04em) : pastilles de catégorie, FR / EN, en-têtes de tuiles.

**The Chunky Type Rule.** Rien en dessous de 700. La légèreté vient des formes rondes, pas de la graisse.

## Layout

Colonne centrée de 640 px au plus. Sur téléphone (≤ 560 px), rien ne défile pendant la révision : en-tête, segments, pastilles (qui défilent à l'horizontale avec un fondu en bord), progression, la carte sur tout l'espace restant, puis ✗ / RETOURNER / ✓ en grille (64 px, 1fr, 64 px). Rythme d'espacement : 4, 8, 12, 18, 24 px.

## Elevation & Depth

Pas d'ombre floue : la profondeur, c'est une tranche pleine sous chaque élément, comme un objet épais.

**Shadow Vocabulary**
- **Tranche bouton** (`0 4px 0 <couleur de bordure>`) : boutons ; elle disparaît quand on appuie (`translateY(4px)`).
- **Tranche segment** (`0 3px 0`) : segments, bouton Mes flashcards.
- **Tranche carte** (`0 6px 0`) : la carte ; elle prend la couleur verte ou rouge pendant le glissement.
- **Tranche fenêtre** (`0 8px 0`) : dialogues sur ordinateur.

**The Press Rule.** Tout ce qui a une tranche peut s'enfoncer, et seul ce qui s'enfonce a une tranche.

## Shapes

Formes rondes et épaisses : bordures de 2 px partout ; carte 26 px, fenêtre 24 px, tuile 18 px, bouton et champ 16 px, segment 14 px, étiquette 10 px, pastilles en pilule. La barre de progression fait 16 à 18 px de haut, avec un reflet clair dans le remplissage.

## Components

**Boutons.** Bordure de 2 px, tranche de 4 px, texte en majuscules. Principal violet ; secondaire blanc ; Trouvé / Pas trouvé en lavis vert / rouge avec leur propre tranche ; Effacer en rouge plein. À l'appui, le bouton descend de 4 px et sa tranche disparaît. Au focus, un anneau violet de 3 px.

**Segments.** Libre / Apprentissage / Maîtrise, et onglets : trois boutons séparés, avec une tranche de 3 px ; l'actif passe en lavis violet.

**Pastilles.** Catégorie et options, bordure de 2 px ; une option active passe en lavis violet, avec une coche SVG.

**Carte (signature).** Bordure et tranche de 2 et 6 px. Pastille de catégorie colorée en haut à gauche, FR / EN à droite (EN en violet plein au verso), mot en Nunito 900, note en lavis jaune. Le retournement a un léger rebond. Pendant le glissement, la carte se teinte et un tampon « TROUVÉ » ou « PAS TROUVÉ » apparaît, légèrement penché.

**Flamme.** À droite de la barre de progression, en modes apprentissage et maîtrise, dès deux bonnes réponses d'affilée. Elle grossit à chaque bonne réponse.

**Retour de réponse tapée.** Bandeau en lavis vert ou rouge, avec une icône ronde (coche ou croix) et le texte en 900.

**Écran de fin.** Mascotte (ravie à 100 %, contente à partir de 50 %, bof en dessous), titre violet, trois tuiles Score / Trouvées / À revoir (bandeau de couleur et chiffre en 900). Liste maîtrisée : mascotte ravie, bras en l'air, et confettis.

**Mascotte.** SVG dessiné : une flashcard blanche cernée d’encre, à la mexicaine : sombrero de paille à bande rouge et zigzag vert, grosse moustache, serape rayé en bas de la carte, et maracas quand elle est ravie. Carte violette derrière, joues roses, bras et jambes. Elle est générée par `mascot(humeur)` dans `index.html` et apparaît sur les icônes de l'appli, dans le logo de l'en-tête, sur l'écran de fin et dans la remise à zéro. En sombre, ses membres passent en clair.

**Champs.** Fond doux, bordure de 2 px, rayon de 16 px ; au focus, bordure violette et fond blanc.

## Motion

Le mouvement montre la cause et l'effet, jamais pour décorer.
- **Verdict** : au glisser, aux boutons, au clavier ou après une réponse tapée, la carte prend le tampon TROUVÉ / PAS TROUVÉ et sa teinte, penche 110 ms de son côté, puis part. La suivante monte de la pile.
- **Annuler** : la carte revient du côté où elle était partie.
- **Retours** : la réponse fausse secoue le champ ; les compteurs ✓ / ✗ et la flamme rebondissent quand ils changent ; Mélanger bat la carte.
- **Fin** : les tuiles arrivent l'une après l'autre et leurs chiffres montent.
- **Fenêtres** : elles sortent plus vite qu'elles n'entrent (la feuille redescend sur téléphone).
- **Moins d'animations** : rien ne bouge, mais les tampons, teintes et fondus restent. Toute animation de la carte s'interrompt dès qu'on la reprend au doigt.

## Do's and Don'ts

### Do:
- **Do** donner une tranche à tout ce qu'on peut presser, et la faire disparaître à l'appui.
- **Do** utiliser la mascotte aux moments qui comptent (fin, victoire, remise à zéro) et comme emblème.
- **Do** garder Nunito à 700 et plus, et les boutons en majuscules espacées.
- **Do** réserver le vert et le rouge à trouvé / pas trouvé.
- **Do** garder tous les gestes au pouce : cibles de 44 px au moins.

### Don't:
- **Don't** copier une autre appli : ni son personnage, ni sa couleur de marque, ni sa police.
- **Don't** utiliser d'ombres floues pour la profondeur : seulement des tranches pleines.
- **Don't** dessiner des icônes avec des emoji ou des caractères Unicode : SVG en trait de 2,6 px.
- **Don't** remettre un sélecteur de thèmes : clair et sombre seulement.
- **Don't** mettre de sur-titre au-dessus d'un titre.
