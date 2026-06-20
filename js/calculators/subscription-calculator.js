import { roundTo, safeDivide } from "../utils/math-utils.js";
import { formatCurrency, formatNumber } from "../utils/number-format.js";

export function calculateSubscription(answers) {
  const monthlyCost = answers.billingCycle === "yearly"
    ? answers.planCost / 12
    : answers.planCost;
  const annualCost = monthlyCost * 12;
  const durationMonths = answers.durationUnit === "year"
    ? answers.durationValue * 12
    : answers.durationValue;
  const totalPaid = monthlyCost * durationMonths;
  const totalUses = answers.usesPerMonth * durationMonths;
  const costPerUse = safeDivide(totalPaid, totalUses);

  const metrics = {
    monthlyCost: roundTo(monthlyCost),
    annualCost: roundTo(annualCost),
    durationMonths: roundTo(durationMonths),
    totalPaid: roundTo(totalPaid),
    totalUses: roundTo(totalUses),
    costPerUse: costPerUse === null ? null : roundTo(costPerUse)
  };

  const perUseText = metrics.costPerUse === null
    ? "沒有使用，單次成本算不出來"
    : `${formatCurrency(metrics.costPerUse)}／次`;

  return {
    scenarioId: "subscription",
    category: "subscription",
    inputs: { ...answers },
    metrics,
    cards: [
      {
        eyebrow: "訂閱累積",
        title: `${answers.subscriptionName} 已經收了多少`,
        primary: formatCurrency(metrics.totalPaid),
        rows: [
          ["每月平均", formatCurrency(metrics.monthlyCost)],
          ["一年", formatCurrency(metrics.annualCost)]
        ]
      },
      {
        eyebrow: "實際使用",
        title: "每次打開到底多少錢",
        primary: perUseText,
        rows: [
          ["累積使用", `${formatNumber(metrics.totalUses, 0)} 次`],
          ["已訂閱", `${formatNumber(metrics.durationMonths, 0)} 個月`]
        ]
      }
    ]
  };
}
