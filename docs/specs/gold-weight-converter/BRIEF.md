# 黃金重量換算 / Gold Weight Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-gold-weight-converter-20261130`

使用者在銀樓買賣金飾、回收舊金或看國際金價時，手邊的重量單位常不一致：銀樓以台錢報價、秤重顯示公克、國際金價以金衡盎司計價。使用者要把任一單位的黃金重量換算成台兩、錢、分、厘、公克與金衡盎司的對照值，並在自行輸入當日金價時估算金額。

MVP 範圍。台制金衡單位（台兩 37.5 公克、錢 3.75 公克、分 0.375 公克、厘 0.0375 公克）與公克、金衡盎司（31.1034768 公克，精確定義）的六單位換算、台制整數分解，以及自填金價（每台兩或每公克）的金額估算。非目標為即時金價或匯率查詢、成色換算、工錢與買賣價差、扣重規則、投資建議、市兩等其他地區單位。

首個可觀察案例。1 錢基準換算與未填金價（`one-qian`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本文件路徑為 repo 內 `docs/specs/gold-weight-converter/BRIEF.md`，同目錄含 `SPEC.md`、`fixtures.json`、`AUTHOR-CHECK.md`。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/gold-weight-converter/`，固定分支與 PR 交驗。
