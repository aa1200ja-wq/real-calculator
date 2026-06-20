export function createElement(tag, options = {}) {
  const element = document.createElement(tag);
  const { className, text, attrs = {}, dataset = {} } = options;

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  Object.entries(attrs).forEach(([name, value]) => {
    if (value !== undefined && value !== null) {
      element.setAttribute(name, String(value));
    }
  });

  Object.entries(dataset).forEach(([name, value]) => {
    element.dataset[name] = String(value);
  });

  return element;
}

export function appendChildren(parent, ...children) {
  children.flat().filter(Boolean).forEach((child) => parent.append(child));
  return parent;
}

export function clearElement(element) {
  element.replaceChildren();
}
