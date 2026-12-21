# 地板用量計算 / Flooring Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-flooring-calculator-20261130`

屋主或裝修者手上有房間長寬（或已知坪數）與想買的地板包裝標示（單片尺寸、每箱片數、每箱覆蓋面積），想立刻知道要買幾箱、買到的面積比需求多多少、理論上會剩幾片。本工具以面積法計算：淨面積加上所選損耗率，除以每箱有效覆蓋面積並無條件進位至整箱，輸出箱數、購買面積、剩餘面積與理論剩片數，不做逐排排版模擬、不估價。

MVP 範圍。房間以長×寬或直接面積輸入（公尺／公分／公釐／英尺／英吋、平方公尺／平方英尺／坪）；單片尺寸與每箱片數算出幾何覆蓋面積，包裝標示覆蓋面積若有填寫則優先；損耗率三種預設（5%／10%／15%）或自訂 0–50%。非目標為逐排裁切排版、踢腳板與收邊條用量、底墊捲數、價格與庫存、磁磚填縫計算。

首個可觀察案例。5×4 公尺房間、1200×200 公釐地板每箱 10 片、標準損耗 10%（`basic-dimensions`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/flooring-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/flooring-calculator/`，固定分支與 PR 交驗。
