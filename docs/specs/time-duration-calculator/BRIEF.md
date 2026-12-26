# 時間長度計算 / Time Duration Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-time-duration-calculator-20261130`

使用者手上有影片剪輯、運動計時、會議紀錄或工時表裡的時間長度，寫法各不相同（`1:30:00`、`90m`、`1.5h`、`1h30m`），需要把兩段長度相加、相減，或把一段長度乘以倍率、平均分成幾份，並立刻看到正規化的時：分：秒與總秒數／總分鐘／總小時，而不是自己進位心算。本工具以釘定的文法解析冒號式與單位式兩種寫法，全程以整數毫秒精確計算：加減直接運算，乘法以小數倍率計算後四捨五入至毫秒並揭露捨入差，除法平均分份並給出整數毫秒的商與餘數。

MVP 範圍。運算五種（加、減、乘、除、換算）；時間長度接受冒號式（`H:MM:SS`、`M:SS`，可帶毫秒小數）與單位式（`1h30m`、`90m`、`1.5h`、`250ms`）；輸出正規化顯示、時／分／秒／毫秒分量、總秒數、總分鐘、總小時。非目標為日期與時刻計算（日期間隔、加減天數）、時區換算、碼錶／倒數計時、把結果解讀為時刻（clock time）、天／週單位輸入。

首個可觀察案例。`1:30:00` 加 `0:45:30` 等於 `2:15:30.000`（`basic-add`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/time-duration-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/time-duration-calculator/`，固定分支與 PR 交驗。
