# 分期有效利率 / Installment Effective Rate Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-installment-effective-rate-calculator-20261130`

消費者在賣場或電商頁看到「分期 0 利率」或「手續費只要 X 元」時，手上有商品價格、頭期款、期數與每期金額（或總手續費），需要知道這筆分期實際等於多少年利率、總共多付多少，才能跟付現折扣公平比較。

MVP 範圍。等額、月付、期末付款的分期：以普通年金現值公式反解月利率（IRR），輸出月利率、名目年利率、有效年利率與總成本；可選填現金價，把放棄付現折扣的機會成本計入有效本金。非目標為信用卡循環利息與最低應繳清償計劃、房貸攤還表、不等額或不定期付款、法規揭露口徑的年利率、即時利率查詢。

首個可觀察案例。單期 1% 月利率（`single-period-1pct`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格文件位於 `docs/specs/installment-effective-rate-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/installment-effective-rate-calculator/`，固定分支與 PR 交驗。
