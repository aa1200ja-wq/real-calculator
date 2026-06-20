import { createPrimaryButton, createSecondaryButton } from "../components/action-buttons.js";
import {
  getPreferences,
  resetPreferences,
  resetReferenceValues,
  setReferenceValue,
  setTone
} from "../core/preferences-store.js";
import { APP_META } from "../data/app-meta.js";
import { clearPhraseHistory } from "../engines/repetition-engine.js";
import { appendChildren, createElement } from "../utils/dom-utils.js";

const TONE_OPTIONS = [
  { value: "mild", label: "普通真實", copy: "有數字，但不追著你打。" },
  { value: "medium", label: "有點靠北", copy: "預設強度，笑得出來也痛得到。" },
  { value: "sharp", label: "不要客氣", copy: "條件允許時，直接補最重的一刀。" }
];

function showMessage(element, text) {
  element.textContent = text;
  element.hidden = false;
  window.setTimeout(() => {
    element.hidden = true;
  }, 2600);
}

function createToneSection(preferences) {
  const section = createElement("section", { className: "settings-card" });
  appendChildren(
    section,
    createElement("p", { className: "eyebrow", text: "語氣強度" }),
    createElement("h2", { text: "你想被講多直接？" })
  );

  const grid = createElement("div", { className: "tone-grid" });
  TONE_OPTIONS.forEach((option) => {
    const button = createElement("button", {
      className: "tone-option",
      attrs: {
        type: "button",
        "aria-pressed": String(preferences.tone === option.value)
      },
      dataset: { tone: option.value }
    });
    appendChildren(
      button,
      createElement("strong", { text: option.label }),
      createElement("span", { text: option.copy })
    );
    button.addEventListener("click", () => {
      setTone(option.value);
      grid.querySelectorAll(".tone-option").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
    grid.append(button);
  });
  section.append(grid);
  return section;
}

function createReferenceSection(preferences, message) {
  const section = createElement("section", { className: "settings-card" });
  appendChildren(
    section,
    createElement("p", { className: "eyebrow", text: "換算參考值" }),
    createElement("h2", { text: "用你的現實，不用網路平均值" }),
    createElement("p", {
      className: "settings-copy",
      text: "改完之後，手機、房租、便當與頭期款換算都會跟著更新。"
    })
  );

  const form = createElement("form", { className: "reference-form" });
  Object.entries(preferences.references).forEach(([key, reference]) => {
    const label = createElement("label", { className: "reference-field" });
    const text = createElement("span", { text: reference.label });
    const shell = createElement("span", { className: "input-shell" });
    const input = createElement("input", {
      className: "text-input",
      attrs: {
        type: "number",
        inputmode: "decimal",
        min: 1,
        max: 1000000000,
        step: 1,
        value: reference.value,
        name: key,
        "aria-label": `${reference.label}參考價格`
      }
    });
    appendChildren(shell, input, createElement("span", { className: "input-suffix", text: "元" }));
    appendChildren(label, text, shell);
    form.append(label);
  });

  const actions = createElement("div", { className: "settings-actions" });
  const saveButton = createPrimaryButton("儲存參考值", () => form.requestSubmit());
  const resetButton = createSecondaryButton("恢復預設值", () => {
    const updated = resetReferenceValues();
    Object.entries(updated.references).forEach(([key, reference]) => {
      const input = form.elements.namedItem(key);
      if (input) input.value = reference.value;
    });
    showMessage(message, "參考價格已恢復預設值。");
  });
  appendChildren(actions, saveButton, resetButton);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const invalid = [...data.values()].some((value) => !Number.isFinite(Number(value)) || Number(value) <= 0);
    if (invalid) {
      showMessage(message, "參考價格必須是大於0的數字。");
      return;
    }
    data.forEach((value, key) => setReferenceValue(key, Number(value)));
    showMessage(message, "參考價格已儲存在這台裝置。下一次計算立即生效。");
  });

  appendChildren(section, form, actions);
  return section;
}

function createPwaSection({ onInstall, onCheckUpdate }) {
  const section = createElement("section", { className: "settings-card" });
  appendChildren(
    section,
    createElement("p", { className: "eyebrow", text: "App 與更新" }),
    createElement("h2", { text: "網址能用，也能裝起來" }),
    createElement("p", {
      className: "settings-copy",
      text: `目前版本 ${APP_META.version}。安裝後仍可從同一個公開網址取得更新。`
    })
  );
  const actions = createElement("div", { className: "settings-actions settings-actions--split" });
  appendChildren(
    actions,
    createPrimaryButton("安裝到這台裝置", onInstall),
    createSecondaryButton("檢查更新", onCheckUpdate)
  );
  section.append(actions);
  return section;
}

function createDataSection(message) {
  const section = createElement("section", { className: "settings-card settings-card--danger" });
  appendChildren(
    section,
    createElement("p", { className: "eyebrow", text: "本機資料" }),
    createElement("h2", { text: "不登入，也不把資料送出去" }),
    createElement("p", {
      className: "settings-copy",
      text: "這裡只保存語氣、參考價格與近期句子紀錄。清除不會刪掉 App 本體。"
    })
  );

  const actions = createElement("div", { className: "settings-actions" });
  const clearHistory = createSecondaryButton("清除近期句子紀錄", () => {
    clearPhraseHistory();
    showMessage(message, "近期句子紀錄已清除，詞庫可以重新抽取。");
  });
  const clearAll = createSecondaryButton("重設所有個人設定", () => {
    if (!window.confirm("確定要重設語氣、參考價格與句子紀錄嗎？")) return;
    const updated = resetPreferences();
    clearPhraseHistory();
    document.querySelectorAll(".tone-option").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.tone === updated.tone));
    });
    Object.entries(updated.references).forEach(([key, reference]) => {
      const input = document.querySelector(`[name="${key}"]`);
      if (input) input.value = reference.value;
    });
    showMessage(message, "所有個人設定已恢復預設值。");
  });
  clearAll.classList.add("danger-button");
  appendChildren(actions, clearHistory, clearAll);
  section.append(actions);
  return section;
}

export function renderSettingsView({ onHome, onInstall, onCheckUpdate }) {
  const preferences = getPreferences();
  const screen = createElement("section", { className: "screen screen--with-header settings-screen" });
  const heading = createElement("div");
  appendChildren(
    heading,
    createElement("p", { className: "eyebrow", text: "設定" }),
    createElement("h1", { className: "question-title", text: "現實可以調整，數字不能亂改。" }),
    createElement("p", { className: "question-hint", text: "所有設定只留在這台裝置。" })
  );

  const message = createElement("p", {
    className: "settings-message",
    attrs: { role: "status", "aria-live": "polite", hidden: true }
  });
  const content = createElement("div", { className: "settings-list" });
  appendChildren(
    content,
    createToneSection(preferences),
    createReferenceSection(preferences, message),
    createPwaSection({ onInstall, onCheckUpdate }),
    createDataSection(message)
  );

  const footer = createElement("div", { className: "screen-footer" });
  footer.append(createSecondaryButton("回到首頁", onHome));
  appendChildren(screen, heading, message, content, footer);
  return screen;
}
