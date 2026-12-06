// Service worker minimal : rend l'appli installable. Les commandes passent toujours en direct.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
