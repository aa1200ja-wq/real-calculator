import assert from "node:assert/strict";
import { validateQuestion } from "../js/engines/validation-engine.js";
import { getScenarioById } from "../js/scenarios/scenario-registry.js";

export function runValidationTests() {
  const purchase = getScenarioById("purchase");
  const validPurchase = validateQuestion(purchase.questions[0], {
    itemName: "新手機",
    price: "36,900"
  });
  assert.equal(validPurchase.valid, true);
  assert.equal(validPurchase.values.price, 36900);

  const invalidPurchase = validateQuestion(purchase.questions[0], {
    itemName: "",
    price: -1
  });
  assert.equal(invalidPurchase.valid, false);
  assert.ok(invalidPurchase.errors.itemName);
  assert.ok(invalidPurchase.errors.price);

  const salary = getScenarioById("salary");
  const impossibleHours = validateQuestion(salary.questions[1], {
    weeklyHours: 160,
    weeklyOvertime: 20
  });
  assert.equal(impossibleHours.valid, false);
  assert.ok(impossibleHours.errors.weeklyOvertime);


  const impossibleWeek = validateQuestion(
    salary.questions[2],
    { dailyCommuteHours: 10, workdaysPerWeek: 7 },
    { weeklyHours: 100, weeklyOvertime: 10 }
  );
  assert.equal(impossibleWeek.valid, false);
  assert.ok(impossibleWeek.errors.dailyCommuteHours);

  const habit = getScenarioById("habit");
  const wrongChoice = validateQuestion(habit.questions[0], {
    habitType: "unknown",
    costPerUse: 100
  });
  assert.equal(wrongChoice.valid, false);
  assert.ok(wrongChoice.errors.habitType);

  const saving = getScenarioById("saving");
  const completedTarget = validateQuestion(saving.questions[0], {
    targetAmount: 100000,
    currentSavings: 200000
  });
  assert.equal(completedTarget.valid, true);

  const zeroDeadline = validateQuestion(saving.questions[2], {
    deadlineYears: 0
  });
  assert.equal(zeroDeadline.valid, true);
  assert.equal(zeroDeadline.values.deadlineYears, 0);
}
