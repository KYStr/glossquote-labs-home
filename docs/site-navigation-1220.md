# 主站雙語延伸導覽

本次為既有主站的靜態連結維護。固定基線 dac0882af49ea9105b6ca126bba05cc3abecee02，對應 scripts/site.mjs。主站讀者想試用商業系統或體驗互動作品時，現在要先找到一篇有關聯的指南、進案例再返回子站總覽。請讓兩個公開總覽都能從主站各語言首頁直接進入，並清楚區別不同站點的資料處理範圍。保留原有的實作例子和全部工具。

可修改 scripts/site.mjs、test/site-build.test.mjs 和本次維護文件。僅在首頁內容後面加入一組具名導覽，使用既有的響應式列表與靜態連結。只連到繁中的 https://demo.glossquote.com/ 與 https://visuals.glossquote.com/zh-hant/，英文用 https://demo.glossquote.com/?lang=en 與 https://visuals.glossquote.com/en/。不進入私人工作區，不載入其他網站的程式或資料。

## 建置檢查補充

首次試建置發現 scripts/check.mjs 另有獨立的首頁連結清單，拒絕了這四個預定的同站群入口。因此連結測試範圍補入該檔案，只能逐語言核對上述兩個固定 HTTPS 目的地及各自的數量。原有清單、未允許的外站和私人網址限制都要保留。驗收條件和公開檔案範圍不變。另以反例確認錯語言、重複與非公開網址都不能通過。

## 固定驗收要求

1. **scope**　Only index.html and en/index.html may change in each build, with one dedicated navigation block each.
2. **content**　Use short task-oriented labels that reflect real public capabilities without SEO claims.
3. **routing**　Link once to the canonical public Demo and Visuals indexes of the corresponding language. Verify exact HTTPS destinations, response, titles and language.
4. **locale**　Provide natural Traditional Chinese and English labels and a unique accessible name in each language.
5. **navigation**　Reuse the existing responsive list with standard anchors. Preserve the header, tools, guide entry points, IDs and footer.
6. **access**　Keep semantic landmark and heading associations unique. No forced new tab, script or custom pointer interaction.
7. **privacy**　Distinguish separate sites and sample data. Add no new forms, tracking, scripts, remote resource loads, permissions, styles or indexing changes.
8. **integrity**　Retain head, verification, canonical, alternates, sitemap, restrictions and app metadata. Removing the new block must restore the baseline HTML byte for byte.
9. **verification**　Run the root tests, source validation, both generated checks, isolated file comparisons and Git/environment checks. Report test limits, deployment procedure and rollback.

這是固定 HTML、既有樣式及公開網址的維護，不改動產品功能、CSS 或 JavaScript。驗證範圍包括同語言語意、標準 HTML 導覽及實際公開 HTTP 回應。若使用瀏覽器，遵循既有隔離要求，另列是否有裝置和輔助技術實測。交驗、獨評、部署與搜尋成效分各自階段記錄。
