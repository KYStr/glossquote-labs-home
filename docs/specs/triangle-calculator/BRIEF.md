# 三角形計算 / Triangle Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-triangle-calculator-20261130`

使用者手上有一個三角形的部分量測值（例如木工下料前量到的兩邊與夾角、測量作業中量到的兩角與一邊、或課堂作業給的三邊），想在切料或作答之前把其餘邊、角、面積與高全部求出來，並知道這是銳角、直角還是鈍角三角形。本工具以五種已知組合（SSS、SAS、ASA、AAS、SSA）求解，SSA 雙解時同時列出兩個解，不做座標幾何或立體幾何。

MVP 範圍。五種求解模式（欄位分配固定，見 SPEC）；輸出三邊、三角度（度與弧度）、面積、周長、三條高、內切圓與外接圓半徑、角度與邊長分類。非目標為座標輸入求解、三角形繪圖與互動拖曳、球面／雙曲幾何、三角函數反查表與單位換算（邊長為無單位數值）。

首個可觀察案例。SSS 三邊 3、4、5 求全部量（`sss-345`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/triangle-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/triangle-calculator/`，固定分支與 PR 交驗。
