# 輪胎尺寸計算 / Tire Size Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-tire-size-calculator-20261130`

車主拿著胎壁規格字串（例如 `205/55R16`），想在換胎前知道理論直徑、周長與每公里轉數，並比較另一規格的直徑差與時速表誤差。

MVP 範圍。單一規格幾何換算（胎壁高、直徑 mm/inch、周長、每公里轉數）與可選新舊比較（直徑差百分比、1%/3% 判讀帶、離地高變化、表速換算實際速度）。非目標為車型配適判斷、輪圈寬度/ET、荷重與速度等級查表、胎壓與磨耗模擬、把判讀帶當法規門檻。

首個可觀察案例。`205/55R16` 換 `225/45R17`，直徑差 0.38%（`compare-plus-one`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格文件位於 repo 實際路徑 `docs/specs/tire-size-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/tire-size-calculator/`，實作版面依 handbook：純核心在 `public/js/core/`、DOM 在 `public/js/app.js`、入口 `public/index.html` 與 `public/en/index.html`；固定分支與 PR 交驗。
