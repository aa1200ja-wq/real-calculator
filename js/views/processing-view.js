import { appendChildren, createElement } from "../utils/dom-utils.js";

const PROCESSING_LINES = [
  "正在把小錢養大……",
  "正在換算你的人生時間……",
  "正在拆穿『才一點點』……",
  "數字沒有情緒，結果可能有。"
];

export function renderProcessingView() {
  const screen = createElement("section", { className: "screen processing-screen" });
  const box = createElement("div", { className: "processing-box" });
  const eyebrow = createElement("p", { className: "eyebrow", text: "正在計算" });
  const title = createElement("h1", {
    text: PROCESSING_LINES[Math.floor(Math.random() * PROCESSING_LINES.length)]
  });
  const copy = createElement("p", {
    className: "hero-copy",
    text: "公式正在工作，這次沒有靠感覺亂講。"
  });
  const dots = createElement("div", { className: "processing-dots", attrs: { "aria-hidden": "true" } });
  appendChildren(dots, createElement("span"), createElement("span"), createElement("span"));
  appendChildren(box, eyebrow, title, copy, dots);
  screen.append(box);
  return screen;
}
