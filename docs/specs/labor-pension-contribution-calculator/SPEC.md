# 勞退自提計算 / Labor Pension Contribution Calculator

**文件草案，產品檢查 NOT_RUN** · `spec-labor-pension-contribution-calculator-20261130`

## goal

領月薪的勞工在手機或桌面瀏覽器上，考慮要不要向雇主申報自願提繳勞工退休金（勞退自提），或想調整自提比例。手上只有自己的每月實際工資，卡在三件事：自提每月實際從薪資扣多少、雇主至少提繳多少、自提金額一年下來能少計多少薪資所得。成功結果是輸入月薪與自提率後，立即得到歸級後的月提繳工資、每月自提金額、雇主最低提繳金額、每月與每年合計、少計的薪資所得金額，以及在自選邊際稅率下的估算節稅金額，並可下載固定格式的 JSON 報告。

與既有功能的差異：本工具算的是勞退新制個人專戶的「提繳」金額（雇主提繳下限與勞工自願提繳）。勞保費計算（taiwan-labor-insurance-calculator）算的是勞工保險保費，不是退休金提繳；退休提領計算（retirement-withdrawal-calculator）算的是退休後提領年限與 4% 法則，不算提繳；台灣所得稅計算（taiwan-income-tax-calculator）算的是應納稅額，本工具只估算自提金額不計入薪資所得所減少的稅額，不計算完整稅額。

## scope

MVP 必做：

- 每月實際工資依「勞工退休金月提繳分級表」（2026 年版，62 級，逐字釘定於 inputsOutputs）歸級為月提繳工資。
- 自願提繳率 0–6%（百分率小數點第一位），每月自提金額 = 月提繳工資 × 自提率。
- 雇主提繳以法定下限 6% 計算並標示為最低提繳金額。
- 提繳月數 1–12（預設 12）換算每年金額。
- 自提金額不計入提繳年度薪資所得課稅（《勞工退休金條例》第 14 條第 3 項）；使用者可自選邊際稅率（5/12/20/30/40）估算節稅金額，未選則不估算。
- 固定下載 `labor-pension-contribution-report.json`。

非目標：勞保／健保保費、退休金請領資格與金額、個人專戶投資收益與保證收益、完整綜合所得稅計算、非全月在職按日比例提繳（月提繳工資 ÷ 30 × 提繳日數）、雇主高於 6% 的提繳率、自營作業者與受委任工作者的執行業務所得提繳、提繳率調整次數的申報流程（一年內以二次為限僅作資訊文字）、任何即時查詢或帳戶資料。

界線：全月在職假設；分級表版本固定為 2026 年版，不隨裝置日期切換版本；金額單位新臺幣元；無日期、無時區、無隨機性；純瀏覽器本機計算，不上傳任何輸入。

## userFlow

1. 開啟頁面，表單預設：每月實際工資空、自願提繳率 `6.0`、提繳月數空（表示 12）、邊際稅率未選。頁面同時靜態呈現操作說明、限制與 FAQ。
2. 使用者填入月薪，必要時調整自提率、提繳月數與邊際稅率，按「計算自提金額」。
3. 成功時顯示：歸級級距與月提繳工資、每月自提／雇主最低提繳／合計、每年自提／雇主最低提繳／合計、少計薪資所得金額、估算節稅金額（未選邊際稅率時顯示「未估算」）、自提金額占實際月薪的有效百分比、自提率是否達 6% 上限，並啟用報告下載。
4. 驗證失敗時顯示第一個錯誤的雙語訊息與欄位標示，舊結果與下載立即失效。
5. 修改任一欄位後舊結果立即失效（dirty），須重新計算。計算中可取消；取消後回到可編輯狀態，晚到的舊世代結果不得復活。重設回到步驟 1 的預設值並清除結果與下載。
6. 範例入口：頁面提供固定範例（月薪 43,000、自提 6.0、邊際稅率 12），一鍵填入後計算，結果須與 fixture `basic-43000-cap` 一致。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field、row=null。JSON fixture 即介面。

欄位（順序固定）：

- `monthlyWage`：必填。每月實際工資，整數新臺幣元。文法：ASCII 十進位數字，`0` 或非零開頭，無空白／符號／小數／指數／千分位。raw 最多 8 字元。範圍 1–10,000,000。
- `voluntaryRate`：必填，預設 `6.0`。自願提繳率（%）。文法：`0` 或非零開頭整數，可加小數點與恰好一位小數（《勞工退休金條例》第 15 條：提繳率計算至百分率小數點第一位為限）。raw 最多 4 字元。範圍 0.0–6.0（含）。
- `contributionMonths`：選填，空字串表示 12。提繳月數，整數文法同 `monthlyWage`。raw 最多 2 字元。範圍 1–12。
- `marginalTaxRate`：選填，空字串表示未選。邊際稅率，僅接受字串 `5`、`12`、`20`、`30`、`40`（《所得稅法》第 5 條綜合所得稅五級累進稅率）。raw 最多 2 字元。

驗證順序固定：先依欄位順序檢查 raw 容量，任一欄超過上限回 INPUT_LIMIT（field 為該欄）；再依欄位順序逐欄驗證：必填欄空值 EMPTY、整數文法 INTEGER_FORMAT、小數文法 DECIMAL_FORMAT、範圍 RANGE、`marginalTaxRate` 非允許值 SCHEMA。只回第一個錯誤。整份失敗回 `{ok:false,error:{code,field,row}}`，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

歸級：月提繳工資依下表，取實際工資落入的級距（下限含、上限含）；第 62 級為 147,901 元以上，月提繳工資 150,000 元。表源：勞動部 2025 年 11 月 24 日勞動福 3 字第 1140153598 號令修正發布「勞工退休金月提繳分級表」，自 2026 年 1 月 1 日生效（勞動部勞工保險局表單 115.1 所載分級表，2026-11-30 查閱）。金額以新臺幣元為單位，角以下四捨五入。

| 級 | 實際工資（元） | 月提繳工資（元） | 級 | 實際工資（元） | 月提繳工資（元） |
| --- | --- | --- | --- | --- | --- |
| 1 | 1,500 以下 | 1,500 | 32 | 38,201–40,100 | 40,100 |
| 2 | 1,501–3,000 | 3,000 | 33 | 40,101–42,000 | 42,000 |
| 3 | 3,001–4,500 | 4,500 | 34 | 42,001–43,900 | 43,900 |
| 4 | 4,501–6,000 | 6,000 | 35 | 43,901–45,800 | 45,800 |
| 5 | 6,001–7,500 | 7,500 | 36 | 45,801–48,200 | 48,200 |
| 6 | 7,501–8,700 | 8,700 | 37 | 48,201–50,600 | 50,600 |
| 7 | 8,701–9,900 | 9,900 | 38 | 50,601–53,000 | 53,000 |
| 8 | 9,901–11,100 | 11,100 | 39 | 53,001–55,400 | 55,400 |
| 9 | 11,101–12,540 | 12,540 | 40 | 55,401–57,800 | 57,800 |
| 10 | 12,541–13,500 | 13,500 | 41 | 57,801–60,800 | 60,800 |
| 11 | 13,501–15,840 | 15,840 | 42 | 60,801–63,800 | 63,800 |
| 12 | 15,841–16,500 | 16,500 | 43 | 63,801–66,800 | 66,800 |
| 13 | 16,501–17,280 | 17,280 | 44 | 66,801–69,800 | 69,800 |
| 14 | 17,281–17,880 | 17,880 | 45 | 69,801–72,800 | 72,800 |
| 15 | 17,881–19,047 | 19,047 | 46 | 72,801–76,500 | 76,500 |
| 16 | 19,048–20,008 | 20,008 | 47 | 76,501–80,200 | 80,200 |
| 17 | 20,009–21,009 | 21,009 | 48 | 80,201–83,900 | 83,900 |
| 18 | 21,010–22,000 | 22,000 | 49 | 83,901–87,600 | 87,600 |
| 19 | 22,001–23,100 | 23,100 | 50 | 87,601–92,100 | 92,100 |
| 20 | 23,101–24,000 | 24,000 | 51 | 92,101–96,600 | 96,600 |
| 21 | 24,001–25,250 | 25,250 | 52 | 96,601–101,100 | 101,100 |
| 22 | 25,251–26,400 | 26,400 | 53 | 101,101–105,600 | 105,600 |
| 23 | 26,401–27,600 | 27,600 | 54 | 105,601–110,100 | 110,100 |
| 24 | 27,601–28,590 | 28,590 | 55 | 110,101–115,500 | 115,500 |
| 25 | 28,591–29,500 | 29,500 | 56 | 115,501–120,900 | 120,900 |
| 26 | 29,501–30,300 | 30,300 | 57 | 120,901–126,300 | 126,300 |
| 27 | 30,301–31,800 | 31,800 | 58 | 126,301–131,700 | 131,700 |
| 28 | 31,801–33,300 | 33,300 | 59 | 131,701–137,100 | 137,100 |
| 29 | 33,301–34,800 | 34,800 | 60 | 137,101–142,500 | 142,500 |
| 30 | 34,801–36,300 | 36,300 | 61 | 142,501–147,900 | 147,900 |
| 31 | 36,301–38,200 | 38,200 | 62 | 147,901 以上 | 150,000 |

計算（精確整數算術，捨入 half-up 至整數元，僅在輸出時捨入）：

1. `rateTenths` = 自提率 × 10 的整數（0–60）。每月自提 `monthlyVoluntary` = 月提繳工資 × rateTenths ÷ 1000，half-up 至整數元。
2. 每月雇主最低提繳 `monthlyEmployerMinimum` = 月提繳工資 × 60 ÷ 1000（6.0%），half-up 至整數元。雇主提繳率固定為法定下限 6%，不接受輸入。
3. 每月合計 = 每月自提 + 每月雇主最低提繳（捨入後相加）。
4. 每年自提 = 每月自提 × 提繳月數；每年雇主最低提繳、每年合計同理（每月金額 × 月數）。
5. 少計薪資所得 `taxableIncomeReduction` = 每年自提（《勞工退休金條例》第 14 條第 3 項：自願提繳金額不計入提繳年度薪資所得課稅）。
6. 估算節稅 `estimatedTaxSaving`：未選邊際稅率時為 null；已選時 = 每年自提 × 邊際稅率 ÷ 100，half-up 至整數元。此為簡化估算，假設少計金額全數適用同一邊際稅率。
7. 有效百分比 `effectiveVoluntaryPercent` = 每月自提 ÷ 每月實際工資 × 100，half-up 至小數 2 位（精確有理數捨入，不用浮點）。
8. `atVoluntaryCap` = rateTenths 為 60 時 true，否則 false。

結果形狀固定為 `{monthlyWage,grade,gradeWage,voluntaryRate,contributionMonths,marginalTaxRate,monthly:{voluntary,employerMinimum,total},annual:{voluntary,employerMinimum,total},taxableIncomeReduction,estimatedTaxSaving,effectiveVoluntaryPercent,atVoluntaryCap}`。金額皆為整數元；`voluntaryRate` 為小數 1 位的數字；`marginalTaxRate` 為整數或 null；`estimatedTaxSaving` 為整數或 null。機器值不隨 locale 改。

固定下載 `labor-pension-contribution-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。

固定顯示文字（不進 result JSON）：`atVoluntaryCap` 為 true 時顯示「自提率已達法定上限 6%。 / The voluntary rate is at the statutory maximum of 6%.」；自提率為 0 時顯示「目前未自提；雇主仍須提繳至少 6%。 / No voluntary contribution; the employer must still contribute at least 6%.」；已選邊際稅率時顯示「節稅金額為簡化估算，假設少計金額全數適用同一邊際稅率。 / The tax saving is a simplified estimate assuming the excluded amount is taxed at a single marginal rate.」。頁面與報告說明須逐字顯示免責聲明：「本工具僅供估算參考，不構成稅務或退休規劃建議；實際提繳金額以雇主申報及勞保局核定為準，節稅效果依個人全年所得與適用級距而異。 / This tool provides estimates only and is not tax or retirement-planning advice. Actual contribution amounts are determined by the employer's filing and the Bureau of Labor Insurance; any tax effect depends on your full-year income and applicable bracket.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/labor-pension-contribution-calculator/`。純核心放 `public/js/core/labor-pension.mjs`（驗證、歸級表、推導、格式化），`public/js/controller.mjs` 管草稿、工作世代及資源，`public/js/worker-handler.mjs` 為固定訊息處理器，`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。
- 金額運算須用整數精確算術：自提率以 rateTenths 整數（0–60）表示，每月金額 = (月提繳工資 × rateTenths + 500) ÷ 1000 整數除法（half-up）；有效百分比以精確有理數 half-up 至小數 2 位。禁止以二進位浮點計算金額。無日期、無時區、無隨機性，結果與主機時區無關。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算自提金額」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、來源列和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。21 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-43000-cap` | 月薪 43,000 歸級 43,900、自提 6% 上限與 12% 邊際稅率 |
| `bli-example-50000` | 月薪 50,000 歸級 50,600、自提 6%（勞保局官方例） |
| `rate-zero` | 自提 0%，只剩雇主最低提繳 |
| `half-up-boundary` | 658.5 元 half-up 進位至 659（區別 banker's rounding） |
| `wage-cap-grade62` | 月薪超過最高級距，月提繳工資封頂 150,000 |
| `grade1-floor` | 最低級距 1,500 元 |
| `grade2-boundary` | 1,501 元跨入第 2 級 3,000 元 |
| `partial-months` | 提繳月數 6 個月、邊際稅率 5% |
| `no-tax-rate-percent-half-up` | 未選邊際稅率時節稅為 null；有效百分比 1.125 half-up 至 1.13 |
| `small-rate-round-down` | 自提 0.1% 小額捨入 20.008 至 20 |
| `grade-upper-exact` | 月薪恰為級距上限 45,800 |
| `grade-next` | 月薪 45,801 跨入下一級 48,200 |
| `max-wage` | 月薪上限 10,000,000、自提 0% |
| `wage-empty` | 月薪必填未填 |
| `wage-comma-rejected` | 月薪不接受千分位逗號 |
| `wage-zero` | 月薪為零超出範圍 |
| `rate-over-cap` | 自提率 6.1% 超過法定上限 6% |
| `rate-two-decimals` | 自提率只計算至百分率小數點第一位 |
| `months-over` | 提繳月數 13 超出 1–12 |
| `tax-rate-invalid` | 邊際稅率只接受 5/12/20/30/40 或未選 |
| `wage-too-long` | 月薪 raw 超過 8 字元容量先回 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證月薪 1／10,000,000／10,000,001、自提率 0.0／6.0／6.1、提繳月數 1／12／13、級距邊界 1,500／1,501 與 45,800／45,801、147,900／147,901 封頂、half-up 邊界 658.5 與百分比 1.125。所有已接受案例的每月合計恆等於每月自提加每月雇主最低提繳，每年金額恆為每月金額乘以提繳月數。

候選 gate（均 NOT_RUN）

- 於 `tools/labor-pension-contribution-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「勞退自提計算」，title「勞退自提計算｜Gloss Tools」，description「輸入月薪與自提率，依勞工退休金月提繳分級表計算每月自提、雇主最低提繳與估算節稅金額。」。英文 lang=en，H1 “Labor Pension Contribution Calculator”，title “Labor Pension Contribution Calculator | Gloss Tools”，description “Enter your monthly wage and voluntary rate to calculate labor pension contributions by the official wage-grade table, with an estimated tax saving.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。自提率最多可以填多少？每月工資 6% 範圍內，計算至百分率小數點第一位。 / What is the maximum voluntary rate? Up to 6% of monthly wages, calculated to one decimal place of a percent.
- FAQ。雇主提繳的 6% 是固定值嗎？雇主不得低於 6%，本工具以法定下限 6% 計算並標示為最低提繳。 / Is the employer rate fixed at 6%? The employer must contribute at least 6%; this tool calculates at the statutory minimum of 6%.
- FAQ。自提金額真的不用課稅嗎？自願提繳金額不計入提繳年度薪資所得課稅；節稅金額依個人全年所得與適用級距而異，本工具的數字為簡化估算。 / Is the voluntary amount really tax-free? Voluntary contributions are excluded from taxable salary income for the contribution year; the actual saving depends on your full-year income and bracket, and this tool's figure is a simplified estimate.
- FAQ。月薪為什麼和提繳金額的計算基礎不同？提繳以分級表歸級後的月提繳工資計算，不是實際月薪直接乘以提繳率。 / Why is the contribution not based directly on my salary? Contributions use the graded monthly contribution wage from the official table, not the raw salary.
- FAQ。提繳率可以隨時調整嗎？於同一雇主一年內調整提繳率以二次為限，調整自通知之次月一日起生效。 / Can I change the rate at any time? With the same employer, rate adjustments are limited to twice a year and take effect from the first day of the following month.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://labor-pension-contribution.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明確 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/labor-pension-contribution-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
