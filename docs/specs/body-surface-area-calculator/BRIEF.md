# 體表面積計算 / Body Surface Area Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-body-surface-area-calculator-20261130`

使用者手上有身高與體重，想知道以常用公式估算的體表面積是多少平方公尺，並看兩個常用公式的結果差多少。

MVP 範圍。身高（cm）與體重（kg）輸入，以 Mosteller 公式為主結果、Du Bois 公式為對照，顯示兩者差值與差異百分比。非目標為藥物劑量計算、診斷、治療建議、BMI 或熱量需求、依年齡或性別修正、其他 BSA 公式（Haycock、Gehan-George、Boyd 等）。

首個可觀察案例。180 cm、80 kg 時 Mosteller 恰為 2.000 m²（`basic-180-80`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格文件位於 `docs/specs/body-surface-area-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/body-surface-area-calculator/`，固定分支與 PR 交驗。
