# Flashcards – Whistleblowers : Friends or Foes ?

Site statique (aucune compilation) : HTML + JS + polices en local, fonctionne hors ligne (PWA).

## Organisation du code
- `index.html` : la structure de la page.
- `css/style.css` : tout le style (thèmes clair et sombre compris).
- `js/` : modules JavaScript natifs (`type="module"`), chargés tels quels par le navigateur :
  - `app.js` : point d'entrée, session de révision (modes libre, apprentissage, maîtrise), glisser, clavier ;
  - `editor.js` : fenêtre « Mes flashcards » (éditeur de cartes et import) ;
  - `mastery.js` : répétition espacée du mode maîtrise ;
  - `deck.js` : lecture et validation des paquets (JSON et texte `recto = verso`) ;
  - `grade.js` : correction des réponses tapées, tolérante aux fautes ;
  - `prompt.js` : prompt à copier dans une IA ;
  - `theme.js`, `mascot.js`, `confetti.js`, `icons.js`, `dom.js`, `example.js`.

Les modules ne se chargent pas en ouvrant `index.html` directement (`file://`). Pour tester en local, lance un petit serveur dans le dossier, par exemple `python3 -m http.server`, puis ouvre `http://localhost:8000/`.

Si tu ajoutes un fichier dans `js/` ou `css/`, ajoute-le aussi à la liste `PRECACHE` de `sw.js` pour qu'il marche hors ligne.

## Publier sur GitHub Pages
1. Mets tout le contenu de ce dossier à la racine du dépôt (ou dans `/docs`).
2. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)` (ou `/docs`).
3. Ouvre `https://<user>.github.io/<depot>/` une fois en ligne : l'appli se met en cache et marche ensuite sans connexion.

## Avec GitHub Actions (optionnel)
`.github/workflows/pages.yml` déploie à chaque push sur `main`. Settings → Pages → Source : **GitHub Actions**. La version du cache (`VERSION` dans `sw.js`) est remplacée automatiquement par le commit, donc rien à changer à la main.

## Mettre à jour (sans Actions)
Après une modification, change `VERSION` dans `sw.js` (`v1` → `v2`) pour que les appareils rechargent le cache.

## Installer sur mobile
Android/Chrome : menu ⋮ → « Installer l'application ». iPhone/Safari : Partager → « Sur l'écran d'accueil ».
