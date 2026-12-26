# 成績計算機 / Grade Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-grade-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

學生在學期中手上有作業、期中考、報告等分數與課程大綱上的權重，需要知道目前加權總分是多少、落在什麼字母等級，以及期末考至少要考幾分才能達到目標總分，而不是自己逐項乘權重再反解方程式。

- 桌面。在電腦上輸入三個項目的分數與權重，核對加權總分 77.00 與等級 C 後再決定要不要調整讀書計畫。
- 行動。在手機上輸入已完成項目與期末權重，立刻看到期末至少需要 93.34 分才能達到 80 分目標，以及這個目標是否還可達成。

成功結果為可手算複核的加權總分（精確有理數計算、顯示捨入至小數兩位）、字母等級、逐項貢獻分數，以及期末模式的所需分數（精確值與進位至 0.01 的最低達標分數）、最高可達與最低保證總分。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定計算規則（全部以精確有理數運算，輸入小數至多兩位）：

- 兩種模式。加權模式：對 1 至 50 個項目做加權平均，可選擇剔除最低分數的若干項後再平均。期末模式：已完成項目先算目前加權平均，再依期末權重與目標總分反解期末所需分數。
- 每個項目有名稱、輸入方式與權重。百分比方式直接輸入 0–200 的百分比（超過 100 視為額外加分並警告）；得分方式輸入得分與滿分，百分比精確等於得分÷滿分×100（得分至多為滿分的兩倍）。兩種方式在同一份清單可混用，換算精確等價。
- 權重總和不必為 100：加權平均一律除以實際權重總和正規化，總和不是 100 時發出 `WEIGHTS_NOT_100` 警告。期末模式的正規化分母為已完成權重總和加期末權重。
- 剔除最低分（僅加權模式）：依百分比由低至高剔除指定項數；百分比相同時先剔除權重較大者，再相同時先剔除列號較小者。剔除後至少保留一項。
- 期末反解結論三級，以未捨入所需分數判定：所需分數 ≤0 為 `already-secured`（期末 0 分也達標）；0＜所需分數 ≤100 為 `achievable`（恰好 100 仍可達成，須滿分）；所需分數 ＞100 為 `impossible`（期末滿分 100 仍不達標，不假設期末有額外加分）。所需分數同時輸出精確顯示值（小數兩位 half-up）與最低達標分數（進位至 0.01 的最小值，考到該分數恰好達標）。
- 字母等級量表釘定如下（全字母、無加減號），以未捨入分數判定；顯示分數（小數兩位）捨入後跨越切點時發出 `LETTER_BOUNDARY_ROUNDING` 警告，字母等級仍依未捨入分數。例如未捨入 89.995 顯示為 90.00，但等級為 B。

| 等級 | 未捨入分數區間 |
| --- | --- |
| A | ≥90 |
| B | ≥80 且 ＜90 |
| C | ≥70 且 ＜80 |
| D | ≥60 且 ＜70 |
| F | ＜60 |

量表來源：Florida Statutes §1003.437 的全字母十分量表（A 90–100、B 80–89、C 70–79、D 60–69、F 低於 60），2026-12-21 查核。各地量表並不一致：台灣大學常見及格線為 60（學士）或 70（碩士）並使用加減號與 4.3 制級分，美國各校切點亦由各課程自訂；本工具只釘定上表一組，差異以免責聲明揭露，不提供量表切換。

非目標為：學期 GPA、學分加權與級分換算（屬 gpa-calculator 的範圍，本工具只算單一課程內的百分比）；加減號字母等級（A−、B+ 等）與自訂量表；成績曲線調整（curve）與排名；預測尚未考試的項目分數；把字母等級輸入反推百分比；匯入學校系統或成績單資料。

與近似工具的實質差異：

- gpa-calculator 把各科字母等級換算為級分並依學分加權成學期 GPA；本工具在單一課程內以百分比與權重計算總分，不碰學分與級分。
- percentage 類工具做單一百分比換算；本工具處理多項目加權、剔除最低分與期末反解。

判定規則由本文與上表定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「模式 / Mode」
- 欄位或說明「項目（名稱、輸入方式、分數、權重） / Components (name, input style, score, weight)」
- 欄位或說明「剔除最低分項數（加權模式） / Drop lowest count (weighted mode)」
- 欄位或說明「期末權重與目標總分（期末模式） / Final weight and target (final mode)」
- 「計算 / Calculate」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「結果 / Result」先摘要（總分與字母等級，或期末所需分數與結論）再列明細（逐項百分比、權重、貢獻分數、警告）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。警告以文字標示，不只用顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及項目列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"weighted","components":[{"name":"Homework","style":"percent","percentScore":"90","pointsEarned":"","pointsPossible":"","weightPercent":"20"},{"name":"Midterm","style":"percent","percentScore":"80","pointsEarned":"","pointsPossible":"","weightPercent":"30"},{"name":"Final","style":"percent","percentScore":"70","pointsEarned":"","pointsPossible":"","weightPercent":"50"}],"dropLowest":"0","finalWeightPercent":"","targetPercent":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有數值欄位皆為字串；`components` 為陣列，每列為含確切五欄的普通物件。

欄位順序固定：`mode`、`components`、`dropLowest`、`finalWeightPercent`、`targetPercent`。每列欄位順序固定：`name`、`style`、`percentScore`、`pointsEarned`、`pointsPossible`、`weightPercent`。

- `mode`（必填）：`"weighted"` 或 `"final-needed"`。raw 最多 16 個 UTF-16 code units。
- `components`（必填）：1 至 50 列。每列：
  - `name`：必填，非空字串，raw 最多 40 個 UTF-16 code units。名稱原樣保留與輸出，重複名稱合法。
  - `style`：必填，`"percent"` 或 `"points"`。raw 最多 8 個 UTF-16 code units。
  - `percentScore`：`percent` 方式必填，十進位文法見下，範圍 0–200；`points` 方式必須為空字串。raw 最多 12 個 UTF-16 code units。
  - `pointsEarned`：`points` 方式必填，範圍 0–100000，且不得超過滿分的兩倍；`percent` 方式必須為空字串。raw 最多 12 個 UTF-16 code units。
  - `pointsPossible`：`points` 方式必填，範圍大於 0 至 100000；`percent` 方式必須為空字串。raw 最多 12 個 UTF-16 code units。
  - `weightPercent`：必填，範圍大於 0 至 1000。raw 最多 12 個 UTF-16 code units。
- `dropLowest`：加權模式必填，整數文法，範圍 0–49 且小於項目總數；期末模式必須為空字串。raw 最多 4 個 UTF-16 code units。
- `finalWeightPercent`：期末模式必填，範圍大於 0 至 1000；加權模式必須為空字串。raw 最多 12 個 UTF-16 code units。
- `targetPercent`：期末模式必填，範圍 0–100；加權模式必須為空字串。raw 最多 12 個 UTF-16 code units。

數值文法：十進位 `^(0|[1-9]\d*)(\.\d{1,2})?$`（小數至多兩位，不接受正負號、千分位、指數或前導零多位數）；整數 `^(0|[1-9]\d*)$`。所有數值以百分之一整數解析（值×100），全程精確有理數運算。

驗證順序固定：

1. SCHEMA 檢查（頂層與每列的未知／缺欄／錯型別／accessor；`components` 不是陣列亦 SCHEMA）。
2. 容量與 surrogate 檢查：先 `mode`；`components` 列數超過 50 回 ROW_LIMIT（field=`components`）；再逐列依欄位順序查 raw 上限（INPUT_LIMIT）與不成對 surrogate（UNICODE）；最後 `dropLowest`、`finalWeightPercent`、`targetPercent`。
3. `mode`：空字串 EMPTY、非允許值 FORMAT。
4. `components` 列數為 0 回 EMPTY（field=`components`）。
5. 逐列（列號 1 起）依序：`name` 空字串 EMPTY；`style` 空字串 EMPTY、非允許值 FORMAT；`percentScore`：`percent` 方式空字串 EMPTY、文法 FORMAT、範圍 RANGE，`points` 方式非空 NOT_APPLICABLE；`pointsEarned`：`points` 方式空字串 EMPTY、文法 FORMAT、範圍 RANGE，`percent` 方式非空 NOT_APPLICABLE；`pointsPossible` 同理；得分方式下得分超過滿分兩倍回 RANGE（field=`pointsEarned`）；`weightPercent` 空字串 EMPTY、文法 FORMAT、範圍 RANGE（0 不合法）。
6. 模式欄位依序 `dropLowest`、`finalWeightPercent`、`targetPercent`：不適用模式非空回 NOT_APPLICABLE；適用時空字串 EMPTY、文法 FORMAT（`dropLowest` 含小數點回 INTEGER_FORMAT）、範圍 RANGE；`dropLowest` 不小於項目總數回 RANGE（field=`dropLowest`）。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row}}`，field 為欄位名，row 為 1-based 項目列號或 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| INTEGER_FORMAT | 請輸入整數。 | Enter a whole number. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此模式或輸入方式不使用這個欄位，請留空。 | This mode or input style does not use this field; leave it empty. |
| ROW_LIMIT | 項目數量超過上限。 | Too many components. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

警告（不使整份失敗，依下列固定順序輸出代碼陣列；訊息雙語逐字固定）：

| code | 觸發條件 | zh-Hant | en |
| --- | --- | --- | --- |
| WEIGHTS_NOT_100 | 正規化分母的權重總和不等於 100 | 權重總和不是 100，已依實際總和正規化計算。 | Weights do not sum to 100; the result was normalized by the actual total. |
| EXTRA_CREDIT | 任一計入項目百分比大於 100 | 有項目超過 100 分，已依額外加分計入。 | A component exceeds 100; it was counted as extra credit. |
| LETTER_BOUNDARY_ROUNDING | 顯示捨入跨越字母切點 | 顯示分數經捨入後跨越等級切點，字母等級依未捨入分數判定。 | The rounded display crosses a letter-grade cutoff; the letter grade follows the unrounded score. |

計算（中間值為精確有理數；捨入只在輸出套用。half-up 指絕對值小數部分恰為一半時進位、再套用符號，負零一律輸出為正零。百分比顯示小數兩位、貢獻分數小數四位）：

1. 解析：每列百分比 p（百分方式為輸入值；得分方式為得分÷滿分×100，精確有理數），權重以百分之一整數 w 表示（權重×100）。
2. 加權模式：依（p 升序、w 降序、列號升序）排序，剔除前 `dropLowest` 列。保留列權重總和 W＝Σw。總分 overall＝Σ(p×w)÷W。逐項貢獻 contribution＝p×w÷W（剔除列為 null）。
3. 期末模式：已完成權重總和 Wc＝Σw，S＝Σ(p×w)，目前分數 current＝S÷Wc。期末權重 Wf（百分之一整數），總權重 T＝Wc＋Wf。所需分數 needed＝(target×T－S)÷Wf，其中 target 為目標百分比（精確值）。最高可達 maxAchievable＝(S＋100×Wf)÷T；最低保證 minGuaranteed＝S÷T。逐項貢獻＝p×w÷Wc（貢獻至目前分數，總和等於 current 的未捨入值）。
4. 結論（期末模式，以未捨入 needed 判定）：needed ≤0 為 `already-secured`；0＜needed ≤100 為 `achievable`；needed ＞100 為 `impossible`。最低達標分數 neededCeiling：needed ≤0 時為 "0.00"；否則為大於等於 needed 的最小 0.01 倍數（needed 恰為 0.01 倍數時即該值）。
5. 字母等級：以未捨入分數與切點 90／80／70／60 比較（≥90 為 A、≥80 為 B、≥70 為 C、≥60 為 D、其餘 F；超過 100 仍為 A）。邊界警告：把未捨入分數 half-up 至小數兩位後再判字母，與未捨入字母不同時為 true。加權模式對 overall 判定；期末模式對 current 判定。
6. 警告判定：WEIGHTS_NOT_100：加權模式 W≠10000（百分之一整數），期末模式 T≠10000。EXTRA_CREDIT：任一計入列 p＞100（剔除列不計）。LETTER_BOUNDARY_ROUNDING：邊界警告為 true 時。

輸出格式（分數與權重為小數兩位字串、貢獻為小數四位字串、列號與計數為整數）：

加權模式結果欄位順序固定：mode、componentCount、droppedCount、droppedRows、keptCount、weightSumPercent、overallPercent、letterGrade、letterBoundaryWarning、warnings、components、disclaimerZh、disclaimerEn。

- droppedRows：被剔除的 1-based 列號陣列，升序。weightSumPercent：保留列權重總和（小數兩位）。overallPercent：總分小數兩位 half-up。letterBoundaryWarning：布林值。

期末模式結果欄位順序固定：mode、componentCount、completedWeightSumPercent、finalWeightPercent、totalWeightPercent、currentPercent、currentLetterGrade、letterBoundaryWarning、targetPercent、targetLetterGrade、neededPercentExact、neededPercentCeiling、verdict、neededLetterGrade、maxAchievablePercent、minGuaranteedPercent、warnings、components、disclaimerZh、disclaimerEn。

- neededPercentExact：needed 小數兩位 half-up，可為負（例如 "-25.00"）。neededLetterGrade：verdict 為 achievable 時為 needed 未捨入值的字母等級，其餘為 null。targetPercent 為輸入值的正規化小數兩位字串；targetLetterGrade 以目標精確值判定。

逐項輸出欄位順序固定：row、name、style、percentScore、weightPercent、contributionPercent、dropped。

- percentScore：該列百分比小數兩位 half-up。weightPercent：權重小數兩位。contributionPercent：貢獻小數四位 half-up，剔除列為 null。dropped：布林值（期末模式恆為 false）。貢獻為逐項捨入值，其顯示總和可能與總分顯示差 0.0001 量級，精確關係以未捨入值為準。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以你輸入的分數與權重做加權計算，字母等級依本工具釘定的 90／80／70／60 量表判定；各校與各課程的等級切點、捨入與期末考規則可能不同，結果僅供規劃參考，請以課程大綱與授課教師的規定為準。」
- disclaimerEn："This tool computes weighted grades from the scores and weights you enter, and assigns letter grades with its pinned 90/80/70/60 scale. Grade cutoffs, rounding rules, and final-exam policies vary by institution and course, so treat the result as a planning estimate and follow your syllabus and instructor's rules."

固定下載 `grade-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/grade-calculator/`。`public/js/core/grade.mjs` 放純驗證、有理數運算、剔除排序、反解、捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與有理數：輸入以百分之一整數解析；得分方式百分比以分子（得分百分之一整數×100）除以滿分百分之一整數表示；總分、所需分數與貢獻以 BigInt 分子分母精確運算，比較（字母切點、結論門檻、剔除排序）以交叉相乘判定，不用浮點。half-up 以餘數與分母兩倍比較判定；最低達標分數以整數向上取整除法判定。名稱只作文字輸出，不參與運算。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點（百分比 200、權重 1000、50 列）、剛好越界、第一個錯誤與列號、89.995 邊界、所需分數恰為 0 與 100、剔除同分平手與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入（名稱欄）inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。26 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-weighted` | 三項目加權 90×20＋80×30＋70×50＝77.00，C |
| `points-style` | 得分 17/20 換算 85 與百分比混用 |
| `points-repeating` | 得分 1/3 循環小數，顯示 33.33、貢獻 33.3333 |
| `weights-not-100` | 權重總和 60 正規化並警告 |
| `drop-lowest` | 剔除最低分 50，總分 90.00、A |
| `drop-tie` | 同分 80 先剔除權重較大者 |
| `letter-boundary-89995` | 未捨入 89.995 顯示 90.00 但等級 B 並警告 |
| `letter-boundary-8995` | 89.95 顯示與等級皆 B，不警告 |
| `extra-credit` | 110 分額外加分，總分 100.00 並警告 |
| `single-f` | 59.99 為 F |
| `final-100-boundary` | 所需分數恰為 100，仍可達成 |
| `final-mid` | 所需 95.00 可達成 |
| `final-impossible` | 所需 150.00 不可能 |
| `final-secured` | 所需 −25.00 已穩達，最低達標 0.00 |
| `final-secured-zero` | 所需恰為 0，已穩達 |
| `final-ceiling` | 所需 93.3333…，精確顯示 93.33、最低達標 93.34 |
| `final-weights-not-100` | 已完成 30＋期末 20 正規化並警告 |
| `score-range` | 百分比 200.01 RANGE |
| `earned-too-high` | 得分超過滿分兩倍 RANGE |
| `zero-weight` | 權重 0 RANGE |
| `drop-too-many` | 剔除項數等於項目總數 RANGE |
| `target-range` | 目標 100.01 RANGE |
| `style-not-applicable` | 百分比方式填得分欄 NOT_APPLICABLE |
| `first-error-order` | 多欄錯誤只報 mode |
| `empty-components` | 項目清單為空 EMPTY |
| `name-input-limit` | 名稱 41 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（百分比 200 恰好合法、權重 1000、50 列、目標 100、剔除 49 項保留 1 項）、剛好超限（51 列 ROW_LIMIT、權重 1000.01 RANGE、滿分 0 RANGE、目標 −0.01 文法 FORMAT）、錯型別、額外欄、單獨 surrogate、惡意字串名稱、快速改值及晚到訊息。驗證：未捨入 90.00 恰為 A、89.999 顯示 90.00 但為 B；所需分數恰為 100.005 時結論為 impossible（精確顯示 100.01 亦同）；最低達標分數考到時總分恰好達標、少 0.01 時不達標；剔除同分同權重時先剔除列號較小者；得分恰為滿分兩倍合法（200.00）。

候選 gate（均 NOT_RUN）

- 於 `tools/grade-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「成績計算機」，title「成績計算機｜Gloss Tools」，description「輸入各項目分數與權重，計算加權總分與字母等級，並反解期末考至少需要幾分才能達到目標總分。」。英文 lang=en，H1 “Grade Calculator”，title “Grade Calculator | Gloss Tools”，description “Enter component scores and weights to compute your weighted grade and letter grade, and find the final-exam score you need to reach a target.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。權重加起來不是 100 怎麼辦？工具以實際權重總和正規化計算並顯示警告，結果與先把權重等比例縮放至 100 相同。 / What if my weights do not sum to 100? The tool normalizes by the actual weight total and shows a warning; the result is the same as scaling the weights proportionally to 100.
- FAQ。顯示 90.00 為什麼等級是 B？字母等級依未捨入分數判定：未捨入 89.995 顯示為 90.00，但未達 90 切點，所以是 B，工具會同時顯示邊界警告。 / Why is 90.00 shown with a B? The letter grade follows the unrounded score: an unrounded 89.995 displays as 90.00 but is below the 90 cutoff, so it is a B, and the tool shows a boundary warning.
- FAQ。期末所需分數為什麼有兩個？精確值是方程式的解（小數兩位顯示），最低達標分數是進位至 0.01 的最小值，考到該分數恰好達標，少 0.01 就不達標。 / Why are there two needed scores? The exact value solves the equation (shown to two decimals); the minimum passing score is rounded up to the nearest 0.01, so scoring exactly that reaches the target and 0.01 less does not.
- FAQ。字母量表可以改嗎？本工具釘定 90／80／70／60 全字母量表，不提供加減號或自訂切點；你的課程量表不同時請以百分比結果對照課程大綱。 / Can I change the letter scale? This tool pins the 90/80/70/60 whole-letter scale with no plus/minus grades or custom cutoffs; if your course uses a different scale, compare the percentage result with your syllabus.
- FAQ。本工具以你輸入的分數與權重做加權計算，字母等級依本工具釘定的 90／80／70／60 量表判定；各校與各課程的等級切點、捨入與期末考規則可能不同，結果僅供規劃參考，請以課程大綱與授課教師的規定為準。 / This tool computes weighted grades from the scores and weights you enter, and assigns letter grades with its pinned 90/80/70/60 scale. Grade cutoffs, rounding rules, and final-exam policies vary by institution and course, so treat the result as a planning estimate and follow your syllabus and instructor's rules.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://grade-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/grade-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
