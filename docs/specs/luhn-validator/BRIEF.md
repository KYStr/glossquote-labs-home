# 號碼檢核碼驗證 / Luhn Validator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-luhn-validator-20261130`

使用者手上有一串帶檢核碼的數字（例如測試卡號 4242424242424242，或自己系統要發行的編號前段），想立刻知道它是否通過 Luhn 檢核、錯在哪一位的期望值，或替前段算出正確的檢核碼——而且不想把號碼貼到來路不明的網站。

MVP 範圍。依 ISO/IEC 7812-1 的 Luhn（mod 10）公式做兩種運算：驗證完整號碼（給總和、期望檢核碼與逐位加倍明細）、由前段產生檢核碼；附資訊性的卡別（IIN）辨識與長度對照、遮罩顯示與分組顯示；全程本機整數運算、號碼不傳送不儲存；支援驗證 2–19 位、產生 1–18 位。非目標為判斷卡片或帳號是否真實存在、查詢發卡銀行、處理有效期限或安全碼、產生可用的真實卡號。

首個可觀察案例。經典範例 79927398713 的 Luhn 總和為 70、通過檢查，期望檢核碼 3 與實際末位相同（`classic-validate`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/luhn-validator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/luhn-validator/`，固定分支與 PR 交驗。
