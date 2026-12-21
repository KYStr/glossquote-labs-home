# 電阻色碼查詢 / Resistor Color Code Lookup

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-resistor-color-code-lookup-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

維修或電子製作人員手上有一顆色環電阻，想知道它的標稱阻值、容差範圍與（六環時）溫度係數；或反過來，想知道某個目標阻值要用哪幾道色環表示。

- 桌面。桌上拆下一顆四環電阻（黃、紫、紅、金），在電腦上依序點選色環，立刻看到 4.7 kΩ ±5% 與允許範圍 4.465 kΩ–4.935 kΩ。
- 行動。在零件盒前用手機輸入目標 4,755 Ω 與 ±1% 容差、五環，看到最接近的可表示值 4,750 Ω、偏差 −0.11% 與對應色環。

成功結果為可手算複核的標稱阻值、容差百分比與字母、最小／最大阻值、溫度係數（六環），以及反查模式下最接近可表示值與其偏差。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定模型：色碼表固定採 IEC 60062:2016（Marking codes for resistors and capacitors）Table 1 的色環值（見 inputsOutputs 固定色碼表，逐字固定）。解碼模式支援 3、4、5、6 環：3 環為 2 位有效數字＋倍率、無容差環（容差固定 ±20%）；4 環為 2 位有效數字＋倍率＋容差；5 環為 3 位有效數字＋倍率＋容差；6 環為 3 位有效數字＋倍率＋容差＋溫度係數。反查（編碼）模式支援 4 環與 5 環：給定目標阻值與容差色，輸出最接近的可表示阻值（2 位或 3 位有效數字×10 的冪，冪 −3 至 9）、其色環與相對偏差；距離相等時取較小者。反查不做 E 系列（E6／E12／E24／E96）標準值吸附：可表示值集合是全部 2 位（或 3 位）有效數字組合，E 系列值只是其中子集，FAQ 逐字揭露。

非目標為 SMD 數字／字母標記解讀、電容與電感色碼、零歐姆跳線（單一黑環，不在 3–6 環範圍內）、依實測值反推色環、零件選購與庫存、色環方向自動判讀（使用者須自行由靠近端部的一側起依序輸入，FAQ 說明判讀方向）、舊版色碼（IEC 60062:2004 以前）模式。

與近似工具的實質差異：

- voltage-drop-calculator（同輪規格）以導體每公里電阻算線路壓降，輸入為電壓、電流、長度與截面積；本工具的「電阻」是電阻器本體的標稱阻值，輸入為色環或目標阻值，兩者不重疊。
- unit-converter 類工具做單位換算，不含色碼表與容差範圍推導；本工具的 Ω／kΩ／MΩ／GΩ 顯示只是同一阻值的呈現格式，不做跨物理量換算。

判定規則由本文定義，色碼表來源固定於 inputsOutputs，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 模式與環數「模式、色環數 / Mode and band count」：解碼／反查切換與 3–6 環選擇；反查模式環數只顯示 4 與 5。
- 解碼欄位「第 1–6 環顏色 / Band 1–6 colours」：每環以色票按鈕加文字標籤選色（不可只用顏色辨識），每環標示其角色（有效數字／倍率／容差／溫度係數）；不適用於目前環數的環停用並顯示「不適用 / Not applicable」。
- 反查欄位「目標阻值、容差色 / Target resistance and tolerance colour」。
- 「查詢色碼 / Look up colour code」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「阻值、容差與範圍 / Resistance, tolerance and range」先摘要（標稱阻值顯示值、容差、最小／最大阻值）再列細節（逐環對照表、有效數字、倍率、容差字母、溫度係數；反查另列目標值、是否精確、偏差）。成功才顯示「下載報告 / Download report」。文字可手動選取。
- 切換模式或環數時，變成不適用的欄位清空並標記 dirty；切回時不還原舊值。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。逐環對照以文字加色票呈現，不只用顏色區分。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"decode","bandCount":"4","band1":"yellow","band2":"violet","band3":"red","band4":"gold","band5":"","band6":"","targetOhms":"","encodeTolerance":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`mode`、`bandCount`、`band1`、`band2`、`band3`、`band4`、`band5`、`band6`、`targetOhms`、`encodeTolerance`。

顏色代號固定 13 個（小寫 ASCII）：`"black"`、`"brown"`、`"red"`、`"orange"`、`"yellow"`、`"green"`、`"blue"`、`"violet"`、`"grey"`、`"white"`、`"gold"`、`"silver"`、`"pink"`。

- `mode`（必填）：只能是 `"decode"` 或 `"encode"`，raw 最多 6 個 UTF-16 code units。
- `bandCount`（必填）：只能是 `"3"`、`"4"`、`"5"`、`"6"`，raw 最多 1 個 UTF-16 code units。`mode` 為 `"encode"` 時只能是 `"4"` 或 `"5"`，為 `"3"` 或 `"6"` 整份失敗，錯誤碼 NOT_APPLICABLE。
- `band1`–`band6`：顏色代號，raw 各最多 6 個 UTF-16 code units。適用性與角色依 mode 與 bandCount 固定如下表；不適用的環必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE。適用的環不可空白（EMPTY），不是 13 個顏色代號之一回 FORMAT，顏色不允許用於該角色回 COLOR_NOT_ALLOWED。

| mode／bandCount | band1 | band2 | band3 | band4 | band5 | band6 |
| --- | --- | --- | --- | --- | --- | --- |
| decode／3 | 數字 | 數字 | 倍率 | 不適用 | 不適用 | 不適用 |
| decode／4 | 數字 | 數字 | 倍率 | 容差 | 不適用 | 不適用 |
| decode／5 | 數字 | 數字 | 數字 | 倍率 | 容差 | 不適用 |
| decode／6 | 數字 | 數字 | 數字 | 倍率 | 容差 | 溫度係數 |
| encode／4、5 | 不適用 | 不適用 | 不適用 | 不適用 | 不適用 | 不適用 |

  角色允許顏色固定：數字角色允許 black–white 共 10 色（不含 gold、silver、pink），且 band1（第一位有效數字）另不允許 black（前導零）；倍率角色允許全部 13 色；容差角色允許 brown、red、orange、yellow、green、blue、violet、grey、gold、silver 共 10 色（不含 black、white、pink）；溫度係數角色允許 black、brown、red、orange、yellow、green、blue、violet、grey 共 9 色（不含 white、gold、silver、pink）。
- `targetOhms`（encode 必填）：目標阻值（Ω），文法 `^(0|[1-9]\d*)(\.\d{1,6})?$`，raw 最多 18 個 UTF-16 code units，範圍大於 0 且不超過 999,000,000,000（即 999×10⁹）。`mode` 為 `"decode"` 時必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE（此適用性檢查先於文法檢查）。內部以精確十進位（整數×10⁻⁶）解析。
- `encodeTolerance`（encode 必填）：容差色，只能是容差角色允許的 10 色，raw 最多 6 個 UTF-16 code units；不是顏色代號回 FORMAT，是顏色但不允許作容差回 COLOR_NOT_ALLOWED。`mode` 為 `"decode"` 時必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE（先於文法檢查）。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證 mode（EMPTY→FORMAT）、bandCount（EMPTY→FORMAT→encode 時 NOT_APPLICABLE）、band1–band6 逐環（不適用且非空 NOT_APPLICABLE；適用時 EMPTY→FORMAT→COLOR_NOT_ALLOWED）、targetOhms（decode 時 NOT_APPLICABLE；encode 時 EMPTY→FORMAT→RANGE）、encodeTolerance（decode 時 NOT_APPLICABLE；encode 時 EMPTY→FORMAT→COLOR_NOT_ALLOWED）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| COLOR_NOT_ALLOWED | 此顏色不能用在這一環。 | This colour cannot be used for this band. |
| NOT_APPLICABLE | 此欄不適用於目前模式。 | This field does not apply to the current mode. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

固定色碼表（逐字固定，來源：IEC 60062:2016 Table 1；「—」表示該顏色在該角色無標準值；容差字母為 IEC 60062 字母碼）：

| 顏色代號 | 中文 | English | 有效數字 | 倍率 | 容差 | 容差字母 | 溫度係數 ppm/K |
| --- | --- | --- | --- | --- | --- | --- | --- |
| black | 黑 | Black | 0 | ×1 | — | — | 250 |
| brown | 棕 | Brown | 1 | ×10 | ±1% | F | 100 |
| red | 紅 | Red | 2 | ×100 | ±2% | G | 50 |
| orange | 橙 | Orange | 3 | ×1,000 | ±0.05% | W | 15 |
| yellow | 黃 | Yellow | 4 | ×10,000 | ±0.02% | P | 25 |
| green | 綠 | Green | 5 | ×100,000 | ±0.5% | D | 20 |
| blue | 藍 | Blue | 6 | ×1,000,000 | ±0.25% | C | 10 |
| violet | 紫 | Violet | 7 | ×10,000,000 | ±0.1% | B | 5 |
| grey | 灰 | Grey | 8 | ×100,000,000 | ±0.01% | L | 1 |
| white | 白 | White | 9 | ×1,000,000,000 | — | — | — |
| gold | 金 | Gold | — | ×0.1 | ±5% | J | — |
| silver | 銀 | Silver | — | ×0.01 | ±10% | K | — |
| pink | 粉紅 | Pink | — | ×0.001 | — | — | — |
| （無容差環） | — | — | — | — | ±20% | M | — |

來源說明：倍率為 10 的冪，有效數字色 black–white 依序為 10⁰–10⁹，gold 為 10⁻¹、silver 為 10⁻²、pink 為 10⁻³（pink 為 IEC 60062:2016 新增）。容差 grey ±0.01%、orange ±0.05%、yellow ±0.02% 為 2016 版值；舊版零件有以 grey 表示 ±0.05% 的情形，免責聲明逐字揭露，本工具不提供舊版模式。溫度係數為 10⁻⁶/K（ppm/K）。

計算（全部精確十進位運算，無浮點近似；捨入只出現在反查偏差百分比）：

1. 解碼：有效數字 significand 為數字環依序組成的整數（3／4 環 2 位、5／6 環 3 位）。倍率指數 multiplierExponent：倍率色 black–white 為其有效數字值（0–9），gold 為 −1、silver 為 −2、pink 為 −3。標稱阻值 nominalOhms=significand×10^multiplierExponent，精確十進位。
2. 容差：3 環固定 ±20%（toleranceColour 為 `"none"`、字母 M）；其餘環數取容差環顏色之表列值。tolerancePercent 為表列百分比的正規字串（`"20"`、`"10"`、`"5"`、`"2"`、`"1"`、`"0.5"`、`"0.25"`、`"0.1"`、`"0.05"`、`"0.02"`、`"0.01"` 之一）。最小／最大阻值 minOhms=nominalOhms×(1−容差÷100)、maxOhms=nominalOhms×(1+容差÷100)，以整數運算精確求值（容差以百分之百分點整數表示：±20% 為 2000、±0.01% 為 1，分母固定 10,000），結果為有限小數，不捨入。
3. 溫度係數：6 環取第 6 環表列 ppm/K 整數與其顏色代號；其餘環數 tempcoPpmPerK 與 tempcoColour 皆為 null。
4. 反查：有效數字位數 4 環為 2 位（significand 10–99）、5 環為 3 位（100–999）；候選值為 significand×10^e（e 為 −3 至 9 的整數）。取與 targetOhms 相對偏差 |候選−目標|÷目標 最小者；偏差相等（絕對差相等）時取較小候選值。此表示法在固定位數下唯一，不發生同值兩組色環。exact 為候選值與目標值精確相等時 true，否則 false。deviationPercent=(候選−目標)÷目標×100，以精確有理數計算後 half-up 至小數 2 位（取絕對值 half-up 後保留負號；正值不加正號；零輸出 `"0.00"`）。輸出色環：有效數字環為 significand 各位數字對應顏色，倍率環為指數對應顏色（−3 pink、−2 silver、−1 gold、0–9 為 black–white），容差環為 encodeTolerance。nominalOhms、minOhms、maxOhms 與顯示值皆以候選值（編碼後阻值）與所選容差計算，規則同解碼第 2 點。targetOhms 輸出為目標值的正規十進位字串。
5. 正規十進位字串（nominalOhms、minOhms、maxOhms、targetOhms）：精確有限小數，去掉小數尾零與尾隨小數點；整數不帶小數點；小於 1 的值寫成 `0.xxx`。例：4700→`"4700"`、4.7→`"4.7"`、0.01→`"0.01"`、0.0095→`"0.0095"`。
6. 顯示值（displayValue、minDisplay、maxDisplay）：依該阻值本身選單位——小於 1,000 用 Ω；1,000 以上且小於 1,000,000 用 kΩ（值÷1,000）；1,000,000 以上且小於 1,000,000,000 用 MΩ（÷1,000,000）；1,000,000,000 以上用 GΩ（÷1,000,000,000）。換算後以正規十進位字串呈現（精確，不捨入），格式為「數值＋半形空格＋單位」，例 `"470 Ω"`、`"4.7 kΩ"`、`"0.47 Ω"`、`"999 GΩ"`、`"4.465 kΩ"`。三個顯示值各自依自身數值選單位，可與標稱顯示值單位不同。
7. 逐環對照 bands：陣列，依環順序，每項欄位順序固定 position（整數 1 起）、role（`"digit"`／`"multiplier"`／`"tolerance"`／`"tempco"`）、colour（顏色代號）、colourLabelZh（中文顏色名）、colourLabelEn（英文顏色名）、valueLabel。valueLabel 固定格式：數字環為該位數字字串（如 `"4"`）；倍率環為「×」加倍率正規十進位（如 `"×1"`、`"×100"`、`"×1000000000"`、`"×0.1"`、`"×0.01"`、`"×0.001"`）；容差環為「±」加 tolerancePercent 加「%」（如 `"±5%"`）；溫度係數環為 ppm 數值加 `" ppm/K"`（如 `"50 ppm/K"`）。3 環解碼的 bands 只有 3 項（無容差環項目），容差 ±20% 只出現在 tolerancePercent 等欄位。
8. 結果欄位順序固定：mode、bandCount（整數）、bands、significand（整數）、multiplierExponent（整數）、nominalOhms、displayValue、tolerancePercent、toleranceLetter、toleranceColour、minOhms、maxOhms、minDisplay、maxDisplay、tempcoPpmPerK（整數或 null）、tempcoColour（顏色代號或 null）、targetOhms（decode 時 null，encode 時正規字串）、exact（decode 時 null，encode 時布林）、deviationPercent（decode 時 null，encode 時小數 2 位字串）、disclaimerZh、disclaimerEn。除 bandCount、significand、multiplierExponent、tempcoPpmPerK 為整數、exact 為布林外，數值皆為字串。

色票呈現色（僅供畫面色票與逐環對照顯示，IEC 60062 不定義色界，此表為本工具固定呈現值，不影響任何計算）：black `#000000`、brown `#964B00`、red `#FF0000`、orange `#FF7F00`、yellow `#FFFF00`、green `#00A000`、blue `#0000FF`、violet `#8F00FF`、grey `#808080`、white `#FFFFFF`、gold `#FFD700`、silver `#C0C0C0`、pink `#FFC0CB`。色票必須同時顯示顏色文字標籤，不可只以顏色傳達資訊。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依 IEC 60062:2016 色碼表解讀電阻色環，實際零件可能因製造商差異、色環褪色或舊版色碼（例如灰色曾用於 ±0.05%）而不同；量測確認請使用電表，本工具不取代零件規格書。」
- disclaimerEn："This tool interprets resistor colour bands using the IEC 60062:2016 colour code table; actual parts may differ due to manufacturer variation, faded bands, or older code editions (for example, grey was once used for ±0.05%). Confirm values with a meter; this tool does not replace the part datasheet."

固定下載 `resistor-color-code-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/resistor-color-code-lookup/`。`public/js/core/resistor-color-code.mjs` 放純驗證、色碼表、解碼／反查計算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算：阻值以整數有效數字與 10 的冪指數表示；minOhms／maxOhms 以整數分子（significand×(10,000∓容差百分之百分點)）與指數精確運算；正規十進位字串由整數位數與指數組裝，不用浮點。targetOhms 以整數×10⁻⁶ 解析；反查候選比較以精確有理數（交叉相乘）判定最小相對偏差與平手取小，不用浮點。deviationPercent 的 half-up 以整數除法餘數判定。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。色票以固定呈現色表設定背景，顏色代號不直接當 style 值。輸入不當標記、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「查詢色碼」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、角色不允許顏色、反查平手取小和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion；色票必有文字標籤。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。21 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-4band-4k7` | 四環基本例，黃紫紅金 4.7 kΩ ±5% |
| `three-band-no-tolerance` | 三環無容差環，固定 ±20%（M） |
| `five-band-1pct` | 五環 3 位有效數字，1 kΩ ±1%，顯示單位跨界 |
| `six-band-tempco` | 六環溫度係數紅 50 ppm/K |
| `gold-multiplier-subohm` | 金倍率 ×0.1，4.7 Ω |
| `silver-multiplier` | 銀倍率 ×0.01，0.47 Ω ±10% |
| `pink-multiplier` | 粉紅倍率 ×0.001（2016 新增），0.01 Ω |
| `grey-tolerance-2016` | 灰容差 ±0.01%（L），2016 版值 |
| `orange-tolerance` | 橙容差 ±0.05%（W），最大顯示跨 kΩ |
| `max-value` | 999×10⁹ 最大值，999 GΩ ±0.1% |
| `six-band-grey-tempco` | 六環灰溫度係數 1 ppm/K |
| `encode-exact-4band` | 反查精確命中 4,700 Ω |
| `encode-tie-smaller` | 反查平手（4,750 與 4,760 等距）取較小者 |
| `encode-subohm` | 反查 0.47 Ω 銀倍率精確命中 |
| `encode-nearest-4band` | 反查 5,150 Ω 最近可表示值 5,100 Ω，偏差 −0.97% |
| `gold-as-digit` | 金色用於數字環 COLOR_NOT_ALLOWED |
| `white-tolerance` | 白色用於容差環 COLOR_NOT_ALLOWED |
| `band5-not-applicable` | 四環填第 5 環 NOT_APPLICABLE |
| `encode-bandcount-3` | 反查環數 3 NOT_APPLICABLE |
| `target-zero-range` | 反查目標 0 RANGE |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（999×10⁹、目標 999,000,000,000 與 0.01、目標小數 6 位）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 band1 為 black（前導零）回 COLOR_NOT_ALLOWED、倍率 white（×10⁹）與溫度係數 white／gold／silver／pink 回 COLOR_NOT_ALLOWED、反查容差 black／white／pink 回 COLOR_NOT_ALLOWED、raw 7 字元回 INPUT_LIMIT、目標文法含指數或負號回 FORMAT、反查偏差恰為 x.xx5 的 half-up 進位（含負偏差）、顯示值恰為 1,000 與 999,999 的單位邊界、minDisplay 與 displayValue 單位不同、3 環 bands 只有 3 項而容差仍 ±20%。

候選 gate（均 NOT_RUN）

- 於 `tools/resistor-color-code-lookup/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「電阻色碼查詢」，title「電阻色碼查詢｜Gloss Tools」，description「依 IEC 60062:2016 色碼表解讀 3–6 環電阻色環，或反查目標阻值的色環、容差範圍與溫度係數。」。英文 lang=en，H1 “Resistor Color Code Lookup”，title “Resistor Color Code Lookup | Gloss Tools”，description “Decode 3–6 band resistor colour codes with the IEC 60062:2016 table, or find the bands, tolerance range, and temperature coefficient for a target resistance.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。色環要從哪一側開始讀？由靠近電阻端部的一側起依序讀，容差環通常較寬或間隔較大、位於最後；本工具依你輸入的順序解讀，不自動判讀方向。 / Which end do I read from? Start from the end nearest the resistor body; the tolerance band is usually wider or spaced apart and comes last. This tool decodes in the order you enter and does not detect direction automatically.
- FAQ。灰色容差是 ±0.05% 還是 ±0.01%？本工具依 IEC 60062:2016，灰色為 ±0.01%（字母 L），橙色為 ±0.05%、黃色為 ±0.02%；部分舊零件曾以灰色表示 ±0.05%，請以零件規格書或電表量測確認。 / Is grey tolerance ±0.05% or ±0.01%? This tool follows IEC 60062:2016: grey is ±0.01% (letter L), orange is ±0.05%, and yellow is ±0.02%. Some older parts used grey for ±0.05%, so confirm with the datasheet or a meter.
- FAQ。反查會給 E24 標準值嗎？不會，反查給的是全部 2 位（或 3 位）有效數字可表示值中最接近者，並顯示偏差；E6／E12／E24／E96 標準值是其中子集，需要標準值時請取最接近的 E 系列值再以反查核對色環。 / Does reverse lookup return E24 standard values? No, it returns the closest value representable with 2 (or 3) significant digits and shows the deviation. E6/E12/E24/E96 preferred values are a subset; pick the nearest E-series value first, then verify its bands with reverse lookup.
- FAQ。為什麼三環電阻容差是 ±20%？三環沒有容差環，IEC 60062 規定無容差標示為 ±20%（字母 M）。 / Why is a 3-band resistor ±20%? It has no tolerance band, and IEC 60062 defines an unmarked tolerance as ±20% (letter M).
- FAQ。第六環是什麼？第六環是溫度係數，單位 ppm/K，表示溫度每變化 1 K 阻值最多變化多少百萬分之一，例如棕色為 100 ppm/K、灰色為 1 ppm/K。 / What is the sixth band? It is the temperature coefficient in ppm/K: how many parts per million the resistance may change per kelvin, for example brown is 100 ppm/K and grey is 1 ppm/K.
- FAQ。本工具依 IEC 60062:2016 色碼表解讀電阻色環，實際零件可能因製造商差異、色環褪色或舊版色碼（例如灰色曾用於 ±0.05%）而不同；量測確認請使用電表，本工具不取代零件規格書。 / This tool interprets resistor colour bands using the IEC 60062:2016 colour code table; actual parts may differ due to manufacturer variation, faded bands, or older code editions (for example, grey was once used for ±0.05%). Confirm values with a meter; this tool does not replace the part datasheet.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://resistor-color-code.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/resistor-color-code-lookup/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
