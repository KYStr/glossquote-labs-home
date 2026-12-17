# Labs 圖示和常見問題維護驗收

本次依 [固定規格](labs-mark-and-answers-1217.md) 檢查。只修改主站建置與公開內容。保留既有工具的程式碼、設定、使用者輸入與目錄。

## 來源與 checks

- [Demo 圖形](https://demo.glossquote.com/studio.svg)與同一品牌的原始碼相符。保留 32 × 32 viewBox、外形 path 及中心圓。採用主站 #111410 墨黑和 #c8f56a 亮綠，外緣細線讓深色分頁也能看見。主圖為同源 SVG，96 × 96 PNG 和包含 16、32、48 像素的 ICO 使用相同 SVG，以 @resvg/resvg-js 2.6.2 等比輸出，各尺寸 PNG 寫入 ICO 目錄。建置與頁面無新增套件或外部連線。三檔被固定雜湊保護，換圖時同步核對。
- 公尺換算為 1.35 公尺即 135 公分，若兩端各加 15 公分，須 165 公分。日期算例涵蓋跨年、同日和閏年。使用前核對兩項公開工具的原始 HTML、操作欄位和限制。
- Node 24 執行 npm test，80 項通過，包含竄改、圖示格式、12 頁靜態宣告、換算與日期核對。npm run check、npm run build:preview、npm run check:generated:preview、npm run prepare:production、npm run check:generated:production 皆通過。預覽 19 檔、正式 20 檔，兩者的語言、CSP 和索引規則分開。未用通過測試推論排名或自然流量。
- 發行前從固定版本獨立重建，在已驗收成品保留原有 Google 所有權驗證檔，重新封存比對。僅發行靜態資產版本，保留路由與自訂網域。回退使用上一個仍含驗證檔的版本。正式發行後另核對 12 頁、圖示 MIME 與內容、工具短網址、驗證檔和搜尋主控台。搜尋圖示更新時間由 Google 決定。
