import assert from "node:assert/strict";
import { calculateScenario } from "../js/calculators/calculator-registry.js";
import { addRealityLayer } from "../js/engines/reality-engine.js";
import { createMemoryHistory } from "../js/engines/repetition-engine.js";
import { PHRASES, getPhraseStats } from "../js/phrases/phrase-registry.js";

const FIXTURES = {
  purchase: { itemName: "新手機", price: 36900, monthlyIncome: 38000, weeklyHours: 45 },
  habit: { habitType: "smoking", costPerUse: 300, usesPerWeek: 7, monthlyIncome: 40000 },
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
    usesPerMonth: 1,
    durationValue: 24,
    durationUnit: "month"
  },
  saving: {
    targetAmount: 3000000,
    currentSavings: 400000,
    monthlySavings: 30000,
    deadlineYears: 3
  }
};

const HABIT_CATEGORIES = [
  "coffee", "drink", "smoking", "delivery", "lateNight",
  "gaming", "shopping", "taxi", "alcohol", "convenience"
];

function makeRandom(sequence) {
  let index = 0;
  return () => {
    const value = sequence[index % sequence.length];
    index += 1;
    return value;
  };
}

function assertResultShape(result, scenarioId) {
  assert.equal(result.cards.length, 3);
  assert.equal(result.reality.phraseIds.length, 4);
  assert.equal(new Set(result.reality.phraseIds).size, 4);
  assert.ok(result.reality.comparisons.length >= 1);
  assert.ok(result.reality.comparisons.length <= 3);

  const questionCard = result.cards[2];
  assert.equal(1 + questionCard.paragraphs.length, 3);
  const allText = result.cards
    .flatMap((card) => [card.title, card.primary, card.note, ...(card.paragraphs ?? [])])
    .filter(Boolean)
    .join(" ");
  assert.equal(/\{[a-zA-Z0-9]+\}/.test(allText), false, `${scenarioId} 不得殘留模板欄位`);
}

function assertConditionalResult(scenarioId, answers, prefix) {
  const result = addRealityLayer(calculateScenario(scenarioId, answers), {
    history: createMemoryHistory(),
    random: () => 0
  });
  assert.ok(
    result.reality.phraseIds.some((id) => id.startsWith(prefix)),
    `${prefix} 條件詞句應被優先選中`
  );
}

export function runRealityTests() {
  const stats = getPhraseStats();
  assert.equal(stats.total, 1040);
  assert.equal(stats.byScope.common, 300);
  assert.equal(stats.byScope.scenario, 432);
  assert.equal(stats.byScope.category, 308);
  assert.equal(new Set(PHRASES.map((phrase) => phrase.id)).size, PHRASES.length);
  assert.equal(new Set(PHRASES.map((phrase) => phrase.text)).size, PHRASES.length);

  const allowedPlaceholders = new Set([
    "itemName", "price", "workHoursRequired", "eightHourDays",
    "subscriptionName", "costPerUse", "monthlyGap"
  ]);
  PHRASES.forEach((phrase) => {
    assert.ok(["reframe", "question", "ending"].includes(phrase.stage));
    assert.ok(["common", "scenario", "category"].includes(phrase.scope));
    for (const match of phrase.text.matchAll(/\{([a-zA-Z0-9]+)\}/g)) {
      assert.ok(allowedPlaceholders.has(match[1]), `不支援的模板欄位：${match[1]}`);
    }
  });

  const phraseMap = new Map(PHRASES.map((phrase) => [phrase.id, phrase]));
  Object.entries(FIXTURES).forEach(([scenarioId, answers], fixtureIndex) => {
    const core = calculateScenario(scenarioId, answers);
    const result = addRealityLayer(core, {
      history: createMemoryHistory(),
      random: makeRandom([0.03 + fixtureIndex * 0.1, 0.41, 0.77, 0.92])
    });
    assertResultShape(result, scenarioId);

    result.reality.phraseIds.forEach((id) => {
      const phrase = phraseMap.get(id);
      assert.ok(phrase, `找不到詞句 ${id}`);
      if (phrase.scope === "category") {
        assert.equal(scenarioId, "habit");
        assert.ok(phrase.categories.includes(core.category));
      }
      if (phrase.scope === "scenario") {
        assert.ok(phrase.scenarioIds.includes(scenarioId));
      }
    });
  });

  HABIT_CATEGORIES.forEach((habitType, index) => {
    const core = calculateScenario("habit", {
      habitType,
      costPerUse: habitType === "smoking" ? 300 : 200,
      usesPerWeek: 5,
      monthlyIncome: 40000
    });
    const result = addRealityLayer(core, {
      history: createMemoryHistory(),
      random: makeRandom([index / 10, 0.22, 0.54, 0.86])
    });
    assertResultShape(result, `habit:${habitType}`);
    result.reality.phraseIds.forEach((id) => {
      const phrase = phraseMap.get(id);
      if (phrase.scope === "category") assert.deepEqual(phrase.categories, [habitType]);
    });
  });

  assertConditionalResult("purchase", {
    itemName: "高階電腦", price: 90000, monthlyIncome: 40000, weeklyHours: 40
  }, "conditional-purchase-income");
  assertConditionalResult("salary", {
    monthlyIncome: 42000,
    weeklyHours: 40,
    weeklyOvertime: 12,
    dailyCommuteHours: 3,
    workdaysPerWeek: 5
  }, "conditional-salary-drop");
  assertConditionalResult("subscription", {
    subscriptionName: "健身 App",
    billingCycle: "monthly",
    planCost: 599,
    usesPerMonth: 0,
    durationValue: 12,
    durationUnit: "month"
  }, "conditional-subscription-zero");
  assertConditionalResult("saving", {
    targetAmount: 2000000,
    currentSavings: 100000,
    monthlySavings: 15000,
    deadlineYears: 0
  }, "conditional-saving-no-deadline");
  assertConditionalResult("saving", {
    targetAmount: 100000,
    currentSavings: 120000,
    monthlySavings: 10000,
    deadlineYears: 1
  }, "conditional-saving-reached");
  assertConditionalResult("habit", FIXTURES.habit, "conditional-smoking-");

  const history = createMemoryHistory();
  const seen = new Set();
  for (let round = 0; round < 8; round += 1) {
    const core = calculateScenario("habit", FIXTURES.habit);
    const result = addRealityLayer(core, {
      history,
      random: makeRandom([round / 10, 0.23, 0.57, 0.83])
    });
    result.reality.phraseIds.forEach((id) => {
      assert.equal(seen.has(id), false, `近期詞句不應重複：${id}`);
      seen.add(id);
    });
  }
}
