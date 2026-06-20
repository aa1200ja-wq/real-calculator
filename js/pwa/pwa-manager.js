import { APP_META } from "../data/app-meta.js";

const listeners = new Set();
let deferredPrompt = null;
let registration = null;
let reloadingForUpdate = false;
let initialized = false;

const state = {
  supported: false,
  installed: false,
  installReady: false,
  updateAvailable: false,
  online: typeof navigator === "undefined" ? true : navigator.onLine,
  registrationError: null
};

function isStandalone() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
}

function isIos() {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function notify() {
  state.installed = isStandalone();
  listeners.forEach((listener) => listener(getPwaSnapshot()));
}

function watchInstalling(worker) {
  if (!worker) return;
  worker.addEventListener("statechange", () => {
    if (worker.state === "installed" && navigator.serviceWorker.controller) {
      state.updateAvailable = true;
      notify();
    }
  });
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
  state.supported = true;

  try {
    registration = await navigator.serviceWorker.register("./service-worker.js", { scope: "./", updateViaCache: "none" });
    if (registration.waiting) state.updateAvailable = true;
    watchInstalling(registration.installing);
    registration.addEventListener("updatefound", () => watchInstalling(registration.installing));
    notify();
  } catch (error) {
    state.registrationError = error instanceof Error ? error.message : String(error);
    notify();
  }
}

export function initializePwa() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  state.installed = isStandalone();

  window.addEventListener("online", () => {
    state.online = true;
    notify();
  });
  window.addEventListener("offline", () => {
    state.online = false;
    notify();
  });
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    state.installReady = true;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    state.installReady = false;
    state.installed = true;
    notify();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloadingForUpdate) return;
      reloadingForUpdate = true;
      window.location.reload();
    });
  }

  registerServiceWorker();
  notify();
}

export function subscribePwa(listener) {
  listeners.add(listener);
  listener(getPwaSnapshot());
  return () => listeners.delete(listener);
}

export function getPwaSnapshot() {
  return {
    ...state,
    version: APP_META.version,
    ios: isIos(),
    canPromptInstall: Boolean(deferredPrompt),
    manualInstall: !state.installed && !deferredPrompt
  };
}

export async function requestAppInstall() {
  if (isStandalone()) return { status: "installed" };
  if (!deferredPrompt) {
    return { status: "manual", platform: isIos() ? "ios" : "browser" };
  }

  const prompt = deferredPrompt;
  deferredPrompt = null;
  state.installReady = false;
  await prompt.prompt();
  const choice = await prompt.userChoice;
  notify();
  return { status: choice.outcome === "accepted" ? "accepted" : "dismissed" };
}

export async function checkForAppUpdate() {
  if (!registration) return { status: "unsupported" };
  try {
    await registration.update();
    state.updateAvailable = Boolean(registration.waiting);
    notify();
    return { status: state.updateAvailable ? "available" : "current" };
  } catch {
    return { status: "failed" };
  }
}

export function activateWaitingUpdate() {
  if (!registration?.waiting) return false;
  registration.waiting.postMessage({ type: "SKIP_WAITING" });
  return true;
}
