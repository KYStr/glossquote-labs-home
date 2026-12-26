# 肉類熟度溫度表 / Meat Temperature Guide — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-meat-temperature-guide-20261130`

家庭烹飪者手邊有肉品與食品溫度計，想知道這塊肉要煮到幾度才安全、要不要靜置，以及溫度計讀數是否已達安全最低溫度。本工具依 USDA FSIS 安全最低內部溫度表（2025-04-14 更新）固定各類食品的最低溫度與靜置時間：輸入食品類別與形態即查得最低溫度（°F 與 °C）與靜置要求；另填量測溫度（°F 或 °C）與靜置分鐘數，即得到是否符合安全最低溫度的判定；牛肉整塊肉另給烹飪熟度分級（三分熟至全熟），並明確標示熟度是口味參考、不是食品安全標準。

MVP 範圍。安全最低溫度與靜置時間逐字固定自 USDA FSIS 官方表（含整塊肉 145°F＋靜置 3 分鐘、絞肉 160°F、禽肉 165°F、魚貝 145°F、蛋 160°F、剩菜與砂鍋菜 165°F，以及全熟火腿復熱依包裝來源分 140°F／165°F 兩種）。熟度分級固定自 Certified Angus Beef 公布的最終溫度參考點（125／135／145／150／160°F），僅適用牛肉整塊肉，且與安全最低溫度分開呈現、低於最低溫度時明確警告。非目標為保存期限與冷藏冷凍指引（屬 food-storage-guide）、烹飪時間估算、解凍指引、溫度計校正、餐廳法規（FDA Food Code）判定，以及任何「這樣吃一定安全」的保證。

首個可觀察案例。牛肉整塊肉查詢（`beef-whole-lookup`），最低溫度 145°F（62.8°C）、靜置至少 3 分鐘。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/meat-temperature-guide/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/meat-temperature-guide/`，固定分支與 PR 交驗。
