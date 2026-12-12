# 游泳配速 / Swimming Pace Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-swimming-pace-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

游泳者完成一次游泳後，手上有距離與總時間，想知道平均配速有多快、換算成速度是多少，並把全程以平均配速切成每 50 公尺一段，方便與下一次紀錄比較；若同時記下單趟時間與划手次數，也想得到 SWOLF 分數。

- 桌面。訓練後在電腦上輸入 1,500 公尺與 30:00，核對每 100 公尺配速與分段表，再寫進訓練日誌。
- 行動。泳池邊在手機上輸入 400 公尺與 8:00，立刻看到配速與速度，不必心算。

成功結果為可手算複核的每 100 公尺配速、每 50 公尺配速、公里／小時與公尺／秒速度、50 公尺分段表，以及選填的 SWOLF。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

平均配速模型：以總距離與總時間算全程平均配速與平均速度，分段表假設全程等速。SWOLF 固定為「單趟秒數＋該趟划手次數」（Garmin 與 Polar 官方手冊定義一致，2026-11-30 查核；例：30 秒＋15 次＝45）。非目標為實際分段紀錄輸入與分析、臨界游泳速度（CSS）測試、負分段或配速策略建議、SWOLF 等級評定、泳姿辨識、GPS 軌跡、即時計時與訓練處方。

與近似工具的實質差異：

- [running-pace-calculator](../running-pace-calculator/SPEC.md) 是跑步的配速／時間／距離三向求解，含英里換算與 Riegel 賽事預測；本工具只由游泳距離與時間算平均配速（每 100 公尺為主單位）、50 公尺分段與 SWOLF，不做三向求解、不做賽事預測。
- race-time-predictor 以 Riegel 公式由已知跑步成績預測其他距離完賽時間；本工具不預測任何成績，只描述已輸入的這一次游泳。

判定規則由本文定義，無線上資料或外部服務依賴。SWOLF 僅能與相同泳池長度與泳姿的紀錄比較，免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「距離（公尺）、總時間 / Distance (m) and total time」
- 欄位或說明「SWOLF（選填）：泳池長度、單趟時間、划手次數 / SWOLF (optional): pool length, length time and strokes」
- 「計算配速 / Calculate pace」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「配速、速度與分段表 / Pace, speed and splits」先摘要（每 100 公尺配速、速度、SWOLF）再列分段表，長表在有 label 的區域捲動。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。SWOLF 未填時顯示固定說明「未填 SWOLF / SWOLF not provided」。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"distanceMeters":"1500","swimTime":"30:00","poolLengthMeters":"","lengthTime":"","strokesPerLength":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，選填欄位未填時必須是空字串 `""`。

欄位順序固定：`distanceMeters`、`swimTime`、`poolLengthMeters`、`lengthTime`、`strokesPerLength`。

- `distanceMeters`（必填）：公尺，文法 `^(0|[1-9]\d*)(\.\d{1,2})?$`，raw 最多 12 個 UTF-16 code units。範圍 1.00–10,000.00 公尺（含端點）。內部以整數公分（公尺 ×100）精確解析。
- `swimTime`（必填）：總時間，raw 最多 12 個 UTF-16 code units。時間文法（三種形狀，小數部皆為可選的 1–2 位）：純秒數 `(0|[1-9]\d*)(\.\d{1,2})?`；`M:SS` 形 `(0|[1-9]\d*):[0-5]\d(\.\d{1,2})?`；`H:MM:SS` 形 `(0|[1-9]\d*):[0-5]\d:[0-5]\d(\.\d{1,2})?`。無空白、無符號、無千分位；冒號後的分／秒必須恰兩位且 00–59（`8:60` 不合文法）。內部以整數百分之一秒（centiseconds）精確解析。範圍 0.01–359,999.99 秒（即 99:59:59.99）。
- SWOLF 三欄為全有或全無：`poolLengthMeters`、`lengthTime`、`strokesPerLength` 三欄皆空字串表示不算 SWOLF；只要有一欄非空而另一欄為空，整份失敗，錯誤碼 SWOLF_INCOMPLETE，field 為三欄順序中第一個空欄。此完整性檢查在三欄各自的文法檢查之前、主欄位（distanceMeters、swimTime）檢查之後。
- `poolLengthMeters`（SWOLF 時必填）：raw 最多 2 個 UTF-16 code units，值只能是 `"25"` 或 `"50"`，其餘 FORMAT。
- `lengthTime`（SWOLF 時必填）：單趟時間，文法與 swimTime 相同，raw 最多 12 個 UTF-16 code units，範圍 0.01–3,599.99 秒（59:59.99）。
- `strokesPerLength`（SWOLF 時必填）：划手次數，文法 `^(0|[1-9]\d*)$`，raw 最多 3 個 UTF-16 code units，範圍 1–999。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證 distanceMeters（EMPTY→FORMAT→RANGE）、swimTime（EMPTY→TIME_FORMAT→RANGE）、SWOLF 完整性（SWOLF_INCOMPLETE）、poolLengthMeters（FORMAT）、lengthTime（TIME_FORMAT→RANGE）、strokesPerLength（INTEGER_FORMAT→RANGE）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| TIME_FORMAT | 時間格式不正確，請用秒數、M:SS 或 H:MM:SS。 | Invalid time format. Use seconds, M:SS, or H:MM:SS. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SWOLF_INCOMPLETE | SWOLF 三欄需全部填寫或全部留空。 | Fill in all three SWOLF fields or leave them all blank. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（D 為距離公分整數、T 為總時間百分之一秒整數；所有中間值為精確有理數，捨入只在輸出時以 half-up 套用）：

1. 每 100 公尺配速（秒）＝ T×100 ÷ D；每 50 公尺配速（秒）＝ T×50 ÷ D。輸出 pacePer100mSeconds、pacePer50mSeconds 皆 half-up 至小數 2 位的字串。
2. 速度：speedKmh ＝ D×18 ÷ (T×5)（即公尺／秒 ×3.6），half-up 至小數 2 位；speedMps ＝ D ÷ T，half-up 至小數 3 位。
3. 時間顯示格式（totalTimeDisplay、pacePer100mDisplay、pacePer50mDisplay、分段的 cumulativeDisplay 與 segmentDisplay 共用）：以百分之一秒整數值格式化；小於 60 秒為 `SS.cc`（秒兩位補零）；60 秒至小於 3600 秒為 `M:SS.cc`（分不補零、秒兩位補零）；3600 秒以上為 `H:MM:SS.cc`（時不補零、分秒兩位補零）。配速顯示以已捨入至百分之一秒的配速值格式化，與 pacePer100mSeconds／pacePer50mSeconds 一致。totalTimeSeconds 為 T 的小數 2 位字串。
4. 分段表：標記距離為 50、100、150、… 公尺中所有小於總距離者，最後一列為終點（總距離本身）；距離恰為 50 的倍數時，終點列即最後一個標記，不重複。每列欄位順序固定：index（1 起算整數）、distanceMeters（該列累計距離，小數 2 位字串）、segmentDistanceMeters（本段距離，小數 2 位字串）、cumulativeSeconds（小數 2 位字串）、cumulativeDisplay、segmentSeconds（小數 2 位字串）、segmentDisplay。累計時間先以精確有理數算出（T × 標記公分 ÷ D），half-up 至百分之一秒整數；本段時間＝本列已捨入累計－前列已捨入累計（第一列前值為 0），保證印出的各段相加恰等於總時間。距離上限 10,000 公尺使列數上限恰為 200。
5. SWOLF：三欄皆空時 swolf 為 null。否則 swolf 物件欄位順序固定：poolLengthMeters（整數 25 或 50）、lengthTimeSeconds（小數 2 位字串）、strokesPerLength（整數）、swolfScore（單趟秒數＋划手次數，小數 2 位字串）。SWOLF 不做跨泳池長度換算或評級。
6. 結果欄位順序固定：distanceMeters（小數 2 位字串）、totalTimeSeconds、totalTimeDisplay、pacePer100mSeconds、pacePer100mDisplay、pacePer50mSeconds、pacePer50mDisplay、speedKmh、speedMps、splits、swolf、disclaimerZh、disclaimerEn。數值皆為字串，index、poolLengthMeters、strokesPerLength 為整數，swolf 可為 null。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「分段時間以全程平均配速推算，不代表實際每段成績；SWOLF 僅能與相同泳池長度與泳姿的紀錄比較。本工具僅供訓練紀錄估算，不構成教練或醫療建議。」
- disclaimerEn："Split times are projected from the average pace for the whole swim and do not represent actual segment results; SWOLF is comparable only for the same pool length and stroke. This tool is for training-record estimates only and is not coaching or medical advice."

固定下載 `swimming-pace-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/swimming-pace-calculator/`。`public/js/core/swimming-pace.mjs` 放純驗證、時間文法解析、配速與分段計算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與精確有理數：距離以公分整數、時間以百分之一秒整數解析；配速與速度以 BigInt 分數運算，half-up 捨入以整數除法餘數判定，不用浮點。分段累計先捨入至百分之一秒，本段時間取已捨入累計之差。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算配速」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、時間文法邊界、SWOLF 全有全無和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。16 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-400` | 400 公尺 8:00，配速 2:00.00／100 公尺、8 列分段 |
| `fast-100` | 100 公尺 55.50 秒，配速小於 60 秒的顯示形 |
| `decimal-distance` | 距離小數與終點部分段（75.50 公尺） |
| `uneven-rounding` | 分段取已捨入累計之差，各段和恰等於總時間 |
| `hour-format` | 總時間 1:00:00 的 H:MM:SS.cc 顯示 |
| `minimum-distance` | 距離下限 1 公尺，只有終點列 |
| `swolf-25` | 25 公尺池 SWOLF（30.00 秒＋15 次＝45.00） |
| `swolf-50-decimal` | 50 公尺池 SWOLF 含小數秒（62.50＋38＝100.50） |
| `distance-range-high` | 距離 10000.01 超界 RANGE |
| `distance-format` | 距離含逗號 FORMAT |
| `time-component-60` | 時間 8:60 不合文法 TIME_FORMAT |
| `time-zero` | 時間 0.00 範圍 RANGE |
| `swolf-incomplete` | SWOLF 缺單趟時間 SWOLF_INCOMPLETE |
| `strokes-range` | 划手次數 0 範圍 RANGE |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `input-limit` | raw 13 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（10,000 公尺恰 200 列分段、99:59:59.99）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證距離恰為 50 倍數時終點列不重複、距離小於 50 公尺時只有終點列、純秒數與 M:SS 與 H:MM:SS 三種時間形等值、SWOLF 三欄皆空時 swolf 為 null、配速捨入邊界（x.xx5 進位）。

候選 gate（均 NOT_RUN）

- 於 `tools/swimming-pace-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「游泳配速」，title「游泳配速｜Gloss Tools」，description「輸入游泳距離與總時間，計算每 100 公尺配速、速度、50 公尺分段表與 SWOLF。」。英文 lang=en，H1 “Swimming Pace Calculator”，title “Swimming Pace Calculator | Gloss Tools”，description “Enter swim distance and total time to get pace per 100 m, speed, 50 m splits, and SWOLF.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。分段時間是我的實際成績嗎？不是，分段以全程平均配速推算。 / Are the splits my actual segment times? No, splits are projected from the average pace.
- FAQ。SWOLF 可以和別人比嗎？SWOLF 僅能與相同泳池長度與泳姿的紀錄比較。 / Can I compare SWOLF with others? SWOLF is comparable only for the same pool length and stroke.
- FAQ。分段時間以全程平均配速推算，不代表實際每段成績；SWOLF 僅能與相同泳池長度與泳姿的紀錄比較。本工具僅供訓練紀錄估算，不構成教練或醫療建議。 / Split times are projected from the average pace for the whole swim and do not represent actual segment results; SWOLF is comparable only for the same pool length and stroke. This tool is for training-record estimates only and is not coaching or medical advice.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://swimming-pace.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/swimming-pace-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
