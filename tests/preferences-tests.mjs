import assert from "node:assert/strict";
import {
  getPreferences,
  resetPreferences,
  setReferenceValue,
  setTone
} from "../js/core/preferences-store.js";
import { buildComparisons } from "../js/engines/comparison-engine.js";
import { calculateScenario } from "../js/calculators/calculator-registry.js";

export function runPreferencesTests() {
  resetPreferences();
  assert.equal(getPreferences().tone, "medium");

  setTone("sharp");
  assert.equal(getPreferences().tone, "sharp");

  setTone("not-valid");
  assert.equal(getPreferences().tone, "medium");

  setReferenceValue("phone", 50000);
  assert.equal(getPreferences().references.phone.value, 50000);

  const result = calculateScenario("habit", {
    habitType: "smoking",
    costPerUse: 300,
    usesPerWeek: 7,
    monthlyIncome: 40000
  });
  const comparisons = buildComparisons(result, 3);
  const phone = comparisons.find((item) => item.type === "phone");
  assert.ok(phone);
  assert.match(phone.label, /50,000/);

  resetPreferences();
}
