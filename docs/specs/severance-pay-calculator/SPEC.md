# 資遣費試算 / Severance Pay Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-severance-pay-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md) · [預案品質與補庫說明](../../SPECIFICATION-STOCK.md)

## goal

一名收到資遣通知的勞工（或協助核對金額的人事人員），手上有平均工資與工作年資，想知道依法應得的資遣費是多少。他分不清勞退新制與勞基法舊制的算法差別（新制每滿一年二分之一個月、上限六個月；舊制每滿一年一個月、未滿一個月以一個月計），也不確定保留舊制年資時要怎麼分開算再合計。

- 桌面。桌面選定適用制度、填上平均工資（或六個月工資總額）與年資年月日，確認新制、舊制或分開計算的基數與金額，得到資遣費試算結果與給付期限提示。
- 行動。手機在與雇主或主管機關核對金額時查一份短的試算表，不啟動任何申訴或送件流程。

使用情境為試算參考。資料只保留在目前頁面草稿；結果不是法律意見。

## scope

台灣資遣費試算：依勞工退休金條例第 12 條（新制）與勞動基準法第 17 條（舊制）計算資遣費基數與金額，支援純新制、純舊制與保留舊制年資選擇新制的分開計算後合計；平均工資可直接輸入月平均工資，或由計算期間工資總額推算（含按日／時／件計薪者的百分之六十下限）。非目標為預告期間與預告工資計算、退休金（勞退個人專戶提繳與舊制退休金）試算、失業給付、資遣通報與申訴流程、年資起訖日期的自動推算（年資以年月日直接輸入）、稅務、把結果當法律意見。

判定規則由本文定義，無線上資料或外部服務依賴。法條與計算方式出處釘版如下，皆已查核（查核日期 2026-11-30）：

- 新制資遣費：勞工退休金條例第 12 條第 1 項「每滿一年發給二分之一個月之平均工資，未滿一年者，以比例計給；最高以發給六個月平均工資為限」，第 2 項「應於終止勞動契約後三十日內發給」。來源：全國法規資料庫勞工退休金條例第 12 條（https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=N0030020&flno=12）。
- 舊制資遣費：勞動基準法第 17 條第 1 項「每滿一年發給相當於一個月平均工資之資遣費」「依前款計算之剩餘月數，或工作未滿一年者，以比例計給之。未滿一個月者以一個月計」，第 2 項「雇主應於終止勞動契約三十日內發給」。來源：全國法規資料庫勞動基準法（https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0030001&kv=fktas92）。
- 平均工資定義：勞動基準法第 2 條第 4 款「計算事由發生之當日前六個月內所得工資總額除以該期間之總日數所得之金額。工作未滿六個月者，指工作期間所得工資總額除以工作期間之總日數所得之金額。工資按工作日數、時數或論件計算者，其依上述方式計算之平均工資，如少於該期內工資總額除以實際工作日數所得金額百分之六十者，以百分之六十計」。同上來源。
- 未滿一年之比例換算：勞動部說明，舊制先將未滿一個月之畸零年資以一個月計，再以月數換算成年之比例（月數÷12）；新制以實際工作日數分月、日換算成年之比例（月數＋日數÷30，再÷12）。勞動部範例：平均工資 30,000 元、年資 3 年 6 個月 15 天，舊制約 107,500 元、新制約 53,125 元。來源：勞動部「新制與舊制資遣費計算方式差異與範例為何？」（https://www.mol.gov.tw/1607/28690/2282/2302/2310/86392/）。
- 保留舊制年資選擇新制者，資遣費依新、舊制年資分別計算後合計發給（勞工退休金條例第 11 條第 2 項以契約終止時之平均工資計給保留年資之資遣費）。來源：勞動部同上說明與勞工退休金條例第 11 條。
- 月平均工資換算：以日平均工資乘以計算期間每月之平均日數，等於六個月工資總額除以 6（行政院勞工委員會 83 年 4 月 9 日台（83）勞動 2 字第 25564 號函，勞動部新制資遣費說明引述）。來源：勞動部「新制資遣費」（https://www.mol.gov.tw/1607/28162/28540/28564/28568/30457/）。

已與 run-7 去重紀錄比對，最相近者的實質差異如下。

- annual-leave-calculator：算特別休假天數與未休工資。此處算勞動契約終止時的一次性資遣費，不算休假天數。
- overtime-pay-calculator：算延長工時工資。此處不算加班費，只以平均工資為輸入算資遣費。 [overtime-pay-calculator](../overtime-pay-calculator/SPEC.md)
- salary-converter：做薪資單位換算（月薪／時薪／年薪）。此處不換算薪資單位；平均工資推算是法定六個月平均的計算，不是單位換算。
- nhi-premium-calculator：算應繳健保費。此處算雇主應給付的資遣費，方向與性質皆不同。
- retirement-withdrawal-calculator：算退休後提領耗盡年限。此處算契約終止時的資遣費，不算退休提領。
- labor-pension-contribution-calculator（同輪 run-7）：算勞退提繳金額。此處算資遣費，不算每月提繳。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「適用制度與平均工資輸入方式 / Regime and average-wage input mode」
- 欄位或說明「月平均工資，或計算期間工資總額、日數、月數與計薪方式 / Monthly average wage, or period wage total, days, months and pay type」
- 欄位或說明「舊制年資與新制年資（年、月、日） / Old-regime and new-regime service (years, months, days)」
- 「計算資遣費 / Calculate severance pay」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例，明示範例並等待手動執行。
- 「資遣費試算結果 / Severance pay estimate」先摘要再列細節：資遣費金額、月平均工資、各制度基數（月）與分項金額、新制是否達上限、給付期限提示（終止勞動契約後 30 日內）。成功才顯示「下載報告 / Download report」。文字可手動選取。
- 結果區上方固定顯示免責聲明（見 inputsOutputs 末段），兩語皆有；下載的報告內亦含同一聲明文字。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入、選項、來源或範例改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。空結果有說明。若含待修列，以文字及符號提示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"regime":"new","wageMode":"monthly","monthlyAverageWageTwd":"30000","wageTotalTwd":"","periodDays":"","periodMonths":"","payType":"","actualWorkDays":"","oldYears":"0","oldMonths":"0","oldDays":"0","newYears":"3","newMonths":"6","newDays":"15"}` 並聚焦首來源欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。textarea 以 DOM 的 LF 值為準。明示檔案欄才處理原始 bytes。

- 欄位順序即驗證順序：regime、wageMode、monthlyAverageWageTwd、wageTotalTwd、periodDays、periodMonths、payType、actualWorkDays、oldYears、oldMonths、oldDays、newYears、newMonths、newDays。
- regime 為列舉字串：`"new"`（純新制）、`"old"`（純舊制）、`"mixed"`（保留舊制年資選擇新制，分開計算後合計）。wageMode 為列舉字串：`"monthly"`（直接輸入月平均工資）、`"period-total"`（由計算期間工資總額推算）。payType 為列舉字串：`"monthly"`（按月計薪）、`"daily-hourly-piece"`（按工作日數、時數或論件計薪）；payType 僅在 wageMode 為 `"period-total"` 時適用。
- 數字欄位皆為 ASCII 十進整數字串，0 或非零開頭，無空白／符號／小數／指數。容量上限：monthlyAverageWageTwd 7 單元、wageTotalTwd 8 單元、periodDays 3 單元、periodMonths 1 單元、actualWorkDays 3 單元、oldYears 與 newYears 各 2 單元、oldMonths 與 newMonths 各 2 單元、oldDays 與 newDays 各 2 單元；列舉欄位容量 regime 5 單元、wageMode 12 單元、payType 18 單元。
- 範圍：monthlyAverageWageTwd 1–9,999,999（月平均工資，NT$）；wageTotalTwd 1–99,999,999（計算期間工資總額，NT$）；periodDays 1–184（計算期間總日數，日）；periodMonths 1–6（計算期間月數，月）；actualWorkDays 1–184（實際工作日數，日）；oldYears、newYears 0–60（年）；oldMonths、newMonths 0–11（月）；oldDays、newDays 0–30（日）。年資以年月日直接輸入，不由日期推算。
- 條件適用規則：wageMode 為 `"monthly"` 時 monthlyAverageWageTwd 必填，wageTotalTwd、periodDays、periodMonths、payType、actualWorkDays 必須為空字串；wageMode 為 `"period-total"` 時 monthlyAverageWageTwd 必須為空字串，wageTotalTwd、periodDays、periodMonths、payType 必填，actualWorkDays 在 payType 為 `"daily-hourly-piece"` 時必填、為 `"monthly"` 時必須為空字串。不適用的欄位非空為 SCHEMA；適用的欄位為空為 EMPTY。
- 制度適用規則：regime 為 `"new"` 時 oldYears、oldMonths、oldDays 必須為 `"0"`，非零為 SCHEMA；regime 為 `"old"` 時 newYears、newMonths、newDays 必須為 `"0"`，非零為 SCHEMA；regime 為 `"mixed"` 時舊制與新制年資總量皆須大於零。
- 預設即重設值（見 userFlow）：新制、直接輸入月平均工資 30,000 元、年資 3 年 6 個月 15 天（勞動部範例的合成值）。

先容量、再 surrogate、再該欄文法，跨欄和逐列順序依下文。未另外指明時容量 INPUT_LIMIT、缺內容 EMPTY、超列 ROW_LIMIT、不成對 surrogate UNICODE。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 為明示 1-based 來源列／操作序號或 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

1. 依上述欄位順序逐欄驗證。raw 超限 INPUT_LIMIT、列舉值不在允許集合 SCHEMA、數字文法 INTEGER_FORMAT（`^[0-9]+$`，不接受負號、小數點、空白、千分位逗號）、範圍 RANGE，field 即上述欄名。適用欄位為空 EMPTY；不適用欄位非空 SCHEMA（wageMode 不適用的工資欄位與 regime 不適用的年資欄位皆同，依欄位順序取第一個違規欄位）。
2. 跨欄檢查（逐欄驗證全過後，依序）：actualWorkDays 大於 periodDays 為 RANGE，field 為 actualWorkDays；適用制度的年資總量（年×360＋月×30＋日）為零為 RANGE，field 為該制度的年欄位（regime 為 `"new"` 時 newYears、`"old"` 時 oldYears、`"mixed"` 時依 oldYears、newYears 順序取第一個總量為零者）。
3. 月平均工資（精確有理數，全程 BigInt 分數運算，無浮點）：
   - wageMode 為 `"monthly"`：`monthlyAverage = monthlyAverageWageTwd`。
   - wageMode 為 `"period-total"`：`dailyAverage = wageTotalTwd ÷ periodDays`；payType 為 `"daily-hourly-piece"` 時 `floorDaily = wageTotalTwd × 3 ÷ (5 × actualWorkDays)`（百分之六十下限，勞動基準法第 2 條第 4 款），`effectiveDaily = max(dailyAverage, floorDaily)`；payType 為 `"monthly"` 時 `effectiveDaily = dailyAverage`。`monthlyAverage = effectiveDaily × periodDays ÷ periodMonths`（日平均工資乘以計算期間每月之平均日數；periodMonths 為 6 時等於工資總額除以 6，與勞動部引述的換算一致）。
4. 基數（月，精確有理數）：
   - 新制（勞工退休金條例第 12 條）：`serviceYears = newYears + (newMonths + newDays ÷ 30) ÷ 12`；`uncappedBase = serviceYears ÷ 2`；`newBase = min(6, uncappedBase)`；`capped = uncappedBase > 6`（恰好等於 6 時 capped 為 false）。
   - 舊制（勞動基準法第 17 條）：`serviceMonths = oldYears × 12 + oldMonths + (oldDays > 0 ? 1 : 0)`（未滿一個月以一個月計）；`oldBase = serviceMonths ÷ 12`。舊制無上限。
5. 金額：`oldAmount = monthlyAverage × oldBase`、`newAmount = monthlyAverage × newBase`（regime 為 `"mixed"` 時兩者皆計，否則只計適用制度）；`severance = 適用制度金額之和`。捨入僅在輸出時：金額以 ROUND_HALF_UP 捨入至整元新台幣；總額由未捨入的精確總和捨入，不是由分項捨入值相加（兩者至多差 1 元，以總額為準）。
6. 結果 `{regime,wageMode,monthlyAverageWageTwd,monthlyAverageWageExact,old,new,severanceTwd,severanceExact,paymentDeadlineDays,disclaimerZh,disclaimerEn}`。`monthlyAverageWageExact`、`severanceExact` 與各分項的 `amountExact`、`baseMonths` 為約分後的分數字串 `"分子/分母"`（分母至少 1，整數寫為 `"n/1"`）；`monthlyAverageWageTwd`、`severanceTwd`、`amountTwd` 為 ROUND_HALF_UP 整元整數；`baseMonthsDecimal` 為基數以 ROUND_HALF_UP 取小數 4 位的字串。`old` 為 `{amountExact,amountTwd,baseMonths,baseMonthsDecimal}` 或 null（regime 為 `"new"` 時）；`new` 為 `{amountExact,amountTwd,baseMonths,baseMonthsDecimal,capped}` 或 null（regime 為 `"old"` 時）。`paymentDeadlineDays` 固定為 30（終止勞動契約後 30 日內發給，新制與舊制皆同）。`disclaimerZh`、`disclaimerEn` 為下段逐字釘版的免責聲明。畫面顯示金額以每三位一組逗號分位、不帶小數，機器值不隨 locale 改。

免責聲明（逐字釘版，頁面結果區、結果物件與報告內皆須出現，三處文字完全一致）：

- 繁中：「本工具僅供試算參考，不構成法律意見。資遣費金額以勞動基準法、勞工退休金條例及主管機關認定為準；如有爭議，請諮詢勞動主管機關或專業人士。」
- 英文："This tool is an estimate for reference only and is not legal advice. Severance amounts are governed by the Labor Standards Act, the Labor Pension Act, and determinations by the competent authority; consult the labor authority or a professional if there is a dispute."

固定下載 `severance-pay-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。其他副本只依上列精確規則。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/severance-pay-calculator/`。`public/js/core.mjs` 放純驗證、推導、格式化（BigInt 分數運算）。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.mjs` 用安全 DOM API 綁表單。public/index.html 和 public/en/index.html 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算資遣費」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、來源列和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。25 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `new-mol-example` | 新制勞動部範例：3 年 6 個月 15 天，基數 85/48 |
| `old-mol-example` | 舊制勞動部範例：畸零日數先進位為一個月，基數 43/12 |
| `new-one-year` | 新制滿一年：基數二分之一個月 |
| `new-fifteen-days` | 新制未滿一個月：以日數比例計給，不進位 |
| `old-fifteen-days` | 舊制未滿一個月：以一個月計 |
| `new-cap-exceeded` | 新制年資 15 年：基數超過上限，capped 為 true |
| `new-cap-boundary` | 新制年資 12 年：基數恰好 6，capped 為 false |
| `mixed-old-new` | 保留舊制年資：新舊分開計算後合計 |
| `period-total-standard` | 六個月工資總額推算月平均工資 |
| `period-total-floor-binds` | 按日計薪百分之六十下限生效 |
| `period-total-floor-not-binding` | 百分之六十下限未生效 |
| `rounding-half-up` | 金額恰好 .5 元：ROUND_HALF_UP 進位 |
| `old-exact-years` | 舊制整年年資：日數為零不進位 |
| `new-max-service` | 新制年資上限附近：基數仍封頂 6 |
| `period-total-fractional-wage` | 月平均工資為分數：金額以未捨入值計算 |
| `months-out-of-range` | 月數 12 超出 0–11 |
| `days-out-of-range` | 日數 31 超出 0–30 |
| `empty-monthly-wage` | 月平均工資空白 |
| `wage-too-long` | 月平均工資 8 位數：先判容量 |
| `decimal-wage` | 不接受小數工資 |
| `inapplicable-wage-field` | 直接輸入模式下工資總額非空 |
| `zero-service` | 適用制度年資總量為零 |
| `actual-workdays-exceeds` | 實際工作日數大於計算期間總日數 |
| `invalid-regime` | 制度列舉值不合法 |
| `nonzero-unused-regime` | 純新制下舊制年資非零 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證新制基數恰好 6 與超過 6 的 capped 區別、舊制日數 0 與 1 的進位區別、新制日數 30 與月數進位等價（0 年 0 月 30 日基數等於 0 年 1 月 0 日）、mixed 下新制封頂不影響舊制分項、periodMonths 為 6 時月平均工資等於工資總額除以 6、總額捨入與分項捨入和至多差 1 元時以總額為準。所有已接受的 severanceTwd 不為負數；月平均工資或年資增加時 severanceTwd 不會變小（新制封頂後持平）。

候選 gate（均 NOT_RUN）

- 於 `tools/severance-pay-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「資遣費試算」，title「資遣費試算｜Gloss Tools」，description「依勞工退休金條例新制與勞動基準法舊制試算資遣費：輸入平均工資與年資年月日，算出基數與金額，保留舊制年資者分開計算後合計。僅供試算參考，不構成法律意見。」。英文 lang=en，H1 “Severance Pay Calculator”，title “Severance Pay Calculator | Gloss Tools”，description “Estimate Taiwan severance pay under the Labor Pension Act (new system) and the Labor Standards Act (old system) from average wage and years, months and days of service, with retained old-system service calculated separately and added. Estimate only, not legal advice.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。新制和舊制的資遣費怎麼算？新制（勞工退休金條例第 12 條）每滿一年發給二分之一個月平均工資，未滿一年按比例，最高六個月；舊制（勞動基準法第 17 條）每滿一年發給一個月平均工資，剩餘月數按比例，未滿一個月以一個月計。 / How do the new and old systems differ? The new system (Labor Pension Act Article 12) pays half a month of average wage per full year of service, pro-rated for partial years, capped at six months. The old system (Labor Standards Act Article 17) pays one month per full year, pro-rates remaining months, and counts a partial month as a full month.
- FAQ。平均工資怎麼算？依勞動基準法第 2 條第 4 款，平均工資是計算事由發生當日前六個月工資總額除以該期間總日數；月平均工資等於日平均工資乘以期間每月平均日數，六個月期間即工資總額除以 6。按日、時或件計薪者另有百分之六十下限。本工具的「由工資總額推算」模式即依此計算。 / How is average wage calculated? Under Labor Standards Act Article 2(4), average wage is total wages in the six months before the event divided by the total days in that period; the monthly average is the daily average times the average days per month, which for a six-month period equals the total divided by 6. A 60% floor applies to daily, hourly and piece-rate pay. The period-total mode follows this method.
- FAQ。保留舊制年資、選擇新制的人怎麼算？舊制年資依勞動基準法第 17 條、新制年資依勞工退休金條例第 12 條分別計算，再合計發給；本工具選「分開計算」並分別輸入兩段年資即可。 / I retained old-system service and chose the new system. How is severance calculated? The old-system service is calculated under Labor Standards Act Article 17 and the new-system service under Labor Pension Act Article 12, then added together. Choose the mixed regime and enter both service periods.
- FAQ。資遣費何時發給？新制與舊制皆規定應於終止勞動契約後 30 日內發給。本工具只顯示此期限提示，不計算實際日期。 / When must severance be paid? Both systems require payment within 30 days after the employment contract ends. This tool shows that deadline as a reminder and does not compute calendar dates.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://severance-pay-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/severance-pay-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
