export const savingScenario = {
  id: "saving",
  category: "saving",
  icon: "🎯",
  title: "多久能存到目標？",
  subtitle: "目標很清楚，速度可能沒有。",
  questions: [
    {
      id: "target",
      title: "你的目標是多少？",
      hint: "目標和目前存款一起填。",
      fields: [
        {
          id: "targetAmount",
          label: "目標金額",
          type: "money",
          suffix: "元",
          required: true,
          min: 1,
          max: 10000000000
        },
        {
          id: "currentSavings",
          label: "目前已有",
          type: "money",
          suffix: "元",
          required: true,
          min: 0,
          max: 10000000000
        }
      ]
    },
    {
      id: "monthly",
      title: "你每個月真的能存多少？",
      hint: "不是理想值，是穩定值。",
      fields: [
        {
          id: "monthlySavings",
          label: "每月穩定存款",
          type: "money",
          suffix: "元",
          required: true,
          min: 0,
          max: 100000000,
          quickOptions: [5000, 10000, 20000, 30000]
        }
      ]
    },
    {
      id: "deadline",
      title: "你希望多久完成？",
      hint: "期限會把差距照得比較清楚。",
      fields: [
        {
          id: "deadlineYears",
          label: "希望完成時間",
          type: "number",
          suffix: "年",
          required: true,
          min: 0,
          max: 100,
          step: 0.5,
          quickOptions: [
            { label: "不限時間", value: 0 },
            { label: "1年", value: 1 },
            { label: "3年", value: 3 },
            { label: "5年", value: 5 }
          ]
        }
      ]
    }
  ]
};
