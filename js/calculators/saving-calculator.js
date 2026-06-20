import { monthsToDate, roundTo, safeDivide } from "../utils/math-utils.js";
import {
  formatCurrency,
  formatDate,
  formatMonths
} from "../utils/number-format.js";

export function calculateSaving(answers) {
  const remaining = Math.max(answers.targetAmount - answers.currentSavings, 0);
  const monthsAtCurrentPace = remaining === 0
    ? 0
    : safeDivide(remaining, answers.monthlySavings);
  const completionDate = monthsAtCurrentPace === null
    ? null
    : monthsToDate(monthsAtCurrentPace);
  const deadlineMonths = answers.deadlineYears > 0 ? answers.deadlineYears * 12 : null;
  const requiredMonthly = deadlineMonths ? remaining / deadlineMonths : null;
  const monthlyGap = requiredMonthly === null
    ? null
    : Math.max(requiredMonthly - answers.monthlySavings, 0);

  const metrics = {
    remaining: roundTo(remaining),
    monthsAtCurrentPace: monthsAtCurrentPace === null ? null : roundTo(monthsAtCurrentPace),
    completionDate,
    deadlineMonths,
    requiredMonthly: requiredMonthly === null ? null : roundTo(requiredMonthly),
    monthlyGap: monthlyGap === null ? null : roundTo(monthlyGap)
  };

  const paceText = metrics.monthsAtCurrentPace === null
    ? "每月存 0 元，目前不會抵達"
    : formatMonths(metrics.monthsAtCurrentPace);
  const deadlineRows = metrics.requiredMonthly === null
    ? [["尚未設定期限", "先看目前速度"]]
    : [
        ["期限內每月要存", formatCurrency(metrics.requiredMonthly)],
        ["每月還差", formatCurrency(metrics.monthlyGap)]
      ];

  return {
    scenarioId: "saving",
    category: "saving",
    inputs: { ...answers },
    metrics,
    cards: [
      {
        eyebrow: "目前速度",
        title: "照現在這樣要多久",
        primary: paceText,
        rows: [
          ["還差", formatCurrency(metrics.remaining)],
          ["預計完成", metrics.completionDate ? formatDate(metrics.completionDate) : "目前不會發生"]
        ]
      },
      {
        eyebrow: "期限差距",
        title: answers.deadlineYears > 0 ? `${answers.deadlineYears} 年內完成需要什麼` : "你沒有設定期限",
        primary: metrics.requiredMonthly === null ? "不急，但也不會自己變快" : formatCurrency(metrics.requiredMonthly),
        rows: deadlineRows
      }
    ]
  };
}
