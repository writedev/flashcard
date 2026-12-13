# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Un seul utilisateur principal : le propriétaire du site, qui révise ses propres cours. Il révise surtout sur son téléphone, par courtes séances, souvent hors ligne.

## Product Purpose

Une appli de flashcards personnelle pour apprendre et retenir le contenu de ses cours : vocabulaire de langues (anglais, italien…), mais aussi n'importe quelle matière (histoire, sciences, définitions). Réussir, c'est connaître sa liste sur le bout des doigts, et pouvoir le vérifier.

## Positioning

*(Déduit du dépôt, à confirmer.)* Un outil sur mesure plutôt qu'une appli grand public : un seul fichier statique, aucun compte, et des paquets créés en quelques secondes, en collant des lignes `recto = verso` ou le JSON produit par une IA à partir d'un prompt fourni par le site. La correction des réponses tapées tolère les fautes de frappe, et le mode maîtrise applique une répétition espacée sauvegardée.

## Operating Context

- Révision sur téléphone, appli installée sur l'écran d'accueil (PWA), parfois sur ordinateur au clavier.
- Les paquets viennent des cours : listes de vocabulaire, notes de cours transformées par ChatGPT, Claude ou Gemini avec le prompt intégré, puis collées dans l'import.
- Hébergé sur GitHub Pages et déployé automatiquement à chaque push sur `main`.

## Capabilities and Constraints

- **Modes** : révision libre (précédente / suivante), mode apprentissage (trouvé / pas trouvé, avec un score à la fin), mode maîtrise (répétition espacée sauvegardée, jauge du % de cartes maîtrisées, page de victoire, remise à zéro avec double confirmation).
- **Réponses** : glisser la carte, boutons, raccourcis clavier, réponse tapée avec tolérance aux fautes (optionnelle), Annuler.
- **Paquets** : éditeur de cartes, import texte ou JSON, catégories avec filtre, notes au verso, thèmes de couleur clair / sombre.
- **Contraintes permanentes** :
  - doit marcher **hors ligne** (service worker, polices et scripts en local) ;
  - **sans compte et gratuit** : toutes les données restent sur l'appareil (localStorage) ;
  - **interface en français** ;
  - pensé **d'abord pour le mobile** et le pouce.
- **Technique** : site statique sans compilation (`index.html`, `css/style.css`, modules JS natifs dans `js/`), PWA. Le cache est versionné automatiquement par le workflow GitHub Actions.
- **Ouvert / connu** : les étiquettes « FR » et « EN » des cartes et le texte « Français au recto · anglais au verso » sont écrits en dur. Ils ne conviennent pas aux autres langues ni aux autres matières, alors que le site doit les couvrir. La catégorie choisie n'est pas retenue au rechargement.

## Brand Commitments

Nom du site : « El Perfecto Flashcardo », affiché en titre fixe ; le nom du paquet en cours apparaît en sous-titre. Le nom court de l'appli installée est « Flashcardo ». Le site tutoie l'utilisateur (« Clique pour retourner », « Tu es sûr de vouloir tout perdre ? »).

## Evidence on Hand

- Paquet d'exemple intégré : « Whistleblowers : Friends or Foes ? » (vocabulaire anglais, catégories Hacking, Connecteurs, Adjectifs…).
- Aucun témoignage, chiffre d'usage ou utilisateur externe : ne rien inventer de ce genre.

## Product Principles

1. **Réviser tout de suite** : ouvrir l'appli suffit pour réviser, sans connexion, sans compte, sans réglage.
2. **Créer un paquet en un geste** : coller une liste ou la réponse d'une IA doit suffire.
3. **Le téléphone d'abord** : chaque interaction doit marcher au pouce, sur un petit écran.
4. **Savoir vraiment** : les modes aident à vérifier qu'on connaît la liste, pas seulement à la faire défiler.
5. **Les données restent à l'utilisateur** : rien ne sort de l'appareil, et rien ne s'efface sans confirmation.
