export const DEFAULT_REFERENCE_VALUES = Object.freeze({
  meal: { label: "便當", value: 120, unit: "元" },
  noodle: { label: "泡麵", value: 50, unit: "元" },
  coffee: { label: "咖啡", value: 150, unit: "元" },
  dailyFood: { label: "一天伙食", value: 350, unit: "元" },
  phone: { label: "新手機", value: 36500, unit: "元" },
  rent: { label: "月租", value: 15000, unit: "元" },
  trip: { label: "國內旅行", value: 20000, unit: "元" },
  downPayment: { label: "頭期款目標", value: 1000000, unit: "元" }
});

export const HABIT_COMPARISON_ORDER = Object.freeze({
  coffee: ["meal", "dailyFood", "trip", "phone"],
  drink: ["meal", "noodle", "dailyFood", "trip"],
  smoking: ["phone", "downPayment", "rent", "trip"],
  delivery: ["meal", "rent", "trip", "phone"],
  lateNight: ["meal", "dailyFood", "trip", "noodle"],
  gaming: ["phone", "trip", "rent", "downPayment"],
  shopping: ["phone", "rent", "trip", "meal"],
  taxi: ["trip", "rent", "meal", "phone"],
  alcohol: ["trip", "meal", "rent", "phone"],
  convenience: ["meal", "noodle", "phone", "dailyFood"]
});
