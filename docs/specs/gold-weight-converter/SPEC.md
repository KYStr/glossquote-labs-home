# 黃金重量換算 / Gold Weight Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-gold-weight-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在銀樓買賣金飾、回收舊金或看國際金價時，手邊的重量單位常不一致：銀樓以台錢報價、秤重顯示公克、國際金價以金衡盎司計價。使用者要把任一單位的黃金重量換算成台兩、錢、分、厘、公克與金衡盎司的對照值，並在自行輸入當日金價時估算金額。

- 桌面。桌面填上重量與單位，逐項核對六個單位的換算值與台制分解（幾兩幾錢幾分幾厘）。
- 行動。手機在銀樓櫃檯前快速換算，不登入、不查即時金價。

成功結果：使用者輸入重量與來源單位，得到六個單位的等值換算（小數 6 位）、台制整數分解與餘數公克；選填金價（每台兩或每公克，單位由使用者選）時，另得估算金額（整數元）與四種單位價格對照。資料只保留在目前頁面草稿。

固定免責聲明（逐字，結果區、報告與 FAQ 皆同）：

- zh-Hant：「本工具僅依輸入數字換算黃金重量與估算金額，不提供即時金價、不構成買賣建議或估價保證；實際交易請以銀樓或交易對象公告的牌價、成色與扣重規則為準。」
- en: "This tool only converts gold weights and estimates amounts from the numbers you enter. It does not provide live gold prices and is not buying or selling advice or a valuation guarantee; for actual trades, use the posted prices, fineness, and weight-deduction rules of the gold shop or counterparty."

## scope

台制金衡單位與公制、金衡盎司之間的重量換算，以及使用者自填金價的金額估算。非目標為即時金價或匯率查詢、成色（K 金／純度）換算、工錢與買賣價差、扣重規則、典當或回收估價、投資建議、市兩（50 公克）與司馬兩等其他地區單位。

換算常數（釘定，逐字）：

| 單位 | 代碼 | 公克（精確值） | 來源 |
| --- | --- | --- | --- |
| 厘 | `li` | 0.0375 | 1 錢 = 10 分、1 分 = 10 厘（台制十進位） |
| 分 | `fen` | 0.375 | 同上 |
| 錢 | `qian` | 3.75 | 經濟部標準檢驗局衡器檢定檢查技術規範：1 台兩 = 37.5 公克、1 台兩 = 10 台錢 |
| 台兩 | `taiLiang` | 37.5 | 同上；1 台斤 = 600 公克 = 16 台兩 |
| 公克 | `gram` | 1 | 公制 |
| 金衡盎司 | `troyOunce` | 31.1034768 | NIST Handbook 44 Appendix C：1 金衡盎司 = 480 格令，1 格令 = 64.79891 毫克（精確定義），480 × 0.06479891 = 31.1034768 公克 |

與近似工具的實質差異：

- legacy `unit-converter` 一般單位換算：涵蓋長度、重量、溫度等一般單位的兩兩換算。此處只做黃金交易的台制金衡單位（兩／錢／分／厘）與公克、金衡盎司的六單位對照表、台制整數分解，以及自填金價的金額估算；一般單位換算不提供金價金額，台制分解亦非其輸出。
- `currency-converter` 匯率換算（本 checkout 無此規格檔，以 slug 區分）：以使用者輸入匯率換算幣別金額。此處不換算幣別，金價金額固定以新台幣元計，金價由使用者輸入、不查即時行情。

判定規則由本文定義，無線上資料或外部服務依賴。常數核實日期 2026-11-30；台兩 37.5 公克與市兩 50 公克不同，本工具只用台兩，FAQ 須揭露此區別。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「重量 / Weight」、「單位 / Unit」（台兩／錢／分／厘／公克／金衡盎司）、「金價（選填）/ Gold price (optional)」、「金價單位 / Price unit」（每台兩／每公克）
- 「換算重量 / Convert weight」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`one-qian`），明示範例並等待手動執行。
- 「換算結果 / Conversion results」先摘要再列細節：六單位對照表、台制分解、金價估算（有填金價時）。成功才顯示「下載報告 / Download report」。結果區顯示 goal 節的固定免責聲明。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。未填金價時金額區顯示未填說明，不顯示假數字。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"amount":"","fromUnit":"qian","price":"","priceUnit":"perTaiLiang"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field、row=null。JSON fixture 即介面。

欄位順序固定：`amount`、`fromUnit`、`price`、`priceUnit`。四欄皆為字串，皆須出現（選填的 `price` 以空字串表示未填）。

- 無號小數字串文法（`amount`、`price`）：`0` 或非零開頭整數，後可接小數點與 1–6 位小數（`amount`）或 1–2 位小數（`price`）；無空白、符號、指數、千分位逗號。
- `fromUnit` 必須恰為 `li`、`fen`、`qian`、`taiLiang`、`gram`、`troyOunce` 之一。
- `priceUnit` 必須恰為 `perTaiLiang`、`perGram` 之一；`price` 為空字串時仍驗證 `priceUnit` 列舉，但不計算金額。
- 每欄 raw 長度上限：`amount` 16 個字元、`price` 16 個字元；`fromUnit` 與 `priceUnit` 不設長度上限，先以列舉判定。
- `amount` 數值範圍：大於 0 且不超過 1,000,000（以來源單位計）。`price` 非空時數值範圍：大於 0 且不超過 100,000,000。

驗證順序固定：先 SCHEMA（物件形狀），再依欄位順序 `amount`、`fromUnit`、`price`、`priceUnit` 逐欄驗證；每欄內依序為容量（INPUT_LIMIT）→ 不成對 surrogate（UNICODE）→ 文法（EMPTY／DECIMAL_FORMAT／UNIT_UNKNOWN）→ 範圍（RANGE）。整份失敗回 `{ok:false,error:{code,field,row}}`，`row` 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL／WORKER_ERROR，不回傳堆疊。

錯誤碼與觸發條件（逐字）：

- `SCHEMA`：input 非普通物件、欄位缺漏／多餘／型別非字串／accessor。field、row=null。
- `INPUT_LIMIT`：`amount` 或 `price` raw 長度超過 16。
- `UNICODE`：欄位含不成對 surrogate。
- `EMPTY`：`amount` 為空字串。
- `DECIMAL_FORMAT`：`amount` 或非空 `price` 不符上述小數字串文法。
- `UNIT_UNKNOWN`：`fromUnit` 不在六單位列舉內，或 `priceUnit` 不在兩列舉內。
- `RANGE`：`amount` 數值為 0 或超過 1,000,000；`price` 非空且數值為 0 或超過 100,000,000。

計算規則（精確有理數，中間值不捨入）：

1. 公克精確值 `gramsExact = amount × factor(fromUnit)`，factor 依 scope 表：li = 3/80、fen = 3/8、qian = 15/4、taiLiang = 75/2、gram = 1、troyOunce = 19439673/625000（即 31.1034768）。
2. 六單位等值 = `gramsExact ÷ factor(unit)`，輸出時 half-up 捨入至小數 6 位，固定 6 位小數字串。
3. 台制分解：`totalLi = gramsExact ÷ (3/80)`，取整數部分 `liFloor`（向下取整）；`taiLiang = liFloor ÷ 1000` 的整數商，`qian`、`fen`、`li` 依序為百位、十位、個位數字；`remainderGrams = gramsExact − liFloor × (3/80)`，輸出 half-up 至小數 6 位；`exact` 為 remainderGrams 精確值是否為 0。
4. 金價：`price` 為空字串時 `priceStatus = "PRICE_OMITTED"`，`valueTwd` 與 `unitPrices` 為 null。否則 `priceStatus = "PRICED"`；每公克價精確值 `pricePerGram = price`（perGram）或 `price × 2/75`（perTaiLiang，即 ÷37.5）；`valueTwd = gramsExact × pricePerGram`，輸出 half-up 至整數元（整數）；`unitPrices` 四欄由精確 `pricePerGram` 乘各單位 factor，輸出 half-up 至小數 2 位固定字串：perGram ×1、perQian ×15/4、perTaiLiang ×75/2、perTroyOunce ×19439673/625000。

result 欄位順序固定：amount、fromUnit、grams、taiLiang、qian、fen、li、troyOunce、decomposition、priceStatus、valueTwd、unitPrices、disclaimerZh、disclaimerEn。amount 為輸入字串原文回顯，fromUnit 為輸入列舉原文。decomposition 欄位順序：taiLiang、qian、fen、li、remainderGrams、exact。unitPrices 欄位順序：perGram、perQian、perTaiLiang、perTroyOunce。disclaimerZh 與 disclaimerEn 為 goal 節固定免責聲明逐字字串。

固定下載 `gold-weight-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/gold-weight-converter/`。依實作清單版面：`public/js/core/` 放純驗證、精確有理數運算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/app.js` 管事件、狀態與安全 DOM。`public/index.html` 與 `public/en/index.html` 為兩個靜態入口。`scripts/` 只做可重現 preview build、靜態 check 與 loopback serve，不取線上檔、不發布。

- 精確運算以 BigInt 分子／分母表示有理數；half-up 捨入以十進字串或 BigInt 餘數比較實作，不用浮點乘除決定捨入。金衡盎司 factor 以分數 19439673/625000 表示，不用 31.1035 近似值。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算重量」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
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
| `one-qian` | 1 錢基準換算與未填金價 |
| `one-tai-liang` | 1 台兩 = 37.5 公克 |
| `one-troy-ounce` | 1 金衡盎司精確常數與分解餘數 |
| `grams-exact-qian` | 18.75 公克恰為 5 錢 |
| `decomposition-exact` | 2.35 錢分解為 2 錢 3 分 5 厘且餘數 0 |
| `decomposition-remainder` | 10 公克分解餘數 0.025 公克 |
| `one-li` | 最小台制單位 1 厘 |
| `large-tai-liang` | 1000 台兩大額換算 |
| `half-troy-ounce` | 0.5 金衡盎司 |
| `price-per-tai-liang` | 每台兩金價估算金額 |
| `price-half-up-boundary` | 金額 2.5 元 half-up 為 3 元 |
| `price-troy-ounce` | 每公克金價 × 1 金衡盎司 |
| `empty-amount` | 空重量 EMPTY |
| `decimal-format` | 千分位逗號 DECIMAL_FORMAT |
| `zero-amount` | 零重量 RANGE |
| `unknown-unit` | 未知單位 UNIT_UNKNOWN |
| `price-zero` | 零金價 RANGE |
| `amount-too-long` | 超過 16 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 amount=1000000 合法、1000000.000001 越界、price=100000000 合法、六單位互換往返（以未捨入精確值）一致、分解 taiLiang×1000+qian×100+fen×10+li 不超過 totalLi 且差小於 1 厘、valueTwd 與 unitPrices 皆由未捨入精確值捨入一次。

候選 gate（均 NOT_RUN）

- 於 `tools/gold-weight-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「黃金重量換算」，title「黃金重量換算｜Gloss Tools」，description「把黃金重量在台兩、錢、分、厘、公克與金衡盎司之間換算，並以自填金價估算金額。」。英文 lang=en，H1 “Gold Weight Converter”，title “Gold Weight Converter | Gloss Tools”，description “Convert gold weights between Taiwan liang, qian, fen, li, grams, and troy ounces, with an amount estimate from a price you enter.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。一錢等於幾公克？1 錢等於 3.75 公克，1 台兩等於 10 錢、37.5 公克。 / How many grams is one qian? One qian is 3.75 grams; one Taiwan liang is 10 qian, 37.5 grams.
- FAQ。台兩和市兩一樣嗎？不一樣。本工具使用台兩（37.5 公克）；市兩為 50 公克，本工具不提供市兩換算。 / Is a Taiwan liang the same as a mainland liang? No. This tool uses the Taiwan liang (37.5 grams); the mainland liang is 50 grams and is not converted here.
- FAQ。金價是即時的嗎？不是。金價由使用者自行輸入，本工具僅依輸入數字換算黃金重量與估算金額，不提供即時金價、不構成買賣建議或估價保證；實際交易請以銀樓或交易對象公告的牌價、成色與扣重規則為準。 / Is the gold price live? No. You enter the price yourself. This tool only converts gold weights and estimates amounts from the numbers you enter. It does not provide live gold prices and is not buying or selling advice or a valuation guarantee; for actual trades, use the posted prices, fineness, and weight-deduction rules of the gold shop or counterparty.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://gold-weight-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/gold-weight-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
