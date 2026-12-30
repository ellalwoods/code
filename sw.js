/* Opens instantly from the saved copy, and fetches a fresh one in the background for next time. */
const CACHE = 'poppycock-v13';
const FILES = ['./', 'styles.css', 'chat.js', 'nato.js', 'braille.js', 'auslan.js', 'words.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/dynapuff.woff2', 'fonts/gabarito.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('poppycock-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.mp4')) return;
  const fresh = caches.open(CACHE).then(c =>
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) return c.put(e.request, res.clone()).then(() => res);
      return res;
    }));
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fresh));
});
