import { habitScenario } from "./habit-scenario.js";
import { purchaseScenario } from "./purchase-scenario.js";
import { salaryScenario } from "./salary-scenario.js";
import { savingScenario } from "./saving-scenario.js";
import { subscriptionScenario } from "./subscription-scenario.js";

export const SCENARIOS = [
  purchaseScenario,
  habitScenario,
  salaryScenario,
  subscriptionScenario,
  savingScenario
];

export function getScenarioById(id) {
  return SCENARIOS.find((scenario) => scenario.id === id) ?? null;
}
