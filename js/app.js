import { getState } from "./core/app-state.js";
import { createFlowController } from "./core/flow-controller.js";
import { getScenarioById } from "./scenarios/scenario-registry.js";
import { clearElement } from "./utils/dom-utils.js";
import { renderHomeView } from "./views/home-view.js";
import { renderProcessingView } from "./views/processing-view.js";
import { renderQuestionView } from "./views/question-view.js";
import { renderResultView } from "./views/result-view.js";
import { renderSettingsView } from "./views/settings-view.js";
import {
  checkUpdateFromUi,
  getPwaStatusLabel,
  initializePwaUi,
  requestInstallFromUi
} from "./pwa/pwa-ui.js";
import { dismissSplash } from "./ui/splash-controller.js";

const screenHost = document.querySelector("#screen-host");
const appHeader = document.querySelector("#app-header");
const progressLabel = document.querySelector("#progress-label");
const progressFill = document.querySelector("#progress-fill");
const backButton = document.querySelector("#back-button");
const closeButton = document.querySelector("#close-button");

const controller = createFlowController({ render });

function updateHeader(state, scenario) {
  const showHeader = state.route !== "home";
  appHeader.hidden = !showHeader;
  if (!showHeader) return;

  if (state.route === "question" && scenario) {
    const current = state.questionIndex + 1;
    const total = scenario.questions.length;
    progressLabel.textContent = `問題 ${current}／${total}`;
    progressFill.style.width = `${(current / total) * 100}%`;
    return;
  }

  progressLabel.textContent = state.route === "settings" ? "設定" : "查看結果";
  progressFill.style.width = state.route === "result" ? "100%" : "0%";
}

function getScreen(state, scenario) {
  switch (state.route) {
    case "question":
      return renderQuestionView({
        scenario,
        questionIndex: state.questionIndex,
        answers: state.answers,
        onContinue: controller.continueQuestion
      });
    case "processing":
      return renderProcessingView();
    case "result":
      return renderResultView({
        scenario,
        result: state.result,
        calculationError: state.calculationError,
        onRestart: controller.restartScenario,
        onHome: controller.goHome
      });
    case "settings":
      return renderSettingsView({
        onHome: controller.goHome,
        onInstall: requestInstallFromUi,
        onCheckUpdate: checkUpdateFromUi
      });
    case "home":
    default:
      return renderHomeView({
        onSelectScenario: controller.startScenario,
        onOpenSettings: controller.openSettings,
        onInstall: requestInstallFromUi,
        pwaStatusLabel: getPwaStatusLabel()
      });
  }
}

function render() {
  const state = getState();
  const scenario = getScenarioById(state.scenarioId);
  updateHeader(state, scenario);
  clearElement(screenHost);
  screenHost.append(getScreen(state, scenario));
  screenHost.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "auto" });
}

backButton.addEventListener("click", controller.goBack);
closeButton.addEventListener("click", controller.goHome);
initializePwaUi();
render();

const shortcutScenario = new URLSearchParams(window.location.search).get("scenario");
if (getScenarioById(shortcutScenario)) {
  controller.startScenario(shortcutScenario);
  window.history.replaceState({}, "", window.location.pathname);
}

dismissSplash();
