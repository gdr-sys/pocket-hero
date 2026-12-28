/* Pocket Hero — © 2026 Noemi Marcolini. Tutti i diritti riservati. */
// Funziona anche senza internet, come Pocket GM Screen: la scheda si apre e si usa offline,
// i dati restano nel browser; il salvataggio nel cloud riparte quando torna la rete.
// Cambiare il numero quando cambia l'elenco dei file, cosi' si scarica tutto di nuovo.
const CACHE_NAME = 'pocket-hero-v19';
const APP_SHELL = [
  './', './index.html', './privacy', './manifest.json',
  './css/caratteri.css', './css/scheda.css', './css/pocket.css', './css/guida.css', './css/mondo.css', './css/tavolo.css', './css/azioni.css', './css/famiglia.css',
  './icons/famiglia/gm.svg', './icons/famiglia/bestiary.svg', './icons/famiglia/inventory.svg', './icons/famiglia/scribe.svg', './icons/famiglia/grimoire.svg',
  './icons/favicon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './assets/fonts/figtree-400-latin-3c512d.woff2','./assets/fonts/figtree-400-latin-ext-467cc9.woff2','./assets/fonts/figtree-400i-latin-e8e776.woff2','./assets/fonts/figtree-400i-latin-ext-6bec9b.woff2','./assets/fonts/gloock-400-latin-d8b731.woff2','./assets/fonts/gloock-400-latin-ext-2fbf99.woff2',
  './img/scene/abilita.webp','./img/scene/battaglia.webp','./img/scene/compagno.webp','./img/scene/diario.webp','./img/scene/eroe.webp','./img/scene/forma.webp','./img/scene/gruppo.webp','./img/scene/homebrew.webp','./img/scene/magia.webp','./img/scene/privilegi.webp','./img/scene/ritratto.webp','./img/scene/schermo.webp','./img/scene/zaino.webp',
];

// Gli script si leggono da index.html: un modulo nuovo finisce in cache da solo
const _scriptsFromIndex = async () => {
  try {
    const html = await (await fetch('./index.html', { cache: 'no-cache' })).text();
    return [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  } catch (e) { return []; }
};

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const scripts = await _scriptsFromIndex();
    // Un file per volta: se uno non risponde, gli altri si salvano lo stesso
    await Promise.all([...APP_SHELL, ...scripts].map((u) => cache.add(new Request(u, { cache: 'no-cache' })).catch(() => {})));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))));
  self.clients.claim();
});

// Account e sincronizzazione (Supabase, Firebase): dati personali e sempre diversi, solo rete
// Le immagini che mostra il master (Google Drive) non restano sul dispositivo: solo con internet
const _soloRete = (url) => /drive\.google\.com$|googleusercontent\.com$|supabase\.co$|firebaseio\.com$|firebasedatabase\.app$|identitytoolkit\.googleapis\.com$|securetoken\.googleapis\.com$/.test(url.hostname);

// Prima la rete (sempre l'ultima versione), la copia salvata se la rete manca o e' lenta
let _lentaFino = 0;
// Cloudflare accorcia gli indirizzi (/scopri/privacy.html diventa /scopri/privacy). Il browser rifiuta una
// pagina data dal service worker se e' passata da un rinvio ("Impossibile raggiungere il sito"): va ricopiata.
const _senzaRinvio = (r) => (r && r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r);

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (_soloRete(url)) return;
  const richiesta = url.origin === self.location.origin ? fetch(event.request.url, { cache: 'no-cache' }) : fetch(event.request);
  const rete = richiesta.then(_senzaRinvio).then((response) => {
    if (response.ok || response.type === 'opaque') {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
    }
    return response;
  });
  rete.catch(() => {});
  const pagina = event.request.mode === 'navigate';
  const dallaCache = () => caches.match(event.request, { ignoreSearch: pagina })
    .then((cached) => cached || (pagina ? caches.match('./index.html') : undefined)).then(_senzaRinvio);
  event.respondWith(new Promise((resolve, reject) => {
    let finito = false;
    const usaCache = () => dallaCache().then((cached) => { if (!finito && cached) { finito = true; resolve(cached); } });
    const timer = setTimeout(() => { _lentaFino = Date.now() + 30000; usaCache(); }, Date.now() < _lentaFino ? 0 : 3000);
    rete.then((response) => {
      if (finito) return;
      clearTimeout(timer); _lentaFino = 0;
      if (!response.ok && response.type !== 'opaque') {
        return dallaCache().then((cached) => { if (!finito) { finito = true; resolve(cached || response); } });
      }
      finito = true; resolve(response);
    }, () => {
      clearTimeout(timer);
      dallaCache().then((cached) => { if (finito) return; finito = true; if (cached) resolve(cached); else reject(new TypeError('offline')); });
    });
  }));
});
