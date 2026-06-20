import { createPrimaryButton } from "../components/action-buttons.js";
import { createInputControl } from "../components/input-controls.js";
import { validateQuestion } from "../engines/validation-engine.js";
import { appendChildren, createElement } from "../utils/dom-utils.js";

export function renderQuestionView({
  scenario,
  questionIndex,
  answers,
  onContinue
}) {
  const question = scenario.questions[questionIndex];
  const screen = createElement("section", { className: "screen screen--with-header" });
  const body = createElement("div", { className: "screen-body" });
  const heading = createElement("div");
  const eyebrow = createElement("p", { className: "eyebrow", text: scenario.title });
  const title = createElement("h1", { className: "question-title", text: question.title });
  const hint = createElement("p", { className: "question-hint", text: question.hint });
  appendChildren(heading, eyebrow, title, hint);

  const form = createElement("form", { className: "question-form", attrs: { novalidate: true } });
  const card = createElement("div", { className: "input-card field-list" });
  const controls = question.fields.map((field) => createInputControl(field, answers[field.id]));
  controls.forEach((control) => card.append(control.element));

  const summaryError = createElement("p", {
    className: "form-summary-error",
    attrs: { role: "alert", hidden: true }
  });

  const footer = createElement("div", { className: "screen-footer" });
  const isLastQuestion = questionIndex === scenario.questions.length - 1;
  const button = createPrimaryButton(
    isLastQuestion ? "開始面對現實" : "下一題",
    () => form.requestSubmit()
  );
  footer.append(button);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    summaryError.hidden = true;
    controls.forEach((control) => control.showError(null));

    const rawValues = Object.fromEntries(controls.map((control) => [control.id, control.getValue()]));
    const validation = validateQuestion(question, rawValues, answers);
    if (!validation.valid) {
      Object.entries(validation.errors).forEach(([fieldId, message]) => {
        controls.find((control) => control.id === fieldId)?.showError(message);
      });
      summaryError.textContent = "有些資料還不能算，先修正標示的欄位。";
      summaryError.hidden = false;
      const firstInvalidId = Object.keys(validation.errors)[0];
      controls.find((control) => control.id === firstInvalidId)?.focus();
      return;
    }

    onContinue(validation.values);
  });

  appendChildren(form, card, summaryError);
  appendChildren(body, heading, form);
  appendChildren(screen, body, footer);
  return screen;
}
