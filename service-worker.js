const CACHE_NAME = "real-calculator-v0.5.1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/base.css",
  "./css/carousel.css",
  "./css/components.css",
  "./css/forms.css",
  "./css/home.css",
  "./css/layout.css",
  "./css/pwa.css",
  "./css/responsive.css",
  "./css/results.css",
  "./css/screens.css",
  "./css/settings.css",
  "./css/splash.css",
  "./js/app.js",
  "./js/calculators/calculator-registry.js",
  "./js/calculators/habit-calculator.js",
  "./js/calculators/purchase-calculator.js",
  "./js/calculators/salary-calculator.js",
  "./js/calculators/saving-calculator.js",
  "./js/calculators/subscription-calculator.js",
  "./js/components/action-buttons.js",
  "./js/components/input-controls.js",
  "./js/core/app-state.js",
  "./js/core/flow-controller.js",
  "./js/core/preferences-store.js",
  "./js/data/app-meta.js",
  "./js/data/reference-values.js",
  "./js/engines/burden-engine.js",
  "./js/engines/comparison-engine.js",
  "./js/engines/phrase-engine.js",
  "./js/engines/reality-engine.js",
  "./js/engines/repetition-engine.js",
  "./js/engines/validation-engine.js",
  "./js/phrases/common/common-endings.js",
  "./js/phrases/common/common-questions.js",
  "./js/phrases/common/common-reframes.js",
  "./js/phrases/conditional-phrases.js",
  "./js/phrases/habits/alcohol-phrases.js",
  "./js/phrases/habits/coffee-phrases.js",
  "./js/phrases/habits/convenience-phrases.js",
  "./js/phrases/habits/delivery-phrases.js",
  "./js/phrases/habits/drink-phrases.js",
  "./js/phrases/habits/gaming-phrases.js",
  "./js/phrases/habits/lateNight-phrases.js",
  "./js/phrases/habits/shopping-phrases.js",
  "./js/phrases/habits/smoking-phrases.js",
  "./js/phrases/habits/taxi-phrases.js",
  "./js/phrases/helpers/phrase-factory.js",
  "./js/phrases/phrase-registry.js",
  "./js/phrases/scenarios/purchase-phrases.js",
  "./js/phrases/scenarios/salary-phrases.js",
  "./js/phrases/scenarios/saving-phrases.js",
  "./js/phrases/scenarios/subscription-phrases.js",
  "./js/pwa/pwa-manager.js",
  "./js/pwa/pwa-ui.js",
  "./js/scenarios/habit-scenario.js",
  "./js/scenarios/purchase-scenario.js",
  "./js/scenarios/salary-scenario.js",
  "./js/scenarios/saving-scenario.js",
  "./js/scenarios/scenario-registry.js",
  "./js/scenarios/subscription-scenario.js",
  "./js/ui/splash-controller.js",
  "./js/utils/dom-utils.js",
  "./js/utils/math-utils.js",
  "./js/utils/number-format.js",
  "./js/views/home-view.js",
  "./js/views/processing-view.js",
  "./js/views/question-view.js",
  "./js/views/result-view.js",
  "./js/views/settings-view.js",
  "./assets/icons/apple-touch-icon-180.png",
  "./assets/icons/favicon-32.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return (await cache.match(request))
      || (await cache.match("./index.html"))
      || Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  event.respondWith(cacheFirst(request));
});
