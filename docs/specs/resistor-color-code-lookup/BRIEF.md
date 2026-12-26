# 電阻色碼查詢 / Resistor Color Code Lookup — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-resistor-color-code-lookup-20261130`

維修或電子製作人員手上有一顆色環電阻，想知道它的標稱阻值、容差範圍與（六環時）溫度係數；或反過來，想知道某個目標阻值要用哪幾道色環表示。本工具依 IEC 60062:2016 色碼表解讀 3–6 環電阻（有效數字、倍率、容差、溫度係數），輸出標稱阻值、容差百分比與字母、最小／最大阻值與逐環對照；反查模式給定目標阻值與容差色（4 或 5 環），輸出最接近的可表示阻值、其色環與相對偏差。

MVP 範圍。色碼表固定採 IEC 60062:2016 Table 1（含粉紅倍率 ×0.001、灰容差 ±0.01%、橙 ±0.05%、黃 ±0.02%）；全部精確十進位運算，阻值與容差範圍不捨入，反查偏差以 half-up 至小數 2 位。非目標為 SMD 標記解讀、電容與電感色碼、零歐姆跳線、E 系列標準值吸附、舊版色碼模式與零件選購。

首個可觀察案例。四環黃、紫、紅、金（`basic-4band-4k7`），4.7 kΩ ±5%，範圍 4.465 kΩ–4.935 kΩ。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/resistor-color-code-lookup/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/resistor-color-code-lookup/`，固定分支與 PR 交驗。
