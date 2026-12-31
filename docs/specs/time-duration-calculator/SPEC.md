# 時間長度計算 / Time Duration Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-time-duration-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在剪輯影片、記錄運動分段、整理會議與工時時，手上的時間長度寫法不一：有 `1:30:00`、有 `90m`、有 `1.5h`。他需要把兩段長度相加或相減、把一段長度乘以倍率（例如重複播放 1.5 倍）、或把一段長度平均分成幾份，並立刻拿到正規化的時：分：秒以及總秒數、總分鐘、總小時，而不是自己做 60 進位的心算。

- 桌面。在電腦上輸入 `1:30:00` 與 `0:45:30` 相加，核對結果 `2:15:30.000` 與總分鐘 135.500000 後再填回剪輯表。
- 行動。在手機上輸入 `90m` 換算，立刻看到 `1:30:00.000` 與總小時 1.500000。

成功結果為可手算複核的正規化顯示（時：分：秒.毫秒）、時／分／秒／毫秒分量、總秒數、總分鐘、總小時，以及乘法的精確值與捨入差、除法的商與餘數。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定文法與運算（全部以整數毫秒為內部單位，1 秒＝1,000 毫秒、1 分鐘＝60,000 毫秒、1 小時＝3,600,000 毫秒，皆為定義值）：

- 時間長度接受兩種寫法。冒號式：`H:MM:SS`（可帶 `.f`／`.ff`／`.fff` 毫秒小數）與 `M:SS`（兩段式，第一段為總分鐘數，可超過 59）。單位式：`h`、`m`、`s`、`ms` 單位項依大小順序排列（例如 `1h30m`、`90m`、`1.5h`、`250ms`），`h`／`m`／`s` 的值可帶至多三位小數，`ms` 只接受整數。兩種寫法不可混用；輸入不接受正負號、不接受天／週單位、不接受純數字（`1.5` 不是合法長度，須寫 `1.5h`）。
- 運算五種：加（A＋B）、減（A−B，結果可為負）、乘（A×倍率，倍率為至多三位小數的十進位數）、除（把 A 平均分成整數份，輸出每份的整數毫秒商與餘數）、換算（只正規化 A 並給總秒數／總分鐘／總小時）。
- 正規化顯示固定為「時：分：秒.毫秒」：小時為不補零的十進位整數（可超過 99），分與秒各固定兩位（00–59），毫秒固定三位；負結果加前導 `-`；零顯示 `0:00:00.000`，不輸出負零。

非目標為：日期與時刻計算（兩個日期相隔幾天、日期加減天數，屬 date-difference-calculator 的範圍）；時區換算與時刻（clock time）解讀（本工具的 `2:15:30.000` 是長度，不是凌晨 2 點 15 分）；碼錶、倒數計時與即時計時；天、週、月、年單位（日曆長度不固定）；把長度拆成多段不等長分段；秒以下超過毫秒的精度（微秒不接受）。

與近似工具的實質差異：

- date-difference-calculator 處理日曆日期之間的間隔與日期加減天數，結果以天計且受月份長度影響；本工具只處理時：分：秒長度，不碰日曆，1 小時恆為 60 分鐘。
- workdays（工作日計算）以日曆與假日規則計天數；本工具不查日曆。
- age（年齡計算）把日期差分解為年／月／日；本工具的分解是時／分／秒／毫秒的 60 進位分解。
- unix-timestamp 類工具把時刻轉為 epoch 秒數；本工具不處理時刻與時區，結果與主機時區無關。

判定規則由本文定義，無線上資料或外部服務依賴。60 進位與毫秒定義為時間單位的定義值，不引用外部表格。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「運算 / Operation」
- 欄位或說明「時間長度 A / Duration A」
- 欄位或說明「時間長度 B（加減時） / Duration B (for add/subtract)」
- 欄位或說明「倍率或份數（乘除時） / Multiplier or parts (for multiply/divide)」
- 「計算 / Calculate」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「結果 / Result」先摘要（正規化顯示與總分鐘）再列明細（分量、總秒數、總小時、乘法的精確值與捨入差、除法的商與餘數）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。負結果以負號與文字標示，不只用顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"operation":"add","durationA":"1:30:00","durationB":"0:45:30","scalar":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`operation`、`durationA`、`durationB`、`scalar`。

- `operation`（必填）：`"add"`、`"subtract"`、`"multiply"`、`"divide"`、`"convert"`。raw 最多 16 個 UTF-16 code units。
- `durationA`（必填）：時間長度文法見下。raw 最多 32 個 UTF-16 code units。
- `durationB`（條件必填）：`add`／`subtract` 時必填，文法同 `durationA`；`multiply`／`divide`／`convert` 時必須為空字串。raw 最多 32 個 UTF-16 code units。
- `scalar`（條件必填）：`multiply` 時為倍率，十進位文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`，範圍 0–1000；`divide` 時為份數，整數文法 `^(0|[1-9]\d*)$`，範圍 1–1000；`add`／`subtract`／`convert` 時必須為空字串。raw 最多 8 個 UTF-16 code units。

時間長度文法（`durationA`／`durationB` 共用，二擇一，不可混用）：

- 冒號式三段：`^(\d{1,6}):([0-5]\d):([0-5]\d)(\.\d{1,3})?$`。第一段為小時（可寫前導零），第二、三段固定兩位且 00–59；小數部分為秒的小數，1 位＝100 毫秒、2 位＝10 毫秒單位、3 位＝1 毫秒單位（`.5`＝500 毫秒、`.05`＝50 毫秒、`.005`＝5 毫秒）。
- 冒號式兩段：`^(\d{1,7}):([0-5]\d)(\.\d{1,3})?$`。第一段為總分鐘數（可超過 59），第二段為秒 00–59，小數同上。
- 單位式：由 1 至 4 個單位項組成，每項為「值＋單位」，單位依 `h`、`m`、`s`、`ms` 順序遞減、每個單位至多出現一次；項與項之間可無分隔或恰一個半形空格（`1h30m` 與 `1h 30m` 皆合法，兩個空格、開頭或結尾空格不合法）。`h`／`m`／`s` 的值文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`；`ms` 的值文法 `^(0|[1-9]\d*)$`（整數）。單位一律小寫；`H`、`M`、`S`、`MS` 不合法。值可超過 59（`90m` 合法，正規化為 1:30:00.000）。純數字（無單位、無冒號）不合法。
- 兩種寫法皆不接受正負號、千分位逗號、全形字元或指數記法。零長度合法（`0s`、`0:00`、`0:00:00`）。
- 長度總值上限：8,640,000,000 毫秒（恰為 2400 小時）。總值超過上限回 RANGE。個別項的值本身不設上限（由總值上限把關），但 raw 32 字元上限先行檢查。

內部單位為整數毫秒。所有合法輸入皆精確換算為整數毫秒：冒號式小數至多三位即毫秒整數；單位式 `h`／`m`／`s` 值至多三位小數，分別乘以 3,600,000／60,000／1,000 後除以 1,000，分子恆為 1,000 的倍數，故結果恆為整數毫秒，無捨入。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE）。
3. `operation`：空字串 EMPTY、非允許值 FORMAT。
4. `durationA`：空字串 EMPTY、文法不合 FORMAT、總值超過 8,640,000,000 毫秒 RANGE。
5. `durationB` 適用性：`add`／`subtract` 時空字串 EMPTY；其餘運算非空字串 NOT_APPLICABLE。適用且非空時續查文法 FORMAT、總值 RANGE。
6. `scalar` 適用性：`multiply`／`divide` 時空字串 EMPTY；其餘運算非空字串 NOT_APPLICABLE。適用且非空時：`multiply` 文法不合 FORMAT、值超過 1000 RANGE；`divide` 含小數點或非整數文法 INTEGER_FORMAT、值為 0 或超過 1000 RANGE。
7. 結果範圍：結果絕對值超過 999,999,999,999 毫秒回 RESULT_OVERFLOW（field=null）。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此運算不使用這個欄位，請留空。 | This operation does not use this field; leave it empty. |
| RESULT_OVERFLOW | 結果太大，無法表示。 | The result is too large to represent. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（中間值為整數毫秒或精確有理數；捨入只在明示處套用，half-up 指絕對值小數部分恰為一半時進位、再套用符號，負零一律輸出為正零）：

1. 解析 A、B 為整數毫秒 aMs、bMs。倍率以千分之一整數 scalarThousandths 表示（倍率×1,000，0–1,000,000）；份數 parts 為 1–1000 的整數，scalarThousandths＝parts×1,000。
2. `add`：resultMs＝aMs＋bMs。`subtract`：resultMs＝aMs−bMs（可為負）。`convert`：resultMs＝aMs。三者 exactResultMs＝resultMs（小數三位字串），roundingDeltaMs＝"0.000"。
3. `multiply`：精確值 exactMs＝aMs×scalarThousandths÷1,000（有理數，分母 1,000，小數至多三位）。resultMs＝exactMs 以 half-up 捨入至整數毫秒（exactMs 恆非負，恰為 .5 毫秒時進位）。roundingDeltaMs＝resultMs−exactMs（小數三位，可為負、零或正；倍率 0 時 resultMs＝0）。
4. `divide`：resultMs（每份）＝aMs 除以 parts 的整數商（向下取整，aMs 非負故即截斷）；divisionRemainderMs＝aMs−resultMs×parts（整數，0≤餘數<parts）；divisionIsExact＝餘數為 0。exactResultMs 與 roundingDeltaMs 為 null（每份精確值可能為無限循環小數，不以有限小數冒充）。
5. 結果範圍檢查：|resultMs|＞999,999,999,999 時 RESULT_OVERFLOW（乘法 2400 小時×1000＝8,640,000,000,000 毫秒會觸發；加法上限 17,280,000,000 毫秒不觸發）。
6. 正規化分解：取 |resultMs|，resultHours＝|resultMs|÷3,600,000 的整數商，餘數依序分解 resultMinutes（0–59）、resultSeconds（0–59）、resultMilliseconds（0–999）。resultDisplay＝（負數時 "-"）＋resultHours＋":"＋resultMinutes 兩位＋":"＋resultSeconds 兩位＋"."＋resultMilliseconds 三位。resultSign：resultMs＞0 為 "positive"、＝0 為 "zero"、＜0 為 "negative"。
7. 總量換算（自 resultMs 計算）：totalSeconds＝resultMs÷1,000，小數三位、精確（負數帶 "-"）。totalMinutes＝resultMs÷60,000，小數六位 half-up。totalHours＝resultMs÷3,600,000，小數六位 half-up。捨入後為零時輸出 "0.000000"，不輸出負零。

輸出格式（毫秒與分量為整數，總量與精確值為字串）：

- aMs、bMs、scalarThousandths、resultMs、resultHours、resultMinutes、resultSeconds、resultMilliseconds、divisionRemainderMs：整數；bMs 在非加減運算為 null；scalarThousandths 在非乘除運算為 null；divisionRemainderMs 只在 divide 為整數、其餘 null。
- aDisplay、bDisplay、resultDisplay：正規化顯示字串；bDisplay 在非加減運算為 null。aDisplay／bDisplay 為輸入的正規化形式（`90m` 的 aDisplay 為 "1:30:00.000"）。
- scalarDisplay：倍率或份數的小數三位字串（倍率 1.5→"1.500"、份數 3→"3.000"）；非乘除運算為 null。
- totalSeconds：小數三位字串。totalMinutes、totalHours：小數六位字串。
- exactResultMs、roundingDeltaMs：小數三位字串；divide 時皆為 null。
- divisionIsExact：divide 時為布林值，其餘 null。
- 結果欄位順序固定：operation、aMs、aDisplay、bMs、bDisplay、scalarThousandths、scalarDisplay、resultMs、resultDisplay、resultSign、resultHours、resultMinutes、resultSeconds、resultMilliseconds、totalSeconds、totalMinutes、totalHours、exactResultMs、roundingDeltaMs、divisionRemainderMs、divisionIsExact、disclaimerZh、disclaimerEn。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具只做時間長度（時：分：秒）的加減、乘除與單位換算，不處理日期、時區或日曆天數；所有結果以毫秒精確計算，乘法結果四捨五入至最接近的毫秒、除法以整數毫秒的商與餘數表示，顯示的總分鐘與總小時為捨入後的值，精確值請以毫秒與時：分：秒顯示為準。」
- disclaimerEn："This tool only adds, subtracts, multiplies, divides, and converts time durations (hours, minutes, and seconds); it does not handle dates, time zones, or calendar days. Results are computed exactly in milliseconds: multiplication is rounded to the nearest millisecond and division is reported as a whole-millisecond quotient with a remainder, while total minutes and total hours are rounded display values, so use the millisecond value and the hours:minutes:seconds display as the exact result."

固定下載 `time-duration-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/time-duration-calculator/`。`public/js/core/time-duration.mjs` 放純驗證、文法解析、毫秒運算、捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與有理數：長度字串以文法逐項解析，`h`／`m`／`s` 小數以千分之一整數乘以 3,600,000／60,000／1,000 再除以 1,000（整除，BigInt 運算）；乘法精確值以 BigInt 分子（aMs×scalarThousandths）除以 1,000 表示，half-up 以餘數與 500 比較判定；totalMinutes／totalHours 的六位捨入以 BigInt 餘數與分母兩倍比較判定，不用浮點。文法解析不用 eval 或動態正規表達式建構，使用者輸入不參與程式。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點（2400 小時上限、倍率 1000、份數 1000）、剛好越界、第一個錯誤、乘法 .5 毫秒進位、除法餘數、負結果與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。26 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-add` | 冒號式相加 1:30:00＋0:45:30＝2:15:30.000 |
| `unit-add-carry` | 單位式相加 1h50m＋20m，分鐘進位為小時 |
| `subtract-negative` | 相減為負，顯示 -0:30:00.000 且分量取絕對值 |
| `subtract-zero` | 相減為零，顯示 0:00:00.000 不輸出負零 |
| `multiply-decimal` | 乘以 1.5 精確命中整數毫秒 |
| `multiply-rounding-tie` | 精確值 1.500 毫秒中點進位為 2，捨入差 +0.500 |
| `multiply-zero` | 倍率 0 結果為零 |
| `divide-exact` | 平均分 3 份恰好整除，餘數 0 |
| `divide-remainder` | 10000 毫秒分 3 份，商 3333 毫秒、餘數 1 毫秒 |
| `convert-unit-minutes` | 90m 換算正規化為 1:30:00.000 |
| `convert-decimal-hours` | 1.5h 換算，aDisplay 正規化 |
| `colon-two-part` | 兩段式 75:30 為總分鐘 75 分 30 秒 |
| `unit-milliseconds` | 1h2m3s4ms 分量與總量六位捨入 |
| `negative-repeating-totals` | 負 1000 毫秒的總分鐘／總小時六位捨入 |
| `max-input-convert` | 輸入上限 2400h 恰好合法 |
| `multiply-overflow` | 2400h×1000 超過結果上限 RESULT_OVERFLOW |
| `colon-field-range` | 冒號式秒段 60 不合文法 FORMAT |
| `unit-order` | 單位項順序錯誤 30m1h FORMAT |
| `b-not-applicable` | 乘法填了 durationB 回 NOT_APPLICABLE |
| `scalar-empty` | 乘法倍率空白 EMPTY |
| `divide-zero` | 份數 0 RANGE |
| `divide-decimal-scalar` | 份數小數 INTEGER_FORMAT |
| `scalar-range` | 倍率 1000.001 超過上限 RANGE |
| `input-range` | 2400h1ms 超過輸入上限 RANGE |
| `first-error-order` | 多欄錯誤只報 operation |
| `duration-input-limit` | durationA raw 33 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（份數 1000、倍率 1000 恰好合法、冒號式 2400:00:00）、剛好超限（份數 1001 以 raw 4 字元 RANGE、2400:00:00.001 RANGE）、錯型別、額外欄、單獨 surrogate、惡意字串、單位大寫 `1H` FORMAT、純數字 `90` FORMAT、兩個空格 `1h  30m` FORMAT、快速改值及晚到訊息。驗證：`1:60:00` 與 `1:00:60` 皆 FORMAT 而 `90m` 合法（冒號段固定 00–59、單位值可超 59）；`.5`／`.05`／`.005` 分別為 500／50／5 毫秒；乘法精確值恰為 x.5 毫秒時進位；除法商×份數＋餘數恆等於 aMs；負結果的分量取絕對值且總量捨入不輸出負零。

候選 gate（均 NOT_RUN）

- 於 `tools/time-duration-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「時間長度計算」，title「時間長度計算｜Gloss Tools」，description「輸入時：分：秒或 90m、1.5h 等時間長度，做加減、乘除與換算，得到正規化的時：分：秒和總秒數、總分鐘、總小時。」。英文 lang=en，H1 “Time Duration Calculator”，title “Time Duration Calculator | Gloss Tools”，description “Add, subtract, multiply, divide, and convert time durations written as hours:minutes:seconds or as 90m and 1.5h, with exact millisecond results.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。支援哪些寫法？冒號式 H:MM:SS 與 M:SS（可帶毫秒小數），以及單位式 1h30m、90m、1.5h、250ms；兩種寫法不可混用。 / What formats are supported? Colon forms H:MM:SS and M:SS (with optional millisecond fractions) and unit forms such as 1h30m, 90m, 1.5h, and 250ms; the two styles cannot be mixed.
- FAQ。為什麼 1:60:00 不合法、90m 卻合法？冒號式的分與秒固定為 00–59，單位式的值可以超過 59 並在結果正規化。 / Why is 1:60:00 invalid but 90m valid? In colon form the minute and second fields are fixed to 00–59, while unit-form values may exceed 59 and are normalized in the result.
- FAQ。除法為什麼有餘數？除法把長度平均分成整數份，每份以整數毫秒表示，不能整除時剩下的毫秒以餘數揭露，商×份數＋餘數等於原長度。 / Why does division report a remainder? Division splits a duration into a whole number of equal parts measured in whole milliseconds; any leftover milliseconds are reported as the remainder, and quotient × parts + remainder equals the original duration.
- FAQ。本工具只做時間長度（時：分：秒）的加減、乘除與單位換算，不處理日期、時區或日曆天數；所有結果以毫秒精確計算，乘法結果四捨五入至最接近的毫秒、除法以整數毫秒的商與餘數表示，顯示的總分鐘與總小時為捨入後的值，精確值請以毫秒與時：分：秒顯示為準。 / This tool only adds, subtracts, multiplies, divides, and converts time durations (hours, minutes, and seconds); it does not handle dates, time zones, or calendar days. Results are computed exactly in milliseconds: multiplication is rounded to the nearest millisecond and division is reported as a whole-millisecond quotient with a remainder, while total minutes and total hours are rounded display values, so use the millisecond value and the hours:minutes:seconds display as the exact result.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://time-duration-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/time-duration-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
