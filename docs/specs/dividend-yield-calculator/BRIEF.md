# 股息殖利率 / Dividend Yield Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-dividend-yield-calculator-20261130`

投資人在除權息旺季看到公司公告「現金股利 2.5 元、股票股利 0.5 元」時，想立刻知道以目前股價計算的現金殖利率、配股換算成股數是多少、合計殖利率多少，以及這家公司把多少盈餘配出來。本工具以每股股價、每股現金股利、每股股票股利、每股面額與選填 EPS，算出上述數字，不查即時股價、不做投資建議。

MVP 範圍。每股基準的殖利率與配發率試算：現金殖利率、股票股利殖利率（配股率）、合計殖利率、每股與每 1,000 股可配股數、現金與合計配發率。非目標為即時報價、除權息參考價、填權息預測、稅務（二代健保補充保費、股利所得稅）、持股損益與均價計算。

首個可觀察案例。基本現金股利（`basic-cash`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/dividend-yield-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/dividend-yield-calculator/`，固定分支與 PR 交驗。
