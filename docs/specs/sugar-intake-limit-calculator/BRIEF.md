# 糖攝取上限 / Sugar Intake Limit Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-sugar-intake-limit-calculator-20261130`

使用者手上有每日總熱量（例如營養標示或飲食紀錄的 2,000 大卡），想知道依 WHO 指引每天游離糖最多吃幾公克、約幾茶匙；若已估出今天吃了多少糖，想立刻知道是否超過 10% 上限、離 5% 條件建議還差多少。

MVP 範圍。每日總熱量 → WHO 游離糖上限（<10% 強建議、<5% 條件建議）的公克、茶匙與大卡；選填實際游離糖攝取量 → 占總熱量百分比、三級判定與超額公克。非目標為食物糖分查詢、飲食紀錄、個人化醫療建議與其他營養素目標。

首個可觀察案例。2,000 大卡 → 10% 上限 50.0 公克（12.5 茶匙）、5% 建議 25.0 公克（6.3 茶匙）（`typical-2000`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/sugar-intake-limit-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/sugar-intake-limit-calculator/`，固定分支與 PR 交驗。
