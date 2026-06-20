import { conditionalPhrases } from "./conditional-phrases.js";
import { commonEndings } from "./common/common-endings.js";
import { commonQuestions } from "./common/common-questions.js";
import { commonReframes } from "./common/common-reframes.js";
import { purchaseEndings, purchaseQuestions, purchaseReframes } from "./scenarios/purchase-phrases.js";
import { salaryEndings, salaryQuestions, salaryReframes } from "./scenarios/salary-phrases.js";
import { savingEndings, savingQuestions, savingReframes } from "./scenarios/saving-phrases.js";
import { subscriptionEndings, subscriptionQuestions, subscriptionReframes } from "./scenarios/subscription-phrases.js";
import { alcoholEndings, alcoholQuestions, alcoholReframes } from "./habits/alcohol-phrases.js";
import { coffeeEndings, coffeeQuestions, coffeeReframes } from "./habits/coffee-phrases.js";
import { convenienceEndings, convenienceQuestions, convenienceReframes } from "./habits/convenience-phrases.js";
import { deliveryEndings, deliveryQuestions, deliveryReframes } from "./habits/delivery-phrases.js";
import { drinkEndings, drinkQuestions, drinkReframes } from "./habits/drink-phrases.js";
import { gamingEndings, gamingQuestions, gamingReframes } from "./habits/gaming-phrases.js";
import { lateNightEndings, lateNightQuestions, lateNightReframes } from "./habits/lateNight-phrases.js";
import { shoppingEndings, shoppingQuestions, shoppingReframes } from "./habits/shopping-phrases.js";
import { smokingEndings, smokingQuestions, smokingReframes } from "./habits/smoking-phrases.js";
import { taxiEndings, taxiQuestions, taxiReframes } from "./habits/taxi-phrases.js";

export const PHRASES = Object.freeze([
  ...conditionalPhrases,
  ...commonReframes,
  ...commonQuestions,
  ...commonEndings,
  ...purchaseReframes,
  ...purchaseQuestions,
  ...purchaseEndings,
  ...salaryReframes,
  ...salaryQuestions,
  ...salaryEndings,
  ...subscriptionReframes,
  ...subscriptionQuestions,
  ...subscriptionEndings,
  ...savingReframes,
  ...savingQuestions,
  ...savingEndings,
  ...coffeeReframes,
  ...coffeeQuestions,
  ...coffeeEndings,
  ...drinkReframes,
  ...drinkQuestions,
  ...drinkEndings,
  ...smokingReframes,
  ...smokingQuestions,
  ...smokingEndings,
  ...deliveryReframes,
  ...deliveryQuestions,
  ...deliveryEndings,
  ...lateNightReframes,
  ...lateNightQuestions,
  ...lateNightEndings,
  ...gamingReframes,
  ...gamingQuestions,
  ...gamingEndings,
  ...shoppingReframes,
  ...shoppingQuestions,
  ...shoppingEndings,
  ...taxiReframes,
  ...taxiQuestions,
  ...taxiEndings,
  ...alcoholReframes,
  ...alcoholQuestions,
  ...alcoholEndings,
  ...convenienceReframes,
  ...convenienceQuestions,
  ...convenienceEndings
]);

export function getPhraseStats() {
  return PHRASES.reduce((stats, phrase) => {
    stats.total += 1;
    stats.byStage[phrase.stage] = (stats.byStage[phrase.stage] ?? 0) + 1;
    stats.byScope[phrase.scope] = (stats.byScope[phrase.scope] ?? 0) + 1;
    return stats;
  }, { total: 0, byStage: {}, byScope: {} });
}
