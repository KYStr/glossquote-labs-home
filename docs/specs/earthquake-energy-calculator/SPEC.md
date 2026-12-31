# 地震能量換算 / Earthquake Energy Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-earthquake-energy-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有一個地震規模數字，想把它換成可理解的能量大小：學生在課堂上聽到「規模差 1，能量差約 32 倍」，想親自驗算規模 6.0 與 7.0 的焦耳數與 TNT 當量；新聞讀者看到規模 8.7 與 5.8 兩起地震，想知道前者強幾倍；科普作者手上有一個能量數字（例如某次爆炸或撞擊的焦耳數），想反推它相當於多大的地震。本工具以固定的經驗關係在規模與輻射能量之間雙向換算，並比較兩個規模的能量比與地震儀振幅比，讓使用者拿到可手算複核的量級答案，同時明確知道這是經驗估算、不是損害預測。

- 桌面。寫報告時在電腦上輸入規模 6.0，得到 6.310×10^13 焦耳與 15.080 千噸 TNT，再切到比較模式確認它比規模 5.0 強 31.6 倍。
- 行動。看到新聞推播的規模數字時用手機輸入，立刻看到能量與 TNT 當量，判斷量級。

成功結果為依固定公式計算、捨入規則明確的能量與倍率，且每個結果都附同一份免責聲明。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

本工具以 Gutenberg–Richter 能量–規模經驗關係為唯一換算依據，公式逐字固定如下（E 為輻射地震能量，單位焦耳；M 為規模）：

- log₁₀E ＝ 1.5M ＋ 4.8，即 E ＝ 10^(1.5M＋4.8) 焦耳。此式源自 Gutenberg 與 Richter 的原始關係 log₁₀E ＝ 1.5Ms ＋ 11.8（E 為爾格；1 焦耳＝10⁷ 爾格，故焦耳版常數為 11.8−7＝4.8）。
- 反向：M ＝ (log₁₀E − 4.8) / 1.5。
- 兩規模比較：能量比 ＝ 10^(1.5×ΔM)，地震儀振幅比 ＝ 10^ΔM，其中 ΔM ＝ 規模 B − 規模 A。USGS 的比較說明採同一 1.5 斜率：規模差 1 時能量約 32 倍（10^1.5＝31.6228…）、振幅 10 倍；規模 8.7 對 5.8 的能量比為 10^(1.5×2.9)＝22,387、振幅比為 10^2.9＝794.328。
- TNT 當量約定：1 噸 TNT ＝ 4.184×10⁹ 焦耳（1 克 TNT 約定為 4,184 焦耳，即 1 千卡；此為約定值而非 TNT 實測爆熱）。千噸（kt）＝10³ 噸、百萬噸（Mt）＝10⁶ 噸、十億噸（Gt）＝10⁹ 噸，克（g）＝10⁻⁶ 噸、毫克（mg）＝10⁻⁹ 噸、公斤（kg）＝10⁻³ 噸。

規模種類的適用範圍逐字固定：輸入的規模數字視為矩規模 Mw 為主要適用對象（USGS 對多數地震以 Mw 報告，且 Mw 在全部規模範圍有效）；表面波規模 Ms 為原始關係的推導對象，同樣適用；芮氏規模（地方規模）ML 僅適用於小型地方地震、約在 7.0 以上飽和低估，工具不做種類之間的換算，ML 大於 7.0 時輸出飽和警告但仍照公式計算。USGS 現行說明頁另給粗估式 log E ＝ 5.24 ＋ 1.44Mw；本工具不採用該式（理由見 FAQ），其值在 Mw 7.0 時比本工具高約 4.7%，差異在經驗關係本身的散布範圍內，工具在 FAQ 揭露此差異但不輸出第二套數字。地震矩 M₀（牛頓·米）與輻射能量是不同物理量，本工具不計算 M₀。

三種模式固定如下：

- `to-energy`：規模 → 能量（焦耳科學記號與 TNT 當量）。
- `to-magnitude`：能量（焦耳或 TNT 單位）→ 等效規模。
- `compare`：兩個規模 → 能量比、振幅比與兩者各自的能量。

MVP 必做：三種模式換算；焦耳以尾數×10^指數呈現；TNT 當量依量級自動選單位（mg／g／kg／t／kt／Mt／Gt）；ML 飽和與「高於史上最大紀錄」警告；規模種類標示。非目標為震度換算（MMI 或中央氣象署震度分級）、地震矩與斷層參數計算、損害／海嘯／危害預測、即時地震目錄查詢、歷史地震資料庫與地圖、以及把能量換算成電費或碳排等其他領域的等值。

知名地震參考（僅供量級對照，規模為 USGS 公布值，能量與 TNT 為本工具公式的計算結果，不是各事件的實測輻射能量）：

| 事件 | 規模（Mw） | 能量（焦耳） | TNT 當量 |
| --- | --- | --- | --- |
| 1960 瓦爾迪維亞（智利） | 9.5 | 1.122×10^19 | 2.682 Gt |
| 1964 阿拉斯加威廉王子灣 | 9.2 | 3.981×10^18 | 951.499 Mt |
| 2004 蘇門答臘–安達曼 | 9.1 | 2.818×10^18 | 673.610 Mt |
| 2011 日本東北 | 9.1 | 2.818×10^18 | 673.610 Mt |

與近似工具的實質差異：

- [decibel-calculator](../decibel-calculator/SPEC.md) 處理聲學分貝的對數換算；本工具處理地震規模與能量的對數關係，輸入是規模或能量，輸出是焦耳、TNT 當量與倍率。
- [unit-converter 類工具] 只做單位換算；本工具的核心是經驗關係式與量級比較，TNT 換算只是呈現方式。
- 本工具不查即時地震資料、不算震度；規模（震源大小的單一數值）與震度（各地搖晃程度）不同，USGS 明示震度取決於距斷層破裂面的距離等因素。

判定規則由本文定義，無線上資料或外部服務依賴。公式與常數的來源：Gutenberg & Richter 能量–規模關係（原始爾格形式 log₁₀E＝1.5Ms＋11.8，經 Kanamori & Anderson 1975 與 Okal 2019 的歷史查核）；USGS《Earthquake Magnitude, Energy Release, and Shaking Intensity》與 USGS 比較說明《How much bigger is a magnitude 8.7 earthquake than a magnitude 5.8 earthquake?》（1.5 斜率、32 倍與 10 倍、22,387 與 794 的範例）；TNT 當量約定 1 克＝4,184 焦耳（NIST SI 指南的熱化學卡路里定義）；USGS《20 Largest Earthquakes in the World Since 1900》（上表四起事件的規模）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「換算模式 / Conversion mode」：規模換能量 / Magnitude to energy、能量換規模 / Energy to magnitude、比較兩個規模 / Compare two magnitudes。
- 欄位或說明「規模種類 / Magnitude scale」：矩規模 Mw / Moment magnitude (Mw)、表面波規模 Ms / Surface-wave magnitude (Ms)、芮氏規模 ML / Local magnitude (ML)。
- 欄位或說明「規模 / Magnitude」「規模 A / Magnitude A」「規模 B / Magnitude B」：比較模式的倍率以 B 相對 A 表示（B 較大時倍率大於 1）。
- 欄位或說明「能量數值 / Energy value」「能量單位 / Energy unit」：焦耳 / Joules (J)、噸 TNT / Tons of TNT、千噸 TNT / Kilotons of TNT、百萬噸 TNT / Megatons of TNT。
- 「換算能量 / Convert energy」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「換算結果 / Result」先顯示能量（焦耳與 TNT 當量）或等效規模或倍率，再列 log₁₀E 與警告（若有）；警告以文字呈現，不只用顏色。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。含警告時警告文字與結果同時顯示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"to-energy","scale":"mw","magnitude":"6.0","magnitudeB":"","energyValue":"","energyUnit":""}` 並聚焦首欄（energyUnit 在 to-magnitude 模式顯示時預選 joules，但核心輸入在該模式啟用前維持空字串）。切換模式時，該模式不使用的欄位值立即清空（與核心的 NOT_APPLICABLE 規則一致）。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，該模式不使用的欄位必須是空字串 `""`。

欄位順序固定：`mode`、`scale`、`magnitude`、`magnitudeB`、`energyValue`、`energyUnit`。

- `mode`：只能是 `"to-energy"`、`"to-magnitude"`、`"compare"`，raw 最多 12 個 UTF-16 code units；空字串為 EMPTY，其餘非列舉值為 FORMAT。
- `scale`：只能是 `"mw"`、`"ms"`、`"ml"`，raw 最多 2 個 UTF-16 code units。`to-energy` 與 `compare` 必填；`to-magnitude` 不適用（輸出的規模是關係式的等效值，不標種類），非空為 NOT_APPLICABLE。
- `magnitude`、`magnitudeB`：規模，文法 `^-?(0|[1-9]\d*)(\.\d{1,3})?$`，raw 最多 8 個 UTF-16 code units。範圍：−2.000 至 10.500（含端點，以精確十進位 milli 單位整數判定；`"-0"` 視為 0）。上限 10.5 的依據：USGS 指出 Mw 10.5 需要約 80,000 公里斷層、極不可能；下限 −2.0 涵蓋微震的負規模紀錄。`to-energy` 只用 `magnitude`；`compare` 用 `magnitude`（規模 A）與 `magnitudeB`（規模 B）；`to-magnitude` 兩者皆不適用。
- `energyValue`：能量數值，文法 `^(0|[1-9]\d*)(\.\d{1,6})?([eE][+-]?\d{1,3})?$`，raw 最多 16 個 UTF-16 code units。只在 `to-magnitude` 使用。數值須大於 0，且換算後 log₁₀E（焦耳）須落在 1.8000 至 20.5500（含端點）之間，對應規模 −2.000 至 10.500；超出為 RANGE。
- `energyUnit`：只能是 `"joules"`、`"tnt-tons"`、`"tnt-kilotons"`、`"tnt-megatons"`，raw 最多 12 個 UTF-16 code units。只在 `to-magnitude` 使用；換算焦耳的倍率依序為 1、4.184×10⁹、4.184×10¹²、4.184×10¹⁵。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再驗證 mode（EMPTY→FORMAT），再依 scale、magnitude、magnitudeB、energyValue、energyUnit 順序逐欄驗證：不適用欄位非空為 NOT_APPLICABLE；必填欄位依序 EMPTY→FORMAT→RANGE（列舉欄位非列舉值為 FORMAT；規模範圍以 milli 整數精確判定；energyValue 的 0 或負值——文法不接受負號，0 為 RANGE）。逐欄通過後做跨欄檢查：`to-magnitude` 以換算後的 log₁₀E 判定範圍，超出為 RANGE（field 為 energyValue）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| NOT_APPLICABLE | 此模式不使用此欄，請清空。 | This field is not used in this mode. Clear it. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

警告（成功結果的 `warnings` 陣列，順序固定為 ML_SATURATION 在前、ABOVE_LARGEST_RECORDED 在後；無警告時為空陣列）：

| code | 觸發條件（以精確十進位值判定） | zh-Hant | en |
| --- | --- | --- | --- |
| ML_SATURATION | scale 為 ml 且任一規模大於 7.000 | 芮氏規模約在 7.0 以上飽和低估，結果僅供量級參考。 | The local magnitude scale saturates above about 7.0 and underestimates size; treat the result as an order-of-magnitude reference only. |
| ABOVE_LARGEST_RECORDED | 任一規模（或反推規模的未捨入值）大於 9.500 | 此規模高於史上最大紀錄（1960 年智利 Mw 9.5）。 | This magnitude exceeds the largest ever recorded (Mw 9.5, Chile, 1960). |

計算（規模以 milli 整數 m3 表示，即規模×1000；精確十進位運算不經浮點）：

1. log₁₀E（焦耳）＝ 1.5M ＋ 4.8。以整數運算：L4 ＝ 15×m3 ＋ 48000，即 log₁₀E×10000 的整數值（規模 6.0 → 138000，即 13.8000）。此值恆為小數 4 位的精確十進位數。
2. 能量尾數與指數：指數 e ＝ floor(log₁₀E)（L4 向下取整除以 10000）；尾數 ＝ 10^(log₁₀E−e)，以 double 計算 Math.pow(10, (L4−e×10000)/10000)，輸出捨入至小數 3 位（toFixed(3) 語義：對 double 精確值取最近、恰中點取大者）；若捨入後為 "10.000"，尾數改為 "1.000" 且指數加 1。能量文字固定為尾數＋"×10^"＋指數（指數為十進位整數、負號用 "-"，例如 "6.310×10^13"、"6.310×10^1"）。
3. TNT 當量：噸數 T ＝ 10^log₁₀E / 4.184×10⁹（double 運算：Math.pow(10, L4/10000) / 4184000000）。單位階梯（代碼、噸倍率）：mg＝10⁻⁹、g＝10⁻⁶、kg＝10⁻³、t＝1、kt＝10³、Mt＝10⁶、Gt＝10⁹。選單位規則：取階梯中使 T／倍率 ≥ 1 的最大單位（皆小於 1 時取 mg）；數值 ＝ T／倍率，捨入至小數 3 位（toFixed(3) 語義）；若捨入後為 "1000.000" 且單位不是 Gt，改用下一階單位重算數值（以未捨入 T 除以新倍率再捨入）。單位代碼輸出為 "mg"/"g"/"kg"/"t"/"kt"/"Mt"/"Gt"，畫面標籤雙語固定：毫克 TNT / mg of TNT、克 TNT / g of TNT、公斤 TNT / kg of TNT、噸 TNT / tons of TNT、千噸 TNT / kilotons of TNT、百萬噸 TNT / megatons of TNT、十億噸 TNT / gigatons of TNT。
4. `to-magnitude`：先把 energyValue 以十進位字串精確解析為整數位數×10^k（k 為整數，可為負），乘上 energyUnit 的焦耳倍率（4184×10⁶、4184×10⁹、4184×10¹² 或 1，皆為整數），得焦耳的精確十進位表示；正規化為尾數 m（1 ≤ m < 10）與整數指數 e（m 的十進位字串由位數串組成）；log₁₀E ＝ e ＋ Math.log10(Number(m 字串))（double）。範圍檢查以此 log₁₀E 判定（1.8 至 20.55）。等效規模 M ＝ (log₁₀E − 4.8) / 1.5（double 左至右求值），輸出捨入至小數 3 位（toFixed(3) 語義）。log₁₀E 輸出捨入至小數 4 位（toFixed(4) 語義）。焦耳尾數輸出為 m 捨入至小數 3 位（toFixed(3) 語義，捨入為 "10.000" 時改 "1.000" 且指數加 1；指數輸出用調整後的值，log₁₀E 與規模的計算用調整前的值）。ABOVE_LARGEST_RECORDED 以未捨入的 M > 9.5 判定。
5. `compare`：ΔM 以 milli 整數精確計算（m3B − m3A），輸出小數 3 位精確十進位（負值帶 "-"，0 輸出 "0.000"）。能量比 ＝ 10^(1.5ΔM)、振幅比 ＝ 10^ΔM：以比值的 log₁₀ 值（能量比為 1.5ΔM、振幅比為 ΔM，皆為精確十進位）套用步驟 2 的尾數／指數規則格式化為 "尾數×10^指數"。largerEnergy 依 ΔM 符號：正為 "magnitudeB"、負為 "magnitudeA"、零為 "equal"。兩規模各自的 log₁₀E 與能量尾數／指數依步驟 1、2 計算。
6. 捨入只在輸出時套用，各輸出獨立從未捨入值捨入；規模回顯以精確十進位格式化為小數 3 位（輸入至多 3 位小數，無捨入；"-0" 輸出 "0.000"）；log₁₀E 在 to-energy 與 compare 為精確 4 位小數（L4 組字串），在 to-magnitude 為計算值 toFixed(4)。結果欄位順序固定：
   - to-energy：mode、scale、magnitude、log10EnergyJoules、energyMantissa、energyExponent（整數）、energyJoules、tntValue、tntUnit、warnings、disclaimerZh、disclaimerEn。
   - to-magnitude：mode、energyUnit、energyJoulesMantissa、energyJoulesExponent（整數）、energyJoules、log10EnergyJoules、magnitude、warnings、disclaimerZh、disclaimerEn。
   - compare：mode、scale、magnitudeA、magnitudeB、deltaMagnitude、energyRatio、amplitudeRatio、largerEnergy、log10EnergyA、log10EnergyB、energyAMantissa、energyAExponent（整數）、energyBMantissa、energyBExponent（整數）、warnings、disclaimerZh、disclaimerEn。
   除指數欄位為整數、warnings 為字串陣列外，數值皆為字串。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以 Gutenberg–Richter 經驗關係 log₁₀E＝1.5M＋4.8（E 為焦耳）估算地震輻射能量，並以 1 噸 TNT＝4.184×10⁹ 焦耳的約定換算 TNT 當量；此關係為經驗近似，實際輻射能量因事件而異。規模是震源大小的單一數值，某地實際搖晃與損害還取決於深度、距離、地質與建築條件，本工具不預測損害或危害。結果僅供學習與量級比較。」
- disclaimerEn："This tool estimates radiated seismic energy with the Gutenberg–Richter empirical relation log10 E = 1.5M + 4.8 (E in joules) and converts to TNT equivalent with the convention 1 ton of TNT = 4.184×10^9 joules; the relation is an empirical approximation and actual radiated energy varies by event. Magnitude is a single number for the size of the source; shaking and damage at any place also depend on depth, distance, geology, and buildings, and this tool does not predict damage or hazard. Results are for learning and order-of-magnitude comparison only."

固定下載 `earthquake-energy-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/earthquake-energy-calculator/`。`public/js/core/earthquake-energy.mjs` 放純驗證、換算、警告判定與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算分兩層：規模解析、log₁₀E、ΔM 與範圍／警告判定以整數 milli／L4 精確運算（BigInt 或安全整數）；10 的冪與 log₁₀ 以 IEEE-754 double 與 Math.pow／Math.log10 依 inputsOutputs 固定式子與順序計算，格式化用 toFixed(k) 語義。energyValue 的焦耳正規化以十進位字串與整數運算完成（位數串＋整數指數），只在最後一步以 Number(尾數字串) 取 log₁₀。不使用隨機數、不依主機時區或 locale。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算能量」，三種模式的畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點（規模 −2.000 與 10.500）、剛好越界、第一個錯誤、ML 飽和與史上最大警告、模式不適用欄位和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。29 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `m6-energy` | 規模 6.0 換能量（log₁₀E＝13.8000） |
| `m7-energy` | 規模 7.0 換能量，TNT 為千噸 |
| `m5-energy` | 規模 5.0 換能量，TNT 為噸 |
| `m8-energy` | 規模 8.0 換能量，TNT 為百萬噸 |
| `m95-largest` | 規模 9.5（史上最大）換能量，無警告 |
| `m63-decimal` | 小數規模 6.3 |
| `m0-energy` | 規模 0.0，TNT 為克 |
| `m-min` | 下限規模 −2.0，TNT 為毫克 |
| `m-max` | 上限規模 10.5，附史上最大警告 |
| `ml-saturation` | ML 7.4 附飽和警告 |
| `energy-631e13` | 6.31e13 焦耳反推規模 6.000 |
| `energy-15kt` | 15 千噸 TNT 反推規模 5.998 |
| `energy-100j` | 100 焦耳反推負規模 −1.867 |
| `energy-1e19` | 1e19 焦耳反推規模 9.467 |
| `energy-25mt` | 2.5 百萬噸 TNT 反推規模 7.480 |
| `compare-delta1` | 5.0 對 6.0：能量 31.6 倍、振幅 10 倍 |
| `compare-delta2` | 5.0 對 7.0：能量 1000 倍 |
| `compare-usgs-87-58` | USGS 範例 5.8 對 8.7：能量 22,387 倍、振幅 794 倍 |
| `compare-negative` | 7.0 對 6.0：負 ΔM，A 較強 |
| `compare-equal` | 兩規模相同，倍率皆為 1 |
| `compare-delta01` | 6.0 對 6.1：能量約 1.413 倍 |
| `magnitude-range` | 規模 10.6 超出上限 |
| `magnitude-format` | 規模含逗號 |
| `magnitude-empty` | 規模空白 |
| `energy-zero` | 能量為 0 |
| `energy-too-small` | 10 焦耳低於範圍下限 |
| `energy-too-large` | 1e21 焦耳高於範圍上限 |
| `not-applicable` | to-energy 填了 magnitudeB |
| `mode-format` | 模式非列舉值 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（規模 10.500、−2.000、小數 3 位）、剛好超限（規模 10.501、−2.001）、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證規模每加 1 能量比恆為 10^1.5、to-energy 後以焦耳反推規模回到原值（捨入至 3 位）、TNT 單位在 1000 邊界進位、ML 恰為 7.000 不警告、規模恰為 9.500 不警告。

候選 gate（均 NOT_RUN）

- 於 `tools/earthquake-energy-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「地震能量換算」，title「地震能量換算｜Gloss Tools」，description「以 Gutenberg–Richter 經驗關係在地震規模與輻射能量之間換算，輸出焦耳、TNT 當量與兩規模的能量倍率。」。英文 lang=en，H1 “Earthquake Energy Calculator”，title “Earthquake Energy Calculator | Gloss Tools”，description “Convert between earthquake magnitude and radiated energy with the Gutenberg–Richter relation, in joules and TNT equivalent, and compare two magnitudes.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。規模差 1 為什麼是約 32 倍而不是 10 倍？10 倍是地震儀振幅的倍率；能量依經驗關係以 10^1.5＝31.6228 倍增長，USGS 通稱約 32 倍。 / Why is one magnitude step about 32 times, not 10? Tenfold is the seismogram amplitude ratio; energy grows by 10^1.5 = 31.6228 per step, which USGS rounds to about 32.
- FAQ。為什麼不用 USGS 的 log E＝5.24＋1.44Mw？那是 USGS 現行說明頁的粗估式；本工具固定 Gutenberg–Richter 關係 log₁₀E＝1.5M＋4.8，與 USGS 比較說明的 1.5 斜率一致。兩式在 Mw 7.0 相差約 4.7%，都在經驗關係的散布範圍內。 / Why not the USGS equation log E = 5.24 + 1.44Mw? That is the rough estimate on the current USGS page; this tool pins the Gutenberg–Richter relation log10 E = 1.5M + 4.8, matching the 1.5 slope in the USGS comparison explainer. At Mw 7.0 the two differ by about 4.7%, within the scatter of either empirical relation.
- FAQ。輸入芮氏規模（ML）可以嗎？可以，但 ML 約在 7.0 以上飽和低估，工具會顯示警告；大型地震請用矩規模 Mw。工具不做種類之間的換算。 / Can I enter a Richter (ML) value? Yes, but ML saturates above about 7.0 and underestimates size, so the tool shows a warning; use moment magnitude Mw for large earthquakes. The tool does not convert between scale types.
- FAQ。能量大就代表損害大嗎？不一定。規模是震源大小的單一數值，某地搖晃與損害還取決於深度、距離、地質與建築；USGS 曾以較淺的 M6.7 北嶺地震與較深的 M6.8 尼斯闊利地震說明深度影響。本工具只估算輻射能量，不預測損害。 / Does more energy mean more damage? Not necessarily. Magnitude is a single number for the source size; shaking and damage at a place also depend on depth, distance, geology, and buildings — USGS illustrates this with the shallower M6.7 Northridge and deeper M6.8 Nisqually earthquakes. This tool estimates radiated energy only and does not predict damage.
- FAQ。本工具以 Gutenberg–Richter 經驗關係 log₁₀E＝1.5M＋4.8（E 為焦耳）估算地震輻射能量，並以 1 噸 TNT＝4.184×10⁹ 焦耳的約定換算 TNT 當量；此關係為經驗近似，實際輻射能量因事件而異。規模是震源大小的單一數值，某地實際搖晃與損害還取決於深度、距離、地質與建築條件，本工具不預測損害或危害。結果僅供學習與量級比較。 / This tool estimates radiated seismic energy with the Gutenberg–Richter empirical relation log10 E = 1.5M + 4.8 (E in joules) and converts to TNT equivalent with the convention 1 ton of TNT = 4.184×10^9 joules; the relation is an empirical approximation and actual radiated energy varies by event. Magnitude is a single number for the size of the source; shaking and damage at any place also depend on depth, distance, geology, and buildings, and this tool does not predict damage or hazard. Results are for learning and order-of-magnitude comparison only.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://earthquake-energy-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/earthquake-energy-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
