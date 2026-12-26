# 氣炸鍋換算 / Air Fryer Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-air-fryer-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

家庭料理者只有一般烤箱（靜止空氣）食譜、想用氣炸鍋做同一道菜時，手上有食譜寫的溫度與時間，卻不知道氣炸鍋該設幾度、幾分鐘；反過來，手上有氣炸鍋食譜、只有烤箱可用時也一樣。本工具把食譜的溫度與時間依固定規則換算成另一種設備的設定，並給出提早檢查與中途搖籃的時間點，讓使用者設定後仍能以熟度檢查收尾，而不是盲目照時間起鍋。

- 桌面。在電腦上輸入烤箱食譜的 400°F、30 分鐘，核對氣炸鍋建議設定 375°F、24 分鐘與第 18 分鐘提早檢查後再開始烹調。
- 行動。在廚房用手機輸入冷凍食品包裝上的烤箱指示 200°C、20 分鐘，立刻看到氣炸鍋維持 200°C、10 分鐘。

成功結果為可手算複核的輸入溫度雙單位值、精確換算溫度、對齊刻度的建議設定（°F 與 °C）、換算後分鐘數、提早檢查與搖籃提醒分鐘數，以及溫度超出常見氣炸鍋範圍時的警告。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定換算規則（製造商公開指引，來源見下）：

- 新鮮食材，烤箱→氣炸鍋：溫度降低 25°F，時間乘以 4/5（減少 20%）。依據 KitchenAid 官方指引：「Conventional oven baking to air frying: Reduce the air fryer temperature to 25°F below suggested oven temperature, then reduce the cook time by 20 percent.」
- 冷凍食材，烤箱→氣炸鍋：溫度不變，時間乘以 1/2（減少約 50%）。依據 Instant Brands UK 官方換算表：「For many frozen foods, keep the temperature the same but reduce the cooking time by around 50%.」KitchenAid 指引未涵蓋冷凍包裝食品，故冷凍規則採用 Instant Brands UK 的單一明確規則，不與其他來源的 25% 數字混合。
- 反向（氣炸鍋→烤箱）使用上述規則的精確逆運算：新鮮食材溫度提高 25°F、時間乘以 5/4；冷凍食材溫度不變、時間乘以 2。製造商指引多只公布正向規則；反向為本工具定義的算術逆運算，精確值層可逆，但建議設定（最接近的 5 度）與整數分鐘的捨入會使來回換算不必然回到原值，SPEC 明示此不對稱（見 inputsOutputs 案例 `reverse-roundtrip-asymmetry`）。

溫度差以華氏為正準：25°F 的溫度間隔精確等於 125/9 °C（約 13.9°C）。本工具只釘定單一正準偏移（先換算為 °F、套用 ±25°F、再換算回 °C），不另設「−15°C」或「−20°C」的第二套偏移，避免同一溫度因輸入單位不同得到不同結果。Instant Brands UK 對新鮮食材建議降低 20°C、時間減少 20–25%，與 KitchenAid 的 25°F（約 13.9°C）、20% 不同；各來源數字分歧屬已知事實，本工具釘定 KitchenAid 的單一規則集並在免責聲明揭露結果因機型而異，不宣稱通用標準。

非目標為：食材專屬烹調時間／溫度表（雞肉、薯條等逐項查表）；已是風扇／旋風烤箱（fan/convection）溫度的食譜再換算（輸入一律視為一般靜止空氣烤箱食譜，旋風食譜請先依原食譜說明換算為一般烤箱溫度）；油炸鍋食譜換算（KitchenAid 另有「降 25°F、時間不變」的油炸規則，不在本工具範圍）；瓦斯爐火標記（gas mark）換算；預熱時間估算；份量縮放與籃子容量判斷；熟度保證或食品安全判定（只提醒以食物溫度計確認中心溫度）。

與近似工具的實質差異：

- oven-temperature-converter 只做 °F／°C／gas mark 等溫度單位的等值換算，不改變烹調設定；本工具的單位換算只是中間步驟，核心是依設備差異調整溫度與時間，輸出的是另一種設備的建議設定。
- meat-temperature-guide 提供肉類中心溫度與靜置時間表；本工具不查中心溫度表，只在免責聲明要求使用者以食物溫度計確認。
- microwave-wattage-converter 以微波功率比例縮放時間，不涉及溫度偏移；本工具同時調整溫度與時間，且溫度偏移依食材狀態而不同。
- cooking-measurement-converter 處理體積／重量換算；本工具不處理食材份量。

判定規則由本文定義，無線上資料或外部服務依賴。換算規則為製造商指引的起始值而非保證值，免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「換算方向與食材狀態 / Direction and food state」
- 欄位或說明「食譜溫度與單位 / Recipe temperature and unit」
- 欄位或說明「食譜時間（分鐘） / Recipe time (minutes)」
- 「換算設定 / Convert settings」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「建議設定 / Suggested settings」先摘要（建議溫度 °F／°C、換算後分鐘數、提早檢查分鐘數）再列明細（精確換算溫度、搖籃提醒、時間差、範圍警告）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。建議溫度超出常見氣炸鍋範圍時以文字及符號顯示固定警告（見 inputsOutputs）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"direction":"ovenToAirFryer","foodState":"fresh","temperature":"400","tempUnit":"F","timeMinutes":"30"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`direction`、`foodState`、`temperature`、`tempUnit`、`timeMinutes`。

- `direction`（必填）：`"ovenToAirFryer"`（烤箱→氣炸鍋）或 `"airFryerToOven"`（氣炸鍋→烤箱）。raw 最多 16 個 UTF-16 code units。
- `foodState`（必填）：`"fresh"`（新鮮）或 `"frozen"`（冷凍）。raw 最多 16 個 UTF-16 code units。
- `temperature`（必填）：食譜溫度，數值文法 `^(0|[1-9]\d*)(\.\d)?$`（至多一位小數），raw 最多 6 個 UTF-16 code units。範圍依 `tempUnit`：`"F"` 時 200–550（含端點）；`"C"` 時 90–290（含端點）。
- `tempUnit`（必填）：`"F"` 或 `"C"`。raw 最多 2 個 UTF-16 code units。
- `timeMinutes`（必填）：食譜時間（分鐘），整數文法 `^(0|[1-9]\d*)$`，raw 最多 3 個 UTF-16 code units，範圍 1–480。

溫度換算為精確有理數，計算全程不使用浮點：°C→°F 為 C×9/5＋32；°F→°C 為 (F−32)×5/9。溫度偏移一律在 °F 正準值上套用：先把輸入溫度換算為精確 °F，套用偏移後再換算回 °C，不使用「−15°C」等第二套偏移。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE）。
3. `direction`：空字串 EMPTY、非允許值 FORMAT。
4. `foodState`：空字串 EMPTY、非允許值 FORMAT。
5. `tempUnit`：空字串 EMPTY、非允許值 FORMAT。
6. `temperature`：空字串 EMPTY、數值文法不合 FORMAT、依 tempUnit 換算前範圍外 RANGE。
7. `timeMinutes`：空字串 EMPTY、非整數文法 INTEGER_FORMAT、範圍外 RANGE。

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

計算（所有中間值為精確有理數；捨入只在輸出時套用，half-up：正數小數部分恰為一半時進位；本工具所有溫度與時間皆為正數）：

1. 輸入溫度精確值：inputF（°F）與 inputC（°C）互為精確換算（輸入單位的值即原值，另一單位以 9/5 公式換算）。
2. 溫度偏移 temperatureDeltaF（°F）：`ovenToAirFryer`＋`fresh` 為 −25；`ovenToAirFryer`＋`frozen` 為 0；`airFryerToOven`＋`fresh` 為 ＋25；`airFryerToOven`＋`frozen` 為 0。換算後精確溫度 convertedF＝inputF＋temperatureDeltaF；convertedC＝(convertedF−32)×5/9。
3. 建議設定 suggestedSettingF／suggestedSettingC：convertedF／convertedC 各自獨立捨入至最接近的 5 度倍數，恰在中點（餘數 2.5）時進位（half-up 至 5 度刻度）。兩單位獨立捨入，故建議設定對不必然互為精確換算；使用者依自己設備的刻度單位取用。
4. 時間因子 timeFactor：`ovenToAirFryer`＋`fresh` 為 4/5；`ovenToAirFryer`＋`frozen` 為 1/2；`airFryerToOven`＋`fresh` 為 5/4；`airFryerToOven`＋`frozen` 為 2/1。精確換算時間 convertedTimeExact＝timeMinutes×timeFactor。
5. 換算後分鐘數 convertedMinutes＝max(1, half-up 捨入至整數的 convertedTimeExact)。最小值 1 分鐘為下限：精確值小於 0.5 時捨入為 0，但輸出 1。
6. 提早檢查 firstCheckMinutes＝clamp(half-up 捨入至整數的 convertedTimeExact×3/4, 1, convertedMinutes)。搖籃提醒 shakeAtMinutes＝clamp(half-up 捨入至整數的 convertedTimeExact×1/2, 1, convertedMinutes)。兩者皆自精確值計算，不自已捨入的 convertedMinutes 計算；clamp 只在下限 1 與上限 convertedMinutes 之間截斷。
7. 時間差 timeDifferenceMinutes＝convertedMinutes−timeMinutes（可為負、正或 0，照實輸出）。
8. 警告 warnings（只在目標設備為氣炸鍋、即 `direction` 為 `ovenToAirFryer` 時判定，依輸入單位的建議設定判定）：tempUnit 為 `"F"` 且 suggestedSettingF＞400，或 tempUnit 為 `"C"` 且 suggestedSettingC＞200 時含 `"ABOVE_COMMON_MAX"`；tempUnit 為 `"F"` 且 suggestedSettingF＜180，或 tempUnit 為 `"C"` 且 suggestedSettingC＜80 時含 `"BELOW_COMMON_MIN"`。恰等於 400／200／180／80 時不警告。`airFryerToOven` 時 warnings 恆為空陣列。警告門檻為常見籃式氣炸鍋的刻度範圍（美規機型常見上限 400°F、歐規機型常見上限 200°C），只作提醒，不改變建議設定值。

輸出格式（溫度與因子為字串，分鐘與建議設定為整數）：

- inputTemperatureF、inputTemperatureC、convertedTemperatureF、convertedTemperatureC：小數 2 位，half-up，固定補零。
- temperatureDeltaF：`"-25.00"`、`"0.00"` 或 `"25.00"`。
- suggestedSettingF、suggestedSettingC：整數（5 的倍數）。
- timeFactor：`"0.80"`、`"0.50"`、`"1.25"` 或 `"2.00"`。
- convertedTimeExactMinutes：小數 2 位（精確值至多兩位小數：分母 4 的倍數），固定補零。
- inputMinutes、convertedMinutes、firstCheckMinutes、shakeAtMinutes、timeDifferenceMinutes：整數（timeDifferenceMinutes 可為負）。
- 結果欄位順序固定：direction、foodState、inputTemperatureF、inputTemperatureC、temperatureDeltaF、convertedTemperatureF、convertedTemperatureC、suggestedSettingF、suggestedSettingC、inputMinutes、timeFactor、convertedTimeExactMinutes、convertedMinutes、firstCheckMinutes、shakeAtMinutes、timeDifferenceMinutes、warnings、disclaimerZh、disclaimerEn。

警告訊息逐字固定（畫面與報告一致）：

- ABOVE_COMMON_MAX zh-Hant：「建議溫度高於許多氣炸鍋的上限（華氏模式 400°F／攝氏模式 200°C），若機型達不到請改用最高溫並提早檢查。」
- ABOVE_COMMON_MAX en："The suggested temperature is above the maximum of many air fryers (400 °F in Fahrenheit mode / 200 °C in Celsius mode); if your model cannot reach it, use its maximum and check early."
- BELOW_COMMON_MIN zh-Hant：「建議溫度低於許多氣炸鍋的下限（華氏模式 180°F／攝氏模式 80°C），若機型達不到請改用最低溫並提早檢查。」
- BELOW_COMMON_MIN en："The suggested temperature is below the minimum of many air fryers (180 °F in Fahrenheit mode / 80 °C in Celsius mode); if your model cannot reach it, use its minimum and check early."

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依固定規則換算烤箱與氣炸鍋設定：新鮮食材由烤箱轉氣炸鍋時溫度降低 25°F、時間乘以 0.8，反向換算時溫度提高 25°F、時間乘以 1.25；冷凍食材溫度不變，由烤箱轉氣炸鍋時時間乘以 0.5、反向乘以 2。實際結果會因機型功率、食材厚度與份量而不同，請提早檢查熟度，肉類請以食物溫度計確認中心溫度達到食品安全標準。」
- disclaimerEn："This tool converts between oven and air fryer settings with fixed rules: for fresh food, oven to air fryer lowers the temperature by 25 °F and multiplies the time by 0.8, and the reverse raises the temperature by 25 °F and multiplies the time by 1.25; for frozen food the temperature stays the same, with time multiplied by 0.5 from oven to air fryer and by 2 in reverse. Actual results vary with appliance power, food thickness, and quantity, so check doneness early and use a food thermometer to confirm that meat reaches a safe internal temperature."

固定下載 `air-fryer-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/air-fryer-converter/`。`public/js/core/air-fryer.mjs` 放純驗證、溫度換算、規則套用、捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程精確有理數：溫度字串以整數十分位解析，°C→°F 為 ×9/5＋32、°F→°C 為 ×5/9，偏移 ±25 與時間因子 4/5、1/2、5/4、2/1 皆為分數，以 BigInt 分子分母運算；half-up 捨入以餘數與分母兩倍比較判定，捨入至 5 度刻度先除以 5、half-up 至整數、再乘回 5，不用浮點。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算設定」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、5 度刻度中點進位、時間下限 1 分鐘、警告門檻恰等於上限不警告與三種 controller case 的證據。 |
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
| `basic-oven-to-airfryer` | 烤箱 400°F／30 分鐘新鮮食材，氣炸鍋 375°F／24 分鐘 |
| `celsius-input` | 攝氏輸入 200°C，先換算為 392°F 再降 25°F |
| `frozen-keep-temp` | 冷凍食材溫度不變、時間減半，超出常見上限警告 |
| `reverse-fresh` | 氣炸鍋→烤箱新鮮食材，溫度加 25°F、時間乘以 1.25 |
| `reverse-frozen` | 氣炸鍋→烤箱冷凍食材，溫度不變、時間乘以 2 |
| `time-rounding` | 精確時間 14.40 分鐘捨入為 14，檢查與搖籃自精確值計算 |
| `frozen-tie-half-up` | 精確時間 7.50 分鐘中點進位為 8 |
| `minimum-time-floor` | 精確時間 0.80 分鐘，輸出下限 1 分鐘 |
| `below-common-min` | 建議溫度 175°F 低於常見下限警告 |
| `above-common-max` | 建議溫度 475°F 高於常見上限警告 |
| `celsius-low-boundary` | 攝氏下限 90°C，建議設定 75°C 觸發下限警告 |
| `decimal-temp` | 一位小數溫度 350.5°F 的精確換算 |
| `setting-tie-half-up` | 精確溫度 327.5°F 在 5 度刻度中點進位為 330 |
| `forward-small-time` | 烤箱 7 分鐘→氣炸鍋精確 5.60 分鐘捨入為 6 |
| `reverse-roundtrip-asymmetry` | 反向換算 6 分鐘→精確 7.50 分鐘捨入為 8，來回不對稱 |
| `maximum-time` | 時間上限 480 分鐘 |
| `celsius-frozen-boundary` | 攝氏冷凍 200°C，建議設定恰等於 200 不警告 |
| `temp-range-low` | 華氏 199 低於範圍下限 RANGE |
| `time-zero` | 時間 0 RANGE |
| `time-integer-format` | 時間小數 INTEGER_FORMAT |
| `direction-format` | 方向非允許值 FORMAT |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `time-input-limit` | 時間 raw 4 字元 INPUT_LIMIT |
| `temp-empty` | 溫度空白 EMPTY |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（華氏 550、攝氏 290、時間 480）、剛好超限（華氏 551、攝氏 291、時間 481 以 raw 3 字元 RANGE）、錯型別、額外欄、單獨 surrogate、惡意字串、溫度 raw 7 字元 INPUT_LIMIT、溫度兩位小數 FORMAT、快速改值及晚到訊息。驗證：建議設定恰等於 400°F／200°C 時不警告、405°F／205°C 時警告；精確時間恰為 0.5 的倍數時中點進位；提早檢查與搖籃自精確值而非已捨入分鐘數計算；反向換算的建議設定不保證來回一致。

候選 gate（均 NOT_RUN）

- 於 `tools/air-fryer-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「氣炸鍋換算」，title「氣炸鍋換算｜Gloss Tools」，description「輸入烤箱食譜的溫度與時間，依固定規則換算氣炸鍋的建議溫度、分鐘數與提早檢查時間點。」。英文 lang=en，H1 “Air Fryer Converter”，title “Air Fryer Converter | Gloss Tools”，description “Enter an oven recipe temperature and time to convert them to suggested air fryer settings, minutes, and an early-check point.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。換算規則是什麼？新鮮食材由烤箱轉氣炸鍋時溫度降低 25°F、時間乘以 0.8；冷凍食材溫度不變、時間乘以 0.5；反向換算用逆運算。 / What is the conversion rule? For fresh food, oven to air fryer lowers the temperature by 25 °F and multiplies the time by 0.8; for frozen food the temperature stays the same and the time is multiplied by 0.5; the reverse direction uses the inverse operations.
- FAQ。食譜已經是旋風烤箱溫度時怎麼辦？本工具的輸入視為一般烤箱食譜，請先依原食譜說明換算為一般烤箱溫度再輸入。 / What if the recipe already uses a fan oven temperature? This tool treats the input as a conventional oven recipe; convert it to a conventional oven temperature first, following the recipe's own guidance.
- FAQ。本工具依固定規則換算烤箱與氣炸鍋設定：新鮮食材由烤箱轉氣炸鍋時溫度降低 25°F、時間乘以 0.8，反向換算時溫度提高 25°F、時間乘以 1.25；冷凍食材溫度不變，由烤箱轉氣炸鍋時時間乘以 0.5、反向乘以 2。實際結果會因機型功率、食材厚度與份量而不同，請提早檢查熟度，肉類請以食物溫度計確認中心溫度達到食品安全標準。 / This tool converts between oven and air fryer settings with fixed rules: for fresh food, oven to air fryer lowers the temperature by 25 °F and multiplies the time by 0.8, and the reverse raises the temperature by 25 °F and multiplies the time by 1.25; for frozen food the temperature stays the same, with time multiplied by 0.5 from oven to air fryer and by 2 in reverse. Actual results vary with appliance power, food thickness, and quantity, so check doneness early and use a food thermometer to confirm that meat reaches a safe internal temperature.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://air-fryer-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/air-fryer-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
