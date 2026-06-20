export const salaryScenario = {
  id: "salary",
  category: "salary",
  icon: "⏱️",
  title: "我的真實時薪是多少？",
  subtitle: "加班和通勤也算進去看看。",
  questions: [
    {
      id: "income",
      title: "你一個月實領多少？",
      hint: "先看帳面上的版本。",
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
    },
    {
      id: "work",
      title: "你每週被工作占掉多久？",
      hint: "正常工時和無薪加班都算。",
      fields: [
        {
          id: "weeklyHours",
          label: "正常工時",
          type: "number",
          suffix: "小時／週",
          required: true,
          min: 1,
          max: 168,
          step: 0.5,
          quickOptions: [40, 45, 50]
        },
        {
          id: "weeklyOvertime",
          label: "無薪加班",
          type: "number",
          suffix: "小時／週",
          required: true,
          min: 0,
          max: 100,
          step: 0.5,
          quickOptions: [0, 5, 10, 15]
        }
      ],
      rules: [
        {
          type: "sumMax",
          fields: ["weeklyHours", "weeklyOvertime"],
          max: 168,
          message: "正常工時加無薪加班不能超過一週的168小時。"
        }
      ]
    },
    {
      id: "commute",
      title: "每天通勤多久？",
      hint: "去上班的路，也在消耗你的時間。",
      fields: [
        {
          id: "dailyCommuteHours",
          label: "每日來回通勤",
          type: "number",
          suffix: "小時",
          required: true,
          min: 0,
          max: 24,
          step: 0.25,
          quickOptions: [0.5, 1, 1.5, 2]
        },
        {
          id: "workdaysPerWeek",
          label: "每週上班天數",
          type: "number",
          suffix: "天",
          required: true,
          min: 1,
          max: 7,
          step: 1,
          integer: true,
          quickOptions: [5, 6, 7]
        }
      ],
      rules: [
        {
          type: "weeklyOccupiedMax",
          max: 168,
          targetField: "dailyCommuteHours",
          scope: "allAnswers",
          message: "工時、加班和通勤加起來不能超過一週的168小時。"
        }
      ]
    }
  ]
};
