"use strict";
const CACHE_PREFIX = "bsp-office-shell-";
const CACHE_NAME = CACHE_PREFIX + "v10";
const APP_URL = new URL("office-requests.html", self.registration.scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try { await cache.add(new Request(APP_URL, { cache: "reload" })); } catch (_) {}
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || request.mode !== "navigate" || url.origin !== self.location.origin || url.pathname !== new URL(APP_URL).pathname) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(APP_URL, response.clone());
      return response;
    } catch (_) {
      const cached = await cache.match(APP_URL);
      if (cached) return cached;
      return new Response(
        '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BSP - غير متصل</title><body style="font-family:Arial;padding:24px;line-height:1.8"><h2>لا يوجد اتصال بالإنترنت</h2><p>الصفحة محفوظة إن سبق فتحها. أعد الاتصال ثم حدّث التطبيق.</p></body></html>',
        { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 503 }
      );
    }
  })());
});