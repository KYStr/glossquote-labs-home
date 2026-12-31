# 纖維攝取建議 / Fiber Intake Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-fiber-intake-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上輸入年齡、性別與日常活動量，立刻得到依台灣官方參考值的每日膳食纖維足夠攝取量（公克/天）；若再填入今天估計吃到的膳食纖維公克數，得到與目標的差距、達成百分比與四級判定；若再填入每日總熱量，另得到以每 1,000 大卡 14 公克為基準的密度目標與是否達到。可下載報告留存。

- 桌面。對照飲食紀錄或營養標示加總的纖維公克數，逐項確認今天離目標還差多少。
- 行動。買便當或手搖飲前快速核對今天的纖維攝取是否明顯不足。

成功結果是一個目標公克數（附年齡層、活動量與生命期加量明細）與（選填時）差距、百分比與判定，全部可由使用者對照釘定表格手算複核。資料只保留在目前頁面草稿。

## scope

固定模型：年齡（足歲）×性別×活動量 → 膳食纖維足夠攝取量（Adequate Intake, AI）。釘定來源：衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版（2020 年公告、碳水化合物章節表二與總表，2026-12-21 查核國健署專區仍公告第八版）——膳食纖維 AI 以每 1,000 大卡 14 公克為基準，依各年齡、性別與活動量的熱量建議換算為下表（公克/天）。第八版因證據不足未訂膳食纖維上限攝取量（UL）；超過 AI 不判定為有害，本工具只中性報告超出公克數。

釘定表格（逐字，公克/天；活動量欄位順序：低 low／稍低 slightly-low／適度 moderate／高 high）：

| 年齡層 ageBand | 男性 male | 女性 female |
| --- | --- | --- |
| 19–30 | 26／30／34／38 | 20／23／27／29 |
| 31–50 | 25／29／34／37 | 20／23／27／29 |
| 51–70 | 24／27／32／35 | 20／22／25／28 |
| 71+ | 23／27／30／— | 18／21／24／— |

71 歲以上來源表只有低／稍低／適度三欄，沒有「高」欄；選「高」回 ACTIVITY_UNAVAILABLE，不外推。生命期加量（女性，疊加於同年齡層、同活動量數值）：懷孕第一期 pregnancy-1 +0、懷孕第二期 pregnancy-2 +5、懷孕第三期 pregnancy-3 +5、哺乳期 lactation +7。密度基準：每 1,000 大卡 14 公克（第八版 AI 的換算基準）。

本工具 v1 只涵蓋 19 歲以上成人（上表四個年齡層）。19 歲以下回 RANGE 並明示不在涵蓋範圍，不套用成人數值、不自創兒童數值。來源表另有未成年年齡層，留待後續版本逐格查核後擴充。

非目標：食物纖維含量查詢或飲食紀錄加總、水溶性與非水溶性纖維分別目標（第八版只訂總膳食纖維）、熱量需求推估（每日熱量為使用者選填輸入，本工具不推估）、個人化醫療或營養診斷、便秘或其他症狀處置建議。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `macro-split-calculator` 分配三大營養素比例；本工具只算膳食纖維 AI 目標與差距，不分配碳水化合物總量。
- `protein-intake-calculator` 算蛋白質攝取目標；本工具不算任何蛋白質數字。
- `sugar-intake-limit-calculator` 以總熱量算游離糖上限；本工具以年齡×性別×活動量查纖維 AI，熱量只用於選填的密度對照，兩者方向相反（上限 vs 足夠量）。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「年齡（歲） / Age (years)」
- 欄位「性別 / Sex」：選項「女性 / Female」「男性 / Male」
- 欄位「日常活動量 / Activity level」：選項「低 / Low」「稍低 / Slightly low」「適度 / Moderate」「高 / High」
- 欄位「生命期 / Life stage」：選項「無 / None」「懷孕第一期 / First trimester」「懷孕第二期 / Second trimester」「懷孕第三期 / Third trimester」「哺乳期 / Lactation」
- 欄位「今日膳食纖維攝取（公克，選填） / Fiber eaten today (g, optional)」
- 欄位「每日總熱量（大卡，選填） / Daily energy (kcal, optional)」
- 「計算纖維目標 / Calculate fiber target」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`typical-female-35`），明示範例並等待手動執行。
- 結果先摘要目標公克數與其組成（年齡層、活動量、生命期加量），再列攝取判定與密度對照（若有填）。成功才顯示「下載報告 / Download report」。結果區固定顯示免責聲明：「本工具依衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版的膳食纖維足夠攝取量做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。」 / "This tool is an educational estimate based on the dietary fiber Adequate Intakes in the 8th edition of Taiwan's Dietary Reference Intakes (Health Promotion Administration), not medical or nutrition advice; consult a doctor or dietitian for personal guidance." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含目標與判定（若有）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"ageYears":"35","sex":"female","activityLevel":"slightly-low","lifeStage":"none","currentIntakeGrams":"","dailyEnergyKcal":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

判定文案（status → 顯示文字，逐字釘定）：

- `well-below`：「明顯低於足夠攝取量 / Well below the Adequate Intake」
- `below`：「低於足夠攝取量 / Below the Adequate Intake」
- `near`：「接近足夠攝取量 / Near the Adequate Intake」
- `met`：「已達足夠攝取量 / At or above the Adequate Intake」

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `ageYears`：ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數，raw 最多 8 單元，範圍 19–120（足歲；本工具不由生日推算年齡）。預設 `"35"`。
- `sex`：列舉字串，僅 `"female"` 或 `"male"`，raw 最多 16 單元。預設 `"female"`。
- `activityLevel`：列舉字串，僅 `"low"`、`"slightly-low"`、`"moderate"`、`"high"`，raw 最多 16 單元。預設 `"slightly-low"`。
- `lifeStage`：列舉字串，僅 `"none"`、`"pregnancy-1"`、`"pregnancy-2"`、`"pregnancy-3"`、`"lactation"`，raw 最多 16 單元。預設 `"none"`。
- `currentIntakeGrams`：ASCII 十進字串，整數或一位小數（`0`、`14`、`14.5`；不接受 `.5`、`14.`、兩位小數、符號、空白、指數），raw 最多 8 單元，範圍 0–500.0。空字串表示未填（省略判定），不是錯誤。預設 `""`。
- `dailyEnergyKcal`：ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數，raw 最多 8 單元，範圍 500–10000。空字串表示未填（省略密度對照），不是錯誤。預設 `""`。

欄位順序：`ageYears` → `sex` → `activityLevel` → `lifeStage` → `currentIntakeGrams` → `dailyEnergyKcal`。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

驗證順序：

1. 容量：任一欄 raw 長度超過其上限 → INPUT_LIMIT（依欄位順序逐欄查）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（同欄位順序）。
3. `ageYears`：空字串 EMPTY；不符整數文法 INTEGER_FORMAT；超出 19–120 RANGE。
4. `sex`：空字串 EMPTY；不在列舉內 ENUM。
5. `activityLevel`：空字串 EMPTY；不在列舉內 ENUM。
6. `lifeStage`：空字串 EMPTY；不在列舉內 ENUM。
7. `currentIntakeGrams`：空字串視為省略，跳過；不符一位小數文法 DECIMAL_FORMAT；超出 0–500.0 RANGE。
8. `dailyEnergyKcal`：空字串視為省略，跳過；不符整數文法 INTEGER_FORMAT；超出 500–10000 RANGE。
9. 跨欄（依此序）：`sex` 為 `"male"` 且 `lifeStage` 不為 `"none"` → LIFE_STAGE_NOT_APPLICABLE（field=`lifeStage`）；`ageYears` ≥ 71 且 `activityLevel` 為 `"high"` → ACTIVITY_UNAVAILABLE（field=`activityLevel`）。

計算（全程精確有理數，捨入只在輸出時 half-up 至小數 1 位；目標與加量為整數，不捨入）：

1. 年齡層：19–30 → `"19-30"`；31–50 → `"31-50"`；51–70 → `"51-70"`；71–120 → `"71+"`。
2. baseTargetGrams = scope 釘定表格[ageBand][sex][activityLevel]（71+ 的 high 已於驗證步驟 9 排除）。
3. lifeStageAdditionGrams：`none` 0、`pregnancy-1` 0、`pregnancy-2` 5、`pregnancy-3` 5、`lactation` 7。targetGrams = baseTargetGrams + lifeStageAdditionGrams。
4. 若填攝取量 A（公克）：gapGrams = targetGrams − A（帶號；負值表示已超過目標）；surplusGrams = max(0, A − targetGrams)；percentOfTarget = A×100/targetGrams；判定以未捨入百分比為準：p < 50 → `well-below`；50 ≤ p < 80 → `below`；80 ≤ p < 100 → `near`；p ≥ 100 → `met`（恰好 50% 屬 below、恰好 80% 屬 near、恰好 100% 屬 met）。
5. 若填每日熱量 E（大卡）：densityTargetGrams = E×14/1000；intakePer1000Kcal = A×1000/E（未填 A 時為 null）；meetsDensity 以未捨入精確比較判定：A×1000 ≥ 14×E → true，否則 false（未填 A 時為 null；恰好 14 公克/1,000 大卡算達到）。
6. 結果 `{ageBand, sex, activityLevel, lifeStage, baseTargetGrams, lifeStageAdditionGrams, targetGrams, assessment, density, disclaimerZh, disclaimerEn}`；assessment 未填攝取量時為 null，填時為 `{intakeGrams, gapGrams, surplusGrams, percentOfTarget, status}`；density 未填熱量時為 null，填時為 `{dailyEnergyKcal, densityTargetGrams, intakePer1000Kcal, meetsDensity}`。baseTargetGrams、lifeStageAdditionGrams、targetGrams、dailyEnergyKcal 為 JSON 整數；其餘數值輸出 half-up 至小數 1 位（JSON 數字，如 9.0 序列化為 9、60.9 為 60.9；深度比對以數值相等為準）。disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：
   - disclaimerZh：「本工具依衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版的膳食纖維足夠攝取量做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。」
   - disclaimerEn："This tool is an educational estimate based on the dietary fiber Adequate Intakes in the 8th edition of Taiwan's Dietary Reference Intakes (Health Promotion Administration), not medical or nutrition advice; consult a doctor or dietitian for personal guidance."

固定下載 `fiber-intake-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請填寫必填欄位。 / Fill in the required field.」
- INTEGER_FORMAT：「請輸入整數。 / Enter a whole number.」
- DECIMAL_FORMAT：「纖維攝取請輸入最多一位小數的公克數。 / Fiber intake must be grams with at most one decimal place.」
- ENUM：「請選擇有效選項。 / Choose a valid option.」
- RANGE：「數值超出允許範圍（本工具涵蓋 19 歲以上成人）。 / Value is outside the allowed range (this tool covers adults aged 19 and over).」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」
- LIFE_STAGE_NOT_APPLICABLE：「懷孕與哺乳加量只適用於女性。 / Pregnancy and lactation additions apply to females only.」
- ACTIVITY_UNAVAILABLE：「71 歲以上來源表沒有「高」活動量欄，請改選其他活動量。 / The source table has no High activity column for ages 71 and over; choose another activity level.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/fiber-intake-calculator/`。`public/js/core/fiber-intake.mjs` 放純驗證、查表、推導、格式化（釘定表格為凍結常數；精確有理數以 BigInt 分子/分母運算，half-up 捨入以十進字串實作，不用浮點決定捨入；判定與密度比較一律用未捨入精確值）。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算纖維目標」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤和三種 controller case 的證據。 |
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
| `typical-female-35` | 35 歲女性稍低活動量，攝取 14 公克，低於目標 |
| `male-exact-met` | 恰好 100% 屬 met，差距 0 |
| `band-boundary-30-low` | 30 歲男性低活動量目標 26，恰好 50% 屬 below |
| `band-boundary-31-low` | 31 歲男性低活動量目標 25（年齡層切換） |
| `senior-71-boundary` | 71 歲女性低活動量目標 18，恰好 50% 屬 below |
| `well-below-49-5` | 49.5% 屬 well-below，一位小數攝取 |
| `near-half-up` | 百分比 81.25 half-up 為 81.3，屬 near |
| `near-80-boundary` | 恰好 80% 屬 near |
| `surplus-met` | 超過目標，差距為負、超出量為正 |
| `pregnancy-second` | 懷孕第二期 +5 加量 |
| `lactation` | 哺乳期 +7 加量 |
| `pregnancy-first` | 懷孕第一期 +0，恰好達標 |
| `no-intake` | 未填攝取量，assessment 為 null |
| `density-below` | 密度對照未達 14 公克/1,000 大卡 |
| `density-met` | 密度對照達到，密度目標 33.6 |
| `density-exact-14` | 恰好 14 公克/1,000 大卡算達到 |
| `intake-zero` | 攝取 0 與省略的區別，0% 屬 well-below |
| `max-age-120` | 年齡上限 120，71+ 年齡層 |
| `age-under-19` | 19 歲以下回 RANGE |
| `activity-unavailable-71-high` | 71 歲以上選高活動量回 ACTIVITY_UNAVAILABLE |
| `male-life-stage` | 男性選懷孕期回 LIFE_STAGE_NOT_APPLICABLE |
| `sex-enum` | 性別不在列舉內回 ENUM |
| `intake-format` | 攝取量最多一位小數 |
| `energy-range` | 熱量低於下限回 RANGE |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證年齡層切換（30/31、50/51、70/71）、恰好 50%/80%/100% 判定邊界、百分比未捨入判定、half-up 邊界（81.25→81.3）、懷孕第一期 +0 與未選生命期的區別、71+ 高活動量拒絕、攝取 0 與省略的區別。目標恆等於表格值加生命期加量；同一性別活動量下，年齡層目標不隨年齡增加而增加（表格性質，逐格核對）。

候選 gate（均 NOT_RUN）

- 於 `tools/fiber-intake-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「纖維攝取建議」，title「纖維攝取建議｜Gloss Tools」，description「依台灣國人膳食營養素參考攝取量第八版，依年齡、性別與活動量查每日膳食纖維足夠攝取量，並計算與實際攝取的差距。」。英文 lang=en，H1 “Fiber Intake Calculator”，title “Fiber Intake Calculator | Gloss Tools”，description “Look up the daily dietary fiber Adequate Intake by age, sex and activity level from Taiwan's Dietary Reference Intakes, and compare it with actual intake.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。目標怎麼訂的？依國健署《國人膳食營養素參考攝取量》第八版，膳食纖維足夠攝取量以每 1,000 大卡 14 公克為基準，依年齡、性別與活動量換算成表格數值；懷孕第二、三期加 5 公克、哺乳期加 7 公克。 / How is the target set? The 8th edition of Taiwan's Dietary Reference Intakes sets the fiber Adequate Intake at 14 grams per 1,000 kcal, converted into table values by age, sex and activity level; add 5 grams in the second and third trimesters and 7 grams during lactation.
- FAQ。吃超過目標有害嗎？第八版因證據不足沒有訂上限攝取量；本工具只中性報告超出公克數。增加纖維請循序漸進並攝取足夠水分。 / Is exceeding the target harmful? The 8th edition sets no upper limit for fiber due to insufficient evidence; this tool only reports the surplus neutrally. Increase fiber gradually and drink enough water.
- FAQ。19 歲以下可以用嗎？本工具只涵蓋 19 歲以上成人的表格列；未成年請諮詢兒科醫師或營養師。 / Can users under 19 use it? This tool covers only the adult rows (19 and over); for minors, consult a pediatrician or dietitian.
- FAQ。恰好 100% 算達標嗎？算；判定以未捨入百分比為準，恰好 80% 屬「接近」、恰好 50% 屬「低於」。 / Does exactly 100% count as meeting the target? Yes; bands use the unrounded percent, exactly 80% is Near and exactly 50% is Below.
- FAQ。本工具的性質？本工具依衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版的膳食纖維足夠攝取量做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。 / What is this tool? This tool is an educational estimate based on the dietary fiber Adequate Intakes in the 8th edition of Taiwan's Dietary Reference Intakes (Health Promotion Administration), not medical or nutrition advice; consult a doctor or dietitian for personal guidance.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://fiber-intake-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/fiber-intake-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
