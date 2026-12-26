# 視力度數換算 / Vision Diopter Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-vision-diopter-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者拿到驗光單或健檢報告時，常在「近視 250 度」「-2.50 D」「裸視 0.5」三種寫法之間對不起來：不知道度數和屈光度怎麼換算，也誤以為視力 0.5 能精確換算成某個度數。本工具把三種輸入放在同一頁：度數與屈光度做精確換算，小數視力換算成 Snellen 與 logMAR 表示法，並對近視給出裸視的粗略對照區間，明確標示那是近似參考、不是換算結果。

- 桌面。桌面填入屈光度、度數或裸視視力任一種，立刻看到其他寫法與對照區間。
- 行動。手機在眼鏡行或健檢現場核對報告上的數字，不需登入、不上傳。

成功結果是：使用者能正確讀出「250 度 = -2.50 D」，能把 0.5 讀成 20/40 與 logMAR 0.30，並理解「250 度的人裸視大約落在 0.5–0.6 一帶、但因人而異」這句話的邊界。資料只保留在目前頁面草稿。

## scope

單眼球面屈光的換算與對照。包含：屈光度（D，近視負、遠視正）↔ 度數（100 度 = 1.00 D）的精確換算；焦距（1/|D| 公尺）與近視遠點（100/|D| 公分）；小數視力 ↔ Snellen 20/x、6/x 與 logMAR 的精確表示法換算；近視度數與裸視視力之間的釘定近似區間對照（雙向同一張區間表）。

非目標：驗光或任何量測；散光（柱面度數）與軸度；雙眼、矯正視力或雙眼視功能評估；眼鏡、隱形眼鏡處方或配鏡建議；駕照、就業或其他視力門檻判定；遠視的裸視對照（調節作用使遠視裸視不可靠，本工具對遠視不給對照區間）。

與近似工具的差異：`screen-ppi-calculator` 算螢幕像素密度（PPI、像素間距），與眼睛屈光無關；本工具不處理任何顯示器規格。本工具的視力表示法換算（小數↔Snellen↔logMAR）是數學定義換算，與度數↔裸視的近似對照是兩件不同的事，介面與報告必須分開標示。

判定規則由本文定義，無線上資料或外部服務依賴。近似區間表的來源與不一致情形見 inputsOutputs 與 AUTHOR-CHECK。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「輸入方式 / Input mode」：三選一（屈光度 D / 度數 / 裸視視力）。
- 欄位或說明「屈光類型 / Refractive type」：僅度數模式顯示（近視 / 遠視）。
- 欄位或說明「數值 / Value」。
- 「換算 / Convert」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「換算結果 / Conversion result」先摘要再列細節：精確換算區與近似對照區分開呈現，近似區固定標示「粗略對照，非換算結果 / Rough reference only, not a conversion」。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入、選項、來源或範例改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。空結果有說明。若含待修列，以文字及符號提示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"inputMode":"diopter","refractiveType":"","value":"-2.50"}` 並聚焦首來源欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。textarea 以 DOM 的 LF 值為準。明示檔案欄才處理原始 bytes。

欄位（順序即驗證順序）：

- `inputMode`：字串，恰為 `diopter`、`degree`、`acuity` 之一。
- `refractiveType`：字串。`degree` 模式恰為 `myopia` 或 `hyperopia`；其他模式恰為空字串 `""`。
- `value`：字串，raw 最多 8 個 UTF-16 code units。

先容量、再 surrogate、再該欄文法，跨欄順序依下文。容量超限 INPUT_LIMIT、缺內容 EMPTY、不成對 surrogate UNICODE、文法不合 FORMAT、範圍不合 RANGE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

驗證順序：

1. `inputMode`：空字串 EMPTY；非三個列舉值 FORMAT。
2. `refractiveType`：`degree` 模式下空字串 EMPTY、非 `myopia`/`hyperopia` FORMAT；其他模式下非空字串 FORMAT。
3. `value`：raw 超過 8 units INPUT_LIMIT；不成對 surrogate UNICODE；空字串 EMPTY；再依模式驗文法與範圍，錯誤 field 皆為 `value`。

`value` 文法與範圍（依模式）：

- `diopter`：可選正負號、整數部、選填小數部（小數點加 1–2 位），整數部無前導零（`0` 本身除外）。範圍 -30.00 至 +30.00 D。負零（`-0`、`-0.00`）正規化為 0。
- `degree`：無號整數（無前導零，`0` 除外），範圍 0–3000 度。
- `acuity`：無號小數（整數部 `0`、`1` 或 `2`，選填小數部 1–2 位），範圍 0.01–2.00。

精確換算（整數算術，屈光度以百分之一 D 的整數 `d100` 表示）：

1. `diopter` 模式：`d100` 由文法直接讀出（負零為 0）。`degree` 模式：`d100` 的絕對值即度數值本身（100 度 = 1.00 D，故百分之一 D 的數值與度數相同），`myopia` 取負、`hyperopia` 取正；value 為 0 時 `d100 = 0` 且類型為 plano（不論所選類型）。
2. `diopters` 輸出為帶號小數 2 位字串：負值如 `-2.50`，正值如 `+1.25`，零為 `0.00`。`degrees` 輸出為 `|d100|` 的整數字串（100 度 = 1.00 D）。`refractiveType` 衍生值：`d100<0` 為 `myopia`，`>0` 為 `hyperopia`，`=0` 為 `plano`。
3. `focalLengthM`：`|d100|>0` 時為 `100/|d100|` 公尺（即 1/|D|），half-up 至小數 4 位；`d100=0` 時 null。`farPointCm`：僅近視（`d100<0`）為 `10000/|d100|` 公分（即 100/|D|），half-up 至小數 1 位；其他 null。
4. `acuity` 模式：`decimalAcuity` 為輸入值 half-up 至小數 2 位的字串；`snellen20Denominator` 為 `20/v` half-up 至整數的字串；`snellen6Denominator` 為 `6/v` half-up 至整數的字串；`logMAR` 為 `-log10(v)` half-up 至小數 2 位的字串（負值帶負號，如 `-0.30`；零為 `0.00`）。其中 v 為輸入小數視力的精確有理數。此模式 `diopters`、`degrees`、`focalLengthM`、`farPointCm` 皆 null，`refractiveType` 為 null。
5. 非 `acuity` 模式：`decimalAcuity`、`snellen20Denominator`、`snellen6Denominator`、`logMAR` 皆 null。

近似對照區間（釘定表，雙向共用；僅近視適用）：

| 近視度數（度） | 裸視小數視力區間 |
| --- | --- |
| 1–50 | 0.80–2.00 |
| 51–150 | 0.60–0.80 |
| 151–300 | 0.50–0.60 |
| 301–350 | 0.40–0.50 |
| 351–450 | 0.30–0.40 |
| 451–500 | 0.25–0.30 |
| 501–550 | 0.20–0.25 |
| 551–600 | 0.15–0.20 |
| 601–650 | 0.12–0.15 |
| 651–800 | 0.10–0.12 |
| 801 以上 | 0.10 以下 |

- `diopter`/`degree` 模式且近視：`estimatedAcuityMin`、`estimatedAcuityMax` 為上表對應區間的小數 2 位字串；801 度以上 `estimatedAcuityMin` 為 null、`estimatedAcuityMax` 為 `0.10`。`estimatedDegreeMin`、`estimatedDegreeMax` 為 null。`estimateStatus` 為 `APPROXIMATE_BAND`。
- `acuity` 模式：依 v 落入的區間（下限含、上限不含，最高區間含 2.00）給 `estimatedDegreeMin`、`estimatedDegreeMax` 整數字串；v<0.10 時 `estimatedDegreeMin` 為 `801`、`estimatedDegreeMax` 為 null；v≥0.80 時區間為 0–50。`estimatedAcuityMin`、`estimatedAcuityMax` 為 null。`estimateStatus` 為 `APPROXIMATE_BAND`。
- 遠視：所有 estimated 欄位 null，`estimateStatus` 為 `HYPEROPIA_NO_ESTIMATE`。平光（d100=0）：所有 estimated 欄位 null，`estimateStatus` 為 `PLANO_NO_ESTIMATE`。

上表是近似參考，不是換算：裸視視力與屈光度數之間沒有精確公式，同一度數的人裸視可以不同（散光、瞳孔大小、調節、眼健康皆有影響）。已查核的公開對照表彼此不一致（例如裸視 0.5：有表稱約 100 度、有表稱 200 度、有表稱 250–300 度）；上表為本規格釘定的粗略區間，落在各表所述範圍之內，僅供理解量級，實際度數須經專業驗光。此揭露必須出現在結果區、FAQ 與報告的免責聲明中，文字逐字如下。

結果物件欄位順序固定：`inputMode`、`refractiveType`、`diopters`、`degrees`、`focalLengthM`、`farPointCm`、`decimalAcuity`、`snellen20Denominator`、`snellen6Denominator`、`logMAR`、`estimatedAcuityMin`、`estimatedAcuityMax`、`estimatedDegreeMin`、`estimatedDegreeMax`、`estimateStatus`、`disclaimerZh`、`disclaimerEn`。

免責聲明逐字釘定，結果物件、FAQ 與報告三處完全一致：

- disclaimerZh：`本工具僅做度數與屈光度換算，並提供裸視視力的粗略對照區間；視力與度數沒有精確換算關係，實際度數須經專業驗光。本工具不構成驗光、醫療建議或診斷。`
- disclaimerEn：`This tool only converts between degrees and diopters and shows a rough reference band for uncorrected visual acuity. Visual acuity and refractive error have no exact conversion; actual prescriptions require a professional eye examination. This tool is not an eye exam, medical advice, or a diagnosis.`

固定下載 `vision-diopter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。其他副本只依上列精確規則。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/vision-diopter-converter/`。依實作清單版面：`public/js/core/` 放純驗證、整數算術換算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/app.js` 管事件、狀態與安全 DOM。`public/index.html` 與 `public/en/index.html` 為兩個靜態入口。`scripts/` 只做可重現 preview build、靜態 check 與 loopback serve，不取線上檔、不發布。

- 屈光度全程以百分之一 D 的整數運算；度數與區間查表為整數運算；小數視力以精確有理數（百分之一為單位的整數）運算。捨入一律 half-up（十進字串捨入），只在輸出時套用：diopters 2 位、focalLengthM 4 位、farPointCm 1 位、decimalAcuity 2 位、logMAR 2 位、Snellen 分母整數。logMAR 的對數以雙精度計算後以十進字串 half-up，fixtures 皆距捨入邊界足夠遠，跨引擎穩定。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、來源列和三種 controller case 的證據。 |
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
| `myopia-diopter` | -2.50 D → 250 度、焦距、遠點與對照區間 |
| `hyperopia-diopter` | +1.25 D → 125 度，遠視不給對照區間 |
| `plano-zero` | 0 D 平光，焦距與區間皆 null |
| `negative-zero` | -0.00 正規化為平光 |
| `degree-myopia-boundary` | 300 度邊界歸入 151–300 區間 |
| `degree-hyperopia` | 度數模式遠視 200 度 → +2.00 D |
| `degree-zero` | 度數 0 不論所選類型皆為平光 |
| `high-myopia` | -12.00 D 對照區間為 0.10 以下 |
| `acuity-1.0` | 1.0 → 20/20、6/6、logMAR 0.00 |
| `acuity-0.5` | 0.5 → 20/40、6/12、logMAR 0.30 |
| `acuity-0.8-half-up` | 0.8 的 6/x 分母 7.5 half-up 為 8 |
| `acuity-0.12` | 0.12 → 20/167、logMAR 0.92 |
| `acuity-2.0-max` | 上限 2.00 → 20/10、logMAR -0.30 |
| `acuity-0.1` | 0.1 → 20/200、logMAR 1.00 |
| `error-empty-value` | value 空字串回 EMPTY |
| `error-acuity-range` | 視力 2.5 超出上限回 RANGE |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 -30.00/+30.00、3000 度、0.01/2.00 端點與剛好越界、區間邊界 50/51、300/301、800/801 度與視力 0.80/0.60/0.10 歸屬、負零、度數模式缺類型。所有對照區間輸出皆帶 APPROXIMATE_BAND 或明確的無區間狀態，不得把區間寫成單一換算值。

候選 gate（均 NOT_RUN）

- 於 `tools/vision-diopter-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「視力度數換算」，title「視力度數換算｜Gloss Tools」，description「把屈光度、度數與裸視小數視力放在同一頁換算：度數與屈光度精確換算，小數視力換算成 Snellen 與 logMAR，近視另給裸視的粗略對照區間。」。英文 lang=en，H1 “Vision Diopter Converter”，title “Vision Diopter Converter | Gloss Tools”，description “Convert between diopters, degrees, and decimal visual acuity: exact degree–diopter conversion, Snellen and logMAR equivalents, and a rough uncorrected-acuity reference band for myopia.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。視力 0.5 是幾度？沒有精確答案；本工具的對照區間把裸視 0.5 放在約 151–300 度一帶，實際度數因人而異，須經專業驗光。 / How many degrees is 0.5 vision? There is no exact answer; this tool's reference band puts 0.5 at roughly 151–300 degrees, and the actual prescription varies by person and requires a professional eye examination.
- FAQ。250 度等於多少 D？250 度 = 2.50 D，近視寫作 -2.50 D。 / How many diopters is 250 degrees? 250 degrees = 2.50 D, written as -2.50 D for myopia.
- FAQ。為什麼遠視沒有對照區間？遠視的裸視受調節作用影響很大，不適合用區間對照，所以本工具只給精確換算。 / Why is there no reference band for hyperopia? Uncorrected acuity in hyperopia depends heavily on accommodation, so a band would mislead; this tool gives exact conversions only.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://vision-diopter-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/vision-diopter-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
