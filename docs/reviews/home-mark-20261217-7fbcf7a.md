# 主站圖示與兩篇實作指南獨立審查

[PR 524](https://github.com/KYStr/glossquote-labs-home/pull/524) 於審查時開啟，提交為 [7fbcf7a3407ba6f66c56972cebfe80c11edaf079](https://github.com/KYStr/glossquote-labs-home/tree/7fbcf7a3407ba6f66c56972cebfe80c11edaf079)，與登記相同。審查範圍限於 `labs-home-mark-answers-20261217` 的[五項固定維護準則](https://github.com/KYStr/glossquote-labs-home/blob/c06b2fa0a620605153fa125b48056349d8030559/docs/labs-mark-and-answers-1217.md)。對照[原版](https://github.com/KYStr/glossquote-labs-home/tree/0f9f4dde20bc5714fb52c8a7b64c78616ee790ca)，未發現阻擋這個候選版本交付發行前檢查的缺陷。

本人 `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:demo` 已核對 owner、contributors、作者、合約、主頁基線及 PR。本人曾查閱舊版與同品牌公開圖示，說明靜態建置限制和沿用圖形的建議。未撰寫、修改或提交候選程式、圖檔、指南或測試。本人 ACK 操作 `gq-demo-mark-acknowledge-5d96b3c6-12de-47eb-ac2f-7f3e9e48ef1e`，revision 2136。未獨立核實後端模型版本。

## 五項各自驗收

| 面向 | 分數 | 本人檢驗結果 |
| --- | ---: | --- |
| identity | 96 | 對照先前已核對的 Demo 同源 SVG，保留 32 方形 viewBox、相同外框 path 和圓心 16、半徑 7。逐屬性核對 SVG 只有 path、circle 和固定填色、線條。以 Pillow 實際解碼 96 像素 PNG 及 ICO 內的 16、32、48 三層，每層中央皆為 #c8f56a、左側為 #111410、角落與右側缺口透明。兩版各 12 頁均有同源 SVG、PNG 及一個 22 × 22、空白 alt、aria-hidden 的頁首圖形。以本機預覽 HTTP GET 核對 SVG、PNG 和 ICO 都為 200，MIME、CSP 和內容亦正確。 |
| content | 96 | 閱讀兩篇完整繁中指南，用 Python Decimal 重算 0.05、0.5、1、1.35、1.7、2.4 米對照表。135 + 15 × 2 得 165 公分，以 10 公分為一單位向上取到 170，多 5 公分。面積倍率 10000。以 datetime 重算跨年、同日、閏年相隔 3、0、2 天，首尾合計 4、1、3 天。交換後差值 −3，絕對值加 1 仍是 4。12 月 30 日加 6、7 天各為隔年 1 月 5、6 日。核對同一提交保存的單位、日期工具欄位與係數及絕對值公式，兩篇各從首頁直接連入兩次、各有兩條正確的已發布工具連結。 |
| preservation | 97 | 目錄、部署設定、兩模式 _headers、_redirects、robots.txt 與基線逐檔同位元。中文及英文各 47 個工具網址及順序、語言切換、檢查區與原頁面均保留。兩版各有 12 個相異標題和描述，每頁單一 H1，未見腳本、表單、事件或外部圖檔。預覽 12 頁皆 noindex, nofollow 且沒有 sitemap 與 canonical。正式版 12 頁的 canonical、og:url 與 sitemap 逐一相符。 |
| build | 98 | 在全新獨立來源目錄重跑 80 項測試全過，涵蓋來源 SVG 及成品 ICO 竄改失敗情境。本人另以獨立 HTML 解析核對預覽 151 筆、正式 147 筆本機 href/src 目標與片段，沒有無效連結。兩種建置及逐檔驗證均成功。 |
| release | 94 | 從指定 Git 物件另行重建並核對下列指紋。核讀 [發行計畫](../labs-mark-result.md) 的回退與授權範圍。本次獨評僅含發行前靜態來源。另行併入既有站長驗證檔後，應確認僅新增該檔，再由主統籌發行資產並保留既有路由及上一個含相同驗證檔的版本。 |

## 可重建紀錄與界線

Windows，Node 24.14.0。以 git archive 各自取出上述兩個提交的 public、scripts、test、catalog.json、package.json、wrangler.jsonc 和 coordination/work-registry.json。候選執行 `npm test`、`npm run check`，兩版各執行 `npm run build:preview`、`npm run check:generated:preview`、`npm run build:production`、`npm run check:generated:production`、`npm run prepare:production`。原始版本預覽 14、正式 15 檔。候選預覽 19、正式 20 檔。以 Python BeautifulSoup、ElementTree 及 Pillow 12.0.0 檢視產物，另啟動候選的 `node scripts/serve.mjs` 核對同源圖檔後停止。

以相對路徑排序的 [路徑, 檔案 SHA-256] 陣列，用不加空格的 JSON 編碼取 SHA-256，尚未併入另管的站長驗證檔。

- 預覽 `f979235382c4f8903a432746d75decd53eeca33ec34eb93c851a9a11786f0ea1`
- 正式 `393945afe4c4f8c854a3b3fada90ca1b46d0b9e7535240740d7ad90c37b82829`

未操作瀏覽器、其他工具站或正式部署，未驗證搜尋引擎的實際圖示呈現。外部 HTTPS、發行版與驗證檔讀回及索引狀態留給後續發行紀錄。沒有以預覽結果推論收錄、AI 引用或排名。