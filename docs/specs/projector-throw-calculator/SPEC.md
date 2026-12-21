# 投影距離計算 / Projector Throw Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-projector-throw-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在購買投影機或決定吊架位置之前，手上有三種典型資料組合之一：規格表上的投影比與想要的布幕尺寸、量好的房間深度與投影比、或已固定的房間深度與布幕尺寸。問題是三者互相綁定，規格表給的是投影比、布幕賣的是對角線吋數、房間量到的是公尺或英尺，心算容易把對角線誤當寬度。本工具在三種模式下各求出第三個量，並同時給出畫面寬、高、對角線與投影距離，讓使用者能直接核對吊架位置或篩選機型。

- 桌面。裝修規劃時在電腦上輸入 100 吋 16:9 布幕與投影比 1.5，確認投影機要離布幕 3.321 公尺，再對照房間深度。
- 行動。在賣場或現場用手機輸入量到的 3.5 公尺與變焦投影比 1.32–2.15，立刻看到可投出的畫面寬度窗。

成功結果為可手算複核的畫面寬度、高度、對角線（mm 與吋）、投影距離（mm 與公尺）、投影比，以及變焦鏡頭的距離窗／寬度窗。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

投影比的定義固定為「投影距離 ÷ 畫面寬度」，距離自鏡頭前端量至布幕面，寬度為完整原生畫面的寬度。此定義與 BenQ 官方知識庫一致（「Throw Ratio = Throw Distance ÷ Image Width」，2026-12-21 查核；來源：https://www.benq.com/en-us/knowledge-center/knowledge/what-is-throw-ratio-for-projectors.html 與 https://www.benq.com/en-us/golf-simulator-projector/qa.html）。BenQ 同時指出投影比規格以使用完整原生寬度為前提；本工具的畫面比例欄位即完整投影畫面的比例。非原生比例內容（例如 16:9 投影機投出 4:3 pillarbox 畫面）的有效寬度換算是非目標，使用者須以完整畫面寬度輸入。

MVP 必做：三種求解模式（distance 求距離、width 求寬度、ratio 求投影比）；畫面尺寸以對角線或寬度輸入；比例預設 16:9、4:3、16:10 與自訂整數比（寬、高各 1–100）；長度單位 mm、cm、m、in、ft 任意搭配；選填變焦投影比上限（throwRatioMax），輸出距離窗與寬度窗。非目標為鏡頭位移（lens shift）、投影偏移（offset）、梯形校正、亮度與環境光估算、觀看距離舒適度、投影機型錄與價格查詢、吊架施工與安全建議。

與近似工具的實質差異：

- [tv-viewing-distance](../tv-viewing-distance/SPEC.md) 以觀看角度與舒適度決定人離螢幕多遠，輸入是螢幕尺寸與觀看偏好；本工具算的是投影機鏡頭離布幕的安裝距離，輸入是鏡頭的投影比，與觀看者位置無關。
- unit-converter 類工具只做單位換算；本工具的單位換算只是投影比幾何（對角線↔寬度、變焦窗）的內部步驟，核心是三向求解。

判定規則由本文定義，無線上資料或外部服務依賴。量測基準與鏡頭規格因廠牌而異，免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「求解模式 / Solve for」：求距離 / Find distance、求寬度 / Find width、求投影比 / Find throw ratio。
- 欄位或說明「投影比、變焦上限（選填） / Throw ratio and zoom maximum (optional)」：求投影比模式下兩欄停用並清空。
- 欄位或說明「投影距離 / Throw distance」與單位；求距離模式下停用並清空。
- 欄位或說明「畫面尺寸 / Screen size」：尺寸值、種類（對角線 / Diagonal、寬度 / Width）與單位；求寬度模式下尺寸值停用並清空，種類與單位保留但不參與計算。
- 欄位或說明「畫面比例 / Aspect ratio」：16:9、4:3、16:10、自訂 / Custom；自訂時顯示「比例寬、比例高 / Aspect width and height」。
- 「計算投影距離 / Calculate throw」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「畫面尺寸與投影距離 / Image size and throw distance」先摘要（寬、高、對角線、距離、投影比）再列變焦窗（若有）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。未填變焦上限時顯示固定說明「未填變焦上限 / Zoom maximum not provided」。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"solveFor":"distance","throwRatio":"1.5","throwRatioMax":"","distanceValue":"","distanceUnit":"m","screenSizeValue":"100","screenSizeKind":"diagonal","screenSizeUnit":"in","aspectRatio":"16:9","aspectWidth":"","aspectHeight":""}` 並聚焦首欄。切換求解模式時，被停用欄位的值立即清空（與核心的 NOT_APPLICABLE 規則一致）。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，不適用欄位必須是空字串 `""`。

欄位順序固定：`solveFor`、`throwRatio`、`throwRatioMax`、`distanceValue`、`distanceUnit`、`screenSizeValue`、`screenSizeKind`、`screenSizeUnit`、`aspectRatio`、`aspectWidth`、`aspectHeight`。

- `solveFor`：只能是 `"distance"`、`"width"`、`"ratio"`，raw 最多 8 個 UTF-16 code units，其餘 FORMAT。
- `throwRatio`：投影比，文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`，raw 最多 8 個 UTF-16 code units。範圍 0.100–10.000（含端點）。`solveFor="ratio"` 時必須是 `""`，否則 NOT_APPLICABLE；其餘模式必填。
- `throwRatioMax`：變焦投影比上限，文法與範圍同 `throwRatio`。`""` 表示定焦（無變焦窗）。非空時必須大於 `throwRatio`，否則 RANGE_ORDER。`solveFor="ratio"` 時必須是 `""`，否則 NOT_APPLICABLE。
- `distanceValue`：投影距離值，文法同上（小數至多 3 位），raw 最多 12 個 UTF-16 code units。換算為 mm 後範圍 100–100,000 mm（含端點）。`solveFor="distance"` 時必須是 `""`，否則 NOT_APPLICABLE；其餘模式必填。
- `distanceUnit`：只能是 `"mm"`、`"cm"`、`"m"`、`"in"`、`"ft"`，raw 最多 2 個 UTF-16 code units，其餘 FORMAT。任何模式都必須是合法單位（即使距離值不適用）。
- `screenSizeValue`：畫面尺寸值，文法同 `distanceValue`，raw 最多 12 個 UTF-16 code units。換算為 mm 後範圍 100–20,000 mm（含端點）。`solveFor="width"` 時必須是 `""`，否則 NOT_APPLICABLE；其餘模式必填。
- `screenSizeKind`：只能是 `"diagonal"` 或 `"width"`，raw 最多 8 個 UTF-16 code units，其餘 FORMAT。任何模式都必須合法；`solveFor="width"` 時不參與計算。
- `screenSizeUnit`：同 `distanceUnit`。
- `aspectRatio`：只能是 `"16:9"`、`"4:3"`、`"16:10"`、`"custom"`，raw 最多 6 個 UTF-16 code units，其餘 FORMAT。
- `aspectWidth`、`aspectHeight`：`aspectRatio="custom"` 時必填，文法 `^(0|[1-9]\d*)$`，raw 最多 3 個 UTF-16 code units，範圍 1–100。預設比例時必須是 `""`，否則 NOT_APPLICABLE（先報 aspectWidth）。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證：solveFor（FORMAT）→ throwRatio（NOT_APPLICABLE 或 EMPTY→FORMAT→RANGE）→ throwRatioMax（NOT_APPLICABLE 或 FORMAT→RANGE→RANGE_ORDER）→ distanceValue（NOT_APPLICABLE 或 EMPTY→FORMAT）→ distanceUnit（FORMAT）→ distanceValue 換算範圍（RANGE）→ screenSizeValue（NOT_APPLICABLE 或 EMPTY→FORMAT）→ screenSizeKind（FORMAT）→ screenSizeUnit（FORMAT）→ screenSizeValue 換算範圍（RANGE）→ aspectRatio 與自訂欄（預設時 NOT_APPLICABLE；custom 時 aspectWidth EMPTY→INTEGER_FORMAT→RANGE，再 aspectHeight 同序；aspectRatio 本身不合法為 FORMAT，排在自訂欄檢查之前）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| RANGE_ORDER | 變焦上限必須大於投影比。 | The zoom maximum must be greater than the throw ratio. |
| NOT_APPLICABLE | 此模式不使用此欄，請清空。 | This field is not used in this mode. Clear it. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（所有長度先換算為 mm 的精確有理數：1 in ＝ 25.4 mm 精確值（127/5 mm，國際吋定義）、1 ft ＝ 12 in ＝ 1524/5 mm、1 cm ＝ 10 mm、1 m ＝ 1000 mm；小數輸入以千分之一精確解析。比例寬 w、比例高 h 為整數，S ＝ w²＋h²）：

1. 畫面寬度 W：`screenSizeKind="width"` 時 W ＝ 尺寸 mm；`"diagonal"` 時 W ＝ 對角線 mm × w ÷ √S。求寬度模式 W ＝ 距離 mm ÷ throwRatio。
2. 畫面高度 H ＝ W × h ÷ w。對角線 G：以對角線輸入時 G ＝ 輸入對角線 mm；否則 G ＝ W × √S ÷ w。
3. 投影距離 D 與投影比 R：求距離模式 D ＝ R × W（R 為輸入 throwRatio）；求寬度模式 D 為輸入距離、R 為輸入 throwRatio；求投影比模式 R ＝ D ÷ W、D 為輸入距離。
4. 變焦窗（throwRatioMax 非空時）：主結果一律以 throwRatio（下限）計算。求距離模式 distanceMinMm ＝ D、distanceMaxMm ＝ throwRatioMax × W、widthMinMm ＝ widthMaxMm ＝ W；求寬度模式 widthMaxMm ＝ W、widthMinMm ＝ D ÷ throwRatioMax、distanceMinMm ＝ distanceMaxMm ＝ D。zoom 物件欄位順序固定：throwRatioMin、throwRatioMax、distanceMinMm、distanceMaxMm、widthMinMm、widthMaxMm。未填變焦上限時 zoom 為 null。
5. 捨入：所有中間值保持精確（有理數乘以 √S 的 −1、0、1 次方），捨入只在輸出時以 half-up 套用，且每個輸出各自從精確值捨入，不以已捨入的寬度再算距離（因此印出的寬度 × 投影比可能與印出的距離差 0.01 mm，屬預期）。mm 值小數 2 位、對角線吋小數 2 位（G ÷ 25.4）、距離公尺小數 3 位（D ÷ 1000）、投影比小數 3 位。含 √S 的捨入以整數平方根判定：對精確值 x 與倍率 k，令 q² 為 (k·x)² 的精確有理數，n ＝ 滿足 n² ≤ q² 的最大整數，(2n＋1)² ≤ 4q² 時進位，否則捨去；不得使用浮點近似決定進位。
6. 結果欄位順序固定：solveFor、aspectRatio（預設字串或 "custom"）、aspectWidth（整數）、aspectHeight（整數）、imageWidthMm、imageHeightMm、imageDiagonalMm、imageDiagonalInches、throwDistanceMm、throwDistanceM、throwRatio、zoom、disclaimerZh、disclaimerEn。除 aspectWidth、aspectHeight 為整數、zoom 可為 null 外，數值皆為字串。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以完整原生畫面寬度計算投影比，投影距離自鏡頭前端量至布幕面；各廠牌的量測基準與鏡頭規格可能不同，安裝前請以原廠手冊或原廠計算器複核。本工具不含鏡頭位移、投影偏移、梯形校正與亮度估算，結果僅供安裝規劃估算。」
- disclaimerEn："This tool computes throw ratio from the full native image width, with throw distance measured from the front of the lens to the screen surface; measurement references and lens specifications vary by manufacturer, so verify with the manufacturer's manual or calculator before installation. Lens shift, projection offset, keystone correction, and brightness estimates are not included; results are for installation planning estimates only."

固定下載 `projector-throw-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/projector-throw-calculator/`。`public/js/core/projector-throw.mjs` 放純驗證、單位換算、投影幾何與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程精確：長度以 mm 有理數（BigInt 分子分母）、投影比以千分之一有理數解析；寬度、高、對角線、距離與投影比以「有理數 × √S 的 −1/0/1 次方」表示，half-up 捨入以整數平方根與平方比較判定，不用浮點。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算投影距離」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、模式不適用欄位、變焦順序和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。19 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-169` | 100 吋 16:9 對角線、投影比 1.5 求距離 |
| `width-mode` | 距離 4 公尺、投影比 2.0 求寬度 |
| `ratio-43` | 4:3 以寬度輸入求投影比（3-4-5 幾何） |
| `diag-43` | 100 吋 4:3 對角線求距離 |
| `zoom-distance` | 變焦 1.32–2.15 求距離窗 |
| `zoom-width` | 變焦 1.32–2.15 求寬度窗 |
| `ust` | 超短焦投影比 0.25 |
| `custom-219` | 自訂 21:9、以寬度輸入求距離 |
| `feet-distance` | 距離以英尺輸入求寬度 |
| `ratio-diag169` | 以對角線輸入求投影比 |
| `diag-1610` | 100 吋 16:10 對角線求距離 |
| `ratio-range-low` | 投影比 0.099 低於下限 RANGE |
| `zoom-order` | 變焦上限等於下限 RANGE_ORDER |
| `distance-not-applicable` | 求距離模式填了距離 NOT_APPLICABLE |
| `ratio-mode-filled` | 求投影比模式填了投影比 NOT_APPLICABLE |
| `custom-missing-height` | 自訂比例缺高度 EMPTY |
| `preset-custom-filled` | 預設比例填了自訂寬 NOT_APPLICABLE |
| `distance-range-high` | 距離 101 公尺超界 RANGE |
| `ratio-format` | 投影比含逗號 FORMAT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（投影比 10.000、距離 100 公尺、尺寸 20,000 mm、自訂比例 100×100）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證對角線與寬度兩種輸入在 4:3 時互換一致、變焦窗兩端與主結果的包含關係（求距離時 distanceMinMm 等於主距離、求寬度時 widthMaxMm 等於主寬度）、捨入邊界（x.xx5 進位，含 √S 判定）、模式切換後不適用欄位被清空。

候選 gate（均 NOT_RUN）

- 於 `tools/projector-throw-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「投影距離計算」，title「投影距離計算｜Gloss Tools」，description「輸入投影比、投影距離或畫面尺寸三者之二，計算第三者與變焦安裝窗。」。英文 lang=en，H1 “Projector Throw Calculator”，title “Projector Throw Calculator | Gloss Tools”，description “Enter any two of throw ratio, throw distance, and screen size to solve for the third, with zoom placement windows.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。投影比是除以寬度還是對角線？投影比＝投影距離÷畫面寬度；布幕的吋數是對角線，本工具會先換算成寬度。 / Is throw ratio based on width or diagonal? Throw ratio is throw distance divided by image width; screen inches are diagonal, and this tool converts them to width first.
- FAQ。變焦投影比的範圍怎麼用？填下限與上限後，工具會給出可安裝的距離窗或可投出的寬度窗。 / How do I use a zoom throw-ratio range? Enter both ends and the tool returns the placement distance window or the achievable width window.
- FAQ。本工具以完整原生畫面寬度計算投影比，投影距離自鏡頭前端量至布幕面；各廠牌的量測基準與鏡頭規格可能不同，安裝前請以原廠手冊或原廠計算器複核。本工具不含鏡頭位移、投影偏移、梯形校正與亮度估算，結果僅供安裝規劃估算。 / This tool computes throw ratio from the full native image width, with throw distance measured from the front of the lens to the screen surface; measurement references and lens specifications vary by manufacturer, so verify with the manufacturer's manual or calculator before installation. Lens shift, projection offset, keystone correction, and brightness estimates are not included; results are for installation planning estimates only.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://projector-throw.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/projector-throw-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
