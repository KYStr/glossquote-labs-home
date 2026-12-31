# ISO 週次計算 / ISO Week Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-iso-week-calculator-20261130`

使用者手上有一個公曆日期（例如 2019-12-30），想知道它在 ISO 8601 週日期裡屬於哪一年第幾週——年底年初交界最容易標錯 ISO 年；或手上有「2026-W53」這種週次標記，想查出該週的起訖日期。

MVP 範圍。依 ISO 8601 週日期規則（星期一開始、第 1 週含第一個星期四、53 週年規則）做三種換算：公曆日期 → 週日期 `YYYY-Www-D`、週日期 → 公曆日期、查 ISO 年週數與週界（星期一／星期日）；全程整數日數運算、不依賴時區；支援 0001–9999 年。非目標為美國週次慣例、財務曆、時區與時刻換算、農曆、工作日與假日計算。

首個可觀察案例。2019-12-30（星期一）→ 2020-W01-1，該週為 2019-12-30 至 2020-01-05，2020 年有 53 週（`to-iso-2019-12-30`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/iso-week-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/iso-week-calculator/`，固定分支與 PR 交驗。
