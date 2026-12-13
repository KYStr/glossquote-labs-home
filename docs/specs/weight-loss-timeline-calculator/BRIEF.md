# 減重時程估算 / Weight Loss Timeline Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-weight-loss-timeline-calculator-20261130`

想減重的人常先問「照這樣吃，幾週可以瘦下來？」手邊只有目前體重、目標體重和打算維持的每日熱量赤字。本工具以每公斤 7,700 大卡的靜態換算，把這三個數字換成預估天數、週數、25/50/75/100% 四個里程碑，填了起始日再給目標日期；每週減重率超過釘定上限時顯示警告，但不阻止計算。它不算 TDEE、不給飲食菜單、不是醫療建議。

MVP 範圍。減重時程試算：總赤字、預估天數與週數、每週減重率與速率警告、里程碑體重與日期、目標日期。非目標為 TDEE／基礎代謝計算（屬 bmi-tdee-calculator）、動態代謝模型、飲食與運動處方、體重紀錄與趨勢追蹤。

首個可觀察案例。基本時程（`basic`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/weight-loss-timeline-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/weight-loss-timeline-calculator/`，固定分支與 PR 交驗。
