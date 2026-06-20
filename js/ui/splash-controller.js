const SESSION_KEY = "real-calculator-splash-shown";

export function dismissSplash() {
  const splash = document.querySelector("#splash-screen");
  if (!splash) return;

  let delay = 720;
  try {
    if (sessionStorage.getItem(SESSION_KEY)) delay = 120;
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // 工作階段儲存不可用時照常顯示短版啟動畫面。
  }

  window.setTimeout(() => {
    splash.classList.add("splash-screen--leave");
    window.setTimeout(() => splash.remove(), 260);
  }, delay);
}
