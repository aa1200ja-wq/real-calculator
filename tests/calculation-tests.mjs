import assert from "node:assert/strict";
import { calculateHabit } from "../js/calculators/habit-calculator.js";
import { calculatePurchase } from "../js/calculators/purchase-calculator.js";
import { calculateSalary } from "../js/calculators/salary-calculator.js";
import { calculateSaving } from "../js/calculators/saving-calculator.js";
import { calculateSubscription } from "../js/calculators/subscription-calculator.js";

function closeTo(actual, expected, tolerance = 0.02) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} 應接近 ${expected}`);
}

export function runCalculationTests() {
  const purchase = calculatePurchase({
    itemName: "手機",
    price: 36900,
    monthlyIncome: 38000,
    weeklyHours: 45
  });
  closeTo(purchase.metrics.monthlyWorkHours, 195);
  closeTo(purchase.metrics.hourlyIncome, 194.87);
  closeTo(purchase.metrics.workHoursRequired, 189.36);
  closeTo(purchase.metrics.incomeRatio, 0.9711, 0.0001);

  const habit = calculateHabit({
    habitType: "smoking",
    costPerUse: 300,
    usesPerWeek: 7,
    monthlyIncome: 40000
  });
  assert.equal(habit.metrics.annualCost, 109500);
  assert.equal(habit.metrics.fiveYearCost, 547500);
  closeTo(habit.metrics.monthlyCost, 9125);
  closeTo(habit.metrics.monthlyIncomeRatio, 0.2281, 0.0001);

  const salary = calculateSalary({
    monthlyIncome: 42000,
    weeklyHours: 40,
    weeklyOvertime: 5,
    dailyCommuteHours: 2,
    workdaysPerWeek: 5
  });
  closeTo(salary.metrics.bookHourly, 242.31);
  closeTo(salary.metrics.monthlyOccupiedHours, 238.33);
  closeTo(salary.metrics.timeHourly, 176.22);

  const subscription = calculateSubscription({
    subscriptionName: "影音",
    billingCycle: "yearly",
    planCost: 4788,
    usesPerMonth: 1,
    durationValue: 2,
    durationUnit: "year"
  });
  assert.equal(subscription.metrics.monthlyCost, 399);
  assert.equal(subscription.metrics.totalPaid, 9576);
  assert.equal(subscription.metrics.totalUses, 24);
  assert.equal(subscription.metrics.costPerUse, 399);

  const unusedSubscription = calculateSubscription({
    subscriptionName: "沒開過",
    billingCycle: "monthly",
    planCost: 399,
    usesPerMonth: 0,
    durationValue: 3,
    durationUnit: "month"
  });
  assert.equal(unusedSubscription.metrics.costPerUse, null);

  const saving = calculateSaving({
    targetAmount: 3000000,
    currentSavings: 400000,
    monthlySavings: 30000,
    deadlineYears: 3
  });
  closeTo(saving.metrics.remaining, 2600000);
  closeTo(saving.metrics.monthsAtCurrentPace, 86.67);
  closeTo(saving.metrics.requiredMonthly, 72222.22);
  closeTo(saving.metrics.monthlyGap, 42222.22);

  const zeroSaving = calculateSaving({
    targetAmount: 100000,
    currentSavings: 0,
    monthlySavings: 0,
    deadlineYears: 0
  });
  assert.equal(zeroSaving.metrics.monthsAtCurrentPace, null);
  assert.equal(zeroSaving.metrics.completionDate, null);
}
