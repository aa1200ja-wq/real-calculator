import { clamp } from "../utils/math-utils.js";

function purchaseLevel(result) {
  const { incomeRatio = 0, workHoursRequired = 0 } = result.metrics;
  if (incomeRatio <= 0.05 && workHoursRequired <= 8) return 1;
  if (incomeRatio <= 0.15 && workHoursRequired <= 24) return 2;
  if (incomeRatio <= 0.4 && workHoursRequired <= 80) return 3;
  if (incomeRatio <= 1 && workHoursRequired <= 200) return 4;
  return 5;
}

function habitLevel(result) {
  const { monthlyIncomeRatio = 0, annualIncomeMonths = 0 } = result.metrics;
  if (monthlyIncomeRatio <= 0.01 && annualIncomeMonths <= 0.15) return 1;
  if (monthlyIncomeRatio <= 0.03 && annualIncomeMonths <= 0.4) return 2;
  if (monthlyIncomeRatio <= 0.08 && annualIncomeMonths <= 1) return 3;
  if (monthlyIncomeRatio <= 0.2 && annualIncomeMonths <= 2.5) return 4;
  return 5;
}

function salaryLevel(result) {
  const { hourlyDropRatio = 0, monthlyOccupiedHours = 0 } = result.metrics;
  if (hourlyDropRatio <= 0.05 && monthlyOccupiedHours <= 190) return 1;
  if (hourlyDropRatio <= 0.15 && monthlyOccupiedHours <= 210) return 2;
  if (hourlyDropRatio <= 0.3 && monthlyOccupiedHours <= 240) return 3;
  if (hourlyDropRatio <= 0.45 && monthlyOccupiedHours <= 280) return 4;
  return 5;
}

function subscriptionLevel(result) {
  const { annualCost = 0, costPerUse, totalUses = 0 } = result.metrics;
  if (totalUses === 0 || costPerUse === null) return 5;
  if (costPerUse <= 80 && annualCost <= 2000) return 1;
  if (costPerUse <= 200 && annualCost <= 5000) return 2;
  if (costPerUse <= 500 && annualCost <= 10000) return 3;
  if (costPerUse <= 1500) return 4;
  return 5;
}

function savingLevel(result) {
  const { remaining, monthsAtCurrentPace, monthlyGap } = result.metrics;
  const { monthlySavings, deadlineYears } = result.inputs;
  if (remaining === 0) return 1;
  if (!monthlySavings || monthsAtCurrentPace === null) return 5;

  if (deadlineYears > 0) {
    const gapRatio = monthlyGap / monthlySavings;
    if (gapRatio <= 0) return 1;
    if (gapRatio <= 0.25) return 2;
    if (gapRatio <= 0.75) return 3;
    if (gapRatio <= 1.5) return 4;
    return 5;
  }

  if (monthsAtCurrentPace <= 12) return 1;
  if (monthsAtCurrentPace <= 36) return 2;
  if (monthsAtCurrentPace <= 60) return 3;
  if (monthsAtCurrentPace <= 120) return 4;
  return 5;
}

const LEVEL_HANDLERS = {
  purchase: purchaseLevel,
  habit: habitLevel,
  salary: salaryLevel,
  subscription: subscriptionLevel,
  saving: savingLevel
};

export function getBurdenLevel(result) {
  const handler = LEVEL_HANDLERS[result.scenarioId];
  return clamp(handler ? handler(result) : 3, 1, 5);
}

export function getToneForLevel(level) {
  if (level <= 1) return "mild";
  if (level <= 3) return "medium";
  return "sharp";
}

export function getRealityFlags(result, level) {
  const flags = new Set([`level-${level}`, result.scenarioId, result.category]);
  const metrics = result.metrics;
  if (metrics.totalUses === 0) flags.add("zero-usage");
  if (metrics.remaining === 0) flags.add("already-reached");
  if (result.inputs.deadlineYears === 0) flags.add("no-deadline");
  if ((metrics.hourlyDropRatio ?? 0) >= 0.3) flags.add("large-hourly-drop");
  if ((metrics.annualCost ?? 0) >= 100000) flags.add("six-figure-year");
  if ((metrics.tenYearCost ?? 0) >= 1000000) flags.add("million-decade");
  if ((metrics.incomeRatio ?? 0) >= 1) flags.add("over-monthly-income");
  return flags;
}
