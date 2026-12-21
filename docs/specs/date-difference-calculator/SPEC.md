# 日期間隔計算 / Date Difference Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-date-difference-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上輸入兩個日期，立刻得到相隔天數（帶號與絕對值）、含頭尾共幾天、方向、換算成年／月／日的分解，以及兩個日期的星期；或輸入一個日期與天數，得到往後或往前推算的結果日期與星期。可下載報告留存。

- 桌面。排專案時程時核對起訖日相隔幾天、截止日往後推 90 天是哪一天。
- 行動。訂房或請假前快速確認兩日期相隔幾晚、某天往後兩週是星期幾。

成功結果是整數天數與日期，全部可由使用者以釘定的曆法規則手算複核，且不因裝置時區或系統時間不同而改變。資料只保留在目前頁面草稿。

## scope

固定模型：公曆（格里曆，proleptic Gregorian）純日期算術。日期是曆法上的年月日，不含時刻、時區或夏令時間；所有計算以整數天數序號進行（算法見 implementation 的 days-from-civil 釘定式），不使用主機日期物件、不讀取系統時間，因此同一輸入在任何時區、任何裝置都得到相同結果。

釘定規則：

- 閏年：年份能被 4 整除且不能被 100 整除，或能被 400 整除（1900 非閏年、2000 為閏年）。
- 每月天數：1、3、5、7、8、10、12 月 31 天；4、6、9、11 月 30 天；2 月平年 28 天、閏年 29 天。
- 支援年份範圍：0001–9999（四位數西元年；0000 不支援，見 inputsOutputs 的 RANGE）。全範圍最大相隔天數為 0001-01-01 到 9999-12-31 的 3,652,058 天。
- 星期以 ISO 8601 編號（星期一=1 … 星期日=7）由天數序號推導，錨點為 0001-01-01 是星期一（proleptic Gregorian）；1970-01-01（序號 0）是星期四，兩錨點一致。
- 年月日分解採「總月數＋月末 clamp 單次進位」算法（見 inputsOutputs 計算步驟 4）：先以較早日期的年月為基準算總月數候選，錨點日取較早日期的「日」與錨點月天數的較小值（例如 1 月 31 日加 1 個月錨點為 2 月 28 日）；錨點超過較晚日期時總月數減 1；剩餘天數為錨點到較晚日期的天數差。此算法使 2020-02-29 到 2021-02-28 分解為 1 年 0 個月 0 天、2023-01-31 到 2023-02-28 分解為 0 年 1 個月 0 天、2023-01-31 到 2023-03-30 分解為 0 年 1 個月 30 天。

非目標：工作日與假日計算（不排除週末、不查假日表）、年齡分解（不以生日推算歲數）、時刻與時區換算（不處理時分秒、不做 Unix timestamp 換算）、農曆或其他曆法換算、相對日期語言解析（「下週五」「三天後」等自然語言不接受）、歷史曆法切換（1582 年以前亦以 proleptic Gregorian 一致計算，不模擬儒略曆切換）。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `workdays`（工作日計算）排除週末與假日算工作天數；本工具算的是曆法天數，週末與假日一律計入。
- `age-calculator`（年齡計算）以生日對今日做年齡分解並處理生日當日語意；本工具對任意兩日期做對稱間隔計算，不讀取「今日」、不輸出歲數語意。
- `unix-timestamp`（run-6 規格）處理 Unix 秒與時刻換算，其 scope 明示未涵蓋純日期間隔；本工具補上純日期的相隔與加減天數，不處理秒數。
- `iso-week-calculator`（本輪 #28）做 ISO 週次與日期互換；本工具只輸出星期，不輸出週次編號。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「計算模式 / Mode」：選項「兩日期相隔 / Difference between two dates」「日期加減天數 / Add or subtract days」
- 欄位「開始日期 / Start date」
- 欄位「結束日期 / End date」（僅「兩日期相隔」模式顯示）
- 欄位「方向 / Direction」：選項「往後加 / Add」「往前減 / Subtract」（僅「日期加減天數」模式顯示）
- 欄位「天數 / Days」（僅「日期加減天數」模式顯示）
- 「計算日期間隔 / Calculate date interval」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`typical-difference`），明示範例並等待手動執行。
- 結果先摘要相隔天數與含頭尾天數，再列方向、年月日分解與星期（加減模式先摘要結果日期與星期）。成功才顯示「下載報告 / Download report」。結果區固定顯示免責聲明：「本工具以公曆（格里曆）曆法規則計算日期間隔，結果不含工作日、假日或時區調整；涉及法律、醫療或合約期限時，請向權責單位確認計算方式。」 / "This tool calculates date intervals using Gregorian calendar rules only, without business-day, holiday or time-zone adjustments; for legal, medical or contractual deadlines, confirm the counting method with the responsible authority." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含天數、分解與星期。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"difference","startDate":"2026-01-01","endDate":"2026-12-21","offsetDirection":"","offsetDays":""}` 並聚焦首欄。模式切換時，不適用欄位在核心輸入中必須為空字串（畫面隱藏該欄並清空其值）。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

方向文案（direction → 顯示文字，逐字釘定）：

- `forward`：「結束日期在開始日期之後 / The end date is after the start date」（加減模式：「結果日期在開始日期之後 / The result date is after the start date」）
- `backward`：「結束日期在開始日期之前 / The end date is before the start date」（加減模式：「結果日期在開始日期之前 / The result date is before the start date」）
- `same-day`：「同一天 / Same day」

星期文案（weekday 代碼 → 顯示文字，逐字釘定）：`monday`「星期一 / Monday」、`tuesday`「星期二 / Tuesday」、`wednesday`「星期三 / Wednesday」、`thursday`「星期四 / Thursday」、`friday`「星期五 / Friday」、`saturday`「星期六 / Saturday」、`sunday`「星期日 / Sunday」。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `mode`：列舉字串，僅 `"difference"` 或 `"shift"`，raw 最多 10 單元。預設 `"difference"`。
- `startDate`：日期字串，文法恰為 `YYYY-MM-DD`（四位年、連字號、兩位月、連字號、兩位日；ASCII 數字，無空白、斜線、單一位數月日或年份符號），raw 最多 10 單元。預設 `"2026-01-01"`。
- `endDate`：同 `startDate` 文法。`difference` 模式必填；`shift` 模式必須為空字串。預設 `"2026-12-21"`。
- `offsetDirection`：列舉字串，僅 `"add"` 或 `"subtract"`，raw 最多 8 單元。`shift` 模式必填；`difference` 模式必須為空字串。預設 `""`。
- `offsetDays`：ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數，raw 最多 7 單元，範圍 0–3652058。`shift` 模式必填；`difference` 模式必須為空字串。預設 `""`。

欄位順序：`mode` → `startDate` → `endDate` → `offsetDirection` → `offsetDays`。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。所有數值皆為整數，無捨入（rounding 不適用；輸出不做任何小數格式化）。

驗證順序：

1. 容量：任一欄 raw 長度超過其上限 → INPUT_LIMIT（依欄位順序逐欄查）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（同欄位順序）。
3. `mode`：空字串 EMPTY；不在列舉內 ENUM。
4. `startDate`：空字串 EMPTY；不符 `YYYY-MM-DD` 文法 DATE_FORMAT；年份 0000 → RANGE；月份不在 01–12 或日不在 01 到該月天數內（含平年 2 月 29 日、4 月 31 日）→ INVALID_DATE。年、月、日的檢查依此次序，第一個失敗即回報。
5. 依模式：
   - `difference`：`endDate` 依步驟 4 同法驗證（EMPTY／DATE_FORMAT／RANGE／INVALID_DATE）；接著 `offsetDirection` 非空字串 → NOT_APPLICABLE（field=`offsetDirection`）；接著 `offsetDays` 非空字串 → NOT_APPLICABLE（field=`offsetDays`）。
   - `shift`：`endDate` 非空字串 → NOT_APPLICABLE（field=`endDate`）；接著 `offsetDirection`：空字串 EMPTY、不在列舉內 ENUM；接著 `offsetDays`：空字串 EMPTY、不符整數文法 INTEGER_FORMAT、超出 0–3652058 RANGE。
6. 跨欄（僅 `shift`）：結果天數序號超出 0001-01-01 到 9999-12-31 的序號範圍 → RESULT_OUT_OF_RANGE（field=`offsetDays`）。

計算（全程整數運算；days-from-civil 與 civil-from-days 的釘定式見 implementation）：

1. 以 days-from-civil 將每個日期換成天數序號 z（1970-01-01 為 0）。
2. `difference`：signedDays = z(endDate) − z(startDate)；`shift`：signedDays = offsetDays（`add`）或 −offsetDays（`subtract`），offsetDays 為 0 時 signedDays 為 0（不輸出負零）。absoluteDays = |signedDays|；inclusiveDays = absoluteDays + 1（同時計入起訖兩日）。
3. direction：signedDays > 0 → `forward`；< 0 → `backward`；= 0 → `same-day`。
4. 年月日分解（breakdown）：取較早日期 A 與較晚日期 B（`difference` 為 start/end 中較早者與較晚者；`shift` 為 startDate 與 resultDate 中較早者與較晚者；同日時三項皆 0）。totalMonths = (B年 − A年)×12 + (B月 − A月)。錨點 anchor = addMonthsClamped(A, totalMonths)：月份索引 = A年×12 + (A月−1) + totalMonths；錨點年 = 月份索引 ÷ 12 的整數商，錨點月 = 月份索引 mod 12 + 1；錨點日 = min(A日, 錨點月天數)。若 anchor > B（以序號比較），totalMonths 減 1 並重算 anchor。years = totalMonths ÷ 12 的整數商；months = totalMonths mod 12；days = z(B) − z(anchor)。分解三項恆為非負整數，方向由 direction 欄位表達，不在分解中帶號。
5. 星期：isoWeekday = ((z + 3) mod 7) + 1（mod 為非負餘數，結果 1–7，1=星期一、7=星期日）；代碼依序為 monday、tuesday、wednesday、thursday、friday、saturday、sunday。
6. `shift` 的 resultDate 以 civil-from-days(z(startDate) + signedDays) 換回，格式化為 `YYYY-MM-DD`（年補零至四位、月日補零至兩位）。
7. 結果形狀：
   - `difference`：`{mode, startDate, endDate, startWeekday, endWeekday, signedDays, absoluteDays, inclusiveDays, direction, breakdown:{years, months, days}, disclaimerZh, disclaimerEn}`
   - `shift`：`{mode, startDate, resultDate, startWeekday, resultWeekday, offsetDirection, offsetDays, signedDays, absoluteDays, inclusiveDays, direction, breakdown:{years, months, days}, disclaimerZh, disclaimerEn}`
   - 日期欄位回傳正規化後的 `YYYY-MM-DD` 字串（與合法輸入逐字相同）；offsetDays 為 JSON 整數；其餘數值皆為 JSON 整數。disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：
     - disclaimerZh：「本工具以公曆（格里曆）曆法規則計算日期間隔，結果不含工作日、假日或時區調整；涉及法律、醫療或合約期限時，請向權責單位確認計算方式。」
     - disclaimerEn："This tool calculates date intervals using Gregorian calendar rules only, without business-day, holiday or time-zone adjustments; for legal, medical or contractual deadlines, confirm the counting method with the responsible authority."

固定下載 `date-difference-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請填寫必填欄位。 / Fill in the required field.」
- DATE_FORMAT：「日期請用 YYYY-MM-DD 格式（例如 2026-01-31）。 / Use the YYYY-MM-DD date format (for example 2026-01-31).」
- INVALID_DATE：「這個日期不存在（請檢查月份與該月天數，含閏年 2 月）。 / This date does not exist (check the month and its number of days, including February in leap years).」
- INTEGER_FORMAT：「請輸入整數天數。 / Enter a whole number of days.」
- ENUM：「請選擇有效選項。 / Choose a valid option.」
- RANGE：「數值超出允許範圍（年份 0001–9999、天數 0–3652058）。 / Value is outside the allowed range (years 0001-9999, days 0-3652058).」
- NOT_APPLICABLE：「此欄位在目前模式不適用，請清空。 / This field does not apply in the current mode; clear it.」
- RESULT_OUT_OF_RANGE：「推算結果超出支援年份範圍（0001–9999），請調整天數。 / The resulting date is outside the supported year range (0001-9999); adjust the number of days.」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/date-difference-calculator/`。`public/js/core/date-difference.mjs` 放純驗證、曆法推導、格式化（曆法常數為凍結常數；全程整數運算，不使用主機 Date 物件做曆法推導、不讀取系統時間與時區）。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

釘定曆法算法（Howard Hinnant 的 days-from-civil / civil-from-days 整數算法，逐字釘定；所有除法為整數除法，負數用 floor 除法）：

days-from-civil(y, m, d) → z（1970-01-01 為 0）：

1. yAdj = y − (m ≤ 2 ? 1 : 0)
2. era = floorDiv(yAdj, 400)
3. yoe = yAdj − era×400（0–399）
4. mp = (m + 9) mod 12（3 月=0 … 2 月=11）
5. doy = floorDiv(153×mp + 2, 5) + d − 1
6. doe = yoe×365 + floorDiv(yoe, 4) − floorDiv(yoe, 100) + doy
7. z = era×146097 + doe − 719468

civil-from-days(z) → (y, m, d)：

1. z2 = z + 719468
2. era = floorDiv(z2, 146097)
3. doe = z2 − era×146097（0–146096）
4. yoe = floorDiv(doe − floorDiv(doe, 1460) + floorDiv(doe, 36524) − floorDiv(doe, 146096), 365)
5. y = yoe + era×400
6. doy = doe − (365×yoe + floorDiv(yoe, 4) − floorDiv(yoe, 100))
7. mp = floorDiv(5×doy + 2, 153)
8. d = doy − floorDiv(153×mp + 2, 5) + 1
9. m = mp + (mp < 10 ? 3 : −9)
10. y = y + (m ≤ 2 ? 1 : 0)

序號範圍：z(0001-01-01) = −719162、z(9999-12-31) = 2932896，差為 3,652,058；全部中間值在 JS 安全整數範圍內。閏年判定與每月天數依 scope 釘定規則。addMonthsClamped 依 inputsOutputs 計算步驟 4 的月份索引式實作，錨點比較一律以序號進行。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算日期間隔」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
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
| `typical-difference` | 一般相隔：354 天、含頭尾 355、分解 0 年 11 個月 20 天 |
| `same-day-leap` | 同一天（閏日）：0 天、含頭尾 1、方向 same-day |
| `backward-difference` | 結束在開始之前：帶號 −354、方向 backward、分解以較早到較晚計 |
| `leap-span-366` | 跨閏日的一年為 366 天，分解 1 年 |
| `century-1900` | 1900 非閏年：2 月 28 日到 3 月 1 日為 1 天 |
| `century-2000` | 2000 為閏年：2 月 28 日到 3 月 1 日為 2 天 |
| `jan31-feb28` | 月末 clamp：1 月 31 日到 2 月 28 日分解 1 個月 0 天 |
| `jan31-mar30` | 月末 clamp 退位：1 月 31 日到 3 月 30 日分解 1 個月 30 天 |
| `feb29-anniversary` | 閏日週年：2020-02-29 到 2021-02-28 為 365 天、分解 1 年 |
| `feb29-13-months` | 閏日加 13 個月：分解 1 年 1 個月 0 天 |
| `add-leap-day` | 加 1 天跨入閏日 |
| `subtract-year-boundary` | 減 1 天跨年 |
| `add-zero` | 加 0 天為同一天，signedDays 為 0 |
| `add-365` | 加 365 天（平年同日），分解 1 年 |
| `min-date` | 支援下限 0001-01-01（星期一）加 1 天 |
| `max-span` | 全範圍最大相隔 3,652,058 天，分解 9998 年 11 個月 30 天 |
| `invalid-feb29` | 平年 2 月 29 日回 INVALID_DATE |
| `invalid-apr31` | 4 月 31 日回 INVALID_DATE（endDate） |
| `date-format` | 斜線日期回 DATE_FORMAT |
| `year-zero` | 年份 0000 回 RANGE |
| `result-out-of-range` | 9999-12-31 加 1 天回 RESULT_OUT_OF_RANGE |
| `not-applicable-offset` | difference 模式填 offsetDays 回 NOT_APPLICABLE |
| `offset-format` | 天數小數回 INTEGER_FORMAT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：閏年三規則（2024 閏、1900 非閏、2000 閏、2100 非閏）、每月天數邊界（每月最後一天與次日）、分解錨點恰等於較晚日期與超過一日退位、加減往返一致性（shift 加 N 再減 N 回原日期）、星期錨點（0001-01-01 星期一、1970-01-01 星期四）、序號上下限（0001-01-01 減 1 天回 RESULT_OUT_OF_RANGE、offsetDays 3652059 回 RANGE）、模式不適用欄位在 shift 模式填 endDate 回 NOT_APPLICABLE、月份 00／13 與日 00 回 INVALID_DATE、單一位數月日（如 2026-1-01）回 DATE_FORMAT。性質：signedDays 與交換起訖的結果互為相反數；inclusiveDays 恆為 absoluteDays+1；分解重組（較早日期加 years 年 months 月再加 days 天，依釘定 clamp 規則）恆等於較晚日期；結果不隨主機時區改變（以不同 TZ 環境重跑核心案例結果相同）。

候選 gate（均 NOT_RUN）

- 於 `tools/date-difference-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「日期間隔計算」，title「日期間隔計算｜Gloss Tools」，description「計算兩個日期相隔幾天、含頭尾共幾天與年月日分解，或將日期往後往前推算天數；以公曆整數算法計算，不受時區影響。」。英文 lang=en，H1 “Date Difference Calculator”，title “Date Difference Calculator | Gloss Tools”，description “Calculate the days between two dates, the inclusive day count and the years-months-days breakdown, or add and subtract days from a date, using timezone-independent Gregorian calendar arithmetic.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。相隔天數怎麼算？以兩日期的天數序號相減；同日相隔 0 天，含頭尾天數為相隔天數加 1。 / How are the days counted? By subtracting the day numbers of the two dates; the same day is 0 days apart, and the inclusive count is the difference plus 1.
- FAQ。年月日分解怎麼算？先算總月數，錨點日取開始日的「日」與錨點月天數的較小值（1 月 31 日加 1 個月為 2 月 28 日）；錨點超過結束日就少算一個月，剩下的是天數。例如 2020-02-29 到 2021-02-28 是 1 年整。 / How is the years-months-days breakdown calculated? Total months first, with the anchor day clamped to the anchor month's length (January 31 plus one month anchors on February 28); if the anchor passes the end date, one month is given back and the rest is days. For example, 2020-02-29 to 2021-02-28 is exactly 1 year.
- FAQ。會受時區影響嗎？不會；本工具只算曆法日期，不處理時刻與時區，任何裝置結果相同。 / Does the time zone affect results? No; this tool works on calendar dates only, without times or time zones, so results are identical on every device.
- FAQ。支援哪些年份？西元 0001–9999 年，一律以公曆規則計算（1900 年非閏年、2000 年為閏年）；不模擬歷史曆法切換。 / Which years are supported? Years 0001-9999, always under Gregorian rules (1900 is not a leap year, 2000 is); historical calendar transitions are not modeled.
- FAQ。本工具的性質？本工具以公曆（格里曆）曆法規則計算日期間隔，結果不含工作日、假日或時區調整；涉及法律、醫療或合約期限時，請向權責單位確認計算方式。 / What is this tool? This tool calculates date intervals using Gregorian calendar rules only, without business-day, holiday or time-zone adjustments; for legal, medical or contractual deadlines, confirm the counting method with the responsible authority.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://date-difference-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/date-difference-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
