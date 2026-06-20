import { CALENDAR_WEEKS_PER_YEAR, roundTo, safeDivide } from "../utils/math-utils.js";
import { formatCurrency, formatPercent } from "../utils/number-format.js";

const HABIT_LABELS = {
  coffee: "咖啡",
  drink: "飲料",
  smoking: "香菸",
  delivery: "外送",
  lateNight: "宵夜",
  gaming: "手遊課金",
  shopping: "網購",
  taxi: "計程車",
  alcohol: "酒精飲品",
  convenience: "便利商店消費"
};

export function calculateHabit(answers) {
  const weeklyCost = answers.costPerUse * answers.usesPerWeek;
  const annualCost = weeklyCost * CALENDAR_WEEKS_PER_YEAR;
  const monthlyCost = annualCost / 12;
  const fiveYearCost = annualCost * 5;
  const tenYearCost = annualCost * 10;
  const monthlyIncomeRatio = safeDivide(monthlyCost, answers.monthlyIncome);
  const annualIncomeMonths = safeDivide(annualCost, answers.monthlyIncome);

  const metrics = {
    weeklyCost: roundTo(weeklyCost),
    monthlyCost: roundTo(monthlyCost),
    annualCost: roundTo(annualCost),
    fiveYearCost: roundTo(fiveYearCost),
    tenYearCost: roundTo(tenYearCost),
    monthlyIncomeRatio: roundTo(monthlyIncomeRatio, 4),
    annualIncomeMonths: roundTo(annualIncomeMonths, 2)
  };

  const habitLabel = HABIT_LABELS[answers.habitType] ?? "這個習慣";
  return {
    scenarioId: "habit",
    category: answers.habitType,
    inputs: { ...answers, habitLabel },
    metrics,
    cards: [
      {
        eyebrow: "一年累積",
        title: `${habitLabel}沒有每天都很小`,
        primary: formatCurrency(metrics.annualCost),
        rows: [
          ["每月約", formatCurrency(metrics.monthlyCost)],
          ["五年約", formatCurrency(metrics.fiveYearCost)],
          ["十年約", formatCurrency(metrics.tenYearCost)]
        ]
      },
      {
        eyebrow: "收入負擔",
        title: "它每個月固定拿走多少",
        primary: formatPercent(metrics.monthlyIncomeRatio),
        rows: [
          ["一年相當於月薪", `${metrics.annualIncomeMonths} 個月`],
          ["每週花費", formatCurrency(metrics.weeklyCost)]
        ]
      }
    ]
  };
}
