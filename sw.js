/* nevufit · service worker: só trata das notificações (não guarda a app em cache) */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || "nevufit", {
    body: d.body || "", icon: "/apple-touch-icon.png?v=3", badge: "/favicon-32.png?v=3",
    tag: d.tag || "nevufit", data: { url: d.url || "/" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) { if (c.url.startsWith(self.location.origin)) { await c.focus(); c.postMessage({ type: "weigh" }); return; } }
    await self.clients.openWindow(url);
  })());
});
