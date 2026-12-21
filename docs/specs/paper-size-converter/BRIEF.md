# 紙張尺寸換算 / Paper Size Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-paper-size-converter-20261130`

設計師、影印店員與辦公室使用者手上有文件或紙張名稱，需要立刻知道某個紙張尺寸的實際長寬、面積與長寬比，把 A4 文件放大到 A3 或縮小到 Letter 時影印機該設多少百分比，以及一份給定長寬的文件最小能印在哪個紙張尺寸上，而不是查表再自己乘除。

MVP 範圍。三種模式：查尺寸（單一尺寸的 mm／cm／英吋長寬、面積、長寬比與對角線）、縮放換算（兩個尺寸之間的寬、高、完整置入、填滿與面積百分比，及影印機整數百分比）、適配檢查（文件長寬加邊界後最小可容納的尺寸、是否需旋轉與可放大百分比）。尺寸表釘定 ISO 216 的 A0–A10 與 B0–B10，以及北美 Letter、Legal、Tabloid，共 25 個尺寸，全部以精確有理數運算。非目標為 C 系列信封（屬 ISO 269）、JIS B 系列、2A0／4A0 延伸尺寸、像素與 DPI 換算（屬 photo-print-size 的範圍）、紙張重量與磅數、印表機可列印範圍的機型資料。

首個可觀察案例。A4 查尺寸：210.0×297.0 mm、面積 62370.00 mm²、長寬比 1.4143（`lookup-a4`）；A4 放大到 A3 的完整置入百分比為 141.41%、影印機整數設定 141%（`scale-a4-a3`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/paper-size-converter/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/paper-size-converter/`，固定分支與 PR 交驗。
