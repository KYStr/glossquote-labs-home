# ISO 週次計算 / ISO Week Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-iso-week-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上把公曆日期換算成 ISO 8601 週日期（例如把 2019-12-30 標成 2020-W01-1），或把週日期換回公曆日期，並查詢某個 ISO 年有 52 還是 53 週、某一週的星期一與星期日是哪幾天。年底與年初交界的日期最容易標錯 ISO 年，本工具把判定規則固定下來並給出可手算複核的結果。

- 桌面。排生產或出貨週次時，核對 12 月底的日期屬於本年最後一週還是次年第一週。
- 行動。收到「2026-W53 交貨」的通知時，立刻查出該週的起訖日期。

成功結果是週日期與公曆日期的對照（含該週的星期一、星期日與該 ISO 年的週數），全部可由使用者依本文釘定的星期四規則手算複核。資料只保留在目前頁面草稿。

## scope

固定模型：ISO 8601 週日期（week date）與公曆日期（proleptic Gregorian，即把現行公曆閏年規則向前後延伸，不處理歷史曆法切換）的雙向換算。釘定規則（ISO 8601-1:2019 的週日期定義，2026-12-21 查核標準摘要）：

- 每週自星期一開始、星期日結束；星期一至星期日的編號為 1 至 7。
- 第 1 週（W01）是含該年第一個星期四的那一週；等價地，W01 必含 1 月 4 日，且 W01 的星期一落在 12 月 29 日至 1 月 4 日之間。
- 一週的 ISO 年（week-numbering year）是該週星期四所在的公曆年。因此 12 月底的星期一至星期三可能屬於次年 W01，1 月初的星期五至星期日可能屬於前年最後一週（W52 或 W53）。
- ISO 年有 52 或 53 週：當 1 月 1 日是星期四，或閏年且 1 月 1 日是星期三時，該年有 53 週；其餘年份 52 週。等價地，含 53 個星期四的公曆年有 53 週。
- 週日期寫法固定為 `YYYY-Www-D`（例如 `2020-W01-1`）：四位 ISO 年、字母 W、兩位週數、星期編號 1–7。ISO 8601 允許的緊湊寫法（如 `2020W011`）與省略星期編號的寫法（如 `2020-W01`）本工具不接受（回 WEEK_DATE_FORMAT），避免兩種文法並存造成歧異。

三種模式（mode）：

- `to-iso`：公曆日期 → 週日期，附該週的星期一、星期日與該 ISO 年的週數。
- `to-date`：週日期 → 公曆日期，附同上資訊。
- `year-info`：查某 ISO 年的週數、W01 的星期一與最後一週的星期日；選填週數時另給該週的星期一與星期日。

支援範圍：公曆日期與 ISO 年皆為 0001–9999。換算結果的公曆日期可能落在 10000 年（如 9999-W52-7 = 10000-01-02）；輸出時年份以十進位寫出、不補零至五位以上，9999 以下補零至四位。計算全程使用整數日數運算（見 implementation 的 days-from-civil 固定算法），不依賴主機時區或 `Date` 物件。

非目標：其他週次慣例（美國週日開始、含 1 月 1 日為第 1 週的慣例；零售 4-4-5 財務曆；CDC MMWR 流行病學週）、時間與時區換算、農曆換算、假日與工作日計算、相對日期（「下週三」）解析。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `cron-explainer` 解析 cron 排程表達式；本工具不處理任何排程語法，只做週日期與公曆日期的換算。
- `time-zone-converter` 換算不同時區的時刻；本工具不含時刻與時區，日期一律是無時區的公曆日期。
- `date-difference-calculator`（同輪）計算兩日期的間隔天數；本工具不算間隔，只給週次歸屬與週界日期。
- `workdays` 類工具以假日表算工作日；本工具不含假日資料，星期六、日照常編號為 6、7。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「換算模式 / Mode」：選項「日期 → ISO 週次 / Date to ISO week」「ISO 週次 → 日期 / ISO week to date」「查 ISO 年資訊 / ISO year info」
- 欄位「公曆日期（YYYY-MM-DD） / Calendar date (YYYY-MM-DD)」：僅 `to-iso` 模式適用。
- 欄位「ISO 週日期（YYYY-Www-D） / ISO week date (YYYY-Www-D)」：僅 `to-date` 模式適用。
- 欄位「ISO 年（YYYY） / ISO year (YYYY)」：僅 `year-info` 模式適用。
- 欄位「週數（選填，1–53） / Week number (optional, 1–53)」：僅 `year-info` 模式適用。
- 不適用於目前模式的欄位必須保持空字串；畫面停用並清空不適用欄位，核心對非空的不適用欄位回 NOT_APPLICABLE。
- 「換算週次 / Convert week date」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`to-iso-2019-12-30`），明示範例並等待手動執行。
- 結果先摘要週日期與公曆日期的對照，再列該週的星期一、星期日、該 ISO 年週數與是否 53 週年。成功才顯示「下載報告 / Download report」。結果區固定顯示免責聲明：「本工具依 ISO 8601 週日期規則與公曆（proleptic Gregorian）曆法換算，僅供排程與文件標記參考；不同國家與組織的週次慣例可能不同，正式文件請以所屬組織規定為準。」 / "This tool converts dates using ISO 8601 week-date rules on the proleptic Gregorian calendar for scheduling and document labeling only; week-numbering conventions differ between countries and organizations, so follow your organization's rules for official documents." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含週次對照與週界日期。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"to-iso","calendarDate":"2019-12-30","isoWeekDate":"","isoYear":"","isoWeek":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

星期文案（isoWeekday → 顯示文字，逐字釘定）：

- 1：「星期一 / Monday」
- 2：「星期二 / Tuesday」
- 3：「星期三 / Wednesday」
- 4：「星期四 / Thursday」
- 5：「星期五 / Friday」
- 6：「星期六 / Saturday」
- 7：「星期日 / Sunday」

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `mode`：列舉字串，僅 `"to-iso"`、`"to-date"`、`"year-info"`，raw 最多 16 單元。預設 `"to-iso"`。
- `calendarDate`：公曆日期字串，文法固定為 `YYYY-MM-DD`（四位年、兩位月、兩位日，ASCII 數字與連字號，無空白），raw 最多 10 單元。`to-iso` 模式必填，其他模式必須為空字串。預設 `"2019-12-30"`。
- `isoWeekDate`：週日期字串，文法固定為 `YYYY-Www-D`（四位年、大寫字母 W、兩位週數、連字號、一位星期編號），raw 最多 12 單元。`to-date` 模式必填，其他模式必須為空字串。預設 `""`。
- `isoYear`：ISO 年字串，文法固定為四位 ASCII 數字，raw 最多 4 單元。`year-info` 模式必填，其他模式必須為空字串。預設 `""`。
- `isoWeek`：週數字串，文法為一位或兩位 ASCII 數字（兩位時可為 `01`–`09`；不接受三位以上），raw 最多 2 單元。`year-info` 模式選填（空字串表示只查年資訊），其他模式必須為空字串。預設 `""`。

欄位順序：`mode` → `calendarDate` → `isoWeekDate` → `isoYear` → `isoWeek`。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

適用欄位表（✓ 為適用；不適用欄位非空回 NOT_APPLICABLE）：

| mode | calendarDate | isoWeekDate | isoYear | isoWeek |
| --- | --- | --- | --- | --- |
| to-iso | ✓ 必填 | | | |
| to-date | | ✓ 必填 | | |
| year-info | | | ✓ 必填 | ✓ 選填 |

驗證順序：

1. 容量：任一欄 raw 長度超過其上限 → INPUT_LIMIT（依欄位順序逐欄查）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（同欄位順序）。
3. `mode`：空字串 EMPTY；不在列舉內 ENUM。
4. 適用性：依欄位順序檢查不適用欄位，非空字串 → NOT_APPLICABLE（field 為該欄）。
5. 必填欄位：適用且必填的欄位為空字串 → EMPTY（依欄位順序）。
6. 逐欄文法與範圍（依欄位順序，只查適用且非空的欄位）：
   - `calendarDate`：不符 `YYYY-MM-DD` 文法 → DATE_FORMAT；年為 `0000` → RANGE；月不在 01–12 或日不在該月天數內（含閏年 2 月 29 日規則：能被 4 整除且不能被 100 整除，或能被 400 整除的年份 2 月有 29 日）→ DATE_INVALID。
   - `isoWeekDate`：不符 `YYYY-Www-D` 文法 → WEEK_DATE_FORMAT；年為 `0000` → RANGE；週數為 00 或 54–99 → RANGE；星期編號不在 1–7 → RANGE；週數為 53 但該 ISO 年只有 52 週 → WEEK_NOT_IN_YEAR。
   - `isoYear`：不符四位數字文法 → YEAR_FORMAT；為 `0000` → RANGE。
   - `isoWeek`：不符一位或兩位數字文法 → WEEK_FORMAT；數值為 0 或大於 53 → RANGE；數值為 53 但該 ISO 年只有 52 週 → WEEK_NOT_IN_YEAR。

計算（全程整數運算，無捨入、無浮點；日數算法見 implementation）：

1. 公曆日期 → 日數 z（1970-01-01 為 0）→ ISO 星期編號 d = ((z + 3) mod 7) + 1（mod 為非負餘數；1970-01-01 是星期四，d = 4）。
2. 該週星期四的日數 t = z + (4 − d)；ISO 年 Y = t 換算回公曆的年份；週數 W = floor((t − z₁)/7) + 1，其中 z₁ 是 Y 年 1 月 1 日的日數。
3. 週日期 → 公曆日期：先取 Y 年 1 月 4 日的日數 z₄ 與其星期編號 d₄，W01 的星期一日數 m₁ = z₄ − (d₄ − 1)；目標日數 z = m₁ + (W − 1)×7 + (D − 1)，再換算回公曆日期。
4. ISO 年週數：Y 年 1 月 1 日的星期編號為 4，或 Y 為閏年且 1 月 1 日星期編號為 3 時，週數為 53；否則 52。最後一週的星期日 = m₁ + 週數×7 − 1 的公曆日期。
5. 某一週的星期一 = m₁ + (W − 1)×7 的公曆日期；星期日 = 星期一 + 6 天。
6. 公曆日期輸出格式：`YYYY-MM-DD`，月、日補零至兩位；年為 1–9999 時補零至四位，年為 10000 時寫 `10000`（僅 9999 年末週的星期六、星期日可能出現）。

結果 `{mode, calendarDate, isoWeekDate, isoYear, isoWeek, isoWeekday, weekdayZh, weekdayEn, weeksInIsoYear, is53WeekYear, weekMonday, weekSunday, weekOneMonday, lastWeekSunday, disclaimerZh, disclaimerEn}`：

- `to-iso`：calendarDate 為輸入值；isoWeekDate 為換算結果（如 `"2020-W01-1"`）；isoYear、isoWeek、isoWeekday 為其三個整數成分；weekdayZh、weekdayEn 依 userFlow 釘定文案；weekMonday、weekSunday 為該週界；weekOneMonday、lastWeekSunday 為該 ISO 年的 W01 星期一與最後一週星期日；weeksInIsoYear 為 52 或 53；is53WeekYear 為布林。
- `to-date`：isoWeekDate 為輸入值；calendarDate 為換算結果；其餘欄位同上（以換算出的週為準）。
- `year-info`：calendarDate 與 isoWeekDate 為 null；isoWeekday、weekdayZh、weekdayEn 為 null；isoWeek 未填時為 null 且 weekMonday、weekSunday 為 null，填時為該整數與該週界；weeksInIsoYear、is53WeekYear、weekOneMonday、lastWeekSunday 依 isoYear 計算。

disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：

- disclaimerZh：「本工具依 ISO 8601 週日期規則與公曆（proleptic Gregorian）曆法換算，僅供排程與文件標記參考；不同國家與組織的週次慣例可能不同，正式文件請以所屬組織規定為準。」
- disclaimerEn："This tool converts dates using ISO 8601 week-date rules on the proleptic Gregorian calendar for scheduling and document labeling only; week-numbering conventions differ between countries and organizations, so follow your organization's rules for official documents."

固定下載 `iso-week-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請填寫必填欄位。 / Fill in the required field.」
- ENUM：「請選擇有效選項。 / Choose a valid option.」
- NOT_APPLICABLE：「此欄位不適用於目前模式，請清空。 / This field does not apply to the current mode; clear it.」
- DATE_FORMAT：「日期請用 YYYY-MM-DD 格式。 / Enter the date as YYYY-MM-DD.」
- DATE_INVALID：「這個日期不存在，請檢查年月日。 / This date does not exist; check the year, month and day.」
- WEEK_DATE_FORMAT：「ISO 週日期請用 YYYY-Www-D 格式（例如 2020-W01-1）。 / Enter the ISO week date as YYYY-Www-D (for example 2020-W01-1).」
- YEAR_FORMAT：「ISO 年請輸入四位數字。 / Enter the ISO year as four digits.」
- WEEK_FORMAT：「週數請輸入 1 到 53 的整數。 / Enter the week number as a whole number from 1 to 53.」
- WEEK_NOT_IN_YEAR：「該 ISO 年只有 52 週，沒有第 53 週。 / That ISO year has only 52 weeks; there is no week 53.」
- RANGE：「數值超出允許範圍（年份 0001–9999）。 / Value is outside the allowed range (years 0001–9999).」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/iso-week-calculator/`。`public/js/core/iso-week.mjs` 放純驗證、換算、格式化。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

日數算法固定如下（Howard Hinnant 的 days-from-civil / civil-from-days，整數運算，`floorDiv` 為向負無窮取整的整數除法；不得以主機 `Date`、時區或浮點三角函數替代）：

- `daysFromCivil(y, m, d)`：`y' = y − (m ≤ 2 ? 1 : 0)`；`era = floorDiv(y', 400)`；`yoe = y' − era×400`；`mp = m + (m > 2 ? −3 : 9)`；`doy = floorDiv(153×mp + 2, 5) + d − 1`；`doe = yoe×365 + floorDiv(yoe, 4) − floorDiv(yoe, 100) + doy`；回傳 `era×146097 + doe − 719468`（1970-01-01 為 0）。
- `civilFromDays(z)`：`z' = z + 719468`；`era = floorDiv(z', 146097)`；`doe = z' − era×146097`；`yoe = floorDiv(doe − floorDiv(doe, 1460) + floorDiv(doe, 36524) − floorDiv(doe, 146096), 365)`；`y = yoe + era×400`；`doy = doe − (365×yoe + floorDiv(yoe, 4) − floorDiv(yoe, 100))`；`mp = floorDiv(5×doy + 2, 153)`；`d = doy − floorDiv(153×mp + 2, 5) + 1`；`m = mp + (mp < 10 ? 3 : −9)`；`y = y + (m ≤ 2 ? 1 : 0)`；回傳 `{y, m, d}`。
- 星期編號：`isoWeekday(z) = ((z + 3) mod 7) + 1`，mod 取非負餘數（z = 0 為星期四，編號 4）。
- 閏年：`y mod 4 = 0 且 (y mod 100 ≠ 0 或 y mod 400 = 0)`。
- 驗證錨點：`daysFromCivil(1970,1,1) = 0`；`daysFromCivil(2000,1,1) = 10957`；`civilFromDays(0) = 1970-01-01`。實作測試必須逐一核對錨點。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算週次」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。23 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `to-iso-2019-12-30` | 2019 年末星期一屬 2020-W01-1 |
| `to-iso-2019-12-29` | 前一天星期日屬 2019-W52-7 |
| `to-iso-2020-12-31` | 53 週年的年末星期四屬 W53-4 |
| `to-iso-2021-01-01` | 元旦星期五屬前年 2020-W53-5 |
| `to-iso-2021-01-04` | 2021 年 W01 自 1 月 4 日星期一開始 |
| `to-iso-2023-01-01` | 元旦星期日屬前年 2022-W52-7 |
| `to-iso-2024-12-30` | 2024 年末星期一屬 2025-W01-1 |
| `to-iso-2025-12-29` | 2026 年（53 週）W01 自 2025-12-29 開始 |
| `to-iso-2026-12-31` | 2026 年末星期四屬 2026-W53-4 |
| `to-iso-leap-day` | 閏日 2024-02-29 屬 2024-W09-4 |
| `to-date-2020-w53-7` | 2020-W53-7 換回 2021-01-03 |
| `to-date-2026-w01-1` | 2026-W01-1 換回 2025-12-29 |
| `to-date-2024-w09-4` | 2024-W09-4 換回閏日 2024-02-29 |
| `year-info-2020` | 2020 年 53 週，W01 與年末週界 |
| `year-info-2021-w52` | 2021 年 52 週，W52 跨年週界 |
| `year-info-2026-w53` | 2026 年 W53 的星期一與星期日 |
| `min-year-0001` | 支援下限 0001-01-01 屬 0001-W01-1 |
| `max-date-9999` | 支援上限 9999-12-31，週日輸出 10000-01-02 |
| `date-invalid-leap` | 2023-02-29 不存在回 DATE_INVALID |
| `week-not-in-year` | 2021-W53-1 回 WEEK_NOT_IN_YEAR |
| `not-applicable-field` | to-iso 模式填週日期欄回 NOT_APPLICABLE |
| `date-format` | 2026-1-01 回 DATE_FORMAT |
| `year-info-week53-absent` | 2021 年查第 53 週回 WEEK_NOT_IN_YEAR |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：每年 12 月 28 日必屬該 ISO 年最後一週、1 月 4 日必屬 W01、週數 53 僅在 1 月 1 日星期四或閏年星期三的年份出現、往返換算（日期→週日期→日期）恆等、週日期的星期編號與公曆星期一致、2000-02-29 存在而 1900-02-29 與 2100-02-29 不存在、緊湊寫法 `2020W011` 回 WEEK_DATE_FORMAT、週數 00 與 54 回 RANGE、星期編號 0 與 8 回 RANGE、年份 `0000` 回 RANGE、模式切換後不適用欄位殘留值回 NOT_APPLICABLE。性質檢查：對支援範圍內任一日期，換算出的週日期再換回必得原日期；同一週的七天週數相同、星期編號依序 1–7。

候選 gate（均 NOT_RUN）

- 於 `tools/iso-week-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「ISO 週次計算」，title「ISO 週次計算｜Gloss Tools」，description「依 ISO 8601 規則把公曆日期換算成週日期（YYYY-Www-D）、把週日期換回日期，並查詢某年有 52 或 53 週及每週的起訖日期。」。英文 lang=en，H1 “ISO Week Calculator”，title “ISO Week Calculator | Gloss Tools”，description “Convert calendar dates to ISO 8601 week dates (YYYY-Www-D) and back, and look up whether a year has 52 or 53 weeks with each week's Monday and Sunday.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。第 1 週怎麼決定？含該年第一個星期四的那一週就是第 1 週；等價地，第 1 週必含 1 月 4 日。所以 12 月 29–31 日的星期一至星期三可能已是次年第 1 週。 / How is week 1 decided? Week 1 is the week containing the year's first Thursday; equivalently, it always contains 4 January. So a Monday to Wednesday on 29–31 December may already be week 1 of the next year.
- FAQ。哪些年份有 53 週？1 月 1 日是星期四的年份，以及閏年且 1 月 1 日是星期三的年份（例如 2020 年與 2026 年）；其餘年份 52 週。 / Which years have 53 weeks? Years whose 1 January is a Thursday, and leap years whose 1 January is a Wednesday (for example 2020 and 2026); all other years have 52 weeks.
- FAQ。為什麼 2021-01-01 是 2020-W53-5？該週的星期四是 2020-12-31，整週屬於 2020 年；2020 年有 53 週，所以它是 2020 年第 53 週的星期五。 / Why is 2021-01-01 written 2020-W53-5? That week's Thursday is 2020-12-31, so the whole week belongs to 2020; 2020 has 53 weeks, making it the Friday of week 53 of 2020.
- FAQ。可以輸入 2020W011 這種寫法嗎？不可以；本工具只接受 YYYY-Www-D（例如 2020-W01-1），緊湊寫法與省略星期的寫法會回格式錯誤。 / Can I enter 2020W011? No; this tool accepts only YYYY-Www-D (for example 2020-W01-1), and the compact form or a form without the weekday returns a format error.
- FAQ。本工具的性質？本工具依 ISO 8601 週日期規則與公曆（proleptic Gregorian）曆法換算，僅供排程與文件標記參考；不同國家與組織的週次慣例可能不同，正式文件請以所屬組織規定為準。 / What is this tool? This tool converts dates using ISO 8601 week-date rules on the proleptic Gregorian calendar for scheduling and document labeling only; week-numbering conventions differ between countries and organizations, so follow your organization's rules for official documents.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://iso-week-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/iso-week-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
