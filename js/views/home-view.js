import { SCENARIOS } from "../scenarios/scenario-registry.js";
import { appendChildren, createElement } from "../utils/dom-utils.js";

function createBrandMark() {
  const mark = createElement("span", { className: "brand-mark", attrs: { "aria-hidden": "true" } });
  appendChildren(
    mark,
    createElement("span", { className: "brand-screen" }),
    createElement("span", { className: "brand-key brand-key--one" }),
    createElement("span", { className: "brand-key brand-key--two" }),
    createElement("span", { className: "brand-key brand-key--three" })
  );
  return mark;
}

function createScenarioCard(scenario, onSelect) {
  const button = createElement("button", {
    className: "scenario-card",
    attrs: { type: "button", "aria-label": scenario.title },
    dataset: { scenario: scenario.id }
  });
  const icon = createElement("span", { className: "scenario-icon", text: scenario.icon });
  const copy = createElement("span", { className: "scenario-copy" });
  const title = createElement("strong", { text: scenario.title });
  const subtitle = createElement("span", { text: scenario.subtitle });
  const meta = createElement("small", { text: "3 題完成" });
  const arrow = createElement("span", { className: "scenario-arrow", text: "→" });

  appendChildren(copy, title, subtitle, meta);
  appendChildren(button, icon, copy, arrow);
  button.addEventListener("click", () => onSelect(scenario.id));
  return button;
}

export function renderHomeView({
  onSelectScenario,
  onOpenSettings,
  onInstall,
  pwaStatusLabel
}) {
  const screen = createElement("section", { className: "screen home-screen" });
  const masthead = createElement("div", { className: "home-masthead" });
  const brand = createElement("div", { className: "brand-lockup" });
  const brandCopy = createElement("div");
  appendChildren(
    brandCopy,
    createElement("p", { className: "eyebrow", text: "超真實計算機" }),
    createElement("span", { className: "brand-tagline", text: "外表溫柔，算得很直接。" })
  );
  appendChildren(brand, createBrandMark(), brandCopy);

  const status = createElement("span", {
    className: "status-chip",
    text: pwaStatusLabel,
    dataset: { pwaStatus: "true" }
  });
  appendChildren(masthead, brand, status);

  const intro = createElement("div", { className: "home-intro" });
  const title = createElement("h1", { className: "hero-title", text: "今天想面對哪一種現實？" });
  const copy = createElement("p", {
    className: "hero-copy",
    text: "數字不會罵你。我們只把那些你一直說「還好吧」的東西算清楚。"
  });
  appendChildren(intro, title, copy);

  const grid = createElement("div", { className: "scenario-grid" });
  SCENARIOS.forEach((scenario) => grid.append(createScenarioCard(scenario, onSelectScenario)));

  const actions = createElement("div", { className: "home-actions" });
  const installButton = createElement("button", {
    className: "home-action-card",
    attrs: { type: "button" }
  });
  appendChildren(
    installButton,
    createElement("strong", { text: "安裝成 App" }),
    createElement("span", { text: "手機與電腦都能加到主畫面" })
  );
  installButton.addEventListener("click", onInstall);

  const settingsButton = createElement("button", {
    className: "home-action-card",
    attrs: { type: "button" }
  });
  appendChildren(
    settingsButton,
    createElement("strong", { text: "設定現實參考值" }),
    createElement("span", { text: "改成你的手機、房租與頭期款" })
  );
  settingsButton.addEventListener("click", onOpenSettings);
  appendChildren(actions, installButton, settingsButton);

  const privacy = createElement("p", {
    className: "privacy-note",
    text: "不用登入。你的薪資與消費資料只在這台裝置計算。"
  });

  appendChildren(screen, masthead, intro, grid, actions, privacy);
  return screen;
}
