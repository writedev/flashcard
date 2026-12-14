/* Service worker : permet d'utiliser l'application hors ligne.
   Tous les chemins sont relatifs : ça marche sous https://user.github.io/depot/.
   Le déploiement (GitHub Actions) remplace VERSION par le commit et versionne les adresses CSS/JS. */
const VERSION = "v13";
const CACHE = "flashcards-" + VERSION;
const PRECACHE = [
  "./",
  "index.html",
  "css/style.css",
  "js/app.js",
  "js/dom.js",
  "js/icons.js",
  "js/mascot.js",
  "js/confetti.js",
  "js/example.js",
  "js/deck.js",
  "js/prompt.js",
  "js/grade.js",
  "js/mastery.js",
  "js/theme.js",
  "js/editor.js",
  "manifest.webmanifest",
  "assets/fuse.min.js",
  "assets/fonts/nunito-latin-700-normal.woff2",
  "assets/fonts/nunito-latin-800-normal.woff2",
  "assets/fonts/nunito-latin-900-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/favicon.svg",
  "favicon.ico"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  const done = caches.keys().then(keys => {
    const old = keys.filter(k => k.startsWith("flashcards-") && k !== CACHE);
    return Promise.all(old.map(k => caches.delete(k))).then(() => self.clients.claim()).then(() => old.length > 0);
  });
  e.waitUntil(done);
  // Mise à jour (pas première installation) : on recharge les pages ouvertes, pour qu'aucune ne garde
  // un mélange d'ancienne et de nouvelle version. Hors de waitUntil : la navigation a besoin que
  // l'activation soit terminée, sinon les deux s'attendent mutuellement.
  done.then(updated => updated && self.clients.matchAll({ type: "window" })
    .then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {}))));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Pages : réseau d'abord (contenu à jour), cache si hors ligne.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req, { cache: "no-cache" })  // revalide : pas d'ancienne page tirée du cache HTTP
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("index.html", copy));
          return res;
        })
        .catch(() => caches.match("index.html").then(r => r || caches.match("./")))
    );
    return;
  }

  // Cache d'abord pour ce qui ne change jamais à adresse égale :
  // - polices, icônes, bibliothèques ;
  // - CSS/JS versionnés (?v=commit, ajouté au déploiement) : une nouvelle version a une autre adresse,
  //   donc aucun risque d'ancien fichier. Avant, ils passaient par le réseau à chaque ouverture
  //   (une douzaine d'allers-retours en cascade à cause des imports) : c'était la latence au chargement.
  if (/\/(assets|icons)\//.test(url.pathname) || url.pathname.endsWith(".ico") || url.searchParams.has("v")) {
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && res.ok) c.put(req, res.clone());
        return res;
      })))
    );
    return;
  }

  // CSS/JS sans version (développement en local) et manifeste : réseau d'abord, cache si hors ligne.
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.open(CACHE).then(c => c.match(req)))
  );
});
