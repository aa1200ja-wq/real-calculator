import assert from "node:assert/strict";
import { calculateScenario } from "../js/calculators/calculator-registry.js";
import { SCENARIOS } from "../js/scenarios/scenario-registry.js";

const FIXTURES = {
  purchase: {
    itemName: "新手機",
    price: 36900,
    monthlyIncome: 38000,
    weeklyHours: 45
  },
  habit: {
    habitType: "coffee",
    costPerUse: 200,
    usesPerWeek: 5,
    monthlyIncome: 40000
  },
  salary: {
    monthlyIncome: 42000,
    weeklyHours: 40,
    weeklyOvertime: 5,
    dailyCommuteHours: 2,
    workdaysPerWeek: 5
  },
  subscription: {
    subscriptionName: "影音平台",
    billingCycle: "monthly",
    planCost: 399,
    usesPerMonth: 3,
    durationValue: 12,
    durationUnit: "month"
  },
  saving: {
    targetAmount: 3000000,
    currentSavings: 400000,
    monthlySavings: 30000,
    deadlineYears: 3
  }
};

export function runStructureTests() {
  assert.equal(SCENARIOS.length, 5);

  SCENARIOS.forEach((scenario) => {
    assert.equal(scenario.questions.length, 3, `${scenario.id} 必須維持三題`);
    const fieldIds = scenario.questions.flatMap((question) => question.fields.map((field) => field.id));
    assert.equal(new Set(fieldIds).size, fieldIds.length, `${scenario.id} 欄位ID不可重複`);

    const result = calculateScenario(scenario.id, FIXTURES[scenario.id]);
    assert.equal(result.scenarioId, scenario.id);
    assert.ok(result.metrics && typeof result.metrics === "object");
    assert.ok(result.cards.length >= 1 && result.cards.length <= 3);
    result.cards.forEach((card) => {
      assert.equal(typeof card.title, "string");
      assert.equal(typeof card.primary, "string");
      assert.ok(Array.isArray(card.rows));
    });
  });
}
