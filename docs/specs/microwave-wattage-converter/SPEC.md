# 微波功率換算 / Microwave Wattage Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-microwave-wattage-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

家庭料理者手上有冷凍食品包裝或食譜寫的「以某功率微波加熱幾分幾秒」，但自己的微波爐功率不同，或食譜指定用低火力（例如 50%）時，不知道該把時間改成多久。照包裝時間加熱，低功率機型會加熱不足、高功率機型會過熱。本工具以能量等值把包裝時間換算為使用者機型的時間，給出可直接設定的實用秒數、中途攪拌檢查點，並原樣保留包裝的靜置時間，讓使用者以食物溫度計確認熟度收尾。

- 桌面。在電腦上輸入包裝指示 1000W、3:00 與自家 700W 機型，核對換算精確值 257.14 秒、實用設定 4:15、約第 130 秒攪拌一次後再開始加熱。
- 行動。在廚房用手機輸入宿舍 700W 微波爐與包裝的 1100W 指示，立刻看到應延長的分鐘數。

成功結果為可手算複核的有效功率、換算因子、精確換算秒數、對齊 5 秒刻度的實用設定（分：秒）、時間差與百分比變化、能量（kJ）、中途攪拌秒數、靜置時間與含靜置總時間，以及比例過大或過小時的警告。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定換算規則（能量等值）：

- 換算後時間 ＝ 包裝時間 ×（包裝標示功率 ÷（你的微波功率 × 火力百分比））。物理依據為能量＝功率×時間：要送入相同能量，功率越低、時間越長，成反比。本工具以精確有理數運算此式，不使用查表近似。
- 火力百分比以平均功率模型處理：有效功率＝機型功率×百分比。GE Appliances 對其微波爐火力段的說明為「每一火力段讓微波能量在該百分比的時間內輸出（火力 7 為 70% 的時間、火力 3 為 30% 的時間）」，即傳統機型以開／關週期（duty cycle）達成平均功率；變頻（inverter）機型則連續輸出降低的功率。兩者在平均能量上等值，但加熱均勻度不同：傳統機型的週期約數十秒，換算後總時間短於 60 秒時可能未完成一個完整週期，平均功率假設較不可靠，本工具以固定警告揭露（見 inputsOutputs），不改變計算值。
- 靜置（standing）時間不縮放：USDA FSIS《Cooking Safely in the Microwave Oven》指出微波加熱不均勻、會留下冷點，應「中途攪拌或旋轉」並「務必留靜置時間，靜置會完成加熱，之後再以食物溫度計檢查中心溫度」。靜置靠熱傳導而非微波能量輸入，故本工具將包裝靜置分鐘原樣保留，不乘以換算因子。
- 功率一律指微波輸出功率（cooking/output watts），不是機身標籤上的輸入耗電功率；輸入功率較高且與加熱無關。包裝未標示功率時本工具不猜測預設值，使用者須自行填入包裝或食譜依據的功率。

非目標為：食材專屬加熱／解凍時間表；解凍（defrost）程式的重量換算；感應（sensor）烹調與自動菜單；份量加倍或減半的時間縮放（能量等值不保證份量線性）；容器、擺盤與覆蓋方式建議；瓦特數測量（例如以水沸騰時間估功率）；熟度保證或食品安全判定（只提醒以食物溫度計確認中心溫度）；烤箱或氣炸鍋溫度換算。

與近似工具的實質差異：

- oven-temperature-converter 只做 °F／°C／gas mark 等溫度單位的等值換算；本工具不處理溫度，核心是依功率比例縮放時間。
- air-fryer-converter 同時調整烤箱與氣炸鍋之間的溫度偏移與時間因子；本工具只在微波功率之間換算時間，溫度不變、因子由功率比決定而非固定規則。
- meat-temperature-guide 提供肉類中心溫度與靜置時間表；本工具不查中心溫度表，只在免責聲明要求使用者以食物溫度計確認。
- time-duration-calculator 處理時間長度的加減乘除；本工具的輸入是功率與包裝時間，輸出是另一台微波爐的設定秒數與攪拌檢查點。

判定規則由本文定義，無線上資料或外部服務依賴。能量等值是起始估計而非保證值：USDA FSIS 指出加熱時間因機型功率與效率而異，GE Appliances 亦指出所需時間取決於食物份量、大小、形狀、密度、起始溫度與微波功率；免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「包裝標示功率與你的微波功率 / Package wattage and your wattage」
- 欄位或說明「包裝時間（分：秒） / Package time (minutes:seconds)」
- 欄位或說明「火力百分比與靜置時間 / Power level and standing time」
- 「換算時間 / Convert time」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「換算後時間 / Converted time」先摘要（實用設定分：秒、時間差、中途攪拌秒數）再列明細（精確秒數、有效功率、換算因子、能量、靜置與總時間、比例警告）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。比例或短時間警告以文字及符號顯示固定警告（見 inputsOutputs）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"referenceWatts":"1000","actualWatts":"700","packageMinutes":"3","packageSeconds":"00","powerLevelPercent":"100","standingMinutes":"2"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`referenceWatts`、`actualWatts`、`packageMinutes`、`packageSeconds`、`powerLevelPercent`、`standingMinutes`。

- `referenceWatts`（必填）：包裝或食譜標示的微波輸出功率（W），整數文法 `^(0|[1-9]\d*)$`，raw 最多 4 個 UTF-16 code units，範圍 100–3000。
- `actualWatts`（必填）：你的微波爐輸出功率（W），整數文法同上，raw 最多 4 個 UTF-16 code units，範圍 100–3000。
- `packageMinutes`（必填）：包裝時間的分鐘部分，整數文法同上，raw 最多 3 個 UTF-16 code units，範圍 0–120。
- `packageSeconds`（必填）：包裝時間的秒部分，文法 `^(0\d|[1-9]\d?)$`（接受一位數或兩位數、含前導零如 `05`），raw 最多 2 個 UTF-16 code units，範圍 0–59。
- `powerLevelPercent`（必填）：你將使用的火力百分比，整數文法同上，raw 最多 3 個 UTF-16 code units，範圍 1–100。包裝指示若以「火力段」表示（例如 10 段制火力 7），使用者自行換算為百分比（70）填入；本工具不另設段位模式。
- `standingMinutes`（選填）：包裝指示的靜置分鐘，整數文法同上，raw 最多 2 個 UTF-16 code units，範圍 0–30。空字串表示包裝未指示靜置時間，輸出相關欄位為 null。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE）。
3. `referenceWatts`：空字串 EMPTY、非整數文法 INTEGER_FORMAT、範圍外 RANGE。
4. `actualWatts`：EMPTY、INTEGER_FORMAT、RANGE。
5. `packageMinutes`：EMPTY、INTEGER_FORMAT、RANGE。
6. `packageSeconds`：EMPTY、文法不合 FORMAT、範圍外 RANGE。
7. 跨欄檢查：包裝總時間 packageMinutes×60＋packageSeconds 必須大於 0，否則 RANGE，field 為 `packageSeconds`。
8. `powerLevelPercent`：EMPTY、INTEGER_FORMAT、RANGE。
9. `standingMinutes`：空字串合法（未提供）；否則 INTEGER_FORMAT、RANGE。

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
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（所有中間值為精確有理數；捨入只在輸出時套用，half-up：正數小數部分恰為一半時進位；本工具的秒數、功率與因子皆為正數，百分比變化可為負數，其捨入以絕對值 half-up 後再套用符號）：

1. 包裝總秒數 packageSecondsTotal＝packageMinutes×60＋packageSeconds（整數）。
2. 有效功率 effectiveWattsExact＝actualWatts×powerLevelPercent÷100（精確有理數，分母 100）。
3. 換算因子 conversionFactorExact＝referenceWatts÷effectiveWattsExact＝referenceWatts×100÷(actualWatts×powerLevelPercent)。
4. 精確換算秒數 exactAdjustedSecondsExact＝packageSecondsTotal×conversionFactorExact。
5. 實用秒數 practicalSeconds＝max(5, 5×floor(exactAdjustedSecondsExact÷5＋1/2))，即捨入至最接近的 5 秒倍數、恰在中點（餘數 2.5 秒）時進位，且最小為 5 秒。實用秒數是建議使用者在微波爐上設定的值；精確值同時輸出供複核。
6. 時間差 differenceSeconds＝practicalSeconds−packageSecondsTotal（可為負、正或 0，照實輸出）。
7. 百分比變化 percentChangeExact＝(conversionFactorExact−1)×100，自精確因子計算，不自實用秒數計算。
8. 能量 energyKilojoulesExact＝referenceWatts×packageSecondsTotal÷1000（kJ，精確至小數 3 位）；等於有效功率×精確換算秒數÷1000，兩式恆等。
9. 中途攪拌秒數 stirAtSeconds：practicalSeconds≤10 時為 null（時間太短，中途攪拌無意義）；否則為 min(practicalSeconds, 5×floor(exactAdjustedSecondsExact÷2÷5＋1/2))，即精確換算時間一半處捨入至最接近的 5 秒（中點進位），自精確值計算，不自實用秒數計算。
10. 靜置：standingMinutes 未提供時 standingMinutes、standingTimeDisplay、totalSecondsWithStanding 皆為 null；提供時 standingTimeDisplay 為 standingMinutes 的分：秒顯示，totalSecondsWithStanding＝practicalSeconds＋standingMinutes×60。靜置不乘以換算因子。
11. 警告 warnings（依下列順序判定，皆自精確值比較）：
    - conversionFactorExact＞2 時含 `"RATIO_OVER_2"`（恰等於 2 不警告）。
    - conversionFactorExact＜1/2 時含 `"RATIO_UNDER_HALF"`（恰等於 1/2 不警告）。
    - powerLevelPercent＜100 且 practicalSeconds＜60 時含 `"SHORT_TIME_DUTY_CYCLE"`（恰等於 60 秒不警告）。

時間顯示格式（packageTimeDisplay、practicalTimeDisplay、standingTimeDisplay）：分鐘為秒數÷60 的整數商（不補零），秒為餘數補零至兩位，以 `:` 連接，例如 255 秒顯示 `4:15`、5 秒顯示 `0:05`。

輸出格式（整數為 JSON 整數，其餘為字串）：

- referenceWatts、actualWatts、powerLevelPercent、packageSecondsTotal、practicalSeconds、differenceSeconds：整數（differenceSeconds 可為負）。
- effectiveWatts：小數 2 位，half-up，固定補零（精確值至多兩位小數）。
- conversionFactor：小數 4 位，half-up，固定補零。
- exactAdjustedSeconds：小數 2 位，half-up，固定補零。
- percentChange：小數 2 位，half-up（絕對值捨入後套用符號），負值帶 `-`，零輸出 `"0.00"`（不輸出負零）。
- energyKilojoules：小數 3 位，固定補零（精確值至多三位小數）。
- stirAtSeconds：整數或 null。standingMinutes：整數或 null。standingTimeDisplay：字串或 null。totalSecondsWithStanding：整數或 null。
- 結果欄位順序固定：referenceWatts、actualWatts、powerLevelPercent、effectiveWatts、conversionFactor、packageSecondsTotal、packageTimeDisplay、exactAdjustedSeconds、practicalSeconds、practicalTimeDisplay、differenceSeconds、percentChange、energyKilojoules、stirAtSeconds、standingMinutes、standingTimeDisplay、totalSecondsWithStanding、warnings、disclaimerZh、disclaimerEn。

警告訊息逐字固定（畫面與報告一致）：

- RATIO_OVER_2 zh-Hant：「換算後時間超過包裝時間的兩倍，功率差距很大；請分段加熱並提早檢查，避免外層過熱、中心未熱。」
- RATIO_OVER_2 en："The converted time is more than twice the package time because the wattage gap is large; heat in stages and check early to avoid an overheated outside and a cold center."
- RATIO_UNDER_HALF zh-Hant：「換算後時間不到包裝時間的一半，功率差距很大；請提早檢查，避免過熱或乾燥。」
- RATIO_UNDER_HALF en："The converted time is less than half the package time because the wattage gap is large; check early to avoid overheating or drying out."
- SHORT_TIME_DUTY_CYCLE zh-Hant：「低火力加熱時間短於 60 秒時，傳統微波爐的開關週期可能未完成一個循環，平均功率假設較不可靠；請提早檢查。」
- SHORT_TIME_DUTY_CYCLE en："With a power level below 100% and a converted time under 60 seconds, a conventional microwave's on-off cycle may not complete, so the average-power assumption is less reliable; check early."

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以能量等值換算微波時間：換算後時間＝包裝時間×（包裝標示功率÷（你的微波功率×火力百分比））。實際加熱會因食物份量、形狀、密度、起始溫度、容器與機型效率而不同，換算結果只是起始估計；請提早檢查、中途攪拌或翻面，靜置時間照包裝指示不縮放，肉類、禽肉、蛋與剩菜請以食物溫度計確認達到安全中心溫度。」
- disclaimerEn："This tool converts microwave time by energy equivalence: adjusted time = package time × (package wattage ÷ (your wattage × power-level percentage)). Actual heating varies with food amount, shape, density, starting temperature, container, and oven efficiency, so the result is only a starting estimate; check early, stir or turn midway, keep the package standing time unscaled, and use a food thermometer to confirm a safe internal temperature for meat, poultry, eggs, and leftovers."

固定下載 `microwave-wattage-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/microwave-wattage-converter/`。`public/js/core/microwave-wattage.mjs` 放純驗證、能量等值運算、捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程精確有理數：功率與秒數皆為整數，有效功率分母 100、換算因子為 referenceWatts×100÷(actualWatts×powerLevelPercent)，以 BigInt 分子分母運算；half-up 捨入以餘數與分母兩倍比較判定，捨入至 5 秒刻度先除以 5、half-up 至整數、再乘回 5；百分比變化的負值先對絕對值捨入再套用符號，不用浮點。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算時間」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、5 秒刻度中點進位、實用秒數下限 5 秒、因子恰等於 2 與 1/2 不警告、短時間警告恰等於 60 秒不觸發與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。24 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-lower-wattage` | 1000W 指示 3:00、700W 機型，精確 257.14 秒、實用 4:15，靜置 2 分鐘 |
| `higher-wattage` | 機型功率較高時間縮短，攪拌點刻度中點進位 |
| `same-wattage` | 功率相同因子 1.0000、時間不變 |
| `power-level-half` | 50% 火力時間加倍，因子恰為 2 不警告 |
| `power-level-70` | 1100W 指示、1000W 機型 70% 火力，有效功率 700W |
| `tie-nearest-five` | 精確值 127.50 秒在 5 秒刻度中點進位為 130 |
| `small-time-minimum` | 精確值 6.67 秒實用 5 秒，攪拌點為 null |
| `ratio-over-two` | 因子 2.5 觸發 RATIO_OVER_2 |
| `ratio-under-half` | 因子 0.4 觸發 RATIO_UNDER_HALF |
| `duty-cycle-short` | 50% 火力、實用 40 秒觸發 SHORT_TIME_DUTY_CYCLE |
| `standing-carried` | 靜置 3 分鐘原樣保留，總時間含靜置 |
| `max-watts-boundary` | 功率上限 3000W 合法端點 |
| `min-watts-boundary` | 功率下限 100W 合法端點 |
| `seconds-leading-zero` | 秒數接受前導零 05，攪拌點 32.5 秒中點進位 |
| `watts-range-low` | 包裝功率 99 RANGE |
| `watts-integer-format` | 機型功率小數 INTEGER_FORMAT |
| `seconds-range` | 秒數 60 RANGE |
| `seconds-format` | 秒數含字母 FORMAT |
| `total-time-zero` | 總時間 0:00 跨欄 RANGE |
| `minutes-range` | 分鐘 121 RANGE |
| `power-range-zero` | 火力百分比 0 RANGE |
| `standing-range` | 靜置 31 分鐘 RANGE |
| `first-error-order` | 多欄錯誤只報第一欄 EMPTY |
| `watts-input-limit` | 功率 raw 5 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（功率 3000、分鐘 120、秒 59、火力 100、靜置 30）、剛好超限（功率 3001 以 raw 4 字元 RANGE、分鐘 121、秒 60、火力 101、靜置 31）、錯型別、額外欄、單獨 surrogate、惡意字串、秒數 raw 3 字元 INPUT_LIMIT、火力百分比 1 的極端因子、快速改值及晚到訊息。驗證：因子恰等於 2 或 1/2 時不警告、略大於 2 或略小於 1/2 時警告；精確值恰在 5 秒刻度中點時進位；攪拌點自精確值而非實用秒數計算；靜置不隨因子縮放；能量以包裝功率與以有效功率兩式計算恆等。

候選 gate（均 NOT_RUN）

- 於 `tools/microwave-wattage-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「微波功率換算」，title「微波功率換算｜Gloss Tools」，description「輸入包裝標示功率、你的微波功率與包裝時間，依能量等值換算應設定的秒數與中途攪拌時間點。」。英文 lang=en，H1 “Microwave Wattage Converter”，title “Microwave Wattage Converter | Gloss Tools”，description “Enter the package wattage, your microwave wattage, and the package time to convert the time by energy equivalence, with a midway stir point.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。換算公式是什麼？換算後時間＝包裝時間×（包裝標示功率÷（你的微波功率×火力百分比）），即送入相同能量所需時間。 / What is the formula? Adjusted time = package time × (package wattage ÷ (your wattage × power-level percentage)), the time needed to deliver the same energy.
- FAQ。50% 火力是不是剛好兩倍時間？平均功率減半，所以能量等值時間加倍；但傳統機型以開關週期達成平均功率，加熱均勻度與全火力不同，請中途攪拌並提早檢查。 / Does 50% power take exactly twice as long? The average power is halved, so the energy-equivalent time doubles; however, a conventional oven reaches that average by cycling on and off, so heating evenness differs from full power — stir midway and check early.
- FAQ。靜置時間也要換算嗎？不要。靜置靠熱傳導完成加熱，與微波功率無關，請照包裝指示的靜置分鐘原樣保留，靜置後再以食物溫度計檢查。 / Should standing time be converted too? No. Standing completes cooking by conduction and does not depend on wattage; keep the package standing minutes unchanged and check the temperature after standing.
- FAQ。本工具以能量等值換算微波時間：換算後時間＝包裝時間×（包裝標示功率÷（你的微波功率×火力百分比））。實際加熱會因食物份量、形狀、密度、起始溫度、容器與機型效率而不同，換算結果只是起始估計；請提早檢查、中途攪拌或翻面，靜置時間照包裝指示不縮放，肉類、禽肉、蛋與剩菜請以食物溫度計確認達到安全中心溫度。 / This tool converts microwave time by energy equivalence: adjusted time = package time × (package wattage ÷ (your wattage × power-level percentage)). Actual heating varies with food amount, shape, density, starting temperature, container, and oven efficiency, so the result is only a starting estimate; check early, stir or turn midway, keep the package standing time unscaled, and use a food thermometer to confirm a safe internal temperature for meat, poultry, eggs, and leftovers.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://microwave-wattage-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/microwave-wattage-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
