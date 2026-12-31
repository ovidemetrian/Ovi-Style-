const CACHE = 'ovi-style-v6';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg',
  'badge/ovi-style-badge.css', 'badge/ovi-style-badge.js', 'info-page/about.js',
  'candy-keys/candy-keys.css', 'mixer-fader/mixer-fader.css', 'mixer-fader/mixer-fader.js',
  'backgrounds/neon-grid.css', 'backgrounds/neon-grid.js', 'backgrounds/neon-grid-soft.css', 'backgrounds/neon-grid-soft.js', 'backgrounds/neon-grid-soft.html', 'backgrounds/tricolor-lava.js', 'backgrounds/warm-cool-lava.css',
  'waves/horizon-waves.js', 'backgrounds/milkdrop/milkdrop.js',
  'rubber.html', 'rubber-keys/rubber-keys.css', 'pages.html', 'fonts/fonts.css', 'pages/ask-ai.css', 'pages/ask-ai.js', 'pages/briefing.css', 'pages/chat-script.css', 'pages/door-numbers.css', 'pages/door-numbers.js', 'pages/glass-links.css', 'pages/glass-links.js', 'pages/netscape-window.css', 'pages/netscape-window.js', 'pages/page-stage.css', 'pages/page-stage.js', 'pages/portal-clock.css', 'pages/stickers.css', 'pages/tokens.css', 'pages/tricolor.css', 'iudc.html', 'iudc/iudc.css', 'iudc/iudc.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ovi-style-v') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // songs stream straight from the network (the phone asks for them in pieces)
  if (e.request.headers.has('range') || /\.(mp3|m4a|wav|ogg)$/i.test(new URL(e.request.url).pathname)) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match('index.html'))));
});
