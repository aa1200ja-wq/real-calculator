import { calculateHabit } from "./habit-calculator.js";
import { calculatePurchase } from "./purchase-calculator.js";
import { calculateSalary } from "./salary-calculator.js";
import { calculateSaving } from "./saving-calculator.js";
import { calculateSubscription } from "./subscription-calculator.js";

const CALCULATORS = {
  purchase: calculatePurchase,
  habit: calculateHabit,
  salary: calculateSalary,
  subscription: calculateSubscription,
  saving: calculateSaving
};

export function calculateScenario(scenarioId, answers) {
  const calculator = CALCULATORS[scenarioId];
  if (!calculator) throw new Error(`找不到情境計算器：${scenarioId}`);
  return calculator(answers);
}
