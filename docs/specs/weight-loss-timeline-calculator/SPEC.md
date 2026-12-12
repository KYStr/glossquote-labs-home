# 減重時程估算 / Weight Loss Timeline Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-weight-loss-timeline-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者已有目前體重、目標體重與打算維持的每日熱量赤字，想在開始前先知道大概要幾週、每個階段的里程碑日期，以及這個速度是否太快。

- 桌面。填上三個數字與選填起始日，立刻看到預估天數、週數、里程碑與目標日期，調整赤字比較不同時程。
- 行動。手機上快速核對「生日之前來不來得及」，不留下任何紀錄。

成功結果是一份可重算的時程：總赤字、預估天數、里程碑體重與日期、速率警告。資料只保留在目前頁面草稿。

## scope

靜態能量換算的時程模型：每公斤體重變化固定以 7,700 大卡計，每日赤字假設全程不變。非目標為 TDEE／基礎代謝計算、動態代謝模型、飲食與運動處方、體重紀錄、醫療診斷或建議。

模型與來源釘定如下，2026-11-30 查核。

- 靜態換算 7,700 kcal/kg：源自 Wishnofsky（1958）每磅脂肪組織約 3,500 大卡的估計，換算公制約 7,716 kcal/kg；本工具釘定慣用圓整值 7,700（差距約 0.2%），所有計算只用 7,700。Hall 等人（Lancet 2011）指出此靜態規則忽略體重下降後的代謝適應，會高估減重速度；本工具揭露此限制，不做動態修正。來源：Hall KD et al., Quantification of the effect of energy imbalance on bodyweight, Lancet 2011;378:826–837（PMC3880593，https://pmc.ncbi.nlm.nih.gov:443/articles/PMC3880593/）。
- 速率警告門檻：未捨入的每週減重率嚴格大於 0.90 kg/週時 rateStatus 為 TOO_FAST。美國 CDC 將每週約 1–2 磅（約 0.45–0.91 kg）描述為漸進、穩定的速度；本工具取其上界並圓整釘定為 0.90 kg/週（略保守），僅顯示警告、不阻止計算。來源：CDC, Steps for Losing Weight（https://www.cdc.gov/healthy-weight-growth/losing-weight/?CDC_AAref_Val=https://www.cdc.gov/healthyweight/losing_weight/index.html）。

與相近工具的差異。

- bmi-tdee-calculator 計算 BMI 與每日總熱量消耗；本工具不算消耗，只把使用者給的赤字換成時程。
- ideal-weight-calculator 給理想體重區間；本工具的目標體重由使用者輸入，不做區間判定。
- calories-burned-calculator 估算單次運動消耗；本工具處理的是全程累積赤字與日期。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「目前體重與目標體重（公斤） / Current and target weight (kg)」
- 欄位或說明「每日熱量赤字（大卡）與起始日（選填） / Daily calorie deficit (kcal) and start date (optional)」
- 「計算減重時程 / Calculate timeline」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「預估時程與里程碑 / Estimated timeline and milestones」先摘要天數與週數，再列四個里程碑；rateStatus 為 TOO_FAST 時在摘要旁以文字及符號顯示速率警告。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入、選項、來源或範例改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。TOO_FAST 以文字及符號提示，不只靠顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"currentWeightKg":"80.0","targetWeightKg":"70.0","dailyDeficitKcal":"500","startDate":""}` 並聚焦首來源欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。textarea 以 DOM 的 LF 值為準。

- `currentWeightKg`、`targetWeightKg`：ASCII 十進字串，文法 `^(0|[1-9]\d*)(\.\d)?$`（至多一位小數），raw 每欄最多 8 個 UTF-16 單位；值域 20.0–500.0 公斤，以十分之一公斤整數（200–5000）運算。
- `dailyDeficitKcal`：ASCII 十進整數字串，文法 `^(0|[1-9]\d*)$`，raw 最多 5 個單位；值域 1–2500。
- `startDate`：選填；空白表示未填。非空白須符合 `^\d{4}-\d{2}-\d{2}$`，年份 1900–2100，且為存在的公曆日期；raw 最多 10 個單位。
- 預設 currentWeightKg 80.0、targetWeightKg 70.0、dailyDeficitKcal 500、startDate 空白。

驗證順序固定：依 currentWeightKg、targetWeightKg、dailyDeficitKcal、startDate 逐欄驗證；每欄先容量（INPUT_LIMIT）、再不成對 surrogate（UNICODE）、再空白（必填欄 EMPTY；startDate 空白合法）、再文法（DECIMAL_FORMAT／INTEGER_FORMAT／DATE_FORMAT）、再範圍與日期存在性（RANGE／DATE_INVALID）。全部欄位通過後才做跨欄檢查：targetWeightKg 必須嚴格小於 currentWeightKg，否則 TARGET_NOT_LOWER（field=targetWeightKg）。整份失敗回 `{ok:false,error:{code,field,row}}`，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語，逐字釘定）。

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 請填寫這個欄位。 | Fill in this field. |
| DECIMAL_FORMAT | 請輸入至多一位小數的數字，例如 80.0。 | Enter a number with at most one decimal place, such as 80.0. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| DATE_FORMAT | 請以 YYYY-MM-DD 格式輸入日期。 | Enter the date as YYYY-MM-DD. |
| DATE_INVALID | 這個日期不存在。 | This date does not exist. |
| RANGE | 數值超出允許範圍。 | The value is outside the allowed range. |
| TARGET_NOT_LOWER | 目標體重必須小於目前體重。 | The target weight must be lower than the current weight. |
| INPUT_LIMIT | 輸入太長。 | The input is too long. |
| UNICODE | 輸入含有不完整的字元。 | The input contains an incomplete character. |
| SCHEMA | 輸入格式不正確。 | The input shape is not valid. |

計算（全程整數與有理數運算，無浮點誤差）。

1. lossTenths = currentTenths − targetTenths（>0）；totalDeficitKcal = lossTenths × 770。
2. estimatedDays = ceil(totalDeficitKcal ÷ dailyDeficitKcal)；fullWeeks = floor(estimatedDays ÷ 7)；remainingDays = estimatedDays mod 7；estimatedWeeks = estimatedDays ÷ 7 以 half-up 捨入至小數一位（僅顯示）。
3. weeklyLossKg = dailyDeficitKcal ÷ 1100（即 deficit×7÷7700 的精確有理數），以 half-up 捨入至小數兩位顯示；rateStatus 以未捨入值判定：weeklyLossKg > 0.90 時為 TOO_FAST，否則 OK。
4. targetDate = startDate + estimatedDays 天（起始日本身為第 0 天）；未填 startDate 時為 null。日期加法用公曆（proleptic Gregorian）整數日數運算，與主機時區無關。
5. 里程碑固定四列 percent = 25、50、75、100：dayOffset = ceil(totalDeficitKcal × percent ÷ (100 × dailyDeficitKcal))；weightKg = currentWeightKg − lossKg × percent ÷ 100 的精確有理數，以 half-up 捨入至小數兩位；date = startDate + dayOffset，未填時為 null。

結果欄位順序固定：currentWeightKg（一位小數字串）、targetWeightKg（一位小數字串）、dailyDeficitKcal（整數）、startDate（字串或 null）、lossKg（一位小數字串）、totalDeficitKcal（整數）、estimatedDays（整數）、estimatedWeeks（一位小數字串）、fullWeeks（整數）、remainingDays（整數）、weeklyLossKg（兩位小數字串）、rateStatus（OK／TOO_FAST）、targetDate（字串或 null）、milestones（四列，每列 percent、weightKg、dayOffset、date）、disclaimerZh、disclaimerEn。

免責聲明逐字釘定，結果區、FAQ 與報告三處完全相同。

- disclaimerZh：「本工具以每公斤 7,700 大卡的靜態換算估算減重時程，僅供教育與規劃參考，不是醫療建議；實際速度會隨體重下降與身體適應而趨緩，請諮詢醫療專業人員。」
- disclaimerEn："This tool estimates a weight-loss timeline with a static conversion of 7,700 kcal per kilogram. It is for education and planning only, not medical advice; the actual pace slows as body weight falls and the body adapts, so consult a medical professional."

固定下載 `weight-loss-timeline-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/weight-loss-timeline-calculator/`。`public/js/core/weight-loss.mjs` 放純驗證、推導、格式化；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 體重以十分之一公斤整數、赤字以整數運算；捨入只在輸出格式化時以精確有理數 half-up 套用。日期加法以整數日數（civil-from-days 演算法）實作，不用 Date 物件做日期運算，避免時區與主機差異。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算減重時程」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、速率門檻 990/991 邊界和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。18 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic` | 基本時程與四個里程碑日期 |
| `no-start-date` | 未填起始日，日期為 null，里程碑 half-up 邊界 |
| `too-fast` | 速率警告觸發但仍計算 |
| `boundary-990` | 每週恰 0.90 公斤不警告 |
| `boundary-991` | 顯示 0.90 但未捨入值超限，警告觸發 |
| `leap-year` | 跨閏年 2 月 29 日 |
| `min-loss` | 最小減重 0.1 公斤 |
| `large-loss` | 40 公斤跨年份長時程 |
| `target-not-lower` | 目標不小於目前，跨欄錯誤 |
| `weight-format` | 體重兩位小數，文法錯誤 |
| `weight-range` | 體重低於下限 |
| `deficit-zero` | 赤字為零 |
| `deficit-format` | 赤字含小數 |
| `date-invalid` | 不存在的日期 |
| `date-format` | 日期格式錯誤 |
| `empty-current` | 必填空白 |
| `input-limit` | 容量先於文法 |
| `year-range` | 年份低於 1900 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（500.0 公斤、赤字 2500）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 estimatedDays 的 ceil 邊界（整除與餘 1）、里程碑 dayOffset 的 ceil、2024-02-29 合法與 2026-02-29 不合法、targetDate 跨年。所有里程碑 dayOffset 不遞減且最後一列等於 estimatedDays。

候選 gate（均 NOT_RUN）

- 於 `tools/weight-loss-timeline-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「減重時程估算」，title「減重時程估算｜Gloss Tools」，description「以目前體重、目標體重與每日熱量赤字，用每公斤 7,700 大卡的靜態換算估算減重天數、里程碑與目標日期。」。英文 lang=en，H1 “Weight Loss Timeline Calculator”，title “Weight Loss Timeline Calculator | Gloss Tools”，description “Estimate days, milestones and a target date from current weight, goal weight and a daily calorie deficit, using a static 7,700 kcal per kilogram conversion.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。為什麼實際減重比估算慢？靜態換算假設赤字不變，體重下降後身體消耗也會下降，速度通常會趨緩。 / Why is real weight loss slower than the estimate? The static conversion assumes a constant deficit; as body weight falls, energy expenditure also falls, so the pace usually slows.
- FAQ。速率警告是什麼意思？每週減重率超過 0.90 公斤時顯示；CDC 將每週約 1–2 磅描述為漸進穩定的速度。 / What does the rate warning mean? It appears when the weekly loss rate exceeds 0.90 kg; the CDC describes about 1 to 2 pounds a week as a gradual, steady pace.
- FAQ。本工具以每公斤 7,700 大卡的靜態換算估算減重時程，僅供教育與規劃參考，不是醫療建議；實際速度會隨體重下降與身體適應而趨緩，請諮詢醫療專業人員。 / This tool estimates a weight-loss timeline with a static conversion of 7,700 kcal per kilogram. It is for education and planning only, not medical advice; the actual pace slows as body weight falls and the body adapts, so consult a medical professional.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://weight-loss-timeline-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/weight-loss-timeline-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
