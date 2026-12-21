# 一元二次方程求解 / Quadratic Equation Solver — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-quadratic-equation-solver-20261130`

使用者手上有一個一元二次方程式 ax²＋bx＋c＝0（例如課堂作業、拋物線軌跡或工程估算中整理出的係數），想知道它有幾個根、根的精確值與小數值、頂點在哪裡，並能把精確形式（分數或根式）抄回作業或報告。本工具以精確有理數計算判別式並分類（兩相異實根、重根、共軛複數根），a＝0 時退化為一次方程求解；根同時給出小數 6 位顯示與化簡後的精確形式。

MVP 範圍。係數 a、b、c 為精確十進位字串；輸出判別式（精確值與正負分類）、根（小數與精確形式、重根標示重數）、頂點與開口方向、兩根和與兩根積。非目標為三次以上方程式、方程式組、繪圖、因式分解步驟教學、以及係數含參數的符號運算。

首個可觀察案例。x²−5x＋6＝0 求兩根 2 與 3（`two-real-simple`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/quadratic-equation-solver/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/quadratic-equation-solver/`，固定分支與 PR 交驗。
