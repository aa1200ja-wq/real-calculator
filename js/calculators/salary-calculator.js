import { WEEKS_PER_MONTH, roundTo, safeDivide } from "../utils/math-utils.js";
import { formatCurrency, formatHours, formatPercent } from "../utils/number-format.js";

export function calculateSalary(answers) {
  const monthlyRegularHours = answers.weeklyHours * WEEKS_PER_MONTH;
  const monthlyOvertimeHours = answers.weeklyOvertime * WEEKS_PER_MONTH;
  const monthlyCommuteHours = answers.dailyCommuteHours
    * answers.workdaysPerWeek
    * WEEKS_PER_MONTH;
  const monthlyOccupiedHours = monthlyRegularHours + monthlyOvertimeHours + monthlyCommuteHours;
  const bookHourly = safeDivide(answers.monthlyIncome, monthlyRegularHours);
  const timeHourly = safeDivide(answers.monthlyIncome, monthlyOccupiedHours);
  const hourlyDropRatio = bookHourly ? 1 - (timeHourly / bookHourly) : null;

  const metrics = {
    monthlyRegularHours: roundTo(monthlyRegularHours),
    monthlyOvertimeHours: roundTo(monthlyOvertimeHours),
    monthlyCommuteHours: roundTo(monthlyCommuteHours),
    monthlyOccupiedHours: roundTo(monthlyOccupiedHours),
    bookHourly: roundTo(bookHourly),
    timeHourly: roundTo(timeHourly),
    hourlyDropRatio: roundTo(hourlyDropRatio, 4)
  };

  return {
    scenarioId: "salary",
    category: "salary",
    inputs: { ...answers },
    metrics,
    cards: [
      {
        eyebrow: "帳面版本",
        title: "只算正式工時的時薪",
        primary: `${formatCurrency(metrics.bookHourly)}／小時`,
        rows: [["每月正式工時", formatHours(metrics.monthlyRegularHours)]]
      },
      {
        eyebrow: "生活版本",
        title: "把無薪加班與通勤算進去",
        primary: `${formatCurrency(metrics.timeHourly)}／小時`,
        rows: [
          ["每月被占用", formatHours(metrics.monthlyOccupiedHours)],
          ["時薪落差", formatPercent(metrics.hourlyDropRatio)]
        ]
      }
    ]
  };
}
