# 地震能量換算 / Earthquake Energy Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-earthquake-energy-calculator-20261130`

使用者在新聞或課堂上看到「規模 7.0」與「規模 6.0」兩個數字，想知道前者到底釋放多少能量、換算成 TNT 是多少、比後者強幾倍；或手上有一個能量數字（焦耳或 TNT 當量），想反推它相當於多大的地震。本工具以 Gutenberg–Richter 經驗關係 log₁₀E＝1.5M＋4.8（E 為焦耳）在規模與輻射能量之間雙向換算，並比較兩個規模的能量比與振幅比，全程揭露此關係為經驗近似、規模不等於某地搖晃或損害。

MVP 範圍。三種模式（規模→能量、能量→規模、兩規模比較）；能量以焦耳科學記號與 TNT 當量（mg 至 Gt 自動選單位）呈現；規模種類（Mw／Ms／ML）標示與 ML 飽和警告。非目標為震度（MMI／氣象署震度）換算、地震矩 M₀ 計算、損害或危害預測、即時地震資料查詢與地圖呈現。

首個可觀察案例。規模 6.0 的能量（`m6-energy`：log₁₀E＝13.8000、6.310×10^13 焦耳、15.080 千噸 TNT）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/earthquake-energy-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/earthquake-energy-calculator/`，固定分支與 PR 交驗。
