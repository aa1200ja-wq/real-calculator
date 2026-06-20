# PWA_AUDIT 0.5.0

## Manifest

- 名稱：超真實計算機
- 顯示模式：`standalone`
- 啟動網址：`./?source=pwa`
- 範圍：`./`
- 方向：直式優先
- 192×192 圖示：尺寸正確
- 512×512 圖示：尺寸正確
- 512×512 maskable 圖示：尺寸正確
- 180×180 Apple Touch Icon：尺寸正確
- App shortcuts：購物、日常習慣

## HTML 接口

- Manifest 連結：存在
- Favicon：存在
- Apple Touch Icon：存在
- 啟動畫面：存在
- 離線橫幅：存在
- 更新提示：存在
- 安裝說明對話框：存在
- PWA、Splash、結果、設定等 12 份樣式：全部載入

## Service Worker

- 快取版本：`real-calculator-v0.5.0`
- App Shell URL 項目：77
- 對應實體檔案：76（`./` 與 `index.html` 指向同一入口）
- 資源缺漏：0
- 重複 URL 項目：0
- 導覽請求：Network First，失敗回退 `index.html`
- 同網域靜態資源：Cache First
- 舊快取：啟用新版時刪除
- 更新套用：支援 `SKIP_WAITING` 與 `clients.claim()`

## Vercel 設定

- Service Worker 禁止長時間舊快取。
- Manifest 指定正確 MIME。
- 已設定 `Service-Worker-Allowed`。
- 已設定基本內容型別與 Referrer 安全標頭。

## 步驟 5 實機項目

以下必須在公開 HTTPS 網址完成：

- iPhone Safari 加入主畫面
- Android Chrome 安裝
- Windows／macOS 桌面安裝
- 完全斷網後重新開啟
- 部署新版後更新提示與切換
