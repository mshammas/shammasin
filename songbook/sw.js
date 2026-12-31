// Network first, saved copy when there is no signal (scope: /songbook/ only).
const C = "songbook-v1", FILES = ["./", "./songs.js"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request.url, {cache: "no-cache"}).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  const slow = new Promise((_, no) => setTimeout(no, 1200));
  e.respondWith(Promise.race([net, slow]).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || net)));
});
