# 計程車車資估算 / Taxi Fare Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-taxi-fare-calculator-20261130`

在台北搭計程車前，先用預估距離、塞車延滯分鐘與上車時間，估算這趟大約要付多少錢。

MVP 範圍。只做臺北市計程車費率：起程 1.25 公里 85 元、續程每 200 公尺 5 元、延滯計時累計每 60 秒 5 元、夜間（23:00–翌晨 06:00，以上車時間為準）每趟加 20 元、春節期間每趟加 30 元。費率依據臺北市政府交通局 111 年 12 月 22 日北市交運字第 1113078948 號公告（112 年 4 月 1 日起實施），2026-11-30 查閱臺北市公共運輸處常見問答頁核實。非目標為其他縣市費率、叫車、路線規劃、即時路況、跳表模擬動畫。

首個可觀察案例。日間基本估算（`basic-day`）：3.5 公里、延滯 5 分鐘、14:00 上車，車資 165 元。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格實際路徑為 `docs/specs/taxi-fare-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md 皆在此目錄）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/taxi-fare-calculator/`，固定分支與 PR 交驗。
