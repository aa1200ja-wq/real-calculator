export const purchaseScenario = {
  id: "purchase",
  category: "purchase",
  icon: "🛍️",
  title: "這個東西值得買嗎？",
  subtitle: "把價格換成你真正要工作多久。",
  questions: [
    {
      id: "item",
      title: "今天想買什麼？",
      hint: "先把名字和價格交出來。",
      fields: [
        {
          id: "itemName",
          label: "商品名稱",
          type: "text",
          placeholder: "例如：新手機",
          required: true,
          maxLength: 40
        },
        {
          id: "price",
          label: "商品價格",
          type: "money",
          placeholder: "36900",
          suffix: "元",
          required: true,
          min: 1,
          max: 100000000
        }
      ]
    },
    {
      id: "income",
      title: "你一個月實領多少？",
      hint: "不是夢想薪資，是實際入帳。",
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
      id: "hours",
      title: "你一週大約工作多久？",
      hint: "時間也要一起算進去。",
      fields: [
        {
          id: "weeklyHours",
          label: "每週工時",
          type: "number",
          suffix: "小時",
          required: true,
          min: 1,
          max: 168,
          step: 0.5,
          quickOptions: [40, 45, 50, 60]
        }
      ]
    }
  ]
};
