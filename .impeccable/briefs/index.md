# Surface brief : index.html (appli de révision)

- Portée : tout le site (révision, résultats, Mes flashcards, remise à zéro). Refonte : nouvelle identité.
- Mode : Operate. Public : le propriétaire, au téléphone, au pouce, en clair comme en sombre.
- Réponses : identité unique + clair/sombre (le sélecteur de 11 thèmes disparaît) ; usage jour et soir à parts égales,
  le site suit le système ; à éviter : scolaire/austère, « appli tech » froide, chargé.
- Direction choisie : « L'habituel » (canon des applis de flashcards), barre de finition : Things 3.
- Contraintes : hors ligne, aucun compte, français, tutoiement, mobile d'abord, fichier statique unique.

## Direction contract

THESIS : Une appli de flashcards que la main connaît déjà (le canon Quizlet/Anki), finie avec le calme
et la précision de Things 3. Elle refuse le décor : pas de serif d'affichage, pas de pointillés
dans la carte, pas de dégradé de fond, pas de carnaval de 11 thèmes.

OWN-WORLD : Fond gris système neutre, cartes blanches à coins de 20 px et ombre douce et courte ;
un seul bleu (#2B6BE6) pour l'action principale et la sélection ; vert et rouge uniquement pour
trouvé / pas trouvé. Police système (SF sur iPhone), une seule famille, échelle serrée.
Boutons en rectangles arrondis (14 px), contrôle segmenté pour les modes, listes groupées façon iOS.

STORY : J'ouvre, je vois ma carte, je la retourne, je glisse : vert à droite, rouge à gauche.
Je change de mode d'un geste dans le contrôle segmenté, et je vois combien il me reste.

FIRST VIEWPORT : En-tête (titre du paquet + Mes flashcards + clair/sombre), contrôle segmenté
Libre / Apprentissage / Maîtrise pleine largeur, pastilles d'options, barre de progression,
la carte occupe tout l'espace restant avec le paquet qui dépasse dessous, puis la rangée
✗ / Retourner / ✓ dans la zone du pouce.

FORM : seed: none (pinned) « L'habituel » choisi par l'utilisateur (sortie standard), références : « Things 3 ».

FINISH : "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Geste signature : la pile du paquet visible sous la carte ; la carte suivante monte de la pile
quand tu réponds, et la carte glissée se teinte en vert ou rouge sous le doigt.
