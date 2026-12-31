# 纖維攝取建議 / Fiber Intake Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-fiber-intake-calculator-20261130`

使用者手上有自己的年齡、性別與日常活動量（例如 35 歲、女性、活動量稍低），想知道依台灣官方參考值每天膳食纖維應該吃幾公克；若已估出今天吃了多少纖維，想立刻知道還差幾公克、達成幾成。

MVP 範圍。依衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版膳食纖維足夠攝取量表（年齡×性別×活動量，19 歲以上四個年齡層）查目標公克數，含懷孕／哺乳加量；選填實際纖維攝取量 → 差距、達成百分比與四級判定；選填每日總熱量 → 每 1,000 大卡 14 公克的密度對照。非目標為食物纖維查詢、飲食紀錄、水溶性／非水溶性分別目標、未成年年齡層與個人化醫療建議。

首個可觀察案例。35 歲女性、活動量稍低 → 目標 23 公克；攝取 14 公克 → 差距 9.0 公克、達成 60.9%、判定「低於足夠攝取量」（`typical-female-35`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/fiber-intake-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/fiber-intake-calculator/`，固定分支與 PR 交驗。
