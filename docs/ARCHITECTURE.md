# 超真實計算機：最終架構

## 資料流程

```text
選擇情境
→ 三題內收集資料
→ 輸入驗證
→ 獨立計算器
→ 負擔程度判定
→ 有效生活換算
→ 詞庫條件與類別篩選
→ 近期句子排除
→ 最多三張結果卡
```

## 系統分層

- `js/scenarios/`：五種情境、題目與快捷選項。
- `js/calculators/`：五套純計算公式。
- `js/engines/validation-engine.js`：欄位與跨欄位驗證。
- `js/engines/burden-engine.js`：依收入、工時與結果判斷負擔。
- `js/engines/comparison-engine.js`：只產生數字成立的生活換算。
- `js/engines/phrase-engine.js`：依情境、類別、語氣與條件選句。
- `js/engines/repetition-engine.js`：近期句子與語意群組防重複。
- `js/engines/reality-engine.js`：組合核心數字、換算與反問。
- `js/views/`：首頁、問題、計算過場、結果與設定。
- `js/pwa/`：安裝、更新、離線與狀態顯示。

## 資料與隱私

- 不登入、不接後端、不接 AI API。
- 薪資、消費與計算答案只在目前頁面記憶體中運算。
- `localStorage` 只保存語氣、參考價格與近期句子 ID。
- 儲存不可用時，防重複功能改用記憶體備援。

## PWA

- 原生 HTML、CSS、JavaScript ES Modules。
- Manifest 提供名稱、圖示、顯示模式與快捷入口。
- Service Worker 預快取完整 App Shell。
- 導覽採 Network First，離線時回退首頁。
- 同網域靜態資源採 Cache First。
- 更新使用版本化快取與 `SKIP_WAITING`。

## 檔案規則

- 不設最低行數。
- 正常上限 250 行。
- 251～300 行必須先證明無法合理拆分。
- 超過 300 行禁止交付。
- 不得壓成單行或加入廢碼規避限制。
