# 勞保費計算 / Taiwan Labor Insurance Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-taiwan-labor-insurance-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

受僱勞工拿到薪資單時，想確認每月勞保自付額是否正確；投保單位承辦人也要核對單位負擔額。兩者手上都有月薪資總額，卡在投保級距對照與分擔金額四捨五入細節。本工具輸入月薪資總額、投保日數與是否參加就業保險，輸出投保等級、月投保薪資，以及勞工、投保單位、政府三方在普通事故與就業保險兩項下的分擔金額。

- 桌面。桌面填入薪資與投保日數，逐項核對薪資單扣款與繳款單分擔金額。
- 行動。手機在收到薪資單時快速核對自付額，不登入任何帳號。

成功結果是使用者能指出自己落在哪一級、勞工自付多少、單位負擔多少，並知道本試算不含職業災害保險費。資料只保留在目前頁面草稿。

固定免責聲明（結果區、FAQ 與下載報告逐字一致）：

- 繁中：「本試算依勞動部勞工保險局115年1月1日起適用之投保薪資分級表與保險費分擔金額表估算，僅供參考；實際應繳金額以勞保局繳款單為準。本工具不含勞工職業災害保險費。」
- English: "This estimate uses the Bureau of Labor Insurance grade and premium-sharing tables effective 1 January 2026 and is for reference only; the amount actually payable is the amount on the Bureau's payment notice. Occupational injury insurance premiums are not included."

## scope

MVP 必做：有一定雇主之一般受僱勞工，依 115 年（2026 年）投保薪資分級表 11 級對照月投保薪資；普通事故保險費率 11.5%、就業保險費率 1%；負擔比例勞工 20%、投保單位 70%、政府 10%；投保日數 1–30 日按日比例計算（每月以 30 日為準）；可切換不參加就業保險（僅普通事故 11.5%）。

非目標：勞工職業災害保險費（費率依行業別、全額由投保單位負擔，投保薪資分級表另訂，最高 72,800 元）；全民健康保險費；勞工退休金提繳；綜合所得稅；各項保險給付之資格與金額；部分工時勞工（11,100 元、12,540 元二級）、職業訓練機構受訓者、庇護性就業身心障礙者等未達最低工資之特殊投保薪資等級；職業工會、漁會及其他負擔比例類別；加退保申報、補繳與追溯調整；線上查詢個人投保紀錄。

資料界線：分級表與費率為固定字面資料，不連網查詢、不隨系統日期自動切換年度。116 年（2027 年）分級表與費率已於 2026 年 11 月 17 日修正發布、自 2027 年 1 月 1 日施行（第 1 級 30,900 元、普通事故費率 12%、加計就業保險 1% 合計 13%）；本版 v1 不適用 116 年表，僅在 FAQ 揭露此已公布之變更。性能界線：單筆試算為常數時間整數運算，無批次名單處理。

與相近工具的差異：

- `nhi-premium-calculator`（健保費計算，第五輪規格，不在本 checkout 的 `docs/specs/` 內，故不附連結）計算全民健康保險費（費率 5.17%、被保險人負擔 30%、眷口加計）；本工具計算勞工保險普通事故與就業保險費（費率 11.5% 與 1%、勞工負擔 20%、無眷口概念），投保級距表亦完全不同（勞保 11 級、最高 45,800 元）。
- `taiwan-income-tax-calculator`（綜合所得稅，第四輪規格，不在本 checkout 的 `docs/specs/` 內，故不附連結）計算年度所得稅額；本工具計算每月保險費分擔，不涉及課稅所得、免稅額或扣除額。
- `salary-converter` 換算月薪、年薪與時薪；本工具不換算薪資單位，只把月薪資總額對照投保級距並計算保費。
- `labor-pension-contribution-calculator`（勞退自提計算，本輪同批概念）計算勞工退休金提繳；本工具不計算退休金，兩者之分級表與費率均不同。

固定來源（2026-11-30 查閱）：

- 勞動部勞工保險局「勞工保險投保薪資分級表（115 年 1 月 1 日起適用）」，勞動部勞動保 2 字第 1140091863 號令修正發布（114 年 11 月 21 日），依勞工保險條例第 14 條第 3 項訂定。https://www.bli.gov.tw/Files/25661
- 勞動部勞工保險局「勞工保險普通事故及就業保險合計之保險費分擔金額表（自 115 年 1 月 1 日起適用）」：普通事故費率 11.5%、就業保險費率 1%、被保險人負擔 20%、投保單位負擔 70%，並註明本表不含職業災害保險費。https://www.bli.gov.tw/Files/25696
- 勞動部勞工保險局「勞工保險投保薪資分級表（116 年 1 月 1 日起適用）」，勞動保 2 字第 1150092891 號令（115 年 11 月 17 日），自 116 年 1 月 1 日施行；僅供 FAQ 揭露。https://www.bli.gov.tw/Files/26684

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「月薪資總額（新臺幣元） / Total monthly salary (NT$)」
- 欄位「投保日數（1–30） / Insured days (1–30)」
- 選項「參加就業保險 / Covered by employment insurance」
- 「計算勞保費 / Calculate labor insurance premium」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「投保級距與三方分擔金額 / Grade and premium shares」先摘要勞工自付額，再列普通事故與就業保險逐項分擔表。成功才顯示「下載報告 / Download report」。結果區顯示固定免責聲明。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入或選項改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，顯示級距、三方分擔與免責聲明。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"monthlySalary":"29500","insuredDays":"30","employmentInsurance":true}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field、row=null。JSON fixture 即介面。

- `monthlySalary`：ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數，raw 最多 8 單元，值域 1–10,000,000（新臺幣元）。實物給付應折現金計算後併入，由使用者自行折算，本工具不折算。
- `insuredDays`：ASCII 十進整數字串，文法同上，raw 最多 2 單元，值域 1–30。每月以 30 日為準，不論大小月。
- `employmentInsurance`：布林值。true 表示同時參加就業保險（普通事故 11.5% 加就業保險 1%）；false 表示不參加就業保險（僅普通事故 11.5%）。
- 預設 monthlySalary 29500、insuredDays 30、employmentInsurance true。

先容量、再 surrogate、再該欄文法，欄位順序固定為 monthlySalary、insuredDays。未另外指明時容量 INPUT_LIMIT、缺內容 EMPTY、文法 INTEGER_FORMAT、範圍 RANGE、不成對 surrogate UNICODE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

計算規則：

1. 依 monthlySalary、insuredDays 順序驗證；employmentInsurance 型別錯誤於 SCHEMA 階段攔截。
2. 投保級距對照固定表（115 年 1 月 1 日起適用，11 級）：

| 等級 | 月薪資總額 | 月投保薪資 |
| --- | --- | --- |
| 1 | 29,500 元以下 | 29,500 |
| 2 | 29,501–30,300 元 | 30,300 |
| 3 | 30,301–31,800 元 | 31,800 |
| 4 | 31,801–33,300 元 | 33,300 |
| 5 | 33,301–34,800 元 | 34,800 |
| 6 | 34,801–36,300 元 | 36,300 |
| 7 | 36,301–38,200 元 | 38,200 |
| 8 | 38,201–40,100 元 | 40,100 |
| 9 | 40,101–42,000 元 | 42,000 |
| 10 | 42,001–43,900 元 | 43,900 |
| 11 | 43,901 元以上 | 45,800 |

3. 每一保險項目（普通事故費率 11.5%；就業保險費率 1%，employmentInsurance 為 false 時該項金額全為 0）與每一負擔方（勞工 20%、投保單位 70%、政府 10%）分別計算：金額 = 四捨五入（月投保薪資 × 費率 × 負擔比例 × 投保日數 ÷ 30），四捨五入至整數元（.5 進位）。逐項逐方分別四捨五入後再加總，與勞保局分擔金額表一致；不得先加總費率或比例再一次四捨五入。
4. 結果欄位固定為 `{grade, gradeSalaryMin, gradeSalaryMax, insuredSalary, insuredDays, employmentInsurance, ordinary:{employee,employer,government}, employment:{employee,employer,government}, employeeTotal, employerTotal, governmentTotal, totalPremium}`。gradeSalaryMin 為該級月薪資總額下限（第 1 級為 1），gradeSalaryMax 為上限（第 11 級為 null）。employeeTotal = ordinary.employee + employment.employee，employerTotal、governmentTotal 同理。totalPremium = employeeTotal + employerTotal + governmentTotal（逐項四捨五入後之和，可能與月投保薪資 × 12.5% × 日數 ÷ 30 一次四捨五入相差數元，此為固定行為）。金額皆為整數新臺幣元。

固定下載 `taiwan-labor-insurance-report.json`。內容為 `{"disclaimerEn":…,"disclaimerZh":…,"result":{…}}`，其中 disclaimerZh 與 disclaimerEn 為 goal 節固定免責聲明逐字，result 為成功結果。compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤訊息（雙語，逐字固定）：

- EMPTY：「請輸入此欄位。 / Enter a value in this field.」
- INTEGER_FORMAT：「請輸入整數，不得含小數、符號或空白。 / Enter a whole number with no decimal point, sign, or spaces.」
- RANGE（monthlySalary）：「月薪資總額須為 1 至 10,000,000 元。 / Total monthly salary must be between NT$1 and NT$10,000,000.」
- RANGE（insuredDays）：「投保日數須為 1 至 30 日。 / Insured days must be between 1 and 30.」
- INPUT_LIMIT：「輸入過長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / The input format is not valid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/taiwan-labor-insurance-calculator/`。`public/js/core/` 放純驗證、級距對照與分擔計算（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/app.js` 管事件、狀態與安全 DOM。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 計算全程整數運算：金額分子 = 月投保薪資 × 費率千分比（普通事故 115、就業保險 10）× 負擔千分比（勞工 200、投保單位 700、政府 100）× 投保日數；分母 = 1000 × 1000 × 30 = 30,000,000；四捨五入 = floor((2×分子 + 分母) ÷ (2×分母))，以 BigInt 計算，禁止浮點。級距對照為固定字面表，依等級升序取第一個「月薪資總額 ≤ 上限」之級（第 11 級無上限）。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算勞保費」，畫面和完整報告符合核心 fixtures，勞工與單位金額與勞保局分擔金額表同級距同日數欄位一致。 |
| boundaries | 級距邊界（29,500／29,501、30,300／30,301、43,900／43,901）、投保日數 1 與 30、第一個錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log；薪資輸入不外流。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。14 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。核心案例之勞工與投保單位金額須另與勞保局分擔金額表同級距同日數欄位逐一核對。

| 案例 ID | 驗證行為 |
| --- | --- |
| `grade1-full-month` | 第 1 級全月，逐項四捨五入（勞工 738 元、單位 2,582 元） |
| `grade2-mid` | 月薪 30,000 元落入第 2 級 |
| `grade3-boundary` | 月薪 30,301 元跨入第 3 級 |
| `grade6-exact` | 月薪恰等於第 6 級投保薪資 36,300 元 |
| `grade10-exact` | 月薪恰等於第 10 級投保薪資 43,900 元 |
| `grade11-cap` | 月薪 100,000 元以第 11 級 45,800 元為上限 |
| `below-minimum-floor` | 月薪 25,000 元仍以第 1 級 29,500 元投保 |
| `prorated-15-days` | 投保 15 日按日比例 |
| `prorated-1-day` | 投保 1 日按日比例 |
| `ordinary-only` | 不參加就業保險，僅普通事故 11.5% |
| `salary-empty` | 月薪資總額空白 |
| `salary-decimal` | 月薪資總額含小數 |
| `salary-zero` | 月薪資總額為 0 |
| `days-out-of-range` | 投保日數 31 日 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證級距邊界 29,500／29,501、30,300／30,301、43,900／43,901 與投保日數 1／30／31。所有分擔金額為非負整數，totalPremium 恆等於三方總額之和，投保日數增加時各分擔金額不減少。

候選 gate（均 NOT_RUN）

- 於 `tools/taiwan-labor-insurance-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「勞保費計算」，title「勞保費計算｜Gloss Tools」，description「輸入月薪資總額，依115年投保薪資分級表試算勞工保險普通事故與就業保險費的勞工、投保單位與政府分擔金額。」。英文 lang=en，H1 "Taiwan Labor Insurance Calculator"，title "Taiwan Labor Insurance Calculator | Gloss Tools"，description "Enter a total monthly salary to estimate Taiwan labor insurance ordinary-event and employment insurance premiums by insured grade, split among employee, employer, and government."。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。為什麼勞工自付額與月投保薪資乘以 12.5% 再乘以 20% 差 1 元？勞保局分擔金額表將普通事故（11.5%）與就業保險（1%）逐項四捨五入後加總，本工具採相同方式。 / Why can the employee share differ by NT$1 from insured salary × 12.5% × 20%? The Bureau's table rounds the ordinary-event (11.5%) and employment (1%) parts separately and then adds them; this tool does the same.
- FAQ。本試算含職業災害保險費嗎？不含。職業災害保險費率依行業別而有不同，全部由投保單位負擔，請按繳款單所列費率另行計算。 / Does this estimate include occupational injury insurance? No. Its rate varies by industry and is paid entirely by the employer; calculate it separately from the rate on the payment notice.
- FAQ。2027 年費率與級距會變嗎？116 年投保薪資分級表已修正發布，自 2027 年 1 月 1 日起第 1 級為 30,900 元、普通事故費率 12%（加計就業保險 1% 合計 13%）；本版 v1 採 115 年表（普通事故 11.5%、就業保險 1%），2027 年起請改用新表。 / Will rates and grades change in 2027? The 2027 grade table takes effect on 1 January 2027 with grade 1 at NT$30,900 and an ordinary-event rate of 12% (13% including employment insurance at 1%); this v1 uses the 2026 table (11.5% plus 1%), so use the new table from 2027.
- 固定免責聲明（與 goal 節逐字相同）：「本試算依勞動部勞工保險局115年1月1日起適用之投保薪資分級表與保險費分擔金額表估算，僅供參考；實際應繳金額以勞保局繳款單為準。本工具不含勞工職業災害保險費。」 / "This estimate uses the Bureau of Labor Insurance grade and premium-sharing tables effective 1 January 2026 and is for reference only; the amount actually payable is the amount on the Bureau's payment notice. Occupational injury insurance premiums are not included."
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://taiwan-labor-insurance-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/taiwan-labor-insurance-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
