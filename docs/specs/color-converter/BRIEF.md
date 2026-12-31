# 顏色格式轉換 / Color Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-color-converter-20261130`

使用者手上有一個 sRGB 顏色（例如設計稿給的 `#3366cc`），想換成 CSS 可用的 HSL、工程師要的 RGB，或查它是不是某個 CSS 命名色；換算結果要能貼回去而不漂移。

MVP 範圍。依 CSS Color Module Level 4 的 sRGB 規則在 HEX、RGB、HSL、HSV 與 148 個 CSS 命名色（含 transparent）之間轉換；內部正準為 8 位元 RGBA，捨入固定（色相 2 位、百分比 4 位、half-up），RGB→HSL/HSV→RGB 往返保證還原。非目標為其他色彩空間（Lab、OKLCH、HWB、P3）、CMYK、alpha 合成、漸層與配色產生、圖片取色。

首個可觀察案例。`#3366cc` → RGB(51, 102, 204)、HSL(220, 60%, 50%)、HSV(220, 75%, 80%)（`hex-3366cc`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。規格路徑：`docs/specs/color-converter/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/color-converter/`，固定分支與 PR 交驗。
