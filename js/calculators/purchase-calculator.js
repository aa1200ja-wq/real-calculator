import { WEEKS_PER_MONTH, roundTo, safeDivide } from "../utils/math-utils.js";
import {
  formatCurrency,
  formatHours,
  formatNumber,
  formatPercent
} from "../utils/number-format.js";

export function calculatePurchase(answers) {
  const monthlyWorkHours = answers.weeklyHours * WEEKS_PER_MONTH;
  const hourlyIncome = safeDivide(answers.monthlyIncome, monthlyWorkHours);
  const workHoursRequired = safeDivide(answers.price, hourlyIncome);
  const eightHourDays = safeDivide(workHoursRequired, 8);
  const incomeRatio = safeDivide(answers.price, answers.monthlyIncome);

  const metrics = {
    monthlyWorkHours: roundTo(monthlyWorkHours),
    hourlyIncome: roundTo(hourlyIncome),
    workHoursRequired: roundTo(workHoursRequired),
    eightHourDays: roundTo(eightHourDays),
    incomeRatio: roundTo(incomeRatio, 4)
  };

  return {
    scenarioId: "purchase",
    category: "purchase",
    inputs: { ...answers },
    metrics,
    cards: [
      {
        eyebrow: "核心數字",
        title: `${answers.itemName} 要你付出的不只是一筆錢`,
        primary: formatCurrency(answers.price),
        rows: [
          ["約需工作", formatHours(metrics.workHoursRequired)],
          ["以 8 小時工作日計", `${formatNumber(metrics.eightHourDays, 1)} 天`]
        ]
      },
      {
        eyebrow: "收入比例",
        title: "它占你一個月收入多少",
        primary: formatPercent(metrics.incomeRatio),
        rows: [
          ["推算時薪", formatCurrency(metrics.hourlyIncome)],
          ["每月平均工時", formatHours(metrics.monthlyWorkHours)]
        ]
      }
    ]
  };
}
