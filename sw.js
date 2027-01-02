// Network first, so a new index.html or songs.enc is picked up as soon as you are online.
// The cached copy is used when offline.
const CACHE = "bass-gig-guide-v49";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("bass-gig-guide-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// the face-control library and model are big: fetched once, then kept for offline use
const FACE_HOSTS = ["cdn.jsdelivr.net", "storage.googleapis.com"];
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method === "GET" && FACE_HOSTS.includes(u.hostname) && /mediapipe/.test(u.pathname)) {
    e.respondWith(caches.open("gig-face-v1").then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // no-cache: always ask the site whether the file changed, so an update shows up at once.
    fetch(e.request, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match("./index.html")))
  );
});
