# 雨水回收估算 / Rainwater Harvesting Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-rainwater-harvesting-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

屋主、園藝或社區管理者手上有屋頂面積、屋頂材質與一段期間的降雨量（氣象站月／年雨量或單場降雨紀錄），想在買水箱或規劃澆灌前，先估算這段期間能回收多少雨水、扣掉初期沖刷後還剩多少，以及若有水箱與每日用水量，能用幾天。

- 桌面。規劃雨水回收系統時在電腦上輸入屋頂面積、材質與年雨量，核對年回收量與水箱可用天數，再決定水箱大小。
- 行動。庭院現場在手機上輸入單場降雨量，立刻看到這場雨大約能回收多少公升。

成功結果為可手算複核的水平投影面積、總降雨體積、徑流體積、初期沖刷體積、淨回收量（公升與立方公尺）、月／年等值量，以及選填的水箱注滿比例、溢流量與可用天數。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

屋頂集雨模型：淨回收量＝屋頂水平投影面積（m²）× 降雨量（mm）× 徑流係數 − 初期沖刷體積，下限為 0。面積以水平投影為準；斜面面積須以整數坡度查釘定餘弦表換算為水平投影後再計算。徑流係數釘定自 New Mexico Office of the State Engineer《Roof-Reliant Landscaping》Chapter 7: Water Collection 的 Table 7-1 "Runoff Coefficients for Common Roof Materials"（2026-12-21 查核原文）：Metal 0.95、Asphalt 0.90、Concrete 0.90、Tar and gravel 0.80–0.85。Tar and gravel 的規劃值釘定為區間下限 0.80，同時輸出以 0.85 計的上限估算；其餘材質上限等於規劃值。該來源明示係數為估計值，且極輕微降雨時實際係數可為 0.00，免責聲明逐字揭露（見 inputsOutputs）。

非目標為降雨資料查詢、預報或氣象站資料串接；管線、落水管、水泵與過濾器設計；水質、飲用安全與法規許可判斷；水箱尺寸最佳化或成本估算；多屋頂、多期間彙總；積雪融雪；地面集水（非屋頂表面）。

與近似工具的實質差異：

- pool-volume 以泳池長寬深算固定容器體積；本工具以屋頂面積、降雨深度與材質徑流係數估算一段期間的集雨量，輸入與輸出皆不同，不算任何容器的幾何體積。
- taiwan-water-bill 依用水量與費率表算水費；本工具不涉及費率或費用，只估算可回收水量與可用天數。

判定規則與係數表由本文釘定，無線上資料或外部服務依賴。材質清單僅含來源 Table 7-1 列出的四種；未列出的材質（如陶瓦）不在本工具範圍內，工具不提供自訂係數。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「屋頂面積、面積基準與坡度 / Roof area, area basis and pitch」
- 欄位或說明「屋頂材質、降雨量與期間 / Roof material, rainfall and period」
- 欄位或說明「初期沖刷（選填）、水箱與每日需求（選填）/ First flush (optional), tank and daily demand (optional)」
- 「計算回收量 / Calculate harvest」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「回收量估算 / Harvest estimate」先摘要（淨回收量、立方公尺、月／年等值）再列明細（投影面積、總降雨體積、徑流體積、初期沖刷體積、上限估算、水箱與可用天數）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。水箱未填時顯示固定說明「未填水箱 / Tank not provided」；單場期間的月／年等值顯示「不適用 / Not applicable」。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"roofAreaM2":"100","areaBasis":"plan","pitchDegrees":"","roofMaterial":"metal","rainfallMm":"1000","rainfallPeriod":"year","firstFlushMm":"","tankCapacityLitres":"","dailyDemandLitres":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，選填欄位未填時必須是空字串 `""`。

欄位順序固定：`roofAreaM2`、`areaBasis`、`pitchDegrees`、`roofMaterial`、`rainfallMm`、`rainfallPeriod`、`firstFlushMm`、`tankCapacityLitres`、`dailyDemandLitres`。

小數欄位共用文法 `^(0|[1-9]\d*)(\.\d{1,2})?$`（無空白、無符號、無千分位、無指數），內部以整數百分之一單位精確解析。raw 長度以 UTF-16 code units 計。

- `roofAreaM2`（必填）：屋頂面積，平方公尺，raw 最多 12。範圍 0.01–100,000.00（含端點）。
- `areaBasis`（必填）：面積基準，raw 最多 8。值只能是 `"plan"`（水平投影）或 `"sloped"`（斜面面積），其餘 ENUM。
- `pitchDegrees`（條件必填）：屋頂坡度，整數度，文法 `^(0|[1-9]\d*)$`，raw 最多 3，範圍 0–60。`areaBasis` 為 `"sloped"` 時必填（空字串為 EMPTY）；為 `"plan"` 時必須是空字串，非空為 PITCH_NOT_APPLICABLE。水平投影面積＝斜面面積 × cos（坡度），cos 以釘定餘弦表（整數度 0–60，值為 cos×10000 以 half-up 捨入至整數）查表，不呼叫浮點三角函數。餘弦表（度:cos×10000）：0:10000, 1:9998, 2:9994, 3:9986, 4:9976, 5:9962, 6:9945, 7:9925, 8:9903, 9:9877, 10:9848, 11:9816, 12:9781, 13:9744, 14:9703, 15:9659, 16:9613, 17:9563, 18:9511, 19:9455, 20:9397, 21:9336, 22:9272, 23:9205, 24:9135, 25:9063, 26:8988, 27:8910, 28:8829, 29:8746, 30:8660, 31:8572, 32:8480, 33:8387, 34:8290, 35:8192, 36:8090, 37:7986, 38:7880, 39:7771, 40:7660, 41:7547, 42:7431, 43:7314, 44:7193, 45:7071, 46:6947, 47:6820, 48:6691, 49:6561, 50:6428, 51:6293, 52:6157, 53:6018, 54:5878, 55:5736, 56:5592, 57:5446, 58:5299, 59:5150, 60:5000。例：cos 30°＝√3/2＝0.866025…，表值 8660；cos 45°＝0.707106…，表值 7071。
- `roofMaterial`（必填）：屋頂材質，raw 最多 12。值與釘定徑流係數（規劃值／上限）只能是：`"metal"` 金屬 0.95／0.95；`"asphalt"` 瀝青 0.90／0.90；`"concrete"` 混凝土 0.90／0.90；`"tar-gravel"` 焦油碎石 0.80／0.85。其餘 ENUM。係數表逐字引自 New Mexico Office of the State Engineer《Roof-Reliant Landscaping》Chapter 7 Table 7-1（Metal 0.95、Asphalt 0.90、Concrete 0.90、Tar and gravel 0.80-0.85）；規劃值取各材質的單一值，焦油碎石取區間下限 0.80，上限估算以 0.85 計。
- `rainfallMm`（必填）：期間降雨量，毫米，raw 最多 12。範圍 0.00–20,000.00（含端點）。
- `rainfallPeriod`（必填）：降雨期間，raw 最多 8。值只能是 `"event"`（單場）、`"month"`（月）、`"year"`（年），其餘 ENUM。
- `firstFlushMm`（選填）：初期沖刷深度，毫米，raw 最多 12，範圍 0.00–50.00。空字串視為 0。初期沖刷體積＝水平投影面積 × firstFlushMm（公升），自徑流體積中扣除。
- 水箱兩欄為全有或全無：`tankCapacityLitres`（水箱容量，公升，raw 最多 12，範圍 0.01–10,000,000.00）與 `dailyDemandLitres`（每日需求，公升，raw 最多 12，範圍 0.01–1,000,000.00）。兩欄皆空表示不算水箱；只要有一欄非空而另一欄為空，整份失敗，錯誤碼 TANK_INCOMPLETE，field 為兩欄順序中第一個空欄。此完整性檢查在兩欄各自的文法檢查之前、主欄位檢查之後。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證 roofAreaM2（EMPTY→FORMAT→RANGE）、areaBasis（EMPTY→ENUM）、pitchDegrees 一致性（sloped 時 EMPTY→INTEGER_FORMAT→RANGE；plan 時非空 PITCH_NOT_APPLICABLE）、roofMaterial（EMPTY→ENUM）、rainfallMm（EMPTY→FORMAT→RANGE）、rainfallPeriod（EMPTY→ENUM）、firstFlushMm（FORMAT→RANGE，空字串跳過）、水箱完整性（TANK_INCOMPLETE）、tankCapacityLitres（FORMAT→RANGE）、dailyDemandLitres（FORMAT→RANGE）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| ENUM | 請從清單中選擇。 | Choose from the list. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| PITCH_NOT_APPLICABLE | 水平投影面積不需填坡度。 | Pitch is not needed for plan area. |
| TANK_INCOMPLETE | 水箱容量與每日需求需全部填寫或全部留空。 | Fill in both tank fields or leave them both blank. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（A 為水平投影面積的精確有理數 m²：plan 時 A＝roofAreaM2；sloped 時 A＝roofAreaM2 × 餘弦表值 ÷ 10000。R 為降雨量 mm、C 為規劃徑流係數、U 為上限係數、F 為初期沖刷深度 mm。1 毫米降雨落在 1 平方公尺上恰為 1 公升：1 mm＝0.001 m，0.001 m × 1 m²＝0.001 m³＝1 L，此為定義換算，無近似。所有中間值為精確有理數，捨入只在輸出時以 half-up 套用）：

1. 總降雨體積 grossLitres ＝ A × R。徑流體積 runoffLitres ＝ grossLitres × C。初期沖刷體積 firstFlushLitres ＝ A × F。淨回收量 harvestLitres ＝ max(0, runoffLitres − firstFlushLitres)。上限估算 harvestLitresUpperBound ＝ max(0, grossLitres × U − firstFlushLitres)。firstFlushExceedsRunoff 為布林值，runoffLitres < firstFlushLitres 時為 true（此時 harvestLitres 為 0）。
2. harvestCubicMeters ＝ harvestLitres（未捨入）÷ 1000，half-up 至小數 3 位。
3. 月／年等值（皆自未捨入 harvestLitres 計算）：rainfallPeriod 為 year 時 monthlyEquivalentLitres ＝ harvestLitres ÷ 12、annualEquivalentLitres ＝ harvestLitres；為 month 時 monthlyEquivalentLitres ＝ harvestLitres、annualEquivalentLitres ＝ harvestLitres × 12；為 event 時兩者皆為 null（單場降雨不外推為月／年量）。
4. 水箱（兩欄皆空時 tank 為 null）：tankFillPercent ＝ min(100, harvestLitres ÷ tankCapacityLitres × 100)，half-up 至小數 2 位；overflowLitres ＝ max(0, harvestLitres − tankCapacityLitres)；daysOfSupplyFromHarvest ＝ harvestLitres ÷ dailyDemandLitres；daysOfSupplyFullTank ＝ tankCapacityLitres ÷ dailyDemandLitres。天數與百分比皆 half-up 至小數 2 位。
5. 輸出捨入：planAreaM2、grossLitres、runoffLitres、firstFlushLitres、harvestLitres、harvestLitresUpperBound、monthlyEquivalentLitres、annualEquivalentLitres、tank 內各數值皆 half-up 至小數 2 位字串；harvestCubicMeters 至小數 3 位。runoffCoefficient 與 runoffCoefficientUpper 為小數 2 位字串（"0.95"、"0.90"、"0.80"、"0.85"）。所有捨入自精確有理數一次完成，不以已捨入的中間值再算下游（tankFillPercent 與天數自未捨入 harvestLitres 計算）。
6. 結果欄位順序固定：roofAreaM2（輸入面積，小數 2 位字串）、areaBasis、pitchDegrees（整數或 null，plan 時為 null）、planAreaM2、roofMaterial、runoffCoefficient、runoffCoefficientUpper、rainfallMm（小數 2 位字串）、rainfallPeriod、grossLitres、runoffLitres、firstFlushLitres、firstFlushExceedsRunoff、harvestLitres、harvestLitresUpperBound、harvestCubicMeters、monthlyEquivalentLitres（可為 null）、annualEquivalentLitres（可為 null）、tank（可為 null；欄位順序 tankCapacityLitres、dailyDemandLitres、tankFillPercent、overflowLitres、daysOfSupplyFromHarvest、daysOfSupplyFullTank）、disclaimerZh、disclaimerEn。數值皆為字串，pitchDegrees 為整數或 null，firstFlushExceedsRunoff 為布林值。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「回收量以釘定徑流係數估算，實際回收量受屋頂狀況、坡度、落水管與降雨型態影響；極輕微降雨時可能完全沒有徑流。本工具僅供規劃估算，不構成工程、水質或法規建議；回收雨水使用前請依當地規定處理。」
- disclaimerEn："Harvest volumes are estimated with pinned runoff coefficients; actual recovery depends on roof condition, pitch, gutters, and rainfall pattern, and very light rain may produce no runoff at all. This tool is for planning estimates only and is not engineering, water-quality, or regulatory advice; treat harvested rainwater as required by local rules before use."

固定下載 `rainwater-harvesting-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/rainwater-harvesting-calculator/`。`public/js/core/rainwater-harvesting.mjs` 放純驗證、餘弦表與係數表、集雨計算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與精確有理數：面積、降雨、初期沖刷以百分之一單位整數解析；水平投影面積以「百分之一平方公尺整數 × 餘弦表整數」為分子、10000 為分母的有理數表示；徑流係數以百分之一整數（95、90、80、85）運算；體積與天數以 BigInt 分數運算，half-up 捨入以整數除法餘數判定，不用浮點，不呼叫 Math.cos 或任何三角函數。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算回收量」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、坡度一致性、水箱全有全無、初期沖刷超過徑流和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。25 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-metal-year` | 100 m² 金屬、年雨量 1000 mm，淨回收 95,000.00 L |
| `asphalt-month` | 瀝青 0.90、月期間等值換算 |
| `concrete-event` | 混凝土 0.90、單場期間月／年等值為 null |
| `tar-gravel-range` | 焦油碎石規劃值 0.80 與上限估算 0.85 |
| `sloped-30` | 斜面 100 m²、坡度 30 度（餘弦表 8660）換算投影 86.60 m² |
| `sloped-45-decimal` | 小數斜面面積與 45 度（7071）投影的有理數捨入 |
| `first-flush` | 初期沖刷 1.00 mm 扣除 100.00 L |
| `first-flush-exceeds` | 初期沖刷超過徑流，淨回收 0 且旗標為 true |
| `tank-overflow` | 回收量超過水箱容量，注滿 100.00%、溢流與天數 |
| `tank-partial` | 部分注滿 54.00%、可用天數 21.60 |
| `zero-rain` | 降雨 0.00，全部體積為 0 |
| `decimal-rounding` | 33.33 × 33.33 的 half-up 捨入與立方公尺進位 |
| `max-boundary` | 面積與降雨上限端點 |
| `area-range-high` | 面積 100000.01 超界 RANGE |
| `area-format` | 面積含逗號 FORMAT |
| `basis-enum` | 面積基準非清單值 ENUM |
| `pitch-missing` | 斜面基準缺坡度 EMPTY |
| `pitch-not-applicable` | 投影基準填坡度 PITCH_NOT_APPLICABLE |
| `pitch-range` | 坡度 61 超界 RANGE |
| `material-enum` | 材質 tile 不在釘定表 ENUM |
| `rain-range` | 降雨 20000.01 超界 RANGE |
| `tank-incomplete` | 水箱缺每日需求 TANK_INCOMPLETE |
| `demand-zero` | 每日需求 0 範圍 RANGE |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `input-limit` | raw 13 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（坡度 0 與 60 度、水箱容量上限）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證斜面坡度 0 度時投影等於斜面面積、焦油碎石上限估算不小於淨回收量、初期沖刷恰等於徑流時淨回收 0 且旗標為 false（runoffLitres < firstFlushLitres 才為 true）、單場期間月／年等值恆為 null、注滿百分比不超過 100.00。

候選 gate（均 NOT_RUN）

- 於 `tools/rainwater-harvesting-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「雨水回收估算」，title「雨水回收估算｜Gloss Tools」，description「輸入屋頂面積、材質與降雨量，估算可回收雨水量、初期沖刷扣除與水箱可用天數。」。英文 lang=en，H1 “Rainwater Harvesting Calculator”，title “Rainwater Harvesting Calculator | Gloss Tools”，description “Enter roof area, material, and rainfall to estimate harvestable rainwater, first-flush deduction, and tank days of supply.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。面積要用斜面還是投影？降雨落在水平投影上，請用水平投影面積；只有斜面面積時選斜面基準並填坡度，工具以釘定餘弦表換算。 / Should I enter sloped or plan area? Rain falls on the horizontal projection. Enter plan area, or choose the sloped basis with pitch and the tool converts with a pinned cosine table.
- FAQ。1 毫米降雨是多少水？1 毫米降雨落在 1 平方公尺上恰為 1 公升，回收量再乘上材質的徑流係數（金屬 0.95、瀝青 0.90、混凝土 0.90、焦油碎石 0.80）。 / How much water is 1 mm of rain? One millimetre on one square metre is exactly one litre; the harvest then applies the material runoff coefficient (metal 0.95, asphalt 0.90, concrete 0.90, tar and gravel 0.80).
- FAQ。我的屋頂材質不在清單裡？係數表僅含來源列出的四種材質，未列出的材質不提供估算。 / What if my roof material is not listed? The coefficient table covers only the four source-listed materials; unlisted materials are not estimated.
- FAQ。回收量以釘定徑流係數估算，實際回收量受屋頂狀況、坡度、落水管與降雨型態影響；極輕微降雨時可能完全沒有徑流。本工具僅供規劃估算，不構成工程、水質或法規建議；回收雨水使用前請依當地規定處理。 / Harvest volumes are estimated with pinned runoff coefficients; actual recovery depends on roof condition, pitch, gutters, and rainfall pattern, and very light rain may produce no runoff at all. This tool is for planning estimates only and is not engineering, water-quality, or regulatory advice; treat harvested rainwater as required by local rules before use.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://rainwater-harvesting.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/rainwater-harvesting-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
