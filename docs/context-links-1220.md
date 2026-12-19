# 既有指南的情境連結維護

固定來源為 552deab860927a4e1663e932d1d2ee5a78db0dc4 的 scripts/guides.mjs。

只在磁磚、補貨與 CSV 複合鍵三篇既有文章各增加一段簡短繁中說明與一個情境連結，沿用既有 renderer。磁磚比較房間總面積與淨鋪設面積，補貨區分待交缺口與安全庫存，CSV 說明桌號不能單獨識別訂單。不得宣稱目標頁可以匯出資料。

預定驗收面向

- scope 兩種建置的公開變更恰好只有 guides/tile-boxes.html、guides/restock-packs.html、guides/csv-composite-key.html，保留其他輸出和既有核心內容
- content 計算正確並對照目標頁同一例子，文字自然精簡且每篇僅一個新增連結
- links 使用非 raw HTML、固定允許目標，驗證連結與 sill 的 gq-note，既有 FORMA 連結不變
- safety 保留 canonical、metadata、preview noindex、CSP、站點導航與樣式，不加頁面或腳本
- verification 完整根目錄測試、來源檢查、preview 與 production 重建及生成一致性，LF bytes、輸出差異與環境前後指紋核對

候選以固定 commit 及 PR 交獨立 reviewer。作者不驗收、不合併或部署。回復採撤回候選的來源變更後按既有流程重建。畫面與實體裝置驗證不在此純內容變更的執行範圍，不宣稱排名或流量改善。
