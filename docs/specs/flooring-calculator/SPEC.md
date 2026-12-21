# 地板用量計算 / Flooring Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-flooring-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

屋主或裝修者在選定一款地板（超耐磨、SPC、海島型、實木等以片計價、整箱販售的地板）之後，手上有房間量測尺寸與包裝標示，想知道要買幾箱才夠、整箱進位後會多出多少面積與幾片，避免買少了缺貨補不到同批號、買多了退不了。

- 桌面。在電腦上輸入客廳 5×4 公尺與包裝上的單片尺寸、每箱片數，核對箱數與剩餘量後再下單。
- 行動。在建材行現場用手機輸入已知坪數與包裝標示的每箱坪數，立刻看到箱數。

成功結果為可手算複核的淨面積（平方公尺／平方英尺／坪）、含損耗需求面積、每箱有效覆蓋面積、箱數、購買面積、剩餘面積與理論剩片數。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

面積法估算：淨面積 ×（1＋損耗率）＝需求面積；箱數＝需求面積 ÷ 每箱有效覆蓋面積，無條件進位至整箱。此為 Pergo 官方 Project Planner 的方法（長×寬得面積、加 10% 損耗、除以每箱平方英尺並進位；每箱覆蓋面積依款式而異、須看包裝標示）。非目標為逐排裁切排版模擬（每排片數、錯縫與餘料再利用的逐片計算）、踢腳板／收邊條／底墊用量、價格與庫存查詢、房間形狀繪圖、膨脹縫與施工指導。

與近似工具的實質差異：

- tile-estimator 處理瓷磚的片數、填縫劑與黏著劑用量，含磚縫寬度；本工具只處理以片組成的地板（木地板、SPC 等）的整箱購買量，沒有磚縫、填縫或黏著劑概念。
- paint-coverage-calculator 以塗料每公升覆蓋率算公升數與罐數；本工具的「覆蓋面積」是每箱地板的鋪設面積，進位單位是整箱與整片，不是液體體積。
- brick 與 concrete-bag 等砌體估算器以體積或塊數估算砌材；本工具不算砂漿、水泥或牆體體積。
- unit-converter 只做單位換算；本工具的坪／平方英尺換算只是輸入與顯示的一部分，核心是損耗、整箱進位與剩餘量。

判定規則由本文定義，無線上資料或外部服務依賴。損耗預設值為規劃慣例而非保證值，免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「房間面積：長×寬或直接面積 / Room area: length × width or direct area」
- 欄位或說明「地板：單片尺寸、每箱片數、標示覆蓋面積（選填） / Flooring: plank size, planks per box, stated coverage (optional)」
- 欄位或說明「損耗率：預設或自訂 / Waste allowance: preset or custom」
- 「計算箱數 / Calculate boxes」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「箱數與剩餘量 / Boxes and leftovers」先摘要（箱數、購買面積、剩餘面積、理論剩片數）再列明細（淨面積三單位、需求面積、每箱覆蓋面積與來源、覆蓋差異警告）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。覆蓋面積差異超過 1% 時以文字及符號顯示固定警告（見 inputsOutputs）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"areaMode":"dimensions","roomLength":"5","roomWidth":"4","roomUnit":"m","directArea":"","directAreaUnit":"","plankLength":"1200","plankWidth":"200","plankUnit":"mm","planksPerBox":"10","statedCoveragePerBox":"","statedCoverageUnit":"","wasteMode":"preset","wastePreset":"standard","wastePercentCustom":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，不適用欄位必須是空字串 `""`。

欄位順序固定：`areaMode`、`roomLength`、`roomWidth`、`roomUnit`、`directArea`、`directAreaUnit`、`plankLength`、`plankWidth`、`plankUnit`、`planksPerBox`、`statedCoveragePerBox`、`statedCoverageUnit`、`wasteMode`、`wastePreset`、`wastePercentCustom`。

- `areaMode`（必填）：`"dimensions"`（長×寬）或 `"direct"`（直接面積）。
- `roomLength`、`roomWidth`：`dimensions` 時必填，`direct` 時必須為 `""`。數值文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`，raw 最多 12 個 UTF-16 code units。換算後每邊範圍 0.01–1000 公尺（含端點）。
- `roomUnit`：`dimensions` 時必填，`direct` 時必須為 `""`。值只能是 `"m"`、`"cm"`、`"mm"`、`"ft"`、`"in"`。
- `directArea`：`direct` 時必填，`dimensions` 時必須為 `""`。數值文法同上，raw 最多 12 個 UTF-16 code units。
- `directAreaUnit`：`direct` 時必填，`dimensions` 時必須為 `""`。值只能是 `"m2"`、`"ft2"`、`"ping"`。
- `plankLength`、`plankWidth`（必填）：單片長與寬，數值文法同上，raw 最多 12 個 UTF-16 code units。換算後 plankLength 範圍 0.05–5 公尺、plankWidth 範圍 0.02–1 公尺（含端點）。
- `plankUnit`（必填）：`"m"`、`"cm"`、`"mm"`、`"ft"`、`"in"`。
- `planksPerBox`（必填）：每箱片數，文法 `^(0|[1-9]\d*)$`，raw 最多 3 個 UTF-16 code units，範圍 1–200。
- `statedCoveragePerBox`（選填）：包裝標示每箱覆蓋面積，`""` 表示未提供。非空時數值文法同上，raw 最多 12 個 UTF-16 code units，換算後範圍 0.01–100 平方公尺。
- `statedCoverageUnit`：`statedCoveragePerBox` 非空時必填且只能是 `"m2"`、`"ft2"`、`"ping"`；`statedCoveragePerBox` 為 `""` 時必須為 `""`。
- `wasteMode`（必填）：`"preset"` 或 `"custom"`。
- `wastePreset`：`preset` 時必填，值只能是 `"simple"`、`"standard"`、`"diagonal"`；`custom` 時必須為 `""`。
- `wastePercentCustom`：`custom` 時必填，`preset` 時必須為 `""`。數值文法同上，raw 最多 12 個 UTF-16 code units，範圍 0–50（百分比）。

單位換算為精確有理數，計算全程不使用浮點：長度 1 m＝1、1 cm＝1/100 m、1 mm＝1/1000 m、1 in＝127/5000 m（25.4 mm 精確定義，1959 年國際碼磅協議、NIST SP 811）、1 ft＝381/1250 m（12 in＝304.8 mm）。面積 1 m2＝1、1 ft2＝145161/1562500 m2（0.3048²＝0.09290304 精確值）、1 ping（坪）＝400/121 m2（6 台尺見方、1 台尺＝10/33 m，故 (60/33)²＝400/121；1 m2＝121/400＝0.3025 坪為精確倒數）。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE）。
3. `areaMode`：空字串 EMPTY、非允許值 FORMAT。
4. 面積欄位存在性（依欄位順序 roomLength、roomWidth、roomUnit、directArea、directAreaUnit）：模式必填欄為空→EMPTY；模式不適用欄非空→MODE_CONFLICT。
5. 面積欄位文法與範圍（依欄位順序）：數值文法不合→FORMAT、單位非允許值→FORMAT、換算後超出範圍→RANGE。淨面積（長×寬或直接面積換算後）超出 0.01–10,000 平方公尺→RANGE，field=`"areaMode"`。
6. 地板欄位（依欄位順序 plankLength、plankWidth、plankUnit、planksPerBox）：空字串→EMPTY、數值文法不合→FORMAT、planksPerBox 非整數文法→INTEGER_FORMAT、單位非允許值→FORMAT、換算後超出範圍→RANGE。
7. 標示覆蓋面積：`statedCoveragePerBox` 為空而 `statedCoverageUnit` 非空→COVERAGE_INCOMPLETE，field=`"statedCoveragePerBox"`；`statedCoveragePerBox` 非空而 `statedCoverageUnit` 為空→EMPTY，field=`"statedCoverageUnit"`；其後文法→FORMAT、單位→FORMAT、換算後範圍→RANGE。
8. 損耗：`wasteMode` 空字串→EMPTY、非允許值→FORMAT；存在性（依欄位順序 wastePreset、wastePercentCustom）：模式必填欄為空→EMPTY、模式不適用欄非空→MODE_CONFLICT；其後 wastePreset 非允許值→FORMAT、wastePercentCustom 文法→FORMAT、範圍→RANGE。
9. 計算後箱數超過 1,000,000→RANGE，field=null（工具上限）。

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
| MODE_CONFLICT | 目前模式不使用此欄，請清空。 | This field is not used in the current mode. Clear it. |
| COVERAGE_INCOMPLETE | 填了覆蓋面積單位時也要填覆蓋面積。 | Enter the coverage value when its unit is set. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（所有中間值為精確有理數；捨入只在輸出時套用，half-up：正數小數部分恰為一半時進位；進位（ceil）一律以精確值計算，不得以已捨入的顯示值計算）：

1. 淨面積 netArea（平方公尺）：`dimensions` 時為 roomLength×roomWidth（先各自換算為公尺再相乘）；`direct` 時為 directArea 換算為平方公尺。
2. 損耗率 wastePercent：預設 `simple`＝5、`standard`＝10、`diagonal`＝15（百分比）；`custom` 為輸入值。預設依據：Pergo Project Planner 對一般鋪設加 10% 損耗（裁切、安裝誤差與設計變化），其 Hardwood 依 NWFA 建議 15%；`simple` 的 5% 為簡單矩形直鋪的低損耗規劃值（NWFA 一級材料直鋪慣例）。三者皆為可覆寫的規劃慣例，不是保證值。需求面積 requiredArea＝netArea×(1＋wastePercent/100)；損耗面積 wasteArea＝requiredArea−netArea。
3. 單片面積 plankArea＝plankLength×plankWidth（換算為公尺後相乘）。幾何覆蓋面積 geometricCoverage＝plankArea×planksPerBox。
4. 每箱有效覆蓋面積 effectiveCoverage：`statedCoveragePerBox` 非空時用其換算值（標示優先，coverageSource=`"stated"`），否則用 geometricCoverage（coverageSource=`"geometric"`）。標示覆蓋面積是製造商對該包裝的鋪設面積宣稱，可能因標示進位（如標示「1 坪」但單片面積×片數為 3.2256 平方公尺）而與幾何值不同；本工具不修正標示值，只揭露差異。
5. 覆蓋差異 coverageDifferencePercent：標示存在時為 (stated−geometric)/geometric×100，否則為 null。警告：標示存在且 |stated−geometric|/geometric＞1/100（精確比較，嚴格大於 1%）時 warnings 含 `"COVERAGE_MISMATCH"`，否則 warnings 為空陣列。
6. 箱數 boxesNeeded＝ceil(requiredArea/effectiveCoverage)（精確有理數進位；恰為整數時不加箱）。購買面積 purchasedArea＝boxesNeeded×effectiveCoverage。剩餘面積 leftoverArea＝purchasedArea−requiredArea。相對淨面積餘量 leftoverVsNetArea＝purchasedArea−netArea。
7. 理論片數 theoreticalPlanksWithWaste＝ceil(requiredArea/plankArea)。購買片數 planksPurchased＝boxesNeeded×planksPerBox。理論剩片數 sparePlanks＝planksPurchased−theoreticalPlanksWithWaste；當標示覆蓋面積大於幾何值時此數可為負，表示依標示買到的片數少於面積法理論片數，必須照實輸出負值並以警告揭露，不得截斷為 0。

輸出格式（數值皆為字串，整數欄位除外；half-up 至指定小數位數，固定補零）：

- netAreaM2、requiredAreaM2、wasteAreaM2、geometricCoveragePerBoxM2、statedCoveragePerBoxM2（無標示時 null）、effectiveCoveragePerBoxM2、purchasedAreaM2、leftoverAreaM2、leftoverVsNetAreaM2：平方公尺，小數 4 位。
- netAreaFt2：平方英尺（netArea÷(145161/1562500)），小數 2 位。
- netAreaPing：坪（netArea×121/400），小數 4 位。
- plankAreaM2：平方公尺，小數 6 位。
- wastePercentApplied：百分比精確值（輸入至多 3 位小數），小數部分為 2 位；第三位小數非零時為 3 位（例：10→`"10.00"`、7.5→`"7.50"`、7.125→`"7.125"`）。
- coverageDifferencePercent：小數 2 位，負值帶 `-`，捨入後為零時輸出 `"0.00"`（不輸出 `"-0.00"`）；無標示時 null。
- boxesNeeded、planksPurchased、theoreticalPlanksWithWaste、sparePlanks：整數。
- 結果欄位順序固定：areaMode、netAreaM2、netAreaFt2、netAreaPing、wastePercentApplied、wasteAreaM2、requiredAreaM2、plankAreaM2、geometricCoveragePerBoxM2、statedCoveragePerBoxM2、effectiveCoveragePerBoxM2、coverageSource、coverageDifferencePercent、boxesNeeded、planksPurchased、theoreticalPlanksWithWaste、sparePlanks、purchasedAreaM2、leftoverAreaM2、leftoverVsNetAreaM2、warnings、disclaimerZh、disclaimerEn。

警告訊息逐字固定（畫面與報告一致）：

- COVERAGE_MISMATCH zh-Hant：「標示覆蓋面積與單片面積×每箱片數相差超過 1%，箱數已依標示覆蓋面積計算，請核對包裝標示。」
- COVERAGE_MISMATCH en："The stated coverage differs from plank area × planks per box by more than 1%; boxes were calculated from the stated coverage. Check the carton label."

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以面積法估算：淨面積加上所選損耗率後，除以每箱有效覆蓋面積並無條件進位至整箱；實際用量會因房間形狀、裁切方式、餘料再利用與產品標示覆蓋面積而不同。訂購前請以產品包裝標示與現場量測為準。」
- disclaimerEn："This tool uses the area method: net area plus the selected waste allowance, divided by the effective coverage per box and rounded up to whole boxes; actual usage varies with room shape, cutting layout, offcut reuse, and the coverage printed on the product. Confirm the printed carton coverage and on-site measurements before ordering."

固定下載 `flooring-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/flooring-calculator/`。`public/js/core/flooring.mjs` 放純驗證、單位換算、面積與箱數計算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程精確有理數：數值字串以整數千分位解析（文法至多 3 位小數），單位因子為分數（cm 1/100、mm 1/1000、in 127/5000、ft 381/1250、ft2 145161/1562500、ping 400/121），以 BigInt 分子分母運算；ceil 以整數除法判定，half-up 捨入以餘數與分母兩倍比較判定，不用浮點。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算箱數」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、模式衝突、標示優先與覆蓋警告、精確 ceil 與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。21 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-dimensions` | 5×4 公尺、標準損耗 10%，箱數 10 |
| `direct-ping-stated` | 直接坪數＋標示 1 坪優先，覆蓋差異警告與負剩片數 |
| `imperial-ft-in` | 英尺房間＋英吋單片，簡單損耗 5% |
| `diagonal-15` | 斜鋪預設 15% |
| `custom-zero` | 自訂損耗 0%，恰好整箱 |
| `custom-decimal` | 自訂損耗 7.5%，理論剩片數 0 |
| `exact-box-boundary` | 需求恰為整箱倍數不加箱 |
| `just-over-boundary` | 需求略超整箱倍數多買一箱 |
| `ceil-uses-exact-not-rounded` | 以精確值進位（顯示值進位會少一箱） |
| `cm-units` | 公分單位房間與單片 |
| `stated-close-no-warning` | 標示與幾何差異在 1% 內不警告 |
| `minimum-area` | 淨面積下限 0.01 平方公尺 |
| `maximum-area` | 淨面積上限 10,000 平方公尺、自訂損耗 50% |
| `mode-conflict` | 長×寬模式填了直接面積 MODE_CONFLICT |
| `room-length-format` | 房間長度含逗號 FORMAT |
| `plank-width-range` | 單片寬換算後超界 RANGE |
| `planks-per-box-integer` | 每箱片數小數 INTEGER_FORMAT |
| `coverage-incomplete` | 只有覆蓋單位沒有覆蓋值 COVERAGE_INCOMPLETE |
| `waste-custom-range` | 自訂損耗 50.001 超界 RANGE |
| `net-area-range` | 淨面積超過 10,000 平方公尺 RANGE/areaMode |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（每箱 200 片、單片長 5 公尺、自訂損耗 50）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、raw 超限（13 字元 INPUT_LIMIT）、direct 模式缺單位（EMPTY/directAreaUnit）、快速改值及晚到訊息。驗證：標示覆蓋恰大於幾何 1% 時不警告、略大於 1% 時警告；需求恰為有效覆蓋整數倍時不加箱；坪與平方公尺互換（1 坪＝400/121 平方公尺、平方公尺×0.3025＝坪）；英吋換算以 25.4 mm 精確值；sparePlanks 為負時照實輸出。

候選 gate（均 NOT_RUN）

- 於 `tools/flooring-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「地板用量計算」，title「地板用量計算｜Gloss Tools」，description「輸入房間面積與地板包裝標示，以面積法計算要買幾箱、剩餘面積與理論剩片數。」。英文 lang=en，H1 “Flooring Calculator”，title “Flooring Calculator | Gloss Tools”，description “Enter room area and carton details to calculate how many boxes of flooring to buy, leftover area, and spare planks.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。損耗率要選多少？標準鋪設選 10%，斜鋪或實木選 15%，簡單矩形直鋪可選 5%，也可自訂。 / How much waste should I allow? Use 10% for standard layouts, 15% for diagonal or hardwood, 5% for simple straight rectangles, or set a custom value.
- FAQ。包裝標示的每箱面積和單片面積乘片數不一樣時用哪個？用包裝標示值計算箱數，差異超過 1% 時會顯示警告。 / Which coverage is used when the carton label differs from plank area × planks per box? The stated carton coverage is used, with a warning when the difference exceeds 1%.
- FAQ。本工具以面積法估算：淨面積加上所選損耗率後，除以每箱有效覆蓋面積並無條件進位至整箱；實際用量會因房間形狀、裁切方式、餘料再利用與產品標示覆蓋面積而不同。訂購前請以產品包裝標示與現場量測為準。 / This tool uses the area method: net area plus the selected waste allowance, divided by the effective coverage per box and rounded up to whole boxes; actual usage varies with room shape, cutting layout, offcut reuse, and the coverage printed on the product. Confirm the printed carton coverage and on-site measurements before ordering.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://flooring-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/flooring-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
