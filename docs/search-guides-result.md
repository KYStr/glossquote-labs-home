# 首頁實作指南發行檢查

2026-12-17。導覽與八篇繁中指南由正式目錄生成，英文首頁保留英文工具目錄。各文連到正式工具，使用者可代入範例數字核對。內容與工具限制逐一以線上操作介面和說明查核。

在此版來源，Node 24.14.0 的 npm test 77/77，node scripts/check.mjs 通過。node scripts/build.mjs --mode preview 和 node scripts/release.mjs 各搭配 node scripts/check-generated.mjs --mode preview 或 --mode production，14 與 15 個檔案逐一相符。八篇各有兩個首頁入口、對應工具與延伸閱讀，正式 sitemap 為兩語首頁加八篇文章。無腳本或表單，未改動工具本身。測試亦核對算例、正式及預覽 metadata、無效連結與異常目錄輸入。未實施本機瀏覽器視覺或裝置測試。

發行用固定提交的根目錄 catalog.json、public/styles/site.css、scripts 內的建置及驗證模組與 wrangler.jsonc，隔離執行 production 建置，只上傳 dist-production。發布前核對舊版 Cloudflare Worker、現有網域和所有預計檔案，保留舊版。發版後以公開 HTTPS 逐一比對 HTML、CSS、robots、sitemap，檢查別名與缺頁回應。若出現退化且無其他發版，將流量還原至核對過的舊版。實際部署、收錄、排名與引用需各自確認。
