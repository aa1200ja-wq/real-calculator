import { createPrimaryButton, createSecondaryButton } from "../components/action-buttons.js";
import { appendChildren, createElement } from "../utils/dom-utils.js";

function createMetricRows(rows = []) {
  const list = createElement("dl", { className: "metric-list" });
  rows.forEach(([label, value]) => {
    const row = createElement("div", { className: "metric-row" });
    appendChildren(
      row,
      createElement("dt", { text: label }),
      createElement("dd", { text: value })
    );
    list.append(row);
  });
  return list;
}

function createParagraphs(paragraphs = []) {
  const list = createElement("div", { className: "reality-questions" });
  paragraphs.slice(0, 2).forEach((text) => {
    list.append(createElement("p", { text }));
  });
  return list;
}

function createResultCard(card, index, isLast, actions) {
  const article = createElement("article", {
    className: `result-card${card.paragraphs ? " result-card--questions" : ""}`
  });
  appendChildren(
    article,
    createElement("p", { className: "eyebrow", text: card.eyebrow }),
    createElement("h2", { text: card.title }),
    createElement("strong", { className: "result-number", text: card.primary })
  );

  if (card.rows?.length) article.append(createMetricRows(card.rows));
  if (card.note) article.append(createElement("p", { className: "result-note", text: card.note }));
  if (card.paragraphs?.length) article.append(createParagraphs(card.paragraphs));

  if (isLast && actions) {
    const actionGroup = createElement("div", { className: "result-card-actions" });
    appendChildren(
      actionGroup,
      createPrimaryButton("再算一次", actions.onRestart),
      createSecondaryButton("換個情境", actions.onHome)
    );
    article.append(actionGroup);
  }

  article.setAttribute("aria-label", `結果卡 ${index + 1}`);
  article.dataset.resultIndex = String(index);
  return article;
}

function createCarousel(cardsData, actions) {
  const carousel = createElement("section", {
    className: "result-carousel",
    attrs: { "aria-label": "計算結果卡片" }
  });
  const viewport = createElement("div", { className: "result-viewport" });
  const track = createElement("div", { className: "result-track" });
  cardsData.forEach((card, index) => {
    const isLast = index === cardsData.length - 1;
    track.append(createResultCard(card, index, isLast, actions));
  });
  viewport.append(track);

  if (cardsData.length <= 1) {
    carousel.append(viewport);
    return carousel;
  }

  const controls = createElement("div", { className: "carousel-controls" });
  const previous = createElement("button", {
    className: "carousel-button",
    text: "←",
    attrs: { type: "button", "aria-label": "上一張結果" }
  });
  const dots = createElement("div", { className: "carousel-dots", attrs: { "aria-label": "結果卡進度" } });
  const dotButtons = cardsData.map((_, index) => {
    const dot = createElement("button", {
      className: "carousel-dot",
      attrs: {
        type: "button",
        "aria-label": `前往第 ${index + 1} 張結果`,
        "aria-current": index === 0 ? "true" : "false"
      }
    });
    dot.addEventListener("click", () => scrollToCard(index));
    dots.append(dot);
    return dot;
  });
  const next = createElement("button", {
    className: "carousel-button",
    text: "→",
    attrs: { type: "button", "aria-label": "下一張結果" }
  });

  let activeIndex = 0;
  function updateControls(index) {
    activeIndex = Math.max(0, Math.min(index, cardsData.length - 1));
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === cardsData.length - 1;
    dotButtons.forEach((dot, dotIndex) => {
      dot.setAttribute("aria-current", String(dotIndex === activeIndex));
    });
  }

  function scrollToCard(index) {
    const target = track.children[index];
    target?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    updateControls(index);
  }

  previous.addEventListener("click", () => scrollToCard(activeIndex - 1));
  next.addEventListener("click", () => scrollToCard(activeIndex + 1));

  let ticking = false;
  track.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const width = track.clientWidth || 1;
      updateControls(Math.round(track.scrollLeft / width));
      ticking = false;
    });
  }, { passive: true });

  appendChildren(controls, previous, dots, next);
  appendChildren(carousel, viewport, controls);
  updateControls(0);
  return carousel;
}

export function renderResultView({ scenario, result, calculationError, onRestart, onHome }) {
  const screen = createElement("section", { className: "screen screen--with-header result-screen" });
  const heading = createElement("div", { className: "result-heading" });
  appendChildren(
    heading,
    createElement("p", { className: "eyebrow", text: "計算完成" }),
    createElement("h1", { className: "result-title", text: scenario.title }),
    createElement("p", {
      className: "question-hint",
      text: "數字算完了。下面都是有根據的，不是亂嘴。"
    })
  );

  let resultContent;
  if (calculationError || !result) {
    const errorCard = createElement("article", { className: "result-card result-card--error" });
    appendChildren(
      errorCard,
      createElement("h2", { text: "這次沒有算成功" }),
      createElement("p", { text: calculationError ?? "請重新輸入資料。" })
    );
    resultContent = errorCard;
  } else {
    resultContent = createCarousel(result.cards.slice(0, 3), { onRestart, onHome });
  }

  if (calculationError || !result) {
    const footer = createElement("div", { className: "screen-footer result-actions" });
    appendChildren(
      footer,
      createPrimaryButton("再算一次", onRestart),
      createSecondaryButton("換個情境", onHome)
    );
    appendChildren(screen, heading, resultContent, footer);
    return screen;
  }

  appendChildren(screen, heading, resultContent);
  return screen;
}
