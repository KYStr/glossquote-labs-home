# 日期間隔計算 / Date Difference Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-date-difference-calculator-20261130`

使用者手上有兩個日期（例如專案開始日與截止日），想知道相隔幾天、含頭尾共幾天、換算成年／月／日是多少；或手上有一個日期，想知道往後或往前推 N 天是哪一天、星期幾。

MVP 範圍。以公曆（格里曆）整數曆法算法計算：兩日期的帶號天數差、絕對天數、含頭尾天數、方向、年月日分解與星期；單一日期加減天數得結果日期與星期。非目標為工作日／假日計算、年齡分解、時區與時刻換算、農曆換算、相對日期語言解析（「下週五」等）。

首個可觀察案例。2026-01-01 到 2026-12-21 → 相隔 354 天、含頭尾 355 天、分解 0 年 11 個月 20 天，星期四到星期一（`typical-difference`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/date-difference-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/date-difference-calculator/`，固定分支與 PR 交驗。
