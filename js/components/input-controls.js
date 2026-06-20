import { appendChildren, createElement } from "../utils/dom-utils.js";

function normalizeOption(option) {
  return typeof option === "object"
    ? option
    : { label: String(option), value: option };
}

function createOptionGrid(options, selectedValue, onSelect) {
  const grid = createElement("div", { className: "option-grid" });
  const buttons = [];

  options.map(normalizeOption).forEach((option) => {
    const label = option.icon ? `${option.icon} ${option.label}` : option.label;
    const button = createElement("button", {
      className: "option-card",
      text: label,
      attrs: { type: "button", "aria-pressed": String(option.value) === String(selectedValue) }
    });
    button.addEventListener("click", () => {
      onSelect(option.value);
      buttons.forEach(({ element, value }) => {
        element.setAttribute("aria-pressed", String(value) === String(option.value));
      });
    });
    buttons.push({ element: button, value: option.value });
    grid.append(button);
  });

  return grid;
}

function createTextLikeControl(field, initialValue) {
  const group = createElement("div", { className: "field-control" });
  let input;

  if (field.quickOptions?.length) {
    const quickGrid = createOptionGrid(field.quickOptions, initialValue, (value) => {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    group.append(quickGrid);
  }

  const inputShell = createElement("div", { className: "input-shell" });
  input = createElement("input", {
    className: "text-input",
    attrs: {
      id: `field-${field.id}`,
      type: field.type === "text" ? "text" : "number",
      inputmode: field.type === "text" ? "text" : "decimal",
      placeholder: field.placeholder ?? "自己輸入",
      value: initialValue ?? "",
      min: field.min,
      max: field.max,
      step: field.step ?? (field.integer ? 1 : "any"),
      maxlength: field.maxLength,
      autocomplete: "off"
    }
  });
  inputShell.append(input);

  if (field.suffix) {
    inputShell.append(createElement("span", { className: "input-suffix", text: field.suffix }));
  }

  group.append(inputShell);
  return {
    element: group,
    getValue: () => input.value,
    focus: () => input.focus()
  };
}

function createChoiceControl(field, initialValue) {
  let selectedValue = initialValue ?? null;
  const grid = createOptionGrid(field.options ?? [], selectedValue, (value) => {
    selectedValue = value;
  });

  return {
    element: grid,
    getValue: () => selectedValue,
    focus: () => grid.querySelector("button")?.focus()
  };
}

export function createInputControl(field, initialValue) {
  const wrapper = createElement("div", { className: "field-block" });
  const label = createElement("label", {
    className: "input-label",
    text: field.label,
    attrs: { for: `field-${field.id}` }
  });
  const baseControl = field.type === "choice"
    ? createChoiceControl(field, initialValue)
    : createTextLikeControl(field, initialValue);
  const error = createElement("p", {
    className: "field-error",
    attrs: { role: "alert", hidden: true }
  });

  appendChildren(wrapper, label, baseControl.element, error);

  return {
    id: field.id,
    element: wrapper,
    getValue: baseControl.getValue,
    focus: baseControl.focus,
    showError(message) {
      error.textContent = message ?? "";
      error.hidden = !message;
      wrapper.classList.toggle("field-block--error", Boolean(message));
    }
  };
}
