const habitOptions = [
  { label: "咖啡", value: "coffee", icon: "☕" },
  { label: "飲料", value: "drink", icon: "🥤" },
  { label: "香菸", value: "smoking", icon: "🚬" },
  { label: "外送", value: "delivery", icon: "🛵" },
  { label: "宵夜", value: "lateNight", icon: "🍜" },
  { label: "手遊課金", value: "gaming", icon: "🎮" },
  { label: "網購", value: "shopping", icon: "📦" },
  { label: "計程車", value: "taxi", icon: "🚕" },
  { label: "酒精飲品", value: "alcohol", icon: "🍺" },
  { label: "便利商店", value: "convenience", icon: "🏪" }
];

export const habitScenario = {
  id: "habit",
  category: "recurring-habit",
  icon: "☕",
  title: "這個習慣一年花多少？",
  subtitle: "每天一點點，一年到底有多大包？",
  questions: [
    {
      id: "habit",
      title: "你想算哪個習慣？",
      hint: "先選一個最常說『才一點點』的。",
      fields: [
        {
          id: "habitType",
          label: "習慣類型",
          type: "choice",
          required: true,
          options: habitOptions
        },
        {
          id: "costPerUse",
          label: "每次大約花多少",
          type: "money",
          suffix: "元",
          required: true,
          min: 1,
          max: 1000000
        }
      ]
    },
    {
      id: "frequency",
      title: "你一週大約來幾次？",
      hint: "誠實一點，數字才會誠實。",
      fields: [
        {
          id: "usesPerWeek",
          label: "每週次數",
          type: "number",
          suffix: "次",
          required: true,
          min: 0.1,
          max: 100,
          step: 0.1,
          quickOptions: [1, 3, 5, 7]
        }
      ]
    },
    {
      id: "income",
      title: "你一個月實領多少？",
      hint: "等等會一起算負擔比例。",
      fields: [
        {
          id: "monthlyIncome",
          label: "每月實領",
          type: "money",
          suffix: "元",
          required: true,
          min: 1,
          max: 10000000,
          quickOptions: [30000, 40000, 50000, 60000]
        }
      ]
    }
  ]
};
