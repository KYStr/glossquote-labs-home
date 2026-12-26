# 肉類熟度溫度表 / Meat Temperature Guide

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-meat-temperature-guide-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

家庭烹飪者手邊有肉品與食品溫度計，想知道這塊肉要煮到幾度才安全、要不要靜置，以及溫度計讀數是否已達安全最低溫度。

- 桌面。備餐時在電腦上選食品類別與形態，查得安全最低溫度與靜置時間，寫進備餐筆記。
- 行動。煎牛排時在手機上填入溫度計讀數（°C 或 °F）與已靜置分鐘數，立刻看到是否符合安全最低溫度，以及目前屬於哪一級熟度。

成功結果為可手算複核的最低溫度（°F 與 °C）、靜置要求、量測判定（未達／已達溫度但靜置未確認／靜置不足／符合）與牛肉整塊肉的熟度分級。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定模型：安全最低溫度與靜置時間逐字固定自 USDA Food Safety and Inspection Service（FSIS）《Safe Minimum Internal Temperature Chart》（2025-04-14 更新，https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart ，2026-12-21 查核原文）。該表的前提逐字固定：「Cook all food to these minimum internal temperatures, as measured with a food thermometer, before removing food from the heat source.」即溫度須在離火前以食品溫度計量測；靜置時間是最低溫度的一部分，不是可選建議。輸入以「食品類別＋形態」對應到該表的列（對應表固定於 inputsOutputs），類別與形態的組合不存在於該表時整份失敗，不自行推估。

熟度分級（三分熟至全熟）是烹飪口味參考，不是食品安全標準。分級的溫度參考點固定自 Certified Angus Beef 公布的最終溫度（靜置後中心溫度）：Rare 125°F、Medium-rare 135°F、Medium 145°F、Medium-well 150°F、Well done 160°F（https://certifiedangusbeef.com 之 Degree of Doneness 圖表，經多個轉載來源交叉核對，見 AUTHOR-CHECK）。本工具把這些參考點固定為分級區間的下界（區間定義見 inputsOutputs），且僅對牛肉整塊肉給出熟度。Rare 與 Medium-rare 的參考溫度低於 USDA 安全最低溫度 145°F，結果必須同時給出「低於安全最低溫度」的警告標示，熟度名稱不得呈現為安全保證。其他熟度量表（例如 Beef Checkoff 的食品安全量表把 145°F 稱為 medium-rare、160°F 稱為 medium、170°F 稱為 well done）與本工具採用的烹飪量表不同，FAQ 逐字揭露此差異。

非目標為保存期限與冷藏／冷凍保存指引、烹飪時間或火力估算、解凍指引、溫度計選購與校正、餐廳與食品業法規判定（FDA Food Code 的溫度與停留時間規則與 FSIS 家庭烹飪表不同，不納入）、海鮮以外的特殊飲食建議（例如生食風險評估），以及任何「這樣吃一定安全」的保證。本工具只回答「依 FSIS 表，最低溫度與靜置是多少、量測值是否達到」。

與近似工具的實質差異：

- food-storage-guide 回答食品可保存多久與保存溫度；本工具回答烹飪時中心溫度要達到多少與靜置多久，兩者不重疊。
- oven-temperature-converter 只做烤箱溫度單位換算；本工具的 °F／°C 換算是最低溫度與量測判定的附屬呈現，核心是 FSIS 表查核與判定，不是通用溫度換算器。

判定規則由本文定義，溫度表、熟度參考點與換算公式固定於 inputsOutputs，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「食品類別、形態 / Food category and form」
- 欄位或說明「量測溫度、單位、已靜置分鐘（選填） / Measured temperature, unit and rested minutes (optional)」
- 「查詢最低溫度 / Look up minimum temperature」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「最低溫度、靜置與判定 / Minimum temperature, rest time and verdict」先摘要（最低溫度 °F／°C、靜置要求、判定結論）再列細節（對應的 FSIS 表列、量測溫度換算、溫度差距、熟度分級與警告），明細在有 label 的區域呈現。成功才顯示「下載報告 / Download report」。文字可手動選取。
- 類別選魚貝、蛋、剩菜或砂鍋菜時，形態欄位停用並顯示「此類別不分形態 / No form distinction for this category」；類別選火腿時，形態選項為生鮮或煙燻未煮、全熟（USDA 檢驗工廠包裝）、全熟（其他）。量測溫度留空時，單位與靜置欄位停用並顯示「填入量測溫度後啟用 / Enabled after entering a measured temperature」。
- 判定結論以文字加符號呈現，不只用顏色區分；熟度低於安全最低溫度時，警告文字與熟度名稱同時出現，不得只顯示熟度名稱。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。判定與警告以文字加符號呈現。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"foodCategory":"beef","form":"whole-cut","measuredTemp":"","measuredUnit":"","restMinutes":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`foodCategory`、`form`、`measuredTemp`、`measuredUnit`、`restMinutes`。

- `foodCategory`（必填）：只能是 `"beef"`、`"pork"`、`"veal"`、`"lamb"`、`"ham"`、`"poultry"`、`"fish-shellfish"`、`"eggs"`、`"leftovers"`、`"casseroles"`，raw 最多 14 個 UTF-16 code units。
- `form`（依類別）：全域允許值為 `"whole-cut"`、`"ground"`、`"fresh-smoked-uncooked"`、`"fully-cooked-usda-plant"`、`"fully-cooked-other"`、`"whole-or-pieces"`，raw 最多 23 個 UTF-16 code units。各類別允許的形態固定如下：beef／pork／veal／lamb 允許 whole-cut、ground；ham 允許 fresh-smoked-uncooked、fully-cooked-usda-plant、fully-cooked-other；poultry 允許 whole-or-pieces、ground；fish-shellfish／eggs／leftovers／casseroles 不分形態，form 必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE。
- `measuredTemp`（選填）：食品溫度計量測的中心溫度，文法 `^(0|[1-9]\d*)(\.\d)?$`（至多一位小數），raw 最多 5 個 UTF-16 code units。空字串表示只查詢最低溫度、不做判定。
- `measuredUnit`（依 measuredTemp）：只能是 `"F"` 或 `"C"`，raw 最多 1 個 UTF-16 code units。measuredTemp 非空時必填；measuredTemp 為空時必須是空字串，非空整份失敗，錯誤碼 NOT_APPLICABLE。
- `restMinutes`（選填）：離火後已靜置的分鐘數（整數），文法 `^(0|[1-9]\d*)$`，raw 最多 3 個 UTF-16 code units，範圍 0–120。measuredTemp 為空時必須是空字串，非空整份失敗，錯誤碼 NOT_APPLICABLE；measuredTemp 非空時可留空，表示靜置時間未確認。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證：foodCategory（EMPTY→FORMAT）；form（不分形態的類別非空→NOT_APPLICABLE；其餘 EMPTY→FORMAT（不在全域允許值）→INVALID_COMBINATION（在全域允許值但該類別不允許））；measuredTemp（非空時 FORMAT）；measuredUnit（measuredTemp 為空時非空→NOT_APPLICABLE；measuredTemp 非空時 EMPTY→FORMAT）；measuredTemp 範圍（換算為 °F 精確值後須在 0.0–300.0，否則 RANGE，field=measuredTemp）；restMinutes（measuredTemp 為空時非空→NOT_APPLICABLE；非空時 FORMAT→RANGE）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此欄不適用於目前的選擇。 | This field does not apply to the current selection. |
| INVALID_COMBINATION | 此形態不適用於所選類別。 | This form is not available for the selected category. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

固定對應表（逐字固定，來源：USDA FSIS《Safe Minimum Internal Temperature Chart》，2025-04-14 更新；「最低 °F」與「靜置」為原文值，「最低 °C」依本工具固定換算公式計算，見下）：

| rowId | 類別＋形態 | FSIS 表列（原文） | 最低 °F | 最低 °C | 靜置（分鐘） |
| --- | --- | --- | --- | --- | --- |
| whole-cuts | beef／pork／veal／lamb＋whole-cut | Beef, Pork, Veal and Lamb Steaks, Chops and Roasts | 145 | 62.8 | 3 |
| ground-meats | beef／pork／veal／lamb＋ground | Ground Meats | 160 | 71.1 | 0 |
| ground-poultry | poultry＋ground | Ground Poultry | 165 | 73.9 | 0 |
| ham-fresh-smoked | ham＋fresh-smoked-uncooked | Ham, Fresh or Smoked (Uncooked) | 145 | 62.8 | 3 |
| ham-cooked-usda-plant | ham＋fully-cooked-usda-plant | Fully Cooked Ham (to Reheat) — packaged in USDA-inspected plants | 140 | 60.0 | 0 |
| ham-cooked-other | ham＋fully-cooked-other | Fully Cooked Ham (to Reheat) — all others | 165 | 73.9 | 0 |
| poultry-all | poultry＋whole-or-pieces | All Poultry (Breasts, Whole Bird, Legs, Thighs, Wings, Ground Poultry, Giblets and Stuffing) | 165 | 73.9 | 0 |
| eggs | eggs | Eggs | 160 | 71.1 | 0 |
| fish-shellfish | fish-shellfish | Fish & Shellfish | 145 | 62.8 | 0 |
| leftovers | leftovers | Leftovers | 165 | 73.9 | 0 |
| casseroles | casseroles | Casseroles | 165 | 73.9 | 0 |

FSIS 原文的 °C 標示為 145°F（62.8°C）、160°F（71.1°C）、165°F（73.9°C）、140°F（60°C），與本工具固定換算公式的結果一致；Ground Poultry 列原文只標 °F，本工具輸出計算值 73.9°C 並在此揭露。靜置欄位原文只有 whole-cuts 與 ham-fresh-smoked 兩列寫「allow to rest for at least 3 minutes」，其餘列未列靜置，本工具固定為 0（不要求靜置），不自行添加。

列標籤逐字固定（rowLabelZh／rowLabelEn）：whole-cuts「牛、豬、小牛肉與羊肉排、肉排與烤肉」／"Beef, Pork, Veal and Lamb Steaks, Chops and Roasts"；ground-meats「絞肉」／"Ground Meats"；ground-poultry「絞禽肉」／"Ground Poultry"；ham-fresh-smoked「火腿（生鮮或煙燻未煮）」／"Ham, Fresh or Smoked (Uncooked)"；ham-cooked-usda-plant「全熟火腿復熱（USDA 檢驗工廠包裝）」／"Fully Cooked Ham (to Reheat) — packaged in USDA-inspected plants"；ham-cooked-other「全熟火腿復熱（其他）」／"Fully Cooked Ham (to Reheat) — all others"；poultry-all「所有禽肉（胸肉、整隻、腿、翅、絞禽肉、內臟與填料）」／"All Poultry (Breasts, Whole Bird, Legs, Thighs, Wings, Ground Poultry, Giblets and Stuffing)"；eggs「蛋」／"Eggs"；fish-shellfish「魚與貝類」／"Fish & Shellfish"；leftovers「剩菜」／"Leftovers"；casseroles「砂鍋菜」／"Casseroles"。

換算與計算（溫度以精確有理數運算：°F 輸入解析為十分之一度整數，°C 輸入以 °F=°C×9/5+32 精確換算；顯示捨入一律 half-up 至小數 1 位，負值取絕對值 half-up 後保留負號，負零輸出 "0.0"；判定一律用未捨入的精確值）：

1. 最低溫度 minimumTempF 為上表整數，minimumTempC=(minimumTempF−32)×5/9，half-up 至小數 1 位的字串。restMinutesRequired 為上表靜置分鐘數（整數）。
2. 量測溫度（measuredTemp 非空時）：精確 °F 值 T。measuredTempF=T half-up 至小數 1 位，measuredTempC=(T−32)×5/9 half-up 至小數 1 位。temperatureGapF=T−minimumTempF，half-up 至小數 1 位（可為負；例如 T=145.04 時差距顯示 "0.0" 但判定用精確值 145.04，FAQ 逐字揭露）。
3. 判定 verdict（measuredTemp 非空時；為空時 verdict 與標籤皆為 null）：T<minimumTempF 為 `"below-minimum"`；T≥minimumTempF 且 restMinutesRequired>0 且 restMinutes 為空為 `"meets-temperature-rest-pending"`；T≥minimumTempF 且 restMinutesRequired>0 且 restMinutes<restMinutesRequired 為 `"rest-too-short"`；其餘（T≥minimumTempF 且靜置要求已滿足或無靜置要求）為 `"meets-minimum"`。標籤逐字固定：below-minimum→verdictLabelZh「未達安全最低溫度」、verdictLabelEn "Below the safe minimum temperature"；meets-temperature-rest-pending→「已達溫度，靜置時間未確認」、"Temperature reached; rest time not confirmed"；rest-too-short→「已達溫度，靜置時間不足」、"Temperature reached; rest time too short"；meets-minimum→「符合安全最低溫度（含靜置）」、"Meets the safe minimum temperature (including rest)"。
4. 熟度 doneness（僅 foodCategory=beef、form=whole-cut 且 measuredTemp 非空時；其餘為 null）：以精確 T 分級，區間下界為 Certified Angus Beef 的最終溫度參考點：T<125 為 `"below-rare"`；125≤T<135 為 `"rare"`；135≤T<145 為 `"medium-rare"`；145≤T<150 為 `"medium"`；150≤T<160 為 `"medium-well"`；T≥160 為 `"well-done"`。標籤逐字固定：below-rare→donenessLabelZh「未達三分熟參考」、donenessLabelEn "Below rare (culinary reference)"；rare→「三分熟」、"Rare"；medium-rare→「五分熟」、"Medium-rare"；medium→「七分熟」、"Medium"；medium-well→「八分熟」、"Medium-well"；well-done→「全熟」、"Well done"。donenessBelowUsdaMinimum 為 T<145 的布林值（熟度為 null 時亦為 null）；為 true 時畫面必須在熟度名稱旁顯示「低於 USDA 安全最低溫度 145°F（62.8°C）／ Below the USDA safe minimum of 145°F (62.8°C)」，不得只顯示熟度名稱。
5. 結果欄位順序固定：foodCategory、form（不分形態的類別為 null，其餘回所填字串）、rowId、rowLabelZh、rowLabelEn、minimumTempF（整數）、minimumTempC（小數 1 位字串）、restMinutesRequired（整數）、measuredTempF（小數 1 位字串或 null）、measuredTempC（小數 1 位字串或 null）、temperatureGapF（小數 1 位字串或 null）、verdict（字串或 null）、verdictLabelZh（字串或 null）、verdictLabelEn（字串或 null）、doneness（字串或 null）、donenessLabelZh（字串或 null）、donenessLabelEn（字串或 null）、donenessBelowUsdaMinimum（布林或 null）、disclaimerZh、disclaimerEn。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具的最低溫度與靜置時間依 USDA FSIS 安全最低內部溫度表（2025-04-14 更新）固定，熟度分級為烹飪參考、不是食品安全標準；實際食用安全須以食品溫度計量測最厚處並遵守靜置要求，本工具不取代官方食品安全指引。」
- disclaimerEn："Minimum temperatures and rest times in this tool are pinned from the USDA FSIS Safe Minimum Internal Temperature Chart (updated April 14, 2025). Doneness levels are culinary references, not food-safety standards. Measure the thickest part with a food thermometer and follow the rest requirement; this tool does not replace official food-safety guidance."

固定下載 `meat-temperature-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/meat-temperature-guide/`。`public/js/core/meat-temperature.mjs` 放純驗證、固定溫度表、換算、判定與熟度分級、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算：°F 輸入以十分之一度整數解析；°C 輸入以精確有理數換算為 °F（°C×9/5+32，分母固定為 50 以內的整數運算或等價 BigInt 分數）；half-up 捨入以整數除法餘數判定，不用浮點二進位近似判定進位。判定與熟度分級一律以未捨入的精確值比較；顯示值與判定不一致的情形（例如 62.8°C 精確換算為 145.04°F、顯示 145.0°F）依固定規則呈現，不另作調整。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「查詢最低溫度」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、145°F 恰好邊界、62.8°C／62.7°C 換算邊界、靜置 2／3 分鐘邊界、形態不適用與組合錯誤和三種 controller case 的證據。 |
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
| `beef-whole-lookup` | 牛肉整塊肉查詢，145°F（62.8°C）、靜置 3 分鐘，無判定 |
| `beef-medium-rare-below` | 135°F 五分熟但低於安全最低溫度，差距 −10.0°F |
| `beef-145-rest-pending` | 恰好 145°F、靜置未填，已達溫度但靜置未確認 |
| `beef-145-rest-3` | 145°F 且靜置 3 分鐘，符合（含靜置） |
| `beef-150-rest-2` | 150°F 八分熟、靜置 2 分鐘不足 |
| `beef-celsius-62-8-meets` | 62.8°C 精確換算 145.04°F，顯示 145.0°F、差距顯示 0.0 但判定已達溫度 |
| `beef-celsius-62-7-below` | 62.7°C 精確換算 144.86°F，未達最低溫度、熟度五分熟 |
| `beef-rare-125` | 125°F 三分熟，低於安全最低溫度警告 |
| `beef-well-done-160` | 160°F 全熟且靜置 3 分鐘，符合 |
| `ground-beef-160` | 絞牛肉 160°F 符合，無熟度分級 |
| `ground-pork-155` | 絞豬肉 155°F 未達 160°F，差距 −5.0°F |
| `poultry-165` | 禽肉整隻／部位 165°F 符合 |
| `ground-poultry-lookup` | 絞禽肉查詢，165°F（73.9°C）、不要求靜置 |
| `ham-usda-plant-140` | 全熟火腿（USDA 檢驗工廠包裝）復熱 140°F 符合 |
| `ham-other-140-below` | 全熟火腿（其他）140°F 未達 165°F，差距 −25.0°F |
| `ham-fresh-rest-5` | 生鮮火腿 146°F、靜置 5 分鐘，符合 |
| `fish-145` | 魚與貝類 145°F 符合，不分形態、不要求靜置 |
| `leftovers-170` | 剩菜 170°F 符合，差距 5.0°F |
| `form-mismatch` | 牛肉選火腿形態 INVALID_COMBINATION |
| `form-not-applicable` | 蛋填形態 NOT_APPLICABLE |
| `unit-missing` | 填量測溫度未填單位 EMPTY |
| `unit-not-applicable` | 只查詢時填單位 NOT_APPLICABLE |
| `rest-not-applicable` | 只查詢時填靜置分鐘 NOT_APPLICABLE |
| `temp-format` | 量測溫度含字母 FORMAT |
| `temp-range` | 量測溫度 300.1°F 超界 RANGE |
| `input-limit` | 量測溫度 raw 6 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（量測溫度 300.0°F 與 0.0°F、靜置 120 分鐘、°C 輸入 148.8°C 換算 299.84°F 在範圍內）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證判定邊界（T 恰為最低溫度、靜置恰為要求分鐘數、T=124.9°F 為 below-rare、T=125.0°F 為 rare、T=159.9°F 為 medium-well）、捨入邊界（x.x5 進位、負差距與負零輸出 "0.0"）、查詢模式下 verdict 與熟度皆為 null、非牛肉類別熟度為 null、砂鍋菜與蛋的查詢結果（165°F／160°F）。

候選 gate（均 NOT_RUN）

- 於 `tools/meat-temperature-guide/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「肉類熟度溫度表」，title「肉類熟度溫度表｜Gloss Tools」，description「依 USDA FSIS 安全最低溫度表查詢各類肉品的最低烹飪溫度與靜置時間，並以溫度計讀數判定是否符合、牛肉熟度屬於哪一級。」。英文 lang=en，H1 “Meat Temperature Guide”，title “Meat Temperature Guide | Gloss Tools”，description “Look up USDA FSIS safe minimum cooking temperatures and rest times, check a thermometer reading against the minimum, and see the culinary doneness level for beef.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。五分熟的牛排安全嗎？本工具的五分熟參考溫度為 135°F（57.2°C），低於 USDA 安全最低溫度 145°F（62.8°C）加靜置至少 3 分鐘；熟度是口味參考，不是食品安全標準，結果會同時顯示低於安全最低溫度的警告。 / Is medium-rare steak safe? This tool's medium-rare reference is 135°F (57.2°C), below the USDA safe minimum of 145°F (62.8°C) plus a rest of at least 3 minutes. Doneness is a taste reference, not a food-safety standard, and the result always shows the below-minimum warning alongside it.
- FAQ。為什麼 62.8°C 顯示 145.0°F、差距 0.0，卻判定已達溫度？62.8°C 精確換算為 145.04°F，顯示時捨入為 145.0°F、差距 0.04°F 捨入為 0.0°F；判定使用未捨入的精確值 145.04°F，已達 145°F 最低溫度。 / Why does 62.8°C show 145.0°F and a 0.0°F gap yet count as reaching the minimum? 62.8°C converts exactly to 145.04°F, which displays as 145.0°F with a 0.04°F gap shown as 0.0°F; the verdict uses the unrounded 145.04°F, which reaches the 145°F minimum.
- FAQ。全熟火腿復熱為什麼有 140°F 和 165°F 兩種？USDA FSIS 表規定：在 USDA 檢驗工廠包裝的全熟火腿復熱至 140°F（60.0°C），其他全熟火腿復熱至 165°F（73.9°C）；不確定包裝來源時請選「其他」。 / Why does fully cooked ham have two reheat temperatures, 140°F and 165°F? The USDA FSIS chart says to reheat cooked hams packaged in USDA-inspected plants to 140°F (60.0°C) and all others to 165°F (73.9°C); if you are unsure of the packaging source, choose “all others”.
- FAQ。其他網站說 145°F 是五分熟，和這裡不同？熟度名稱有兩套量表：本工具採 Certified Angus Beef 的烹飪量表（五分熟參考 135°F、七分熟 145°F），Beef Checkoff 等食品安全量表把 145°F 稱為 medium-rare、160°F 稱為 medium；兩套量表的溫度數字都以本頁固定值為準，安全判定一律以 USDA 最低溫度 145°F（62.8°C）加靜置 3 分鐘為準。 / Why do other sites call 145°F medium-rare? Two doneness scales exist: this tool uses the Certified Angus Beef culinary scale (medium-rare reference 135°F, medium 145°F), while food-safety scales such as the Beef Checkoff's call 145°F medium-rare and 160°F medium. Use this page's pinned numbers for its labels, and always judge safety by the USDA minimum of 145°F (62.8°C) plus a 3-minute rest.
- FAQ。靜置可以省略嗎？整塊牛、豬、小牛肉與羊肉及生鮮或煙燻未煮火腿的 145°F（62.8°C）包含「離火後靜置至少 3 分鐘」的要求，靜置是該最低溫度的一部分；本工具在靜置未填或不足 3 分鐘時不會給出「符合」判定。 / Can I skip the rest? The 145°F (62.8°C) minimum for whole cuts of beef, pork, veal and lamb and for fresh or smoked (uncooked) ham includes resting at least 3 minutes after removing the meat from the heat; the rest is part of that minimum, and this tool does not return a “meets” verdict when the rest is unentered or under 3 minutes.
- FAQ。本工具的最低溫度與靜置時間依 USDA FSIS 安全最低內部溫度表（2025-04-14 更新）固定，熟度分級為烹飪參考、不是食品安全標準；實際食用安全須以食品溫度計量測最厚處並遵守靜置要求，本工具不取代官方食品安全指引。 / Minimum temperatures and rest times in this tool are pinned from the USDA FSIS Safe Minimum Internal Temperature Chart (updated April 14, 2025). Doneness levels are culinary references, not food-safety standards. Measure the thickest part with a food thermometer and follow the rest requirement; this tool does not replace official food-safety guidance.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://meat-temperature.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/meat-temperature-guide/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
