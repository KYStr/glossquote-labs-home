# 游泳配速 / Swimming Pace Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-swimming-pace-calculator-20261130`

游泳者手上有一次游泳的距離與總時間（例如泳池計時、公開水域紀錄或訓練日誌），想立刻知道每 100 公尺配速、平均速度，以及以平均配速推算的每 50 公尺分段時間；若有單趟時間與划手次數，也想算出 SWOLF。本工具輸入距離與時間，輸出每 100 公尺與每 50 公尺配速、速度、50 公尺分段表，選填 SWOLF，不連接手錶、不做訓練建議。

MVP 範圍。距離 1–10,000 公尺、總時間至 99:59:59.99 的平均配速與速度；每 50 公尺一列的分段表（上限 200 列）；選填 25 或 50 公尺泳池的 SWOLF（單趟秒數＋划手次數）。非目標為實際分段紀錄分析、臨界游泳速度（CSS）測試、配速策略建議、划手效率評級、公開水域 GPS 軌跡與即時計時。

首個可觀察案例。400 公尺、8:00（`basic-400`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/swimming-pace-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/swimming-pace-calculator/`，固定分支與 PR 交驗。
