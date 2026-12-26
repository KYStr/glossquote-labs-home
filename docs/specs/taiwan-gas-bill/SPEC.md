# 台灣天然氣費 / Taiwan Gas Bill Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-taiwan-gas-bill-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

大台北區瓦斯的家庭用戶在抄表前或收到繳費通知後，想先估算本期應繳的天然氣費，並核對帳單上的基本費與從量費是否合理。

- 桌面。桌機填入本期用氣度數、計費月數與計量表種類／燈數，逐步核對基本費、從量費與總額。
- 行動。手機在表箱前輸入本期與上期讀數差，立即看到估算總額，不登入、不上傳。

使用情境為費用估算與帳單核對。資料只保留在目前頁面草稿。

## scope

大台北區瓦斯股份有限公司 NG1 家庭用戶的單期費用估算：基本費（每月固定金額 × 計費月數）加從量費（用氣度數 × 每立方公尺 10.63 元）。非目標為其他公用天然氣事業的費率、NG2 與工業用戶、逾期違約金、停氣／復氣費與保證金、繳費與自動扣繳、抄表服務、用氣量推估與節能建議。

費率來源固定如下（2026-11-30 查閱）：

- 從量費：經濟部能源署「公用天然氣事業氣體售價表」115.3.1（2026 年 3 月 1 日起）大台北區瓦斯公司 NG1 每立方公尺新臺幣 10.63 元。來源：https://www.moeaea.gov.tw/ecw/populace/content/wHandMenuFile.ashx?file_id=963
- 基本費：中央主管機關核定之標準，依《公用天然氣事業營業章程範本》第十五條（經濟部主管法規共用系統，https://law.moea.gov.tw/LawContent.aspx?id=GL000379&kw=%E5%A4%A9%E7%84%B6%E6%B0%A3&media=print），並與經濟部 2025 年 2 月 26 日公告「家用天然氣供氣定型化契約應記載及不得記載事項」第四項所載級距一致。費用組成依同範本第十三條：基本費加按實際用氣量乘以從量費計算之費用。

與相近工具的實質差異如下。

- 台灣水費計算（taiwan-water-bill）以台灣自來水公司累進級距與表徑基本費計算水費；本工具以瓦斯計量表種類與燈數的基本費級距加單一從量費單價計算天然氣費，費率表、計費單位（立方公尺）與事業皆不同。
- 電費計算（electricity-cost-calculator）以台電累進電價與契約容量等規則計算電費；本工具不處理電價級距、時間電價或太陽能，僅處理天然氣基本費與從量費。

判定規則由本文定義，無線上資料或外部服務依賴；費率為釘定的字面資料，不即時查詢。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「本期用氣量與計費月數 / Gas usage and billing months」
- 欄位或說明「計量表種類與燈數 / Meter type and capacity rating」
- 「計算天然氣費 / Calculate gas bill」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「本期費用明細 / Bill breakdown」先摘要總額再列基本費、從量費與每度平均成本。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入、選項、來源或範例改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。用氣量為 0 時仍顯示基本費總額並說明每度平均成本不適用。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"usageM3":"","periodMonths":"2","meterType":"mechanical","meterBand":"le5"}` 並聚焦首來源欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field、row=null。JSON fixture 即介面。

欄位（順序固定）：

- `usageM3`：必填。本期用氣量，整數立方公尺（度）。文法：ASCII 十進位數字，`0` 或非零開頭，無空白／符號／小數／指數／千分位。raw 最多 8 字元。範圍 0–10,000。
- `periodMonths`：選填，空字串表示 `2`。計費月數，僅接受字串 `1` 或 `2`。raw 最多 1 字元。
- `meterType`：選填，空字串表示 `mechanical`。計量表種類，僅接受 `mechanical`（機械表）或 `microcomputer`（微電腦瓦斯表）。raw 最多 13 字元。
- `meterBand`：選填，空字串表示 `le5`。計量表燈數級距，僅接受 `le5`（五燈以下）、`6to10`（逾五燈至十燈以下）、`11to20`（逾十燈至二十燈以下）、`21to50`（逾二十燈至五十燈以下）、`gt50`（逾五十燈）。raw 最多 6 字元。

驗證順序固定：先依欄位順序檢查 raw 容量，任一欄超過上限回 INPUT_LIMIT（field 為該欄）；再依欄位順序逐欄驗證：必填欄空值 EMPTY、整數文法 INTEGER_FORMAT、範圍 RANGE、列舉欄非允許值 SCHEMA。只回第一個錯誤。整份失敗回 `{ok:false,error:{code,field,row}}`，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

基本費每月金額（新臺幣元）依計量表種類與燈數級距釘定如下，逐字對照《公用天然氣事業營業章程範本》第十五條：

| 燈數級距 | 機械表 | 微電腦瓦斯表 |
| --- | ---: | ---: |
| 五燈以下（le5） | 60 | 100 |
| 逾五燈至十燈以下（6to10） | 85 | 150 |
| 逾十燈至二十燈以下（11to20） | 120 | 235 |
| 逾二十燈至五十燈以下（21to50） | 200 | 360 |
| 逾五十燈（gt50） | 500 | 840 |

從量費單價釘定為每立方公尺新臺幣 10.63 元（大台北區瓦斯 NG1，115 年 3 月 1 日起）。

計算（精確整數算術，捨入 half-up，僅在輸出時捨入）：

1. `basicFeeMonthly` 依上表查得（整數元）。
2. `basicFeeTotal` = `basicFeeMonthly` × `periodMonths`（整數元）。
3. `volumetricFee` = `usageM3` × 1063 ÷ 100，half-up 至整數元，即整數除法（`usageM3` × 1063 + 50）÷ 100。
4. `total` = `basicFeeTotal` + `volumetricFee`（整數元）。
5. `averagePerM3`：`usageM3` 為 0 時為 null；否則 = `total` ÷ `usageM3`，以精確有理數 half-up 至小數 2 位。

結果形狀固定為 `{usageM3,periodMonths,meterType,meterBand,basicFeeMonthly,basicFeeTotal,volumetricRate,volumetricFee,total,averagePerM3,disclaimerZh,disclaimerEn}`。`usageM3`、`periodMonths`、`basicFeeMonthly`、`basicFeeTotal`、`volumetricFee`、`total` 為整數；`volumetricRate` 為數字 10.63；`averagePerM3` 為小數 2 位的數字或 null；`meterType`、`meterBand` 為正規化後的列舉字串（空字串輸入以預設值輸出）。機器值不隨 locale 改。

免責聲明逐字釘定，結果區、FAQ 與報告中的 `disclaimerZh`／`disclaimerEn` 必須完全一致：

- `disclaimerZh`：「本工具依經濟部能源署公布之大台北區瓦斯 NG1 從量費（115 年 3 月 1 日起每立方公尺 10.63 元）與中央主管機關核定之基本費標準估算，僅供參考；實際帳單以瓦斯公司抄表與收費通知為準，費率調整時本工具數字可能與帳單不同。」
- `disclaimerEn`："This tool estimates charges using the Great Taipei Gas NG1 volumetric rate published by the Ministry of Economic Affairs Energy Administration (NT$10.63 per cubic metre from 1 March 2026) and the centrally approved basic-fee standard. It is an estimate only; your actual bill follows the gas company's meter reading and billing notice, and figures may differ after rate adjustments."

固定下載 `taiwan-gas-bill-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。

固定顯示文字（不進 result JSON）：`usageM3` 為 0 時顯示「本期用氣量為 0 度，仍須繳基本費；每度平均成本不適用。 / Usage is 0 m³; the basic fee still applies and the average cost per m³ does not apply.」；結果區固定顯示費率說明「從量費每立方公尺 10.63 元（大台北區瓦斯 NG1，115 年 3 月 1 日起）。 / Volumetric rate NT$10.63 per m³ (Great Taipei Gas NG1, from 1 March 2026).」。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/taiwan-gas-bill/`。純核心放 `public/js/core/taiwan-gas-bill.mjs`（驗證、基本費表、推導、格式化），`public/js/controller.mjs` 管草稿、工作世代及資源，`public/js/worker-handler.mjs` 為固定訊息處理器，`public/js/app.js` 用安全 DOM API 綁表單，`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。
- 金額運算須用整數精確算術：從量費以（`usageM3` × 1063 + 50）÷ 100 整數除法 half-up 至整數元；每度平均成本以精確有理數 half-up 至小數 2 位。禁止以二進位浮點計算金額。無日期運算、無時區、無隨機性，結果與主機時區無關。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算天然氣費」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、列舉錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。16 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-40-two-months` | 40 度、2 個月、機械表五燈以下，含每度平均成本 half-up 邊界（13.625 → 13.63） |
| `zero-usage` | 用氣 0 度只繳基本費，每度平均成本為 null |
| `one-month-microcomputer` | 1 個月、微電腦瓦斯表五燈以下 |
| `half-up-boundary` | 150 度從量費 1594.5 元 half-up 至 1595（區別 banker's rounding） |
| `micro-6to10` | 微電腦瓦斯表逾五燈至十燈以下 |
| `mech-11to20` | 機械表逾十燈至二十燈以下、1 個月 |
| `micro-21to50` | 微電腦瓦斯表逾二十燈至五十燈以下 |
| `mech-gt50` | 機械表逾五十燈 |
| `defaults` | 選填欄全空，使用預設 2 個月、機械表、五燈以下 |
| `max-usage` | 用氣量上限 10,000 度 |
| `empty-usage` | 用氣量空白回 EMPTY |
| `decimal-usage` | 用氣量含小數回 INTEGER_FORMAT |
| `usage-over-range` | 用氣量 10,001 度回 RANGE |
| `bad-period-months` | 計費月數非 1／2 回 SCHEMA |
| `bad-meter-type` | 計量表種類非允許值回 SCHEMA |
| `input-too-long` | 用氣量 raw 超過 8 字元先回 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 usageM3 0／10,000／10,001、五種燈數級距兩種表型共十格基本費、從量費 .5 元邊界、容量先於文法與範圍。基本費總額恒為每月基本費乘以計費月數，總額恒為基本費總額加從量費。

候選 gate（均 NOT_RUN）

- 於 `tools/taiwan-gas-bill/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「台灣天然氣費」，title「台灣天然氣費｜Gloss Tools」，description「以大台北區瓦斯 NG1 從量費與中央核定基本費，估算家庭用戶本期天然氣費。」。英文 lang=en，H1 “Taiwan Gas Bill Calculator”，title “Taiwan Gas Bill Calculator | Gloss Tools”，description “Estimate a household natural-gas bill for Great Taipei Gas NG1 from usage, billing months, and meter type.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。用氣量為 0 度也要繳費嗎？是，基本費按月收取，用氣 0 度仍須繳基本費。 / Do I still pay at 0 m³? Yes. The basic fee is monthly and applies even at zero usage.
- FAQ。這裡的每度價格是多少？大台北區瓦斯 NG1 從量費每立方公尺 10.63 元，115 年 3 月 1 日起適用。 / What is the per-unit price? The Great Taipei Gas NG1 volumetric rate is NT$10.63 per cubic metre from 1 March 2026.
- FAQ。其他瓦斯公司可以用嗎？不可以，本工具只適用大台北區瓦斯 NG1 家庭用戶，其他公司的從量費不同。 / Can I use it for another gas company? No. It covers Great Taipei Gas NG1 households only; other utilities charge different volumetric rates.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://taiwan-gas-bill.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/taiwan-gas-bill/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
