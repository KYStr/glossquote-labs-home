# 施肥量計算 / Fertilizer Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-fertilizer-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

家庭園藝與小面積種植者手上有一包標示如 15-15-15 的肥料與一份目標養分量（例如每平方公尺給氮 10 公克），卻不知道整塊地要撒幾公克、另外兩種養分會同時給多少、要買幾包。本工具以標示百分率與目標養分量算出每平方公尺產品用量、總用量、三種養分的實際施用量與元素態換算，讓使用者在撒肥前核對數字。

- 桌面。種菜者在電腦上輸入標示 15-15-15、目標氮 10 公克／平方公尺、菜畦 100 平方公尺，核對總量 6666.67 公克與磷酐、氧化鉀各同時給 1000.00 公克，再決定買幾包。
- 行動。陽台種植者在手機上輸入尿素 46-0-0 與花圃 10 坪，立刻看到要撒的公克數，不必心算百分比。

成功結果為可手算複核的產品用量（公克／平方公尺與總公克／公斤）、三種養分各自的施用量與元素態總量，以及選填的整包購買包數。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

單一肥料產品的劑量換算模型：標示三個數字依序為氮（N，元素態）、磷酐（P2O5）、氧化鉀（K2O）的重量百分率（w/w）；使用者選定一種目標養分與其目標施用量，工具反算產品用量，並報告另外兩種養分在該用量下的實際施用量。磷、鉀另以元素態（P、K）換算呈現，換算只改變呈現基準，不改變產品用量。

標示慣例來源（2026-11-30 查核，作者檢查記錄查核方式）：

- 台灣《肥料種類品目及規格》（依肥料管理法第四條訂定，農業部農糧署 2020-04-24 版）：主成分表示法為「氮以元素氮（N），磷以磷酐（P2O5），鉀以氧化鉀（K2O）」，主成分含量以重量百分率（w/w）表示，氮、磷酐、氧化鉀的有效數為小數點以下一位。本工具接受至小數點以下兩位，以容納特種肥料與進口標示；台灣登記標示的一位小數是其子集。
- 美國標示慣例（AAPFCO 模式，各州肥料法採行；例：Georgia Fertilizer Act of 1997 §2-12-2、Maine Chapter 350）：保證分析（Guaranteed Analysis）依序為 Total Nitrogen (N)、Available Phosphate (P2O5)、Soluble Potash (K2O) 的最低重量百分率。與台灣表示法一致：第二、三個數字是氧化物當量，不是元素磷、元素鉀的百分率。
- 元素態換算係數由 IUPAC/CIAAW 2021 標準原子量推導（見 inputsOutputs 固定分數）。歐盟 Regulation (EC) No 2003/2003 Article 6 規定的標示換算係數為 P = P2O5 × 0.436、K = K2O × 0.830（取至小數三位）；Virginia Cooperative Extension SPES-201 表列 0.4365 與 0.8301。本工具的元素態呈現用原子量精確分數（顯示值 P 0.436427、K 0.830151，小數六位），與歐盟三位係數的差異只影響元素態呈現的第四位小數以後，不影響產品用量；此差異在 FAQ 揭露。

非目標為作物／土壤施肥建議與目標量推薦、土壤檢測判讀、多產品混配求解、液肥稀釋與噴施濃度、施肥時機與分次排程、價格比較與庫存、法規容許差判定。過量施肥警告：本工具明確不設作物別過量門檻（門檻隨作物、土壤與生育期而異，無單一權威來源可固定）；改以逐項報告三種養分實際施用量，讓使用者與其作物／土壤建議對照。唯一的算術型警告為整包購買多出比例（見 inputsOutputs），該門檻為工具自訂的算術揭露值，不是農藝建議。

與近似工具的實質差異：

- plant-watering-route 處理澆水路線規劃；本工具處理肥料劑量換算，輸入為標示百分率與目標養分量，輸出為產品與養分用量，兩者無共同計算。
- 本工具不做單位換算器的泛用換算；面積與施用量單位只在肥料劑量語境內換算（坪、公頃、公斤／公頃等），且每種單位的換算係數在本文固定。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「肥料標示（N–P2O5–K2O，%） / Fertilizer label (N–P2O5–K2O, %)」
- 欄位或說明「目標養分與目標量 / Target nutrient and target rate」
- 欄位或說明「面積 / Area」
- 欄位或說明「每包重量（選填） / Bag weight (optional)」
- 「計算施肥量 / Calculate fertilizer amount」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「用量與養分明細 / Amount and nutrient details」先摘要（每平方公尺用量、總量）再列三種養分明細表。成功才顯示「下載報告 / Download report」。文字可手動選取。

欄位標籤（雙語逐字固定）：

| 欄位 | zh-Hant | en |
| --- | --- | --- |
| labelNPercent | 氮 N（%） | Nitrogen N (%) |
| labelP2O5Percent | 磷酐 P2O5（%） | Phosphate P2O5 (%) |
| labelK2OPercent | 氧化鉀 K2O（%） | Potash K2O (%) |
| targetNutrient | 目標養分 | Target nutrient |
| targetRate | 目標施用量 | Target rate |
| targetRateUnit | 目標量單位 | Target rate unit |
| areaValue | 面積 | Area |
| areaUnit | 面積單位 | Area unit |
| bagWeightKg | 每包重量（公斤，選填） | Bag weight (kg, optional) |

選項標籤（雙語逐字固定）：目標養分選項為「氮 N / Nitrogen (N)」「磷酐 P2O5 / Phosphate (P2O5)」「氧化鉀 K2O / Potash (K2O)」；目標量單位選項為「公克／平方公尺 / g/m²」「公斤／1000 平方公尺 / kg/1000 m²」「公斤／公頃 / kg/ha」；面積單位選項為「平方公尺 / m²」「坪 / ping」「公頃 / hectare」。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。未填每包重量時顯示固定說明「未填每包重量 / Bag weight not provided」。警告以文字列出，不只用顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"labelNPercent":"15","labelP2O5Percent":"15","labelK2OPercent":"15","targetNutrient":"N","targetRate":"10","targetRateUnit":"gPerM2","areaValue":"100","areaUnit":"m2","bagWeightKg":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，選填欄位未填時必須是空字串 `""`。

欄位順序固定：`labelNPercent`、`labelP2O5Percent`、`labelK2OPercent`、`targetNutrient`、`targetRate`、`targetRateUnit`、`areaValue`、`areaUnit`、`bagWeightKg`。

文法通則：小數字串文法為 `^(0|[1-9]\d*)(\.\d{1,N})?$`（N 依欄位），無空白、無符號、無千分位、無指數；整數部不得有前導零（`0` 本身除外）。列舉欄位只接受下列字面值。

- `labelNPercent`、`labelP2O5Percent`、`labelK2OPercent`（必填）：標示重量百分率，文法 N=2，raw 最多 6 個 UTF-16 code units。範圍 0.00–100.00（含端點）。內部以百分率 ×100 的整數（百分之一百分點）精確解析。
- `targetNutrient`（必填）：raw 最多 4 個 UTF-16 code units，值只能是 `"N"`、`"P2O5"` 或 `"K2O"`，其餘 FORMAT。
- `targetRate`（必填）：目標養分施用量，文法 N=3，raw 最多 9 個 UTF-16 code units。換算為公克／平方公尺後的正規值範圍為大於 0 且至多 1000（含 1000），超出 RANGE（此為工具界限，不是農藝建議）。
- `targetRateUnit`（必填）：raw 最多 12 個 UTF-16 code units，值只能是 `"gPerM2"`、`"kgPer1000M2"` 或 `"kgPerHectare"`，其餘 FORMAT。換算至公克／平方公尺的係數固定：`gPerM2` ×1；`kgPer1000M2` ×1（1000 公克／1000 平方公尺＝1 公克／平方公尺，數值相等）；`kgPerHectare` ×1/10（1 公頃＝10000 平方公尺，1000 公克／10000 平方公尺＝0.1 公克／平方公尺）。
- `areaValue`（必填）：面積，文法 N=3，raw 最多 12 個 UTF-16 code units。換算為平方公尺後的正規值範圍為大於 0 且至多 10000000（含端點，即 1000 公頃），超出 RANGE。
- `areaUnit`（必填）：raw 最多 7 個 UTF-16 code units，值只能是 `"m2"`、`"ping"` 或 `"hectare"`，其餘 FORMAT。換算至平方公尺的係數固定：`m2` ×1；`ping` ×400/121（1 坪＝6 台尺見方，1 台尺＝10/33 公尺，故 1 坪＝(60/33)²＝400/121 平方公尺≈3.305785 平方公尺，計算用精確分數 400/121，不用 3.3058）；`hectare` ×10000。
- `bagWeightKg`（選填）：每包重量（公斤），空字串表示不算包數。非空時文法 N=2，raw 最多 7 個 UTF-16 code units，範圍 0.01–1000.00。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證 labelNPercent（EMPTY→FORMAT→RANGE）、labelP2O5Percent（EMPTY→FORMAT→RANGE）、labelK2OPercent（EMPTY→FORMAT→RANGE）、targetNutrient（EMPTY→FORMAT）、targetRate（EMPTY→FORMAT）、targetRateUnit（EMPTY→FORMAT）、targetRate 正規值（RANGE，field 為 targetRate）、areaValue（EMPTY→FORMAT）、areaUnit（EMPTY→FORMAT）、areaValue 正規值（RANGE，field 為 areaValue）、bagWeightKg（非空時 FORMAT→RANGE）。最後跨欄檢查，順序固定：先三個標示百分率之和大於 100 時 SUM_OVER_100（field=null；三者皆為同一產品的重量百分率，總和不得超過 100），再目標養分的標示百分率為 0 時 TARGET_NUTRIENT_ZERO（field 為該養分的標示欄位名：目標 N 時 labelNPercent、P2O5 時 labelP2O5Percent、K2O 時 labelK2OPercent）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SUM_OVER_100 | 三個標示百分率總和不可超過 100。 | The three label percentages must not add up to more than 100. |
| TARGET_NUTRIENT_ZERO | 目標養分的標示百分率為 0，無法以此產品達成目標量。 | The target nutrient is 0% on the label, so this product cannot supply the target rate. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（所有中間值為精確有理數；捨入只在輸出格式化時以 half-up 套用，判定與後續計算一律用未捨入值）：

1. 標示百分率：n、p、k 分別為 labelNPercent、labelP2O5Percent、labelK2OPercent 的精確值（百分之一百分點整數 ÷100）。
2. 目標量正規值 T（公克／平方公尺，標示基準）＝ targetRate × 單位係數（1、1 或 1/10）。
3. 目標養分百分率 t 為 n、p、k 中對應 targetNutrient 者（跨欄檢查已保證 t>0）。產品用量 R（公克／平方公尺）＝ T × 100 ÷ t。
4. 面積正規值 A（平方公尺）＝ areaValue × 單位係數（1、400/121 或 10000）。
5. 產品總量 G（公克）＝ R × A；總公斤＝ G ÷ 1000。
6. 每種養分 i（依序 N、P2O5、K2O）：施用量（公克／平方公尺）＝ R × 百分率_i ÷ 100；總量（公克）＝ 施用量 × A。目標養分的施用量恰等於 T（未捨入值）。
7. 元素態換算（只用於呈現，不回饋劑量）：元素磷總量＝ P2O5 總量 × Pf，元素鉀總量＝ K2O 總量 × Kf，氮元素態總量＝氮總量。Pf 與 Kf 為原子量精確分數：以 IUPAC/CIAAW 2021 標準原子量 P＝30.973761998、K＝39.0983、O＝15.999（慣用值）計，P2O5 莫耳質量＝2×30.973761998＋5×15.999＝141.942523996，其中磷質量＝61.947523996，故 Pf＝61.947523996/141.942523996＝15486880999/35485630999（約 0.436427）；K2O 莫耳質量＝2×39.0983＋15.999＝94.1956，其中鉀質量＝78.1966，故 Kf＝78.1966/94.1956＝390983/470978（約 0.830151）。顯示係數 0.436427 與 0.830151 為精確分數 half-up 至小數六位；計算用精確分數。元素態百分率：elementalPPercent＝ p × Pf，elementalKPercent＝ k × Kf。
8. 包數（bagWeightKg 非空時）：bagsNeeded＝ ceil(G ÷ (bagWeightKg×1000))，以精確有理數向上取整；bagLeftoverKg＝ (bagsNeeded×bagWeightKg×1000 − G) ÷ 1000；bagExcessPercent＝ (bagsNeeded×bagWeightKg×1000 − G) ÷ G × 100。bagWeightKg 為空字串時 bags 為 null。
9. 警告 warnings 為陣列，順序固定：先依 N、P2O5、K2O 順序，對每個非目標養分百分率為 0 者加入 `{code:"NON_TARGET_ZERO", nutrient:<該養分>}`；再若 bags 非 null 且未捨入 bagExcessPercent 大於 10，加入 `{code:"BAG_EXCESS_OVER_10_PERCENT", nutrient:null}`。警告訊息雙語逐字固定：NON_TARGET_ZERO 為「此養分標示為 0%，本產品不提供此養分。 / This nutrient is 0% on the label; this product supplies none of it.」；BAG_EXCESS_OVER_10_PERCENT 為「以整包購買會多出超過 10% 的量。 / Buying whole bags leaves more than 10% extra.」。本工具不產生任何作物別過量警告（見 scope）。

結果欄位順序固定：label（物件，欄位順序 nPercent、p2o5Percent、k2oPercent、elementalPPercent、elementalKPercent）、targetNutrient、targetRateGramsPerM2、productRateGramsPerM2、areaSquareMeters、totalProductGrams、totalProductKg、nutrients（陣列，依序 N、P2O5、K2O；每列欄位順序 nutrient、labelPercent、appliedRateGramsPerM2、totalGrams、elementalTotalGrams）、bags（null 或物件，欄位順序 bagWeightKg、bagsNeeded、bagLeftoverKg、bagExcessPercent）、warnings、disclaimerZh、disclaimerEn。數值皆為字串，bagsNeeded 為整數，nutrient 與 targetNutrient 為字串列舉值，bags 與 nutrient 可為 null（bags 整體、warnings 的 nutrient）。

輸出捨入（half-up，僅格式化時）：標示百分率（nPercent、p2o5Percent、k2oPercent、labelPercent）小數 2 位；elementalPPercent、elementalKPercent 小數 4 位；targetRateGramsPerM2、productRateGramsPerM2、appliedRateGramsPerM2、areaSquareMeters 小數 4 位；totalProductGrams、totalGrams、elementalTotalGrams 小數 2 位；totalProductKg、bagLeftoverKg 小數 4 位（由未捨入公克值換算）；bagWeightKg 小數 2 位；bagExcessPercent 小數 2 位。所有數值字串不使用千分位，整數部無前導零（零本身寫為 0 加小數位，如 "0.00"）。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依肥料標示的氮（N）、磷酐（P2O5）、氧化鉀（K2O）重量百分率與你輸入的目標養分量計算用量，不依作物、土壤或生育期給施肥建議。實際施肥請依產品標示說明與作物／土壤檢測建議，並注意法規與水源保護要求。」
- disclaimerEn："This tool calculates amounts from the label percentages of nitrogen (N), phosphate (P2O5), and potash (K2O) by weight and the target nutrient rate you enter; it does not give crop, soil, or growth-stage fertilizer recommendations. Follow the product label directions and crop or soil-test recommendations, and observe applicable regulations and water-protection requirements."

固定下載 `fertilizer-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/fertilizer-calculator/`。`public/js/core/fertilizer.mjs` 放純驗證、劑量與元素態換算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與精確有理數：百分率以百分之一百分點整數、目標量與面積以千分之一整數、包重以百分之一公斤整數解析；單位係數與元素態係數為 BigInt 分數（400/121、15486880999/35485630999、390983/470978），half-up 捨入以整數除法餘數判定，不用浮點。包數向上取整以整數除法餘數判定（餘數為 0 時不加一）。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算施肥量」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、跨欄檢查順序、單位換算後範圍和三種 controller case 的證據。 |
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
| `balanced-15-15-15` | 15-15-15 以氮為目標，產品用量與三養分明細、元素態換算 |
| `urea-n-only` | 46-0-0 單養分產品，非目標零警告兩則 |
| `dap-p-target-kgha` | 磷酐為目標，公斤／公頃換算與公頃面積 |
| `potash-k-ping` | 氧化鉀為目標，坪以 400/121 精確換算 |
| `kg-per-1000m2` | 公斤／1000 平方公尺與公克／平方公尺數值相等 |
| `bag-rounding-excess` | 整包向上取整與多出超過 10% 警告 |
| `bag-exact` | 整包恰好用完，無警告 |
| `decimal-percent` | 小數百分率（7.5、3.25、12.75）精確運算 |
| `small-area-rounding` | 小面積與公斤 half-up 捨入邊界（0.00625→0.0063） |
| `boundary-max` | 目標量 1000 公克／平方公尺與 1000 公頃面積上限端點 |
| `ping-fractional` | 小數坪數（2.5 坪）精確分數運算 |
| `target-zero` | 目標養分標示 0% TARGET_NUTRIENT_ZERO |
| `sum-over-100` | 三百分率總和超過 100 SUM_OVER_100 |
| `percent-range` | 百分率 100.01 RANGE |
| `percent-format` | 百分率含逗號 FORMAT |
| `rate-zero` | 目標量 0 RANGE |
| `rate-over-canonical` | 10001 公斤／公頃換算後超過上限 RANGE |
| `area-zero` | 面積 0 RANGE |
| `enum-format` | 目標養分 "P" 不在列舉 FORMAT |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `input-limit` | 面積 raw 13 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（百分率 100.00、包重 1000.00 公斤）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證三百分率總和恰 100 時通過、總和 100.01 時 SUM_OVER_100、跨欄檢查中 SUM_OVER_100 先於 TARGET_NUTRIENT_ZERO、目標量 10000 公斤／公頃（正規值恰 1000）通過、面積 10000000 平方公尺通過、包數恰整除時不加一、bagExcessPercent 未捨入值恰 10 時不警告而 10.004（顯示 10.00）時警告、元素態換算不改變產品用量。

候選 gate（均 NOT_RUN）

- 於 `tools/fertilizer-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「施肥量計算」，title「施肥量計算｜Gloss Tools」，description「輸入肥料標示 N–P2O5–K2O 百分率、目標養分量與面積，計算產品用量、三種養分實際施用量與包數。」。英文 lang=en，H1 “Fertilizer Calculator”，title “Fertilizer Calculator | Gloss Tools”，description “Enter the label N–P2O5–K2O percentages, a target nutrient rate, and area to get the product amount, actual nutrient amounts, and bag count.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。標示的第二、第三個數字是元素磷與元素鉀嗎？不是，第二個數字是磷酐（P2O5）、第三個是氧化鉀（K2O）的重量百分率；本工具另列元素態換算（P＝P2O5×0.436427，K＝K2O×0.830151，顯示係數至小數六位，計算用原子量精確分數）。 / Are the second and third label numbers elemental phosphorus and potassium? No. They are phosphate (P2O5) and potash (K2O) percentages by weight; elemental values are shown separately (P = P2O5 × 0.436427, K = K2O × 0.830151, display factors to six decimals, computed with exact atomic-weight fractions).
- FAQ。為什麼選了氮為目標，磷和鉀也有數字？產品用量由目標養分決定，另外兩種養分會隨同一用量一起施入，明細列出它們的實際量，請與你的作物／土壤建議對照。 / Why do phosphorus and potassium show amounts when nitrogen is the target? The product amount is set by the target nutrient, and the other two nutrients are applied with it; the details list their actual amounts for comparison with your crop or soil recommendation.
- FAQ。本工具依肥料標示的氮（N）、磷酐（P2O5）、氧化鉀（K2O）重量百分率與你輸入的目標養分量計算用量，不依作物、土壤或生育期給施肥建議。實際施肥請依產品標示說明與作物／土壤檢測建議，並注意法規與水源保護要求。 / This tool calculates amounts from the label percentages of nitrogen (N), phosphate (P2O5), and potash (K2O) by weight and the target nutrient rate you enter; it does not give crop, soil, or growth-stage fertilizer recommendations. Follow the product label directions and crop or soil-test recommendations, and observe applicable regulations and water-protection requirements.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://fertilizer-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/fertilizer-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
