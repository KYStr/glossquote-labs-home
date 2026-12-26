# 勞保費計算 / Taiwan Labor Insurance Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-taiwan-labor-insurance-calculator-20261130`

受僱勞工拿到薪資單時，想確認每月勞保自付額是否正確：輸入月薪資總額，依投保薪資分級表找出投保級距，再按普通事故與就業保險費率及負擔比例，算出勞工、投保單位與政府各自負擔的金額。

MVP 範圍。有一定雇主之一般受僱勞工的勞工保險普通事故保險費與就業保險費月試算，採勞動部勞工保險局 115 年 1 月 1 日起適用之投保薪資分級表（11 級）與保險費分擔金額表。非目標為勞工職業災害保險費、全民健康保險費、勞工退休金、綜合所得稅、保險給付資格或金額、部分工時／職業訓練機構受訓者／庇護性就業等特殊投保薪資等級、職業工會與漁會等其他負擔比例類別、補繳或追溯調整。

首個可觀察案例。最低級距全月試算（`grade1-full-month`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/taiwan-labor-insurance-calculator/`，固定分支與 PR 交驗。本規格文件位於 `docs/specs/taiwan-labor-insurance-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。
