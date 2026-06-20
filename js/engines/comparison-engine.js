import { HABIT_COMPARISON_ORDER } from "../data/reference-values.js";
import { getPreferences } from "../core/preferences-store.js";
import { formatCurrency, formatNumber, formatPercent } from "../utils/number-format.js";

function describeReference(type, amount) {
  const reference = getPreferences().references[type];
  if (!reference || !Number.isFinite(amount) || amount <= 0) return null;
  const quantity = amount / reference.value;

  if (type === "downPayment") {
    if (quantity < 0.01) return null;
    return {
      type,
      quantity,
      label: "頭期款比例",
      value: formatPercent(quantity),
      sentence: `相當於你設定的 ${formatCurrency(reference.value)} 頭期款目標的 ${formatPercent(quantity)}`
    };
  }

  if (quantity >= 1) {
    const unit = {
      meal: "個便當",
      noodle: "包泡麵",
      coffee: "杯咖啡",
      dailyFood: "天伙食",
      phone: "支新手機",
      rent: "個月房租",
      trip: "趟國內旅行"
    }[type];
    return {
      type,
      quantity,
      label: `${formatCurrency(reference.value)} ${reference.label}`,
      value: `${formatNumber(quantity, quantity >= 100 ? 0 : 1)} ${unit}`,
      sentence: `約等於 ${formatNumber(quantity, quantity >= 100 ? 0 : 1)} ${unit}`
    };
  }

  if (quantity >= 0.25) {
    const percent = formatPercent(quantity, 0);
    return {
      type,
      quantity,
      label: `${formatCurrency(reference.value)} ${reference.label}`,
      value: percent,
      sentence: `已經是 ${formatCurrency(reference.value)} ${reference.label}的 ${percent}`
    };
  }

  return null;
}

function scoreComparison(item, preferredTypes) {
  const preferenceIndex = preferredTypes.indexOf(item.type);
  const preferenceScore = preferenceIndex < 0 ? 0 : (preferredTypes.length - preferenceIndex) * 10;
  const quantityScore = item.quantity >= 1 && item.quantity <= 500 ? 8 : 3;
  return preferenceScore + quantityScore;
}

function buildReferenceComparisons(amount, preferredTypes) {
  return preferredTypes
    .map((type) => describeReference(type, amount))
    .filter(Boolean)
    .map((item) => ({ ...item, score: scoreComparison(item, preferredTypes) }))
    .sort((a, b) => b.score - a.score);
}

function purchaseComparisons(result) {
  const { price } = result.inputs;
  const { workHoursRequired, eightHourDays, incomeRatio } = result.metrics;
  return [
    {
      type: "workHours",
      label: "工作時間",
      value: `${formatNumber(workHoursRequired, 1)} 小時`,
      sentence: `約要工作 ${formatNumber(workHoursRequired, 1)} 小時`,
      score: 100
    },
    {
      type: "workDays",
      label: "8 小時工作日",
      value: `${formatNumber(eightHourDays, 1)} 天`,
      sentence: `等於 ${formatNumber(eightHourDays, 1)} 個完整工作日`,
      score: 95
    },
    {
      type: "incomeRatio",
      label: "單月收入比例",
      value: formatPercent(incomeRatio),
      sentence: `吃掉單月收入的 ${formatPercent(incomeRatio)}`,
      score: 90
    },
    ...buildReferenceComparisons(price, ["phone", "rent", "trip"])
  ];
}

function habitComparisons(result) {
  const preferred = HABIT_COMPARISON_ORDER[result.category] ?? ["meal", "phone", "trip"];
  const comparisons = buildReferenceComparisons(result.metrics.annualCost, preferred);
  comparisons.push({
    type: "incomeMonths",
    label: "月薪份量",
    value: `${formatNumber(result.metrics.annualIncomeMonths, 2)} 個月`,
    sentence: `相當於 ${formatNumber(result.metrics.annualIncomeMonths, 2)} 個月薪水`,
    score: 30
  });
  return comparisons.sort((a, b) => b.score - a.score);
}

function salaryComparisons(result) {
  const yearlyCommute = result.metrics.monthlyCommuteHours * 12;
  const yearlyOvertime = result.metrics.monthlyOvertimeHours * 12;
  return [
    {
      type: "hourlyDrop",
      label: "時薪落差",
      value: formatPercent(result.metrics.hourlyDropRatio),
      sentence: `把通勤與無薪加班算進去後，時薪少了 ${formatPercent(result.metrics.hourlyDropRatio)}`,
      score: 100
    },
    {
      type: "yearlyCommute",
      label: "一年通勤",
      value: `${formatNumber(yearlyCommute, 0)} 小時`,
      sentence: `一年光通勤就用掉約 ${formatNumber(yearlyCommute, 0)} 小時`,
      score: 90
    },
    {
      type: "yearlyOvertime",
      label: "一年無薪加班",
      value: `${formatNumber(yearlyOvertime, 0)} 小時`,
      sentence: `一年無薪加班約 ${formatNumber(yearlyOvertime, 0)} 小時`,
      score: yearlyOvertime > 0 ? 85 : 10
    }
  ].filter((item) => item.type !== "yearlyOvertime" || yearlyOvertime > 0);
}

function subscriptionComparisons(result) {
  const { annualCost, totalPaid, costPerUse, totalUses } = result.metrics;
  const comparisons = buildReferenceComparisons(annualCost, ["meal", "coffee", "phone", "trip"]);
  comparisons.unshift({
    type: "costPerUse",
    label: "單次使用成本",
    value: costPerUse === null ? "沒有使用" : `${formatCurrency(costPerUse)}／次`,
    sentence: costPerUse === null
      ? "使用次數是 0，這筆訂閱目前只剩扣款功能"
      : `每次實際使用約 ${formatCurrency(costPerUse)}`,
    score: 100
  });
  comparisons.push({
    type: "totalPaid",
    label: "累積付款",
    value: formatCurrency(totalPaid),
    sentence: `目前累積已付 ${formatCurrency(totalPaid)}，共使用 ${formatNumber(totalUses, 0)} 次`,
    score: 80
  });
  return comparisons;
}

function savingComparisons(result) {
  const { remaining, monthlyGap, monthsAtCurrentPace } = result.metrics;
  const comparisons = buildReferenceComparisons(remaining, ["phone", "trip", "rent", "downPayment"]);
  if (monthlyGap !== null && monthlyGap > 0) {
    comparisons.unshift({
      type: "dailyGap",
      label: "每天還差",
      value: formatCurrency(monthlyGap / 30),
      sentence: `要如期完成，平均每天還要多留下 ${formatCurrency(monthlyGap / 30)}`,
      score: 100
    });
  }
  if (monthsAtCurrentPace !== null) {
    comparisons.push({
      type: "currentPace",
      label: "目前速度",
      value: `${formatNumber(monthsAtCurrentPace, 0)} 個月`,
      sentence: `照現在速度，還要約 ${formatNumber(monthsAtCurrentPace, 0)} 個月`,
      score: 90
    });
  }
  return comparisons;
}

const HANDLERS = {
  purchase: purchaseComparisons,
  habit: habitComparisons,
  salary: salaryComparisons,
  subscription: subscriptionComparisons,
  saving: savingComparisons
};

export function buildComparisons(result, limit = 3) {
  const handler = HANDLERS[result.scenarioId];
  const comparisons = handler ? handler(result) : [];
  const unique = [];
  const seen = new Set();
  comparisons.forEach((item) => {
    if (!item || seen.has(item.type) || unique.length >= limit) return;
    seen.add(item.type);
    unique.push(item);
  });
  return unique;
}
