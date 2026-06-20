import {
  activateWaitingUpdate,
  checkForAppUpdate,
  getPwaSnapshot,
  initializePwa,
  requestAppInstall,
  subscribePwa
} from "./pwa-manager.js";

let dialog;
let dialogTitle;
let dialogCopy;
let updateToast;
let offlineBanner;

function openDialog(title, copy) {
  if (!dialog) return;
  dialogTitle.textContent = title;
  dialogCopy.textContent = copy;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function renderStatus(snapshot) {
  if (offlineBanner) offlineBanner.hidden = snapshot.online;
  if (updateToast) updateToast.hidden = !snapshot.updateAvailable;
  document.documentElement.dataset.appMode = snapshot.installed ? "standalone" : "browser";
  const label = !snapshot.online
    ? "離線模式"
    : snapshot.installed
      ? "已安裝"
      : snapshot.installReady
        ? "可安裝"
        : "網頁模式";
  document.querySelectorAll("[data-pwa-status]").forEach((item) => {
    item.textContent = label;
  });
}

export function initializePwaUi() {
  dialog = document.querySelector("#pwa-dialog");
  dialogTitle = document.querySelector("#pwa-dialog-title");
  dialogCopy = document.querySelector("#pwa-dialog-copy");
  updateToast = document.querySelector("#update-toast");
  offlineBanner = document.querySelector("#offline-banner");

  document.querySelector("#pwa-dialog-close")?.addEventListener("click", () => dialog.close());
  document.querySelector("#update-now-button")?.addEventListener("click", activateWaitingUpdate);
  document.querySelector("#update-later-button")?.addEventListener("click", () => {
    updateToast.hidden = true;
  });

  initializePwa();
  subscribePwa(renderStatus);
}

export async function requestInstallFromUi() {
  const result = await requestAppInstall();
  if (result.status === "installed" || result.status === "accepted") {
    openDialog("已經裝好了", "之後可以直接從主畫面或桌面打開，不必再找網址。");
    return result;
  }
  if (result.status === "dismissed") {
    openDialog("這次先不裝", "沒關係，公開網址仍然可以正常使用。");
    return result;
  }
  if (result.platform === "ios") {
    openDialog("加入 iPhone 主畫面", "請用 Safari 開啟，點下方分享按鈕，再選「加入主畫面」。");
    return result;
  }
  openDialog("從瀏覽器安裝", "請打開瀏覽器選單，尋找「安裝應用程式」或「加到主畫面」。");
  return result;
}

export async function checkUpdateFromUi() {
  const result = await checkForAppUpdate();
  const messages = {
    available: ["有新版", "新版已經準備好，按畫面上的更新按鈕即可套用。"],
    current: ["已是最新版", "目前使用的版本沒有需要更新。"],
    failed: ["檢查失敗", "目前無法連線檢查，稍後再試。"],
    unsupported: ["尚未啟用更新", "請先用公開網址或 localhost 開啟，才能使用 PWA 更新功能。"]
  };
  const [title, copy] = messages[result.status] ?? messages.failed;
  openDialog(title, copy);
  return result;
}

export function getPwaStatusLabel() {
  const snapshot = getPwaSnapshot();
  if (!snapshot.online) return "離線模式";
  if (snapshot.installed) return "已安裝";
  if (snapshot.installReady) return "可安裝";
  return "網頁模式";
}
