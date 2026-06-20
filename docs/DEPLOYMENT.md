# 部署說明

## 專案類型

純靜態 PWA：沒有後端、資料庫、環境變數或建置程序。

## Vercel 專案設定

- 專案根目錄：本資料夾
- Framework Preset：Other／無框架
- Build Command：留空
- Output Directory：留空或專案根目錄
- Install Command：不需要

`vercel.json` 已包含 Service Worker、Manifest 與基本安全標頭。

## 部署後檢查

1. 公開 HTTPS 網址能開啟首頁。
2. 五個情境都能完成三題並顯示結果。
3. 瀏覽器開發工具中 Service Worker 顯示已啟用。
4. Manifest 名稱與 App 圖示正確。
5. 重新整理後仍正常。
6. 載入一次後切斷網路，重新開啟仍可使用核心計算。
7. 手機加入主畫面後，以獨立 App 視窗開啟。

## 更新版本

1. 修改程式。
2. 執行 `npm test`。
3. 更新 `js/data/app-meta.js`、`package.json` 與 Service Worker 快取版本。
4. 重新部署同一個 Vercel 專案。
5. 驗證舊裝置收到更新提示並切換新版。

公開網址可維持不變。
