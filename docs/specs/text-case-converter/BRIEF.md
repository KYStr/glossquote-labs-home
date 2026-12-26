# 文字大小寫轉換 / Text Case Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-text-case-converter-20261130`

使用者手上有標題、變數名稱或一段文字，需要換成另一種大小寫形式（例如把 `XMLHttpRequest` 拆成 `xml_http_request`、把英文標題排成 Title Case 且小詞維持小寫、把全大寫段落改成句子大小寫），但分詞與小詞規則各工具不一、結果難以預期。本工具以釘定的分詞演算法與九種轉換（全部大寫、全部小寫、標題大小寫、句子大小寫、camelCase、PascalCase、snake_case、SCREAMING_SNAKE_CASE、kebab-case）做確定性轉換，並同時回傳分詞結果與字數，讓使用者能核對每個詞如何被切分。

MVP 範圍。單一文字輸入與單一轉換選擇；分詞依 Unicode 一般類別與駝峰邊界規則；大小寫映射採 Unicode 預設大小寫轉換（與地區無關）。非目標為地區性大小寫規則（土耳其語 i 等）、交替大小寫（aLtErNaTiNg）與反轉大小寫、詞彙拼寫修正、中文分詞（字典式斷詞）。

首個可觀察案例。`the quick brown fox jumps over the lazy dog` 以標題大小寫轉為 `The Quick Brown Fox Jumps over the Lazy Dog`（`basic-title`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/text-case-converter/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/text-case-converter/`，固定分支與 PR 交驗。
