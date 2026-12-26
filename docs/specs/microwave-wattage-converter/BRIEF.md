# 微波功率換算 / Microwave Wattage Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-microwave-wattage-converter-20261130`

冷凍食品包裝或食譜寫的是「1000W 微波加熱 3 分鐘」，但家裡的微波爐只有 700W，或食譜指定用 50% 火力時，使用者不知道該把時間改成多久。本工具以能量等值（功率×時間）把包裝時間換算為使用者機型的時間，並給出可直接設定的實用秒數、中途攪拌檢查點與不縮放的靜置時間。

MVP 範圍。包裝標示功率、使用者機型輸出功率、包裝時間（分：秒）、火力百分比與選填靜置分鐘的固定換算。非目標為食材專屬加熱時間表、解凍程式、感應（sensor）烹調、份量縮放、容器與擺盤建議、熟度保證。

首個可觀察案例。1000W 包裝指示 3:00、700W 機型全火力，換算精確值 257.14 秒、實用設定 4:15（`basic-lower-wattage`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。

文件路徑：`docs/specs/microwave-wattage-converter/BRIEF.md`、`docs/specs/microwave-wattage-converter/SPEC.md`、`docs/specs/microwave-wattage-converter/fixtures.json`、`docs/specs/microwave-wattage-converter/AUTHOR-CHECK.md`。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/microwave-wattage-converter/`，固定分支與 PR 交驗。
