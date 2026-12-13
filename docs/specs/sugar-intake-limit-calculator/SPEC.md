# 糖攝取上限 / Sugar Intake Limit Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-sugar-intake-limit-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上輸入每日總熱量，立刻得到依 WHO 指引的游離糖每日上限：10% 上限與 5% 條件建議各是多少公克、約幾茶匙；若再填入今天估計吃的游離糖公克數，得到占總熱量百分比、是否超標與超額公克，可下載報告留存。

- 桌面。看著營養標示或飲食紀錄，把總熱量與糖公克數填入，逐項確認上限。
- 行動。買飲料前快速核對一杯飲料的糖量是否已超過整天上限。

成功結果是兩個上限數字（公克＋茶匙＋大卡）與（選填時）三級判定，全部可由使用者手算複核。資料只保留在目前頁面草稿。

## scope

固定模型：每日總熱量（大卡）→ 游離糖上限。釘定來源：WHO《Guideline: Sugars intake for adults and children》（2015）——成人與兒童游離糖應低於總熱量 10%（強建議），進一步低於 5% 有額外健康益處（條件建議）；游離糖指添加糖及蜂蜜、糖漿、果汁與果汁濃縮液中天然存在的糖，不含新鮮蔬果與牛奶中的糖。糖熱量以 4 大卡/公克計；茶匙換算釘定 1 茶匙 = 4 公克（營養標示慣例；實際平茶匙砂糖約 4.2 公克，公克數為權威值，茶匙僅供想像）。

非目標：食物或飲料糖分查詢、飲食紀錄與加總、個人化醫療或營養診斷、其他營養素（蛋白質、脂肪、纖維等）目標、兒童專屬分齡表（WHO 百分比對成人與兒童相同，本工具只接受總熱量輸入）。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `macro-split-calculator` 分配三大營養素比例；本工具只算游離糖上限與超標判定，不分配碳水化合物總量。
- `protein-intake-calculator` 算蛋白質攝取目標；本工具不算任何蛋白質數字。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「每日總熱量（大卡） / Daily energy (kcal)」
- 欄位「今日游離糖攝取（公克，選填） / Free sugars eaten today (g, optional)」
- 「計算糖攝取上限 / Calculate sugar limit」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`typical-2000`），明示範例並等待手動執行。
- 結果先摘要兩個上限，再列實際攝取判定（若有填）。成功才顯示「下載報告 / Download report」。結果區固定顯示免責聲明：「本工具依 WHO 2015 年糖攝取指引做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。」 / "This tool is an educational estimate based on the WHO 2015 sugars guideline, not medical or nutrition advice; consult a doctor or dietitian for personal guidance." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含兩個上限與判定（若有）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"dailyEnergyKcal":"2000","actualSugarGrams":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

判定文案（status → 顯示文字，逐字釘定）：

- `below-5`：「低於 5% 條件建議 / Below the 5% conditional suggestion」
- `below-10`：「低於 10% 上限，未達 5% 條件建議 / Below the 10% limit, above the 5% conditional suggestion」
- `at-or-above-10`：「達到或超過 10% 上限 / At or above the 10% limit」

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `dailyEnergyKcal`：ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數，raw 最多 8 單元，範圍 500–10000。預設 `"2000"`。
- `actualSugarGrams`：ASCII 十進字串，整數或一位小數（`0`、`25`、`25.5`；不接受 `.5`、`25.`、兩位小數、符號、空白、指數），raw 最多 8 單元，範圍 0–1000.0。空字串表示未填（省略判定），不是錯誤。預設 `""`。

先容量、再 surrogate、再該欄文法，欄位順序 `dailyEnergyKcal` → `actualSugarGrams`。未另外指明時容量 INPUT_LIMIT、缺內容 EMPTY、超列 ROW_LIMIT、不成對 surrogate UNICODE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

驗證順序：

1. 容量：任一欄 raw 長度 > 8 → INPUT_LIMIT（先查 `dailyEnergyKcal`，再 `actualSugarGrams`）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（同欄位順序）。
3. `dailyEnergyKcal`：空字串 EMPTY；不符整數文法 INTEGER_FORMAT；超出 500–10000 RANGE。
4. `actualSugarGrams`：空字串視為省略，跳過；不符一位小數文法 DECIMAL_FORMAT；超出 0–1000.0 RANGE。

計算（全程精確有理數，捨入只在輸出時 half-up 至小數 1 位；所有值非負）：

1. 10% 上限：kcal = E/10；grams = E/40（= E×10%÷4）；teaspoons = grams/4。
2. 5% 條件建議：kcal = E/20；grams = E/80；teaspoons = grams/4。
3. 若填實際攝取 A（公克）：actualKcal = A×4；percentOfEnergy = A×400/E；判定以未捨入百分比為準：< 5 → `below-5`；5 ≤ p < 10 → `below-10`；p ≥ 10 → `at-or-above-10`（恰好 5% 不算低於 5%，恰好 10% 不算低於 10%）。overLimit10Grams = max(0, A − E/40)；overLimit5Grams = max(0, A − E/80)。
4. 結果 `{limit10:{kcal,grams,teaspoons}, limit5:{kcal,grams,teaspoons}, assessment, disclaimerZh, disclaimerEn}`；assessment 未填時為 null，填時為 `{actualGrams, actualKcal, percentOfEnergy, status, overLimit10Grams, overLimit5Grams}`。所有數值輸出 half-up 至小數 1 位（JSON 數字，如 50.0 序列化為 50、6.3 為 6.3；深度比對以數值相等為準）。disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：
   - disclaimerZh：「本工具依 WHO 2015 年糖攝取指引做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。」
   - disclaimerEn："This tool is an educational estimate based on the WHO 2015 sugars guideline, not medical or nutrition advice; consult a doctor or dietitian for personal guidance."

固定下載 `sugar-intake-limit-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請輸入每日總熱量。 / Enter your daily energy intake.」
- INTEGER_FORMAT：「每日總熱量請輸入整數大卡。 / Daily energy must be a whole number of kcal.」
- DECIMAL_FORMAT：「游離糖攝取請輸入最多一位小數的公克數。 / Free sugars must be grams with at most one decimal place.」
- RANGE：「數值超出允許範圍。 / Value is outside the allowed range.」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/sugar-intake-limit-calculator/`。`public/js/core/sugar-intake.mjs` 放純驗證、推導、格式化（精確有理數以 BigInt 分子/分母運算，half-up 捨入以十進字串實作，不用浮點決定捨入）。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算糖攝取上限」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。17 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `typical-2000` | 2000 大卡基本上限，未填實際攝取 |
| `below-5` | 實際攝取低於 5% 條件建議 |
| `between-5-and-10` | 介於 5% 與 10% 之間 |
| `over-10` | 超過 10% 上限 |
| `exact-10-boundary` | 恰好 10% 不算低於 10% |
| `exact-5-boundary` | 恰好 5% 不算低於 5% |
| `rounding-1800` | 茶匙 half-up 捨入（11.25→11.3、5.625→5.6） |
| `percent-rounding` | 小數實際攝取與多處捨入 |
| `classification-unrounded` | 百分比顯示 10.0 但未捨入 9.98 仍屬 below-10 |
| `min-energy` | 能量下限 500 與實際攝取 0 |
| `max-energy` | 能量上限 10000 |
| `empty-energy` | 能量必填 |
| `energy-format` | 能量不接受小數 |
| `energy-range` | 能量低於下限 |
| `actual-format` | 實際攝取最多一位小數 |
| `actual-range` | 實際攝取超過上限 |
| `energy-too-long` | 容量先於文法與範圍 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證恰好 5%/10% 邊界、百分比未捨入判定、half-up 邊界（6.25→6.3、23.75→23.8）、實際攝取 0 與省略的區別。所有上限公克隨能量單調不減，10% 上限恆為 5% 建議的兩倍（捨入前）。

候選 gate（均 NOT_RUN）

- 於 `tools/sugar-intake-limit-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「糖攝取上限」，title「糖攝取上限｜Gloss Tools」，description「依 WHO 指引把每日總熱量換算成游離糖上限公克與茶匙，並判定實際攝取是否超標。」。英文 lang=en，H1 “Sugar Intake Limit Calculator”，title “Sugar Intake Limit Calculator | Gloss Tools”，description “Turn daily energy intake into WHO free-sugars limits in grams and teaspoons, and check whether actual intake exceeds them.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。游離糖包含哪些？添加糖及蜂蜜、糖漿、果汁與果汁濃縮液中的糖；新鮮蔬果與牛奶中的糖不算。 / What counts as free sugars? Added sugars and sugars in honey, syrups, fruit juices and juice concentrates; sugars in fresh fruit, vegetables and milk do not count.
- FAQ。一茶匙是幾公克？本工具釘定 1 茶匙 = 4 公克（標示慣例）；實際平茶匙砂糖約 4.2 公克，公克數為準。 / How many grams is a teaspoon? This tool pins 1 teaspoon = 4 grams (label convention); a level teaspoon of sugar weighs about 4.2 grams, so grams are authoritative.
- FAQ。恰好 10% 算超標嗎？WHO 建議是「低於」10%，恰好 10% 歸入達到或超過上限。 / Does exactly 10% exceed the limit? The WHO recommendation is less than 10%, so exactly 10% counts as at or above the limit.
- FAQ。本工具的性質？本工具依 WHO 2015 年糖攝取指引做教育性估算，不是醫療或營養診斷建議；個人需求請諮詢醫師或營養師。 / What is this tool? This tool is an educational estimate based on the WHO 2015 sugars guideline, not medical or nutrition advice; consult a doctor or dietitian for personal guidance.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://sugar-intake-limit-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/sugar-intake-limit-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
