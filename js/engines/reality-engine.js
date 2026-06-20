import { getBurdenLevel, getRealityFlags, getToneForLevel } from "./burden-engine.js";
import { buildComparisons } from "./comparison-engine.js";
import { selectRealityPhrases } from "./phrase-engine.js";
import { getPhraseHistory, rememberPhrases } from "./repetition-engine.js";
import {
  formatCurrency,
  formatHours,
  formatNumber,
  formatPercent
} from "../utils/number-format.js";


function resolveTone(level, preference) {
  if (preference === "mild") return "mild";
  if (preference === "sharp") return level <= 1 ? "medium" : "sharp";
  return getToneForLevel(level);
}

const COMPARISON_TITLES = {
  purchase: "把價格換成你真的要付出的東西",
  habit: "把一年支出換成生活裡看得見的東西",
  salary: "把沒寫進薪資單的時間算回來",
  subscription: "把月費換成真正的單次成本",
  saving: "把目標差距換成每天要面對的數字"
};

function buildContext(result) {
  const { inputs, metrics } = result;
  return {
    subject: inputs.itemName ?? inputs.habitLabel ?? inputs.subscriptionName ?? "這件事",
    itemName: inputs.itemName ?? "這個東西",
    habitLabel: inputs.habitLabel ?? "這個習慣",
    subscriptionName: inputs.subscriptionName ?? "這個訂閱",
    price: formatCurrency(inputs.price),
    monthlyIncome: formatCurrency(inputs.monthlyIncome),
    annualCost: formatCurrency(metrics.annualCost),
    monthlyCost: formatCurrency(metrics.monthlyCost),
    tenYearCost: formatCurrency(metrics.tenYearCost),
    workHoursRequired: formatHours(metrics.workHoursRequired),
    eightHourDays: formatNumber(metrics.eightHourDays, 1),
    costPerUse: metrics.costPerUse === null
      ? "沒有使用紀錄"
      : formatCurrency(metrics.costPerUse),
    monthlyGap: metrics.monthlyGap === null
      ? "尚未設定"
      : formatCurrency(metrics.monthlyGap),
    incomeRatio: formatPercent(metrics.incomeRatio),
    hourlyDropRatio: formatPercent(metrics.hourlyDropRatio)
  };
}

function makeComparisonCard(result, comparisons, reframe) {
  const original = result.cards[1] ?? result.cards[0];
  if (comparisons.length === 0) {
    return { ...original, note: reframe?.renderedText ?? "" };
  }

  const [primary, ...rest] = comparisons;
  return {
    eyebrow: "荒謬但正確的換算",
    title: COMPARISON_TITLES[result.scenarioId],
    primary: primary.value,
    rows: rest.slice(0, 2).map((item) => [item.label, item.value]),
    note: reframe?.renderedText ?? primary.sentence
  };
}

function makeQuestionCard(questions) {
  const texts = questions.map((item) => item.renderedText).slice(0, 3);
  return {
    eyebrow: "現實反問",
    title: "數字沒有意見，換你回答",
    primary: texts[0] ?? "你覺得這樣值得嗎？",
    rows: [],
    paragraphs: texts.slice(1)
  };
}

function getHistoryAdapter(adapter) {
  if (adapter) return adapter;
  return {
    get: getPhraseHistory,
    remember: rememberPhrases
  };
}

export function addRealityLayer(coreResult, options = {}) {
  const level = getBurdenLevel(coreResult);
  const tone = options.tone ?? resolveTone(level, options.tonePreference);
  const flags = getRealityFlags(coreResult, level);
  const comparisons = buildComparisons(coreResult, 3);
  const history = getHistoryAdapter(options.history);
  const phraseResult = selectRealityPhrases({
    result: coreResult,
    level,
    tone,
    flags,
    comparisons,
    context: buildContext(coreResult),
    history: history.get(),
    random: options.random
  });
  history.remember(phraseResult.selected);

  return {
    ...coreResult,
    reality: {
      level,
      tone,
      flags: [...flags],
      comparisons,
      phraseIds: phraseResult.selected.map((phrase) => phrase.id)
    },
    cards: [
      coreResult.cards[0],
      makeComparisonCard(coreResult, comparisons, phraseResult.reframe),
      makeQuestionCard(phraseResult.questions)
    ].slice(0, 3)
  };
}
