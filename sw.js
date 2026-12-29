'use strict';
// The HTML files contain the whole game and change with every release.
// Revalidate on navigation. No offline copies, no access to saves or API responses.
const pages = new Set(['/', '/index.html', '/jouer/', '/jouer/index.html']);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin && pages.has(url.pathname)) {
    event.respondWith(fetch(request, {cache: 'no-cache'}));
  }
});
