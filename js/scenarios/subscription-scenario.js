export const subscriptionScenario = {
  id: "subscription",
  category: "subscription",
  icon: "🧾",
  title: "這個訂閱真的划算嗎？",
  subtitle: "每月才幾百，直到你真的開始算。",
  questions: [
    {
      id: "plan",
      title: "你訂閱了什麼？",
      hint: "名稱和價格一起來。",
      fields: [
        {
          id: "subscriptionName",
          label: "訂閱名稱",
          type: "text",
          placeholder: "例如：影音平台",
          required: true,
          maxLength: 40
        },
        {
          id: "billingCycle",
          label: "計費方式",
          type: "choice",
          required: true,
          options: [
            { label: "月繳", value: "monthly" },
            { label: "年繳", value: "yearly" }
          ]
        },
        {
          id: "planCost",
          label: "方案價格",
          type: "money",
          suffix: "元",
          required: true,
          min: 1,
          max: 10000000
        }
      ]
    },
    {
      id: "usage",
      title: "你一個月真的用幾次？",
      hint: "不是打算用幾次。",
      fields: [
        {
          id: "usesPerMonth",
          label: "每月使用次數",
          type: "number",
          suffix: "次",
          required: true,
          min: 0,
          max: 10000,
          step: 1,
          integer: true,
          quickOptions: [0, 1, 3, 5, 10]
        }
      ]
    },
    {
      id: "duration",
      title: "你已經付多久了？",
      hint: "帳單通常比人更守時。",
      fields: [
        {
          id: "durationValue",
          label: "已訂閱時間",
          type: "number",
          required: true,
          min: 1,
          max: 600,
          step: 1,
          integer: true,
          quickOptions: [1, 3, 6, 12]
        },
        {
          id: "durationUnit",
          label: "時間單位",
          type: "choice",
          required: true,
          options: [
            { label: "個月", value: "month" },
            { label: "年", value: "year" }
          ]
        }
      ]
    }
  ]
};
