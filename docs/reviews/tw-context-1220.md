# 台灣指南至 Demo 與 Visuals 的內容連結獨立審查

審查日期為 2026-12-20（台北）。審查者獨立於候選作者及所有參與製作者。接受以下固定版本。

- [PR #530](https://github.com/KYStr/glossquote-labs-home/pull/530)，候選 `c089c11a2be7aadc7da1c3b52600b76df76b7a35`
- 對照來源 `552deab860927a4e1663e932d1d2ee5a78db0dc4`，規格 `96a2ea4e4840e2c5967416d001f91fd4643fffa9` 的 `docs/context-links-1220.md`
- 登記工作 `labs-home-context-links-20261220`

## 本次查核

1. **範圍 100**　從 Git 物件分別重建基線和候選。預覽 20 個、正式 21 個輸出，兩種模式都只變更下表的三份 HTML。逐頁確認原有文案及連結順序。日期、縮圖、長度、首頁、網站地圖與 robots 保持原位元組。
2. **內容 98**　逐一核對正式目標頁。房間 12 平方公尺約 3.63 坪，扣櫃後 11 平方公尺約 3.33 坪。訂單 70 公斤，庫存 64 公斤，交貨差 6 公斤，另保留 30 公斤時需補 36 公斤。兩筆不同單號同桌加點 180 加 165 為 345 元。這些例子分別說明鋪設範圍、補貨目標、辨識訂單，沒有宣稱可匯出檔案。讀者仍需前往目標頁看完整操作。
3. **連結 100**　兩種模式都以解析器逐頁驗證原生可見連結恰好新增一筆。目的地由固定 Map 決定，正文及連結文字都有跳脫，拒絕原型名稱。實測目標回應和 SILL 的 gq-note 段落存在，既有縮圖到 FORMA 的連結未動。
4. **安全 100**　比較整個 head、唯一 H1、語系、正式 canonical、預覽 noindex、網站地圖、CSP 和樣式。沒有新增頁面、腳本、事件屬性、表單或內嵌內容。獨立保留站點驗證檔。
5. **驗證 100**　四組根目錄測試 86 項通過，零略過。另跑 scripts/check.mjs、兩種模式的 build 與 check-generated、release、LF 核對、正式前版 HTTPS 位元組、轉址與 404 驗證。環境前後快照一致，Worker dry run 通過。

| 指南 | 可見連結 | 正式頁 SHA-256 前 16 碼 |
| --- | --- | --- |
| guides/csv-composite-key.html | [餐飲 POS 的同桌加點範例](https://demo.glossquote.com/guides/restaurant-pos/) | `20117d9af296aacb` |
| guides/restock-packs.html | [進銷存的待交缺口與安全庫存範例](https://demo.glossquote.com/guides/inventory-shortage/) | `96399b7f2a117fd6` |
| guides/tile-boxes.html | [用 300 × 400 公分換算房間坪數的例子](https://visuals.glossquote.com/zh-hant/works/sill/#gq-note) | `7653bdc94293ba7a` |

這份審查確認來源及發布內容。實體裝置、搜尋收錄、排名與自然流量須另有實測紀錄。
