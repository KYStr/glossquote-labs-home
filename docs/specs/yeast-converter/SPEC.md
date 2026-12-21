# 酵母換算 / Yeast Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-yeast-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

家庭烘焙者跟著食譜做麵包時，食譜指定的酵母形態與手邊有的不同：歐洲食譜常用新鮮酵母（壓縮酵母塊），美式食譜常用一包 7 克的乾酵母，台灣烘焙材料行常見速發酵母（即發酵母）。三種酵母含水量與活菌濃度不同，不能一克換一克。使用者需要把食譜的酵母量換算成手邊酵母的克數（以及約幾茶匙、幾包），並知道換算後要不要增減加水量、發酵節奏會不會變。

- 桌面。在電腦上輸入食譜的 42 克新鮮酵母，核對換成速發酵母的克數與茶匙數後再備料。
- 行動。在廚房用手機輸入「1 包活性乾酵母」，立刻看到速發酵母要秤幾克。

成功結果為可手算複核的目標酵母克數（小數 1 位）、盎司、茶匙精確值與實用值（最接近 ¼ 茶匙）、包數、三種酵母等量表（克）、加水量調整（克），以及烘焙百分比模式下三種酵母各自的百分比。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

重量換算：以新鮮酵母為共同基準，活性乾酵母係數 0.40、速發酵母係數 0.33（King Arthur Baking 專業參考，見 inputsOutputs 來源表）。任意兩種酵母之間以「輸入克數×目標係數÷來源係數」換算，全程精確有理數，往返換算不累積誤差。乾酵母另提供茶匙與包數換算（1 包＝7 克＝2¼ 茶匙）；新鮮酵母不以匙或包計量。烘焙百分比模式以麵粉重量為基準，先算出來源酵母克數再換算。非目標為酸種／魯邦種換算（酸種同時帶入麵粉與水，不適用本係數）、化學膨脹劑、營養酵母、釀酒酵母、發酵時間與溫度的預測或調整建議（僅提供固定提示文字）、品牌菌株（如耐高糖酵母）的專屬係數、酵母活性檢測。

與近似工具的實質差異：

- cooking-measurement-converter 處理一般食材的體積與密度換算（杯／匙／克）；本工具的核心是三種酵母形態之間依發酵力等量的係數換算，茶匙只是乾酵母的輔助顯示，且密度由酵母包裝定義釘定，不查一般食材密度表。
- bakers-percentage-calculator 以麵粉為 100% 計算各材料百分比與配方縮放；本工具的烘焙百分比模式只用來把「麵粉克數×酵母百分比」換算成酵母克數並跨形態換算，不做整份配方縮放或材料表。
- unit-converter 只做單位換算；本工具的盎司與茶匙換算只是輸入與顯示的一部分，核心是酵母係數、等量表與加水量調整。

判定規則由本文定義，無線上資料或外部服務依賴。各製造商公布的比例略有不同，本工具固定採用一套來源並逐字揭露分歧（見 inputsOutputs），不宣稱係數為物理常數。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「換算方式：直接換算或烘焙百分比 / Mode: direct conversion or baker's percent」
- 欄位或說明「食譜酵母：數量、單位與種類 / Recipe yeast: amount, unit and type」
- 欄位或說明「改用酵母種類 / Yeast to use instead」
- 欄位或說明「麵粉重量與酵母百分比（百分比模式） / Flour weight and yeast percent (percent mode)」
- 「換算酵母 / Convert yeast」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「換算結果 / Conversion result」先摘要（目標酵母克數、實用茶匙數、加水量調整）再列明細（盎司、茶匙精確值、包數、三種酵母等量表、百分比、操作提示）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。結果區顯示操作提示與發酵提示（固定文字，見 inputsOutputs）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"convert","amount":"42","amountUnit":"g","fromType":"fresh","toType":"instant","flourGrams":"","yeastPercent":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，不適用欄位必須是空字串 `""`。

欄位順序固定：`mode`、`amount`、`amountUnit`、`fromType`、`toType`、`flourGrams`、`yeastPercent`。

- `mode`（必填）：`"convert"`（直接換算）或 `"percent"`（烘焙百分比），raw 最多 8 個 UTF-16 code units。
- `amount`：`convert` 時必填，`percent` 時必須為 `""`。數值文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`，raw 最多 12 個 UTF-16 code units。換算為克後範圍 0.1–10,000 克（含端點）。
- `amountUnit`：`convert` 時必填，`percent` 時必須為 `""`。值只能是 `"g"`、`"oz"`、`"tsp"`、`"tbsp"`、`"packet"`，raw 最多 6 個 UTF-16 code units。`tsp`、`tbsp`、`packet` 僅適用於乾酵母（`fromType` 為 `"activeDry"` 或 `"instant"`）。
- `fromType`、`toType`（必填）：酵母種類，值只能是 `"fresh"`（新鮮酵母）、`"activeDry"`（活性乾酵母）、`"instant"`（速發酵母），raw 最多 9 個 UTF-16 code units。兩者可相同（同種類換算用於單位互換）。
- `flourGrams`：`percent` 時必填，`convert` 時必須為 `""`。數值文法同上，raw 最多 12 個 UTF-16 code units，範圍 10–100,000 克（含端點）。
- `yeastPercent`：`percent` 時必填，`convert` 時必須為 `""`。來源酵母的烘焙百分比（酵母克數÷麵粉克數×100），數值文法同上，raw 最多 6 個 UTF-16 code units，範圍 0.01–10（含端點）；且麵粉×百分比算出的來源酵母克數須在 0.1–10,000 克內。

換算係數（相對新鮮酵母重量，精確分數）：新鮮酵母 fresh＝1，活性乾酵母 activeDry＝2/5（0.40），速發酵母 instant＝33/100（0.33）。來源：King Arthur Baking 專業參考《Yeast》「To convert from fresh yeast to active dry yeast, multiply the fresh quantity by 0.4」「To convert from fresh yeast to instant dry yeast, multiply the fresh quantity by 0.33」，並註明「it is best to follow the conversion ratio provided by the manufacturer」（https://www.kingarthurbaking.com/pro/reference/yeast，2026-12-21 查核）。

來源分歧揭露（本工具不採用，但必須讓使用者知道）：

- King Arthur Baking 家庭指南（Baker's Hotline）採簡化版：新鮮酵母×0.33 換成任一種乾酵母，兩種乾酵母以 1:1 互換（https://www.kingarthurbaking.com/comment/641451）。依此版，7 克活性乾酵母換速發酵母仍為 7.0 克，與本工具的 5.8 克不同。
- Fleischmann's：以活性乾酵母取代速發酵母時用多 25%（×5/4），以速發酵母取代活性乾酵母時用等量；1 包乾酵母等於一小塊 0.6 盎司新鮮酵母，2 盎司大塊等於 3 包（https://www.fleischmannsyeast.com/baking-basics/yeast-101/）。其乾酵母互換規則不對稱，與本工具的可逆係數不同。
- Red Star（Lesaffre 旗下）：2 盎司新鮮酵母塊等於 3 包乾酵母（每包 7 克、2¼ 茶匙），1/3 塊（0.67 盎司、18.9 克）等於 1 包；換算時任一種乾酵母皆可替代（https://redstaryeast.com/yeast-conversion-chart/）。依此新鮮:乾約 2.7:1，與本工具新鮮→速發的 100:33（約 3.03:1）不同。
- Lesaffre：速發酵母用量為壓縮酵母的 1/3 至 1/4（區間而非單一係數）；活性乾酵母以 35–38°C 溫水活化 10–15 分鐘；新鮮壓縮酵母含水約 68%（https://www.lesaffre.com/trends-mag/what-are-the-different-forms-of-yeast/）。

單位換算為精確有理數，計算全程不使用浮點：1 oz＝45359237/1600000 克（28.349523125 克，1 磅＝453.59237 克精確定義的 1/16）；1 packet（包）＝7 克（Red Star 換算表克欄與 Fleischmann's 包裝定義）；乾酵母 1 tsp（茶匙）＝28/9 克（由 1 包＝7 克＝2¼ 茶匙推導：7÷2.25＝28/9，約 3.111 克，兩種乾酵母相同）；1 tbsp（湯匙）＝3 tsp＝28/3 克。新鮮酵母為含水約 68% 的濕塊，不以匙或包計量，`amountUnit` 為 tsp／tbsp／packet 且 `fromType` 為 fresh 時回 VOLUME_NOT_APPLICABLE。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE）。
3. `mode`：空字串 EMPTY、非允許值 FORMAT。
4. 欄位存在性（依欄位順序 amount、amountUnit、flourGrams、yeastPercent）：模式必填欄為空→EMPTY；模式不適用欄非空→MODE_CONFLICT。
5. 酵母種類（依欄位順序 fromType、toType）：空字串→EMPTY、非允許值→FORMAT。
6. 數量欄位：`convert` 時依序檢查 amount（文法→FORMAT）、amountUnit（非允許值→FORMAT）、體積適用性（fromType 為 fresh 且單位為 tsp／tbsp／packet→VOLUME_NOT_APPLICABLE，field=`"amountUnit"`）、換算克數範圍→RANGE（field=`"amount"`）；`percent` 時依序檢查 flourGrams（文法→FORMAT、範圍→RANGE）、yeastPercent（文法→FORMAT、範圍→RANGE）、來源酵母克數（麵粉×百分比÷100）超出 0.1–10,000 克→RANGE（field=`"yeastPercent"`）。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| MODE_CONFLICT | 目前模式不使用此欄，請清空。 | This field is not used in the current mode. Clear it. |
| VOLUME_NOT_APPLICABLE | 新鮮酵母不以茶匙、湯匙或包計量，請改用克或盎司。 | Fresh yeast is not measured in teaspoons, tablespoons, or packets. Use grams or ounces. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（所有中間值為精確有理數；捨入只在輸出時套用，half-up：正數小數部分恰為一半時進位，負數以絕對值同法捨入後加負號；捨入後為零時輸出 `"0.0"` 或 `"0.00"`，不輸出負零）：

1. 來源酵母克數 fromGrams：`convert` 時為 amount 依 amountUnit 換算的克數；`percent` 時為 flourGrams×yeastPercent/100。
2. 三種酵母等量：freshGrams＝fromGrams÷factor(fromType)×1，activeDryGrams＝fromGrams÷factor(fromType)×(2/5)，instantGrams＝fromGrams÷factor(fromType)×(33/100)。目標克數 targetGrams 為 toType 對應的等量（即 fromGrams×factor(toType)÷factor(fromType)）。
3. 目標盎司 targetOz＝targetGrams÷(45359237/1600000)。目標茶匙（toType 為乾酵母時）targetTsp＝targetGrams×9/28；實用茶匙 targetTspPractical＝targetTsp 捨入至最接近的 ¼ 茶匙（恰為 ⅛ 茶匙中點時進位，即 floor(targetTsp×4＋1/2)÷4，以精確有理數判定）。目標包數 targetPackets＝targetGrams÷7。toType 為 fresh 時 targetTsp、targetTspPractical、targetPackets 皆為 null。
4. 加水量調整 waterAdjustmentGrams＝fromGrams−targetGrams（正值表示在食譜液體外另加此克數的水，負值表示從食譜液體中減少此克數；同種類換算為 0）。依據 King Arthur 專業參考：為維持麵糰總重，多數製造商建議以額外水量補足乾酵母與新鮮酵母的重量差。此為重量差補償，不是依含水率建模（新鮮酵母含水約 68%，見來源分歧揭露）。
5. 百分比（僅 `percent` 模式）：freshPercent＝freshGrams÷flourGrams×100，activeDryPercent、instantPercent 同理；fromPercent 為 fromType 對應的百分比。`convert` 模式時 flourGrams、fromPercent、freshPercent、activeDryPercent、instantPercent 皆為 null。
6. 操作提示 handlingCode 依 toType：instant→`"MIX_WITH_FLOUR"`，activeDry→`"REHYDRATE_WARM_WATER"`，fresh→`"CRUMBLE_INTO_FLOUR_OR_LIQUID"`。發酵提示 riseTimeNoteCode：fromType 與 toType 相同→`"SAME_TYPE_NO_CHANGE"`；fromType 為 instant 且 toType 為 activeDry→`"ALLOW_EXTRA_RISE_TIME"`；fromType 為 activeDry 且 toType 為 instant→`"MAY_RISE_FASTER"`；其餘（涉及 fresh 且種類不同）→`"WATCH_DOUGH_NOT_CLOCK"`。兩者皆為資訊提示，不改變任何計算值。

輸出格式（數值皆為字串，null 除外；half-up 至指定小數位數，固定補零）：

- fromGrams、targetGrams、freshGrams、activeDryGrams、instantGrams、waterAdjustmentGrams、flourGrams：克，小數 1 位。
- targetOz：盎司，小數 2 位。
- targetTsp：茶匙，小數 2 位；targetTspPractical：茶匙，小數 2 位且必為 0.25 的倍數。
- targetPackets：包，小數 2 位。
- fromPercent、freshPercent、activeDryPercent、instantPercent：百分比，小數 2 位。
- 結果欄位順序固定：mode、fromType、toType、fromGrams、targetGrams、targetOz、targetTsp、targetTspPractical、targetPackets、freshGrams、activeDryGrams、instantGrams、waterAdjustmentGrams、flourGrams、fromPercent、freshPercent、activeDryPercent、instantPercent、handlingCode、riseTimeNoteCode、disclaimerZh、disclaimerEn。

提示文字逐字固定（畫面與報告一致，結果只帶代碼）：

- MIX_WITH_FLOUR zh-Hant：「速發酵母可直接與麵粉及其他乾性材料混合，不需先溶於水。」
- MIX_WITH_FLOUR en："Instant yeast can be mixed directly with the flour and other dry ingredients; it does not need to be dissolved in water first."
- REHYDRATE_WARM_WATER zh-Hant：「活性乾酵母先在 35–38°C 溫水中靜置 10–15 分鐘活化，再加入麵糰。」
- REHYDRATE_WARM_WATER en："Rehydrate active dry yeast in warm water at 35–38°C and let it stand 10–15 minutes before adding it to the dough."
- CRUMBLE_INTO_FLOUR_OR_LIQUID zh-Hant：「新鮮酵母捏碎後直接加入麵粉，或先溶於食譜的溫液體中均勻分散。」
- CRUMBLE_INTO_FLOUR_OR_LIQUID en："Crumble fresh yeast directly into the flour, or dissolve it in the recipe's lukewarm liquid for even dispersion."
- ALLOW_EXTRA_RISE_TIME zh-Hant：「改用活性乾酵母時發酵通常較慢，請預留較長發酵時間並以麵糰膨脹狀態判斷。」
- ALLOW_EXTRA_RISE_TIME en："Active dry yeast usually ferments more slowly; allow extra rising time and judge by the dough's rise."
- MAY_RISE_FASTER zh-Hant：「改用速發酵母時發酵可能較快，請提早檢查麵糰狀態。」
- MAY_RISE_FASTER en："Instant yeast may ferment faster; check the dough earlier."
- WATCH_DOUGH_NOT_CLOCK zh-Hant：「酵母形態改變後發酵速度可能不同，請以麵糰實際膨脹狀態為準。」
- WATCH_DOUGH_NOT_CLOCK en："Changing yeast form can change fermentation speed; judge by the dough's actual rise."
- SAME_TYPE_NO_CHANGE zh-Hant：「酵母種類未改變，發酵行為預期相同。」
- SAME_TYPE_NO_CHANGE en："The yeast type is unchanged, so fermentation behaviour is expected to be the same."

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以 King Arthur Baking 專業參考的換算係數估算（新鮮酵母×0.40＝活性乾酵母、×0.33＝速發酵母）；各製造商公布的比例略有不同，包裝或製造商指示優先。換算僅為起始量，發酵速度會隨酵母新鮮度、麵糰溫度與糖分而變，請以麵糰實際膨脹狀態為準，不要只看時鐘。」
- disclaimerEn："This tool estimates with the King Arthur Baking professional reference factors (fresh yeast × 0.40 = active dry yeast, × 0.33 = instant yeast); manufacturers publish slightly different ratios, and package or manufacturer instructions take precedence. The result is a starting amount only; fermentation speed varies with yeast freshness, dough temperature, and sugar, so judge by the dough's actual rise, not the clock alone."

固定下載 `yeast-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/yeast-converter/`。`public/js/core/yeast.mjs` 放純驗證、單位換算、酵母換算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程精確有理數：數值字串以整數千分位解析（文法至多 3 位小數），係數與單位因子為分數（活性乾 2/5、速發 33/100、茶匙 28/9 克、盎司 45359237/1600000 克），以 BigInt 分子分母運算；¼ 茶匙捨入以 floor(值×4＋1/2) 的整數運算判定，half-up 捨入以餘數與分母兩倍比較判定，不用浮點。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算酵母」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、模式衝突、新鮮酵母體積單位拒絕、捨入平手與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。22 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `fresh-to-instant-42` | 42 克新鮮酵母換速發酵母 13.9 克 |
| `fresh-to-active-42` | 42 克新鮮酵母換活性乾酵母 16.8 克 |
| `packet-active-to-instant` | 1 包活性乾酵母換速發酵母 5.8 克 |
| `instant-7-to-active` | 7 克速發酵母換活性乾酵母 8.5 克、預留較長發酵 |
| `instant-to-fresh-10` | 10 克速發酵母換新鮮酵母 30.3 克、茶匙欄 null |
| `active-to-fresh-7` | 7 克活性乾酵母換新鮮酵母 17.5 克 |
| `tbsp-input-instant` | 1 湯匙速發酵母輸入換活性乾酵母 |
| `oz-input-fresh` | 0.6 盎司新鮮酵母輸入換活性乾酵母 |
| `same-type-tsp` | 同種類茶匙換算、加水調整 0.0 |
| `quarter-tsp-tie` | 1.125 茶匙的 ¼ 茶匙捨入平手進位 |
| `gram-tie-rounding` | 8.25 克的 0.1 克捨入平手進位 |
| `percent-basic` | 500 克麵粉、1.4% 速發酵母換活性乾酵母 |
| `percent-fresh-1000` | 1000 克麵粉、2% 新鮮酵母換速發酵母 |
| `large-fresh-500` | 500 克新鮮酵母塊換速發酵母 165.0 克 |
| `max-input-10000` | 輸入上限 10,000 克速發酵母換活性乾酵母 |
| `volume-fresh-error` | 新鮮酵母以茶匙輸入 VOLUME_NOT_APPLICABLE |
| `amount-format` | 數量含逗號 FORMAT |
| `amount-zero-range` | 數量 0 克 RANGE |
| `mode-conflict` | 直接換算模式填了麵粉重量 MODE_CONFLICT |
| `percent-range` | 百分比 10.001 超界 RANGE |
| `first-error-order` | 酵母種類錯誤先於數量文法錯誤回報 |
| `percent-product-range` | 百分比算出的酵母克數低於 0.1 克 RANGE |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（數量恰 10,000 克、麵粉恰 100,000 克、百分比恰 10）、剛好超限（10,000.001 克、百分比 10.001）、下限（0.1 克恰通過、0.099 克 RANGE）、錯型別、額外欄、單獨 surrogate、惡意字串、raw 超限（amount 13 字元 INPUT_LIMIT）、percent 模式缺麵粉（EMPTY/flourGrams）、快速改值及晚到訊息。驗證：往返換算精確（活性乾→速發→活性乾回到原克數）；1 包＝7 克＝2.25 茶匙三者等值；實用茶匙恰在 ⅛ 中點時進位、略低於中點時捨去；加水調整同種類為 0.0 且不輸出負零；百分比模式三種百分比以精確克數計算而非顯示克數。

候選 gate（均 NOT_RUN）

- 於 `tools/yeast-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「酵母換算」，title「酵母換算｜Gloss Tools」，description「在新鮮酵母、活性乾酵母與速發酵母之間以重量換算，並提供茶匙、包數與加水量調整。」。英文 lang=en，H1 “Yeast Converter”，title “Yeast Converter | Gloss Tools”，description “Convert between fresh, active dry, and instant yeast by weight, with teaspoons, packets, and water adjustment.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。活性乾酵母和速發酵母可以一比一互換嗎？部分家庭指南（如 King Arthur 家庭版）採 1:1；本工具採 King Arthur 專業參考係數，活性乾酵母×0.33÷0.40 換速發酵母（約少 17.5%），包裝指示優先。 / Can active dry and instant yeast be swapped one for one? Some home guides (such as King Arthur's home guidance) use 1:1; this tool uses the King Arthur professional factors, converting active dry to instant at × 0.33 ÷ 0.40 (about 17.5% less), and package instructions take precedence.
- FAQ。一包乾酵母是多少？1 包＝7 克＝2¼ 茶匙；新鮮酵母依本工具係數約等於 21.2 克速發酵母的等量（Red Star 的包裝基準為 1/3 塊 2 盎司新鮮酵母、約 18.9 克，兩者不同）。 / How much is one packet of dry yeast? One packet is 7 g, or 2¼ teaspoons; by this tool's factors it equals about 21.2 g of fresh yeast as instant (Red Star's package benchmark is one third of a 2 oz fresh cake, about 18.9 g, which differs).
- FAQ。為什麼要調整加水量？新鮮酵母含水約 68%，換成乾酵母後麵糰少了酵母本身的重量；本工具以兩者克數差作為加水調整量，正值多加、負值少加。 / Why adjust the water? Fresh yeast is about 68% water, so swapping to dry yeast removes that weight from the dough; this tool adjusts by the gram difference, adding water when positive and reducing it when negative.
- FAQ。本工具以 King Arthur Baking 專業參考的換算係數估算（新鮮酵母×0.40＝活性乾酵母、×0.33＝速發酵母）；各製造商公布的比例略有不同，包裝或製造商指示優先。換算僅為起始量，發酵速度會隨酵母新鮮度、麵糰溫度與糖分而變，請以麵糰實際膨脹狀態為準，不要只看時鐘。 / This tool estimates with the King Arthur Baking professional reference factors (fresh yeast × 0.40 = active dry yeast, × 0.33 = instant yeast); manufacturers publish slightly different ratios, and package or manufacturer instructions take precedence. The result is a starting amount only; fermentation speed varies with yeast freshness, dough temperature, and sugar, so judge by the dough's actual rise, not the clock alone.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://yeast-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/yeast-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
