import { createElement } from "../utils/dom-utils.js";

export function createPrimaryButton(label, onClick, options = {}) {
  const button = createElement("button", {
    className: "primary-button",
    text: label,
    attrs: { type: "button" }
  });

  button.disabled = Boolean(options.disabled);
  button.addEventListener("click", onClick);
  return button;
}

export function createSecondaryButton(label, onClick) {
  const button = createElement("button", {
    className: "secondary-button",
    text: label,
    attrs: { type: "button" }
  });

  button.addEventListener("click", onClick);
  return button;
}
