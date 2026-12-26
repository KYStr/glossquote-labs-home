# 施肥量計算 / Fertilizer Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-fertilizer-calculator-20261130`

家庭園藝與小面積種植者手上有一包標示如 15-15-15 的肥料與一份「每平方公尺要給多少氮（或磷酐、氧化鉀）」的目標量，卻不知道整塊地要撒幾公克、其他兩種養分會同時給多少、要買幾包。本工具以標示百分率與目標養分量算出每平方公尺用量、總用量與三種養分的實際施用量。

MVP 範圍。單一肥料產品、以標示 N–P2O5–K2O 重量百分率為準的劑量換算：選定一種目標養分與目標施用量，算產品用量，並列出另外兩種養分的實際施用量與元素態（P、K）換算。非目標為作物／土壤施肥建議、土壤檢測判讀、多產品混配、液肥稀釋與噴施、施肥時機與分次施用排程、價格與庫存。

首個可觀察案例。15-15-15 以氮 10 公克／平方公尺為目標、100 平方公尺，產品用量 66.6667 公克／平方公尺、總量 6666.67 公克（`balanced-15-15-15`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。

文件路徑：`docs/specs/fertilizer-calculator/BRIEF.md`、`docs/specs/fertilizer-calculator/SPEC.md`、`docs/specs/fertilizer-calculator/fixtures.json`、`docs/specs/fertilizer-calculator/AUTHOR-CHECK.md`。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/fertilizer-calculator/`，固定分支與 PR 交驗。
