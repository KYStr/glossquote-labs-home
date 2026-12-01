# 體表面積計算 / Body Surface Area Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-body-surface-area-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有身高與體重，想知道以常用公式估算的體表面積是多少平方公尺，並看兩個常用公式的結果差多少。

- 桌面。桌面填上身高與體重，逐項核對 Mosteller 結果、Du Bois 對照與兩者差值。
- 行動。手機在查資料時快速試算，不登入、不儲存個人資料。

成功結果：使用者輸入身高（cm）與體重（kg），得到 Mosteller 體表面積、Du Bois 體表面積、兩者差值（m²）與差異百分比。資料只保留在目前頁面草稿。

固定免責聲明（逐字，結果區、報告與 FAQ 皆同）：

- zh-Hant：「本工具僅以身高與體重估算體表面積，不構成醫療建議、診斷或藥物劑量依據；如需臨床用途，請依醫療專業人員指示與適用公式。」
- en: "This tool only estimates body surface area from height and weight. It is not medical advice, a diagnosis, or a basis for drug dosing; for clinical use, follow your clinician's instructions and the formula your protocol specifies."

## scope

以身高與體重估算體表面積的雙公式對照試算。非目標為藥物劑量計算、診斷、治療建議、BMI 或熱量需求（TDEE）、依年齡或性別修正、其他 BSA 公式（Haycock、Gehan-George、Boyd 等）、燒燙傷面積百分比（Rule of Nines 等）。

與近似工具的實質差異：

- [bmi-tdee-calculator](../bmi-tdee-calculator/SPEC.md) BMI／TDEE 計算：以身高體重算 BMI 分級與每日熱量需求。此處不算 BMI、不算熱量，只算體表面積（m²）。
- `waist-height-ratio-calculator` 腰高比（本 checkout 的 docs/specs/ 無此規格檔，故以 slug 與功能區分、不虛構連結）：以腰圍與身高算腰高比分級。此處不輸入腰圍，輸出是面積而非比值分級。

公式來源（2026-11-30 查核）：Mosteller 公式 BSA (m²) = √(身高 cm × 體重 kg ÷ 3600)，出自 Mosteller RD, "Simplified calculation of body-surface area", N Engl J Med. 1987;317(17):1098。Du Bois 公式 BSA (m²) = 0.007184 × 身高(cm)^0.725 × 體重(kg)^0.425，出自 Du Bois D, Du Bois EF, "A formula to estimate the approximate surface area if height and weight be known", Arch Intern Med. 1916;17:863–871。兩公式皆為由身高體重推估的經驗公式，不是直接量測；Du Bois 原始推導僅以九名受試者量測為據，此限制在 FAQ 揭露。判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「身高（公分）/ Height (cm)」、「體重（公斤）/ Weight (kg)」
- 「計算體表面積 / Calculate body surface area」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`basic-180-80`），明示範例並等待手動執行。
- 「體表面積估算 / Body surface area estimate」先摘要 Mosteller 結果，再列 Du Bois 對照與差值。成功才顯示「下載報告 / Download report」。結果區顯示 goal 節的固定免責聲明。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。差值為負時以負號顯示，不以顏色暗示好壞。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"heightCm":"","weightKg":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field、row=null。JSON fixture 即介面。

欄位順序固定：`heightCm`、`weightKg`。兩欄皆為字串，皆須出現且非空。

- 無號小數字串文法：`0` 或非零開頭整數，後可接小數點與 1–2 位小數；無空白、符號、指數、千分位逗號。
- 每欄 raw 長度上限 16 個字元。
- 範圍：heightCm 30–300（含端點）；weightKg 1–500（含端點）。此為本工具釘定的輸入界線，不宣稱為醫學界線。

先容量、再 surrogate、再該欄文法，欄位順序依上列順序，逐欄回第一個錯誤。容量超限 INPUT_LIMIT、成對 surrogate 損壞 UNICODE、欄位空 EMPTY、文法不合 DECIMAL_FORMAT、範圍不合 RANGE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row=null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

計算（H 為身高 cm、W 為體重 kg，皆為解析後的十進值）：

1. Mosteller：mosteller = √(H × W ÷ 3600)。
2. Du Bois：duBois = 0.007184 × H^0.725 × W^0.425。常數 0.007184 與指數 0.725（身高）、0.425（體重）逐字釘定，不以 0.20247（公尺版常數）或近似指數替代。
3. 差值 difference = mosteller − duBois（未捨入值相減）。差異百分比 differencePercent = difference ÷ duBois × 100（未捨入值計算）。

捨入：mostellerM2、duBoisM2、differenceM2 四捨五入（half-up）至小數 3 位，固定三位小數輸出（如 "2.000"）；differencePercent half-up 至小數 2 位。負值保留負號；捨入後為零的負值正規化為 "0.000"／"0.00"，不輸出負零。捨入僅在輸出時一次，差值與百分比由未捨入值計算，因此 differenceM2 可能與兩個已捨入 BSA 之差差 0.001。

輸入回顯欄位（heightCm、weightKg）為正規化十進字串：去除小數尾零與小數點（"165.50"→"165.5"、"180.00"→"180"）。

result 欄位順序固定：heightCm、weightKg、mostellerM2、duBoisM2、differenceM2、differencePercent、disclaimerZh、disclaimerEn。disclaimerZh 與 disclaimerEn 為 goal 節固定免責聲明逐字字串。

固定下載 `body-surface-area-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/body-surface-area-calculator/`。依實作清單版面：`public/js/core/` 放純驗證、公式計算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/app.js` 管事件、狀態與安全 DOM。`public/index.html` 與 `public/en/index.html` 為兩個靜態入口。`scripts/` 只做可重現 preview build、靜態 check 與 loopback serve，不取線上檔、不發布。

- 核心以 IEEE 754 double 計算平方根與冪次（Math.sqrt／Math.pow），輸出捨入以十進字串做 half-up；fixtures 的每個輸出值距捨入邊界皆有足夠餘裕（見 AUTHOR-CHECK 的邊界距離記錄），跨引擎浮點差異不改變捨入結果。禁止以 locale 格式化機器值。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算體表面積」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤與三種 controller case 的證據。 |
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
| `basic-180-80` | Mosteller 恰為整數 2.000 的基本案例 |
| `typical-170-65` | 一般成人身材，Du Bois 略高於 Mosteller |
| `child-120-30` | 兒童身材，Mosteller 恰為 1.000 |
| `small-100-15` | 小身材，Mosteller 捨入邊界附近但跨引擎穩定 |
| `tall-heavy-190-100` | 高大身材 |
| `decimal-input` | 小數輸入與回顯正規化 |
| `min-boundary` | 身高與體重下限端點 |
| `max-boundary` | 身高與體重上限端點 |
| `same-mosteller-160-90` | Mosteller 同為 2.000 但 Du Bois 明顯較低 |
| `typical-175-70` | 一般成人身材第二例 |
| `tall-light-200-72` | 高瘦身材，Du Bois 高於 Mosteller |
| `height-empty` | 身高未填 |
| `weight-format` | 體重含單位字元 |
| `height-below-range` | 身高低於下限 |
| `weight-above-range` | 體重高於上限 |
| `height-zero` | 身高為零 |
| `height-too-long` | 身高原始字串超過 16 字元，容量先於文法 |
| `schema-extra-field` | 未知欄位為 SCHEMA |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。所有成功案例的輸出值距捨入邊界最近者（small-100-15 的 Mosteller）仍遠大於 double 跨引擎誤差，驗證時須以高精度重算確認捨入不變。

候選 gate（均 NOT_RUN）

- 於 `tools/body-surface-area-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「體表面積計算」，title「體表面積計算｜Gloss Tools」，description「以身高與體重估算體表面積，Mosteller 公式為主、Du Bois 公式對照，並顯示兩者差值。」。英文 lang=en，H1 “Body Surface Area Calculator”，title “Body Surface Area Calculator | Gloss Tools”，description “Estimate body surface area from height and weight with the Mosteller formula, compare the Du Bois formula, and see the difference.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。兩個公式為什麼不同？兩者都是由身高體重推估的經驗公式，Mosteller 以平方根簡化，Du Bois 以冪次擬合，結果通常接近但不相同；本工具僅以身高與體重估算體表面積，不構成醫療建議、診斷或藥物劑量依據；如需臨床用途，請依醫療專業人員指示與適用公式。 / Why do the two formulas differ? Both are empirical estimates from height and weight: Mosteller uses a square root, Du Bois uses fitted powers, so results are usually close but not identical. This tool only estimates body surface area from height and weight. It is not medical advice, a diagnosis, or a basis for drug dosing; for clinical use, follow your clinician's instructions and the formula your protocol specifies.
- FAQ。可以拿來算藥物劑量嗎？不可以。本工具僅以身高與體重估算體表面積，不構成醫療建議、診斷或藥物劑量依據；如需臨床用途，請依醫療專業人員指示與適用公式。 / Can I use this for drug dosing? No. This tool only estimates body surface area from height and weight. It is not medical advice, a diagnosis, or a basis for drug dosing; for clinical use, follow your clinician's instructions and the formula your protocol specifies.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://body-surface-area-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/body-surface-area-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
