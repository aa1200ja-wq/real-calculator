import { calculateScenario } from "../calculators/calculator-registry.js";
import { getScenarioById } from "../scenarios/scenario-registry.js";
import { addRealityLayer } from "../engines/reality-engine.js";
import { getState, resetState, saveAnswers, setState } from "./app-state.js";
import { getPreferences } from "./preferences-store.js";

export function createFlowController({ render }) {
  function goHome() {
    resetState();
    render();
  }

  function openSettings() {
    setState({ route: "settings" });
    render();
  }

  function startScenario(scenarioId) {
    const scenario = getScenarioById(scenarioId);
    if (!scenario) return;

    setState({
      route: "question",
      scenarioId,
      questionIndex: 0,
      answers: {},
      draft: {},
      result: null,
      calculationError: null
    });
    render();
  }

  function finishScenario(scenario) {
    const { answers } = getState();
    try {
      const coreResult = calculateScenario(scenario.id, answers);
      const result = addRealityLayer(coreResult, { tonePreference: getPreferences().tone });
      setState({ route: "processing", result, calculationError: null });
    } catch (error) {
      console.error(error);
      setState({ route: "result", result: null, calculationError: "計算時發生錯誤，請重新輸入。" });
      render();
      return;
    }

    render();
    window.setTimeout(() => {
      setState({ route: "result" });
      render();
    }, 850);
  }

  function continueQuestion(values) {
    const state = getState();
    const scenario = getScenarioById(state.scenarioId);
    if (!scenario) return goHome();

    saveAnswers(values);
    const nextIndex = state.questionIndex + 1;
    if (nextIndex < scenario.questions.length) {
      setState({ questionIndex: nextIndex });
      render();
      return;
    }

    finishScenario(scenario);
  }

  function goBack() {
    const state = getState();
    if (state.route === "question" && state.questionIndex > 0) {
      setState({ questionIndex: state.questionIndex - 1 });
      render();
      return;
    }

    if (state.route === "result" || state.route === "processing") {
      const scenario = getScenarioById(state.scenarioId);
      setState({ route: "question", questionIndex: Math.max((scenario?.questions.length ?? 1) - 1, 0) });
      render();
      return;
    }

    goHome();
  }

  function restartScenario() {
    const { scenarioId } = getState();
    startScenario(scenarioId);
  }

  return { goHome, openSettings, startScenario, continueQuestion, goBack, restartScenario };
}
