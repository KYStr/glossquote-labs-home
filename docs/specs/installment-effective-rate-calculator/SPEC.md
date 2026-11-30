# 分期有效利率 / Installment Effective Rate Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-installment-effective-rate-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

消費者在賣場或電商頁看到「分期 0 利率」或「手續費只要 X 元」時，手上有商品價格、頭期款、期數與每期金額（或總手續費），需要知道這筆分期實際等於多少年利率、總共多付多少，才能跟付現折扣公平比較。

- 桌面。桌面填上價格、頭期款、期數與每期金額，逐步確認有效年利率與總成本。
- 行動。手機在結帳頁前核對一筆分期是否比付現划算，不送出任何資料。

使用情境為購買前比較。資料只保留在目前頁面草稿。

## scope

等額、月付、期末付款（ordinary annuity）的分期利率反解。非目標為信用卡循環利息與最低應繳清償計劃、房貸攤還表、多筆債務清償順序、不等額或不定期付款、日計息、法規揭露口徑的年利率、即時利率查詢、把結果當金融機構報價。

已與 registry rev 1882 的 292 份預案比對，最相近者的實質差異如下。

- 單張信用卡從餘額、年利率與最低應繳出發的清償計劃。此處輸入是已知的分期付款流，反解其隱含利率，不排清償順序。`credit-card-payoff-calculator`（本 checkout 的 docs/specs/ 無此規格檔，僅以 slug 區分，不杜撰連結）
- 房貸本息攤還表與每期本利拆分。此處不產攤還表，只反解單一月利率並輸出年化值與總成本。 [mortgage-amortization](../mortgage-amortization/SPEC.md)
- 多筆債務的雪球／雪崩清償順序。此處只有一筆分期付款流。`debt-payoff-planner`（本 checkout 的 docs/specs/ 無此規格檔，僅以 slug 區分，不杜撰連結）

判定規則由本文定義，無線上資料或外部服務依賴。利率定義為數學定義：月利率 r 使普通年金現值等於有效本金；名目年利率為 r×12；有效年利率為 (1+r)^12−1。此定義不等同任何法規揭露口徑，固定揭露文字見 inputsOutputs 的 disclaimer，報告與 FAQ 逐字相同。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「商品價格、頭期款、期數 / Price, down payment and periods」
- 欄位或說明「輸入方式、每期金額或總手續費 / Input mode, per-period amount or total fee」
- 欄位或說明「現金價（選填） / Cash price (optional)」
- 「計算有效利率 / Calculate effective rate」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「有效年利率與總成本 / Effective annual rate and total cost」先摘要再列細節。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入、選項、來源或範例改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。空結果有說明。若含待修列，以文字及符號提示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"price":"12000","downPayment":"0","periods":"12","paymentMode":"perPeriod","perPeriodAmount":"1000","totalFee":"","cashPrice":""}` 並聚焦首來源欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。textarea 以 DOM 的 LF 值為準。明示檔案欄才處理原始 bytes。

欄位順序固定為 price、downPayment、periods、paymentMode、perPeriodAmount、totalFee、cashPrice，皆為字串。

- 金額欄（price、downPayment、perPeriodAmount、totalFee、cashPrice）：ASCII 十進字串，文法為整數部（`0` 或非零開頭數字）加可選的 `.` 與 1–2 位小數，無空白／符號／逗號／指數，raw 每欄最多 12 單元。以分為單位存整數（BigInt）。price 範圍 0.01–10,000,000.00；downPayment 範圍 0–10,000,000.00，空字串視為 0；perPeriodAmount 範圍 0.01–10,000,000.00；totalFee 範圍 0–10,000,000.00；cashPrice 範圍 0.01–10,000,000.00，空字串視為等於 price。
- periods：ASCII 十進整數字串，`0` 或非零開頭，無空白／符號／小數／指數，raw 最多 3 單元，範圍 1–60。
- paymentMode：恰為 `perPeriod` 或 `totalFee`，raw 最多 9 單元。
- 預設 price 12000、downPayment 0、periods 12、paymentMode perPeriod、perPeriodAmount 1000、totalFee 空、cashPrice 空。

先容量、再 surrogate、再該欄文法，跨欄順序依下文。未另外指明時容量 INPUT_LIMIT、缺內容 EMPTY、超列 ROW_LIMIT、不成對 surrogate UNICODE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 為明示 1-based 來源列／操作序號或 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

1. Schema：輸入須為普通物件且恰含上述七欄、皆為字串 own data，否則 SCHEMA，field=null。
2. 容量：依欄位順序檢查 raw 長度（金額 12、periods 3、paymentMode 9），超過回 INPUT_LIMIT，field 為該欄。
3. Surrogate：依欄位順序檢查不成對 surrogate，回 UNICODE，field 為該欄。
4. 逐欄（依欄位順序）：price 空回 EMPTY，文法不符回 DECIMAL_FORMAT，超範圍回 RANGE。downPayment 空視為 0，否則 DECIMAL_FORMAT、RANGE。periods 空回 EMPTY，文法不符回 INTEGER_FORMAT，超範圍回 RANGE。paymentMode 非兩枚舉值回 SCHEMA，field=paymentMode。perPeriodAmount：paymentMode=perPeriod 時空回 EMPTY，否則 DECIMAL_FORMAT、RANGE；paymentMode=totalFee 時非空回 SCHEMA，field=perPeriodAmount。totalFee：paymentMode=totalFee 時空回 EMPTY，否則 DECIMAL_FORMAT、RANGE；paymentMode=perPeriod 時非空回 SCHEMA，field=totalFee。cashPrice 空視為 price，否則 DECIMAL_FORMAT、RANGE。
5. 跨欄（依序）：downPayment ≥ price 回 DOWN_PAYMENT_TOO_LARGE，field=downPayment。cashPrice > price 回 CASH_PRICE_EXCEEDS_PRICE，field=cashPrice。cashPrice − downPayment ≤ 0 回 PRINCIPAL_NOT_POSITIVE，field=cashPrice。
6. 金額推導（整數分，BigInt）：financedCents = priceCents − downCents；principalCents = cashCents − downCents（cashPrice 空時 cashCents=priceCents）。perPeriod 模式 paymentsTotalCents = perPeriodCents × periods，perPeriodCents 為輸入分值。totalFee 模式 paymentsTotalCents = financedCents + totalFeeCents，perPeriodCents 為 paymentsTotalCents ÷ periods 以 half-up 捨入至整數分（僅顯示；求解用未捨入的有理數 paymentsTotalCents/periods）。totalPaidCents = downCents + paymentsTotalCents；totalCostCents = totalPaidCents − priceCents；costVsCashCents = totalPaidCents − cashCents。
7. 月利率求解：令 P=principalCents、S=paymentsTotalCents、n=periods、pmt=S/n（IEEE-754 double 除法；S ≤ 60×10^9 < 2^53 為精確整數，除法正確捨入）。定義 f(r)=pmt×(1−(1+r)^−n)/r − P（r≠0），f 隨 r 嚴格遞減。若 S=P 則 r=0 精確成立，status=ZERO_RATE。若 S>P：lo=0、hi=1，f(hi)>0 時 hi 逐次乘 2（最多 100 次；S/P ≤ 10^9 保證 30 次內 f(hi)≤0）。若 S<P：lo=−0.5、hi=0，f(lo)≤0 時 lo 逐次改為 −1+(1+lo)/2（最多 100 次；每次求值皆有限，見 AUTHOR-CHECK 證明）。之後恰做 200 次二分：mid=(lo+hi)/2，f(mid)>0 時 lo=mid，否則 hi=mid。r=(lo+hi)/2。status：S>P 為 POSITIVE_RATE，S<P 為 NEGATIVE_RATE。
8. 捨入：捨入函數 roundHalfUp(x,dp) 定義為先取 x 的 ECMAScript `toFixed(20)` 十進字串，再以十進 half-up 捨入至 dp 位，結果為 JSON number。monthlyRatePercent=roundHalfUp(r×100,4)；nominalAnnualPercent=roundHalfUp(r×1200,2)；effectiveAnnualPercent=roundHalfUp(((1+r)^12−1)×100,2)，皆由未捨入 r 計算。金額輸出皆為整數分，不捨入（totalFee 模式 perPeriodCents 除外，見第 6 步）。

結果欄位順序固定為 paymentMode、periods、financedCents、principalCents、perPeriodCents、totalPaidCents、totalCostCents、costVsCashCents、monthlyRatePercent、nominalAnnualPercent、effectiveAnnualPercent、status、disclaimerZh、disclaimerEn。periods 為整數。disclaimerZh 逐字為「本工具僅供教育與比較估算，不構成貸款、信用卡或財務建議；實際利率、費用與揭露口徑以金融機構文件為準。」disclaimerEn 逐字為 "Educational estimate only; not lending, credit-card, or financial advice. Actual rates, fees, and disclosure bases follow the financial institution's documents." 結果區與報告皆顯示此二字串，FAQ 逐字相同。

固定下載 `installment-effective-rate-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。其他副本只依上列精確規則。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/installment-effective-rate-calculator/`。`public/js/core/installment.mjs` 放純驗證、推導、格式化。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/js/worker-handler.mjs` 為 Worker 入口。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。
- 金額乘積以 BigInt（或等價精確整數）計算：perPeriod 上限 10^9 分 × periods 上限 60 = 6×10^10，雖在 float53 整數範圍內，但捨入判決不得依賴浮點；金額輸出必須逐位等於第 6 步公式。利率求解依第 7 步固定迭代，不得以牛頓法或提前停止替代。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算有效利率」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、來源列和三種 controller case 的證據。 |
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
| `single-period-1pct` | 單期精確 1% 月利率與有效年利率 12.68% |
| `zero-rate` | 付款總額等於本金，利率精確為零 |
| `zero-rate-cash-discount` | 0 利率分期放棄付現折扣的機會成本利率 |
| `down-payment` | 頭期款後的融資額與利率 |
| `total-fee-mode` | 總手續費模式反解利率 |
| `total-fee-rounding` | 每期金額不可整除時顯示捨入、求解用未捨入值 |
| `negative-rate` | 付款總額低於本金的負利率 |
| `exact-rate-125` | 單期精確 1.25% 月利率 |
| `high-rate-10pct` | 每月 10% 高利率與有效年利率 213.84% |
| `max-periods-zero` | 期數上限 60 的零利率 |
| `periods-too-many` | 期數 61 超範圍 |
| `decimal-format` | 金額三位小數不接受 |
| `down-too-large` | 頭期款等於價格 |
| `cash-exceeds` | 現金價高於價格 |
| `principal-not-positive` | 現金價扣除頭期款後非正 |
| `empty-per-period` | 每期金額模式缺每期金額 |
| `mode-field-schema` | 總手續費模式帶每期金額 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 S=P 精確零利率、S=P±1 分的正負號、periods 1/60/61、金額上限與剛好超限、cashPrice 等於 price、downPayment 為 0。所有成功案例的 totalPaidCents 恆等於 downCents+paymentsTotalCents，costVsCashCents 與 status 符號一致（正利率為正、零利率為零、負利率為負）。

候選 gate（均 NOT_RUN）

- 於 `tools/installment-effective-rate-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「分期有效利率」，title「分期有效利率｜Gloss Tools」，description「消費者在賣場或電商頁看到「分期 0 利率」或「手續費只要 X 元」時，手上有商品價格、頭期款、期數與每期金額（或總手續費），需要知道這筆分期實際等於多少年利率、總共多付多少，才能跟付現折扣公平比較。」。英文 lang=en，H1 “Installment Effective Rate Calculator”，title “Installment Effective Rate Calculator | Gloss Tools”，description “Turn an installment offer into its effective annual rate and total cost so it can be compared fairly with a cash discount.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。0 利率分期為什麼還算出利率？填入現金價時，放棄付現折扣的差額計入有效本金，利率反映機會成本；不填現金價時 0 利率分期的利率為零。 / Why does a 0% installment show a rate? With a cash price entered, the forgone cash discount counts in the effective principal; without one, a 0% installment yields a zero rate.
- FAQ。這是銀行揭露的年利率嗎？本工具僅供教育與比較估算，不構成貸款、信用卡或財務建議；實際利率、費用與揭露口徑以金融機構文件為準。 / Is this the bank's disclosed rate? Educational estimate only; not lending, credit-card, or financial advice. Actual rates, fees, and disclosure bases follow the financial institution's documents.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://installment-effective-rate-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/installment-effective-rate-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
