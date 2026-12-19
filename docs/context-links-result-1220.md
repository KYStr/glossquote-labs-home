# 三篇指南情境連結候選證據

任務 labs-home-context-links-20261220，作者 local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:context_links。
原始來源 552deab860927a4e1663e932d1d2ee5a78db0dc4。Brief 固定於 96a2ea4e4840e2c5967416d001f91fd4643fffa9 的 docs/context-links-1220.md。

只有 scripts/guides.mjs、scripts/site.mjs、test/site-build.test.mjs 與本次兩份說明文件改動。三篇文章各增加一段和一個連結，原文、導航、metadata、canonical、樣式和 FORMA 連結保留。context 使用結構化文字及三個固定 URL 的 Map，拒絕未知目標並將文字 escape，不接受 raw HTML。

驗證在 Node.js 的根測試執行，共 86 tests 全過。node scripts/check.mjs、preview build、preview generated check、scripts/release.mjs、production generated check 全為 exit 0。來源和輸出均保留 LF。基線從 Git blob bytes 取出，兩個模式重建後檔案集合完全相同，差異恰好為下列三個路徑。

- guides/tile-boxes.html
- guides/restock-packs.html
- guides/csv-composite-key.html

比對還逐檔移除新增的唯一段落，剩餘原始 bytes 與基線完全相同。既有 head、header、footer、aside、h1、figure、主要工具連結不變。三篇內部 href 及片段已查驗。允許清單和文字 escaping 含反例測試，拒絕 javascript、外站、__proto__、toString。

2026-12-19 UTC 以唯讀 HTTP 取得三個新增目標及既有 FORMA，全為 200，SILL 的 gq-note id 存在。SILL 同例為 300 × 400 公分、12 平方公尺、3.63 坪，磁磚扣除櫃後 11 平方公尺約 3.33 坪。庫存同例為訂單 70、可用 64、缺 6，另留安全 30 則採購 36 公斤。餐飲同例為第 8 桌兩張不同單號，180 ＋ 165 ＝ 345 元。不宣稱 POS 匯出。

Git user/system/XDG 設定指紋未改，Windows User/Machine persistent environment 以 JSON 物件比較相同。最初直接比較 JSON 字串因鍵順序不同報錯，物件等值查驗已確認無 drift。未讀取憑證庫或改設定，未使用 GUI 或控制使用者桌面。

執行證據保存在專用 context-maker 目錄的 impl-*.log、changes.json、outbound-links.json、.runs/git-before.json、env-before.json、env-after.json。首次 escaping 測試過度匹配既有品牌 img，修正為只拒絕注入 img 後全套通過。比較程式首次受 HTML parser 留白節點影響，已改為移除新增段落並逐 bytes 核對。

本候選尚未獨立驗收、合併或部署，不宣稱排名或流量結果。沒有執行畫面與實體裝置驗證。由 primary 核對固定候選後依既有流程發布。回復方式為撤回本次兩個來源變更並重建，禁止回復 registry 或其他使用者檔案。
