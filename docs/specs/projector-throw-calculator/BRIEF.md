# 投影距離計算 / Projector Throw Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-projector-throw-calculator-20261130`

使用者手上有投影機規格表上的投影比（throw ratio），或量好的房間深度與想要的布幕尺寸，想在買投影機或鑽吊架孔之前先確認三件事之一：這台投影機要離布幕多遠、這個距離能投出多大的畫面、或這個房間與布幕組合需要多大的投影比。本工具以「投影比＝投影距離÷畫面寬度」三向求解，並處理變焦鏡頭的投影比範圍（距離窗／寬度窗），不連接任何型錄、不做亮度或安裝施工建議。

MVP 範圍。三種求解模式（求距離、求寬度、求投影比）；畫面尺寸以對角線或寬度輸入；畫面比例 16:9、4:3、16:10 與自訂整數比；長度單位 mm、cm、m、in、ft；選填變焦投影比上限，輸出距離窗或寬度窗。非目標為鏡頭位移與投影偏移、梯形校正、亮度／流明估算、觀看距離舒適度、型錄查詢與非原生比例內容（例如 16:9 投影機投 4:3 畫面）的寬度換算。

首個可觀察案例。100 吋 16:9 對角線、投影比 1.5 求距離（`basic-169`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/projector-throw-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/projector-throw-calculator/`，固定分支與 PR 交驗。
