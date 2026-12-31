# 酵母換算 / Yeast Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-yeast-converter-20261130`

家庭烘焙者手上的食譜寫著一種酵母（新鮮酵母、活性乾酵母或速發酵母），手邊卻只有另一種，想立刻知道要改用幾克、約幾茶匙、幾包，以及要不要調整加水量。本工具以重量為核心換算三種酵母：固定採用 King Arthur Baking 專業參考的係數（新鮮酵母×0.40＝活性乾酵母、×0.33＝速發酵母），輸出目標克數、盎司、茶匙（乾酵母）、包數、三種酵母等量表與加水量調整，並可由麵粉重量與烘焙百分比（baker's percent）反推用量。

MVP 範圍。兩種模式：直接換算（克／盎司／茶匙／湯匙／包輸入）與烘焙百分比模式（麵粉克數×百分比）。乾酵母茶匙密度由包裝定義釘定（1 包＝7 克＝2¼ 茶匙）；新鮮酵母只以重量計量。非目標為酸種（sourdough starter）換算、化學膨脹劑（泡打粉／小蘇打）、營養酵母、發酵時間預測與品牌專屬菌株差異。

首個可觀察案例。42 克新鮮酵母換算為速發酵母（`fresh-to-instant-42`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/yeast-converter/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/yeast-converter/`，固定分支與 PR 交驗。
