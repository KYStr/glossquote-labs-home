# 紙張尺寸換算 / Paper Size Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-paper-size-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

設計師、影印店員與辦公室使用者手上有文件或紙張名稱，需要立刻知道某個紙張尺寸的實際長寬、面積與長寬比，把 A4 文件放大到 A3 或縮小到 Letter 時影印機該設多少百分比，以及一份給定長寬的文件最小能印在哪個紙張尺寸上，而不是查表再自己乘除。

- 桌面。在電腦上查 A4 的長寬與面積，再算 A4 放大到 A3 的完整置入百分比 141.41% 與影印機整數設定 141%，確認放大後不裁切。
- 行動。在手機上輸入文件長寬 280×200 mm，立刻看到最小適配尺寸為 A4（旋轉放置）且可放大至 105.00%。

成功結果為可手算複核的尺寸數據（精確有理數計算、顯示捨入至釘定小數位）、縮放百分比與適配結論。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定尺寸表與計算規則（全部以精確有理數運算；長寬一律以短邊為寬、長邊為高，即直式）：

ISO 216 A 系列（mm，寬×高）：

| 尺寸 | 寬 mm | 高 mm |
| --- | ---: | ---: |
| A0 | 841 | 1189 |
| A1 | 594 | 841 |
| A2 | 420 | 594 |
| A3 | 297 | 420 |
| A4 | 210 | 297 |
| A5 | 148 | 210 |
| A6 | 105 | 148 |
| A7 | 74 | 105 |
| A8 | 52 | 74 |
| A9 | 37 | 52 |
| A10 | 26 | 37 |

ISO 216 B 系列（mm，寬×高）：

| 尺寸 | 寬 mm | 高 mm |
| --- | ---: | ---: |
| B0 | 1000 | 1414 |
| B1 | 707 | 1000 |
| B2 | 500 | 707 |
| B3 | 353 | 500 |
| B4 | 250 | 353 |
| B5 | 176 | 250 |
| B6 | 125 | 176 |
| B7 | 88 | 125 |
| B8 | 62 | 88 |
| B9 | 44 | 62 |
| B10 | 31 | 44 |

北美尺寸（以英吋定義，mm 為英吋×25.4 的精確值）：

| 尺寸 | 寬 in | 高 in | 寬 mm | 高 mm |
| --- | ---: | ---: | ---: | ---: |
| Letter | 8.5 | 11 | 215.9 | 279.4 |
| Legal | 8.5 | 14 | 215.9 | 355.6 |
| Tabloid | 11 | 17 | 279.4 | 431.8 |

來源與釘定說明：

- A／B 系列尺寸表依 ISO 216:2007 的主表（A0–A10、B0–B10），2026-12-21 查核。標準的毫米值由 n=0 的理論值逐級對半、每級向下捨入至整數 mm 而得（例如 A5 寬 297÷2=148.5 向下捨入為 148）；本工具直接釘定上表數值，不以 √2 公式重算尺寸。A0 的實際面積為 841×1189=999949 mm²（0.999949 m²），理論值 1 m² 僅為設計定義，輸出以實際表值計算。
- 北美尺寸依 ANSI/ASME Y14.1 的 Letter（ANSI A）與 Tabloid（ANSI B）及傳統 Legal 尺寸，以英吋為定義單位；1 英吋精確等於 25.4 mm。本工具以精確值 215.9×279.4 mm 等計算，不採用常見的整數捨入寫法 216×279 mm。
- 理論長寬比 √2≈1.4142 只作說明；所有輸出（長寬比、縮放百分比）一律以實際表值計算。例如 A4→A3 的寬百分比為 297÷210×100=141.43%、高百分比為 420÷297×100=141.41%，影印機慣用的 141% 為理論值 √2×100 的整數近似，本工具另行輸出影印機整數百分比供對照。

三種模式：

- 查尺寸（lookup）：單一尺寸的 mm／cm／英吋長寬、面積（mm²、cm²、m²、in²）、長寬比（高÷寬）與對角線（mm 與英吋）。
- 縮放換算（scale）：來源尺寸到目標尺寸的寬百分比、高百分比、完整置入百分比（兩者較小值，文件不裁切）、填滿百分比（兩者較大值）、面積百分比、影印機整數百分比（完整置入百分比 half-up 至整數）、方向（放大／縮小／相同）、以完整置入百分比縮放後的長寬與目標紙張的剩餘邊距、兩尺寸長寬比是否精確相等。
- 適配檢查（fit）：給定文件長寬、單位與每邊邊界，在 25 個尺寸中找面積最小且可容納者（直式優先，必要時旋轉 90°）；輸出是否適配、所選尺寸、是否旋轉、可用長寬、剩餘邊距與可縮放百分比（大於 100 表示可放大）；無尺寸可容納時以最大尺寸 B0 的可縮放百分比作參考。

非目標為：C 系列信封尺寸（屬 ISO 269，與 A／B 的 ISO 216 不同標準）；JIS B 系列（JB 尺寸與 ISO B 不同，例如 JB4 為 257×364 mm）；2A0、4A0 等延伸尺寸；像素、DPI 與照片列印尺寸換算（屬 photo-print-size 的範圍，本工具只做紙張實體尺寸）；紙張重量、磅數與厚度；印表機可列印範圍與機型邊界資料；自訂紙張尺寸的新增與儲存。

與近似工具的實質差異：

- photo-print-size 以像素與 DPI 換算照片列印尺寸；本工具只處理紙張實體尺寸之間的查表、縮放與適配，不碰像素。
- unit-converter 類工具做一般長度單位換算；本工具以釘定的紙張尺寸表為核心，輸出面積、縮放百分比與適配結論。

判定規則由本文與上表定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「模式 / Mode」
- 欄位或說明「紙張尺寸 / Paper size」
- 欄位或說明「目標尺寸（縮放模式） / Target size (scale mode)」
- 欄位或說明「文件寬度、文件高度、單位與每邊邊界（適配模式） / Document width, height, unit and margin per side (fit mode)」
- 「計算 / Calculate」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「結果 / Result」先摘要（尺寸長寬、完整置入百分比，或適配結論）再列明細（面積、長寬比、剩餘邊距等）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。適配模式無尺寸可容納時以文字明示，不只用顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"lookup","sizeId":"A4","targetSizeId":"","docWidth":"","docHeight":"","docUnit":"mm","marginMm":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`mode`、`sizeId`、`targetSizeId`、`docWidth`、`docHeight`、`docUnit`、`marginMm`。

尺寸代碼集合固定（25 個，大小寫須完全一致）：`A0`、`A1`、`A2`、`A3`、`A4`、`A5`、`A6`、`A7`、`A8`、`A9`、`A10`、`B0`、`B1`、`B2`、`B3`、`B4`、`B5`、`B6`、`B7`、`B8`、`B9`、`B10`、`LETTER`、`LEGAL`、`TABLOID`。表格順序固定為上述順序（A 系列、B 系列、北美），適配模式的同分排序依此順序。

- `mode`（必填）：`"lookup"`、`"scale"` 或 `"fit"`。raw 最多 8 個 UTF-16 code units。
- `sizeId`：lookup 與 scale 模式必填，須為尺寸代碼集合之一；fit 模式必須為空字串。raw 最多 8 個 UTF-16 code units。
- `targetSizeId`：scale 模式必填，須為尺寸代碼集合之一；其他模式必須為空字串。raw 最多 8 個 UTF-16 code units。
- `docWidth`：fit 模式必填，十進位文法見下，換算後文件寬度須大於 0 且至多 100000 mm；其他模式必須為空字串。raw 最多 12 個 UTF-16 code units。
- `docHeight`：fit 模式必填，文法與範圍同 `docWidth`；其他模式必須為空字串。raw 最多 12 個 UTF-16 code units。
- `docUnit`：fit 模式必填，`"mm"`、`"cm"` 或 `"in"`；其他模式必須為空字串。raw 最多 4 個 UTF-16 code units。
- `marginMm`：fit 模式必填（每邊邊界，單位 mm），文法見下，範圍 0–500；其他模式必須為空字串。raw 最多 8 個 UTF-16 code units。

數值文法：十進位 `^(0|[1-9]\d*)(\.\d{1,2})?$`（小數至多兩位，不接受正負號、千分位、指數或前導零多位數）。文件尺寸換算：mm 原值、cm×10、in×25.4（精確分數 127/5），全程精確有理數運算。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 容量與 surrogate 檢查：依欄位順序 `mode`、`sizeId`、`targetSizeId`、`docWidth`、`docHeight`、`docUnit`、`marginMm` 查 raw 上限（INPUT_LIMIT）與不成對 surrogate（UNICODE）。
3. `mode`：空字串 EMPTY、非允許值 FORMAT。
4. 依模式逐欄檢查（欄位順序同上，`mode` 除外）：
   - `sizeId`：fit 模式非空 NOT_APPLICABLE；lookup／scale 模式空字串 EMPTY、非尺寸代碼集合 FORMAT。
   - `targetSizeId`：非 scale 模式非空 NOT_APPLICABLE；scale 模式空字串 EMPTY、非尺寸代碼集合 FORMAT。
   - `docWidth`：非 fit 模式非空 NOT_APPLICABLE；fit 模式空字串 EMPTY、文法 FORMAT。
   - `docHeight`：同 `docWidth`。
   - `docUnit`：非 fit 模式非空 NOT_APPLICABLE；fit 模式空字串 EMPTY、非允許值 FORMAT。
   - 文件尺寸範圍：以 `docUnit` 換算後，`docWidth` 與 `docHeight` 依序檢查大於 0 且至多 100000 mm，否則 RANGE（field 為該欄）。
   - `marginMm`：非 fit 模式非空 NOT_APPLICABLE；fit 模式空字串 EMPTY、文法 FORMAT、範圍 RANGE（0–500）。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field}}`，field 為欄位名或 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此模式不使用這個欄位，請留空。 | This mode does not use this field; leave it empty. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（中間值為精確有理數；捨入只在輸出套用。half-up 指絕對值小數部分恰為一半時進位、再套用符號，負零一律輸出為正零。內部尺寸以 0.1 mm 整數表示：ISO 尺寸為 mm×10，北美尺寸為英吋×254）：

查尺寸模式：設寬 W、高 H（mm 精確值）。

1. widthCm＝W÷10、heightCm＝H÷10（小數兩位，精確）；widthIn＝W÷25.4、heightIn＝H÷25.4（小數兩位 half-up）。
2. 面積 A＝W×H：areaMm2＝A（小數兩位）、areaCm2＝A÷100（小數兩位）、areaM2＝A÷1000000（小數六位）、areaIn2＝A÷645.16（小數兩位，645.16＝25.4² 精確值）。
3. aspectRatio＝H÷W（小數四位 half-up）。
4. 對角線：diagonalMm＝√(W²＋H²)（小數一位 half-up）、diagonalIn＝√(W²＋H²)÷25.4（小數兩位 half-up）。平方根捨入以整數運算判定：以 0.1 mm 整數 w、h 計 N＝w²＋h²；diagonalMm 的十分位整數為使 (2k−1)²≤4N＜(2k+1)² 的 k（即 √(N) 的 half-up 整數）；diagonalIn 的百分位整數以 √(N)÷254 的 half-up 整數判定（比較 10000N 與 16129(2k+1)²）。不用浮點。

縮放模式：設來源寬高 Ws、Hs，目標寬高 Wt、Ht（mm 精確值）。

1. widthScalePercent＝Wt÷Ws×100、heightScalePercent＝Ht÷Hs×100（小數兩位 half-up）。
2. fitScalePercent＝min（寬百分比精確值，高百分比精確值）（小數兩位）；fillScalePercent＝max（同上）（小數兩位）。
3. copierScalePercent＝fitScalePercent 精確值 half-up 至整數（整數輸出）。
4. areaScalePercent＝(Wt×Ht)÷(Ws×Hs)×100（小數兩位）。
5. direction：fitScalePercent 精確值大於 100 為 `enlarge`、小於 100 為 `reduce`、等於 100 為 `same`。
6. aspectRatioFrom＝Hs÷Ws、aspectRatioTo＝Ht÷Wt（小數四位）；aspectMatch 為兩精確比值相等（交叉相乘判定）時 true，否則 false。
7. scaledWidthMm＝Ws×fitScale精確值÷100、scaledHeightMm＝Hs×fitScale精確值÷100（小數一位）；leftoverWidthMm＝Wt−scaledWidth精確值、leftoverHeightMm＝Ht−scaledHeight精確值（小數一位，未捨入值恆不小於 0，限制邊的未捨入剩餘恰為 0）。

適配模式：設文件寬高 Dw、Dh（mm 精確值），邊界 m（mm 精確值）。對每個尺寸（寬 W、高 H）：可用寬 Aw＝W−2m、可用高 Ah＝H−2m。直式適配：Dw≤Aw 且 Dh≤Ah。旋轉適配：Dw≤Ah 且 Dh≤Aw。任一成立即為候選（可用值為負時不成立）。候選排序：面積 W×H 升序、同面積時寬 W 升序、再同分時依表格順序。取第一候選；該候選直式成立時 rotated=false（直式優先，即使旋轉亦成立），否則 rotated=true 並交換可用寬高。

1. 適配時：availableWidthMm、availableHeightMm 為所選方向的可用值（小數兩位）；leftoverWidthMm＝可用寬−Dw、leftoverHeightMm＝可用高−Dh（小數兩位）；fitScalePercent＝min（可用寬÷Dw，可用高÷Dh）×100（小數兩位，大於 100 表示文件可放大至該百分比仍不超出可用範圍）。
2. 無候選時：fits=false，sizeId、series、rotated、paperWidthMm、paperHeightMm、availableWidthMm、availableHeightMm、leftoverWidthMm、leftoverHeightMm 皆為 null，fitScalePercent 為 largestFitScalePercent 的值。
3. largestSizeId 恆為 `B0`（25 個尺寸中面積最大者，1000×1414 mm）；largestFitScalePercent＝B0 在兩方向中較佳者的 min（可用寬÷Dw，可用高÷Dh）×100（小數兩位），可用值以同一邊界 m 計算。
4. docWidthMm、docHeightMm 為文件尺寸換算為 mm 的值（小數兩位，精確）；marginMm 為輸入邊界的正規化小數兩位字串。

輸出格式（mm 尺寸為小數一位字串，文件與邊界相關 mm 為小數兩位字串，cm 與英吋為小數兩位字串，百分比為小數兩位字串，長寬比為小數四位字串，面積 m² 為小數六位字串，copierScalePercent 為整數）：

查尺寸模式結果欄位順序固定：mode、sizeId、series、widthMm、heightMm、widthCm、heightCm、widthIn、heightIn、areaMm2、areaCm2、areaM2、areaIn2、aspectRatio、diagonalMm、diagonalIn、disclaimerZh、disclaimerEn。series 為 `A`、`B` 或 `NA`。

縮放模式結果欄位順序固定：mode、fromSizeId、toSizeId、fromWidthMm、fromHeightMm、toWidthMm、toHeightMm、widthScalePercent、heightScalePercent、fitScalePercent、fillScalePercent、copierScalePercent、areaScalePercent、direction、aspectRatioFrom、aspectRatioTo、aspectMatch、scaledWidthMm、scaledHeightMm、leftoverWidthMm、leftoverHeightMm、disclaimerZh、disclaimerEn。

適配模式結果欄位順序固定：mode、docWidthMm、docHeightMm、marginMm、fits、sizeId、series、rotated、paperWidthMm、paperHeightMm、availableWidthMm、availableHeightMm、leftoverWidthMm、leftoverHeightMm、fitScalePercent、largestSizeId、largestFitScalePercent、disclaimerZh、disclaimerEn。paperWidthMm、paperHeightMm 為所選尺寸的紙張長寬（小數一位，直式方向，不因旋轉交換）。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依釘定的 ISO 216 A／B 系列與北美 Letter、Legal、Tabloid 尺寸表計算，尺寸為標準名義值；實際紙張有製造公差，印表機可列印範圍與邊界亦因機型而異，列印前請以紙張包裝與印表機規格為準。」
- disclaimerEn："This tool computes from its pinned ISO 216 A/B series and North American Letter, Legal, and Tabloid size tables; dimensions are nominal standard values. Real paper has manufacturing tolerances, and printable areas and margins vary by printer, so check your paper packaging and printer specifications before printing."

固定下載 `paper-size-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/paper-size-converter/`。`public/js/core/paper-size.mjs` 放釘定尺寸表、純驗證、有理數運算、對角線整數平方根捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與有理數：尺寸以 0.1 mm 整數釘定（ISO 為 mm×10、北美為英吋×254）；文件尺寸以百分之一整數解析後換算為 mm 有理數（cm×10、in×127/5）；百分比、面積比與長寬比以 BigInt 分子分母精確運算，比較（適配判定、候選排序、aspectMatch、direction）以交叉相乘判定，不用浮點。half-up 以餘數與分母兩倍比較判定；對角線以整數平方根與平方比較判定進位。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | A0 面積 0.999949 m²、A4→A3 寬 141.43%／高 141.41% 的實際表值差異、適配恰好相等、旋轉適配、無尺寸可容納、第一個錯誤與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。26 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `lookup-a4` | A4 長寬、面積、長寬比與對角線 |
| `lookup-a0` | A0 實際面積 0.999949 m²（非理論 1 m²） |
| `lookup-letter` | Letter 以英吋精確換算 215.9×279.4 mm |
| `lookup-b5` | B5 長寬比 1.4205 |
| `lookup-a10` | 最小尺寸 A10 |
| `scale-a4-a3` | 寬 141.43%、高 141.41%、完整置入 141.41%、影印機 141% |
| `scale-a3-a4` | 縮小至 70.71%，影印機 71% |
| `scale-a4-letter` | 高為限制邊，完整置入 94.07%，寬剩餘 18.3 mm |
| `scale-same-a4` | 同尺寸 100.00%，方向 same，長寬比精確相等 |
| `scale-letter-tabloid` | 面積恰為兩倍 200.00% |
| `scale-a5-b5` | 完整置入 118.92%，影印機進位 119% |
| `fit-margin-b4` | 200×280 mm 加 10 mm 邊界，最小適配 B4 |
| `fit-rotated-a4` | 280×200 mm 旋轉後適配 A4 |
| `fit-exact-a4` | 210×297 mm 恰好適配 A4，剩餘 0 |
| `fit-inches-letter` | 8×10 in 加 5 mm 邊界適配 Letter |
| `fit-too-big` | 1200×1500 mm 無尺寸可容納，B0 參考 83.33% |
| `fit-small-a8` | 50×70 mm 最小適配 A8 |
| `bad-size` | A11 不在尺寸集合 FORMAT |
| `lowercase-size` | 小寫 a4 FORMAT（代碼大小寫須完全一致） |
| `scale-missing-target` | 縮放模式缺目標尺寸 EMPTY |
| `lookup-with-target` | 查尺寸模式填目標尺寸 NOT_APPLICABLE |
| `fit-doc-zero` | 文件寬度 0 RANGE |
| `fit-margin-range` | 邊界 500.01 RANGE |
| `mode-bad` | 模式值錯誤 FORMAT，第一個錯誤 |
| `doc-format` | 文件寬度含字母 FORMAT |
| `size-input-limit` | 尺寸代碼 9 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（邊界 500 恰好合法、文件尺寸換算後恰為 100000 mm、文件尺寸小數兩位）、剛好超限（邊界 500.01 RANGE、文件尺寸換算後 100000.01 mm RANGE、尺寸代碼 9 字元 INPUT_LIMIT）、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：A4→A4 的 aspectMatch 為 true 且三百分比皆 100.00；A4→A3 的 aspectMatch 為 false（297×297=88209≠420×210=88200）；適配直式與旋轉皆成立時 rotated 為 false；文件恰等於可用長寬時適配成立且剩餘 0.00；邊界使可用值為負時該尺寸不適配；對角線捨入以整數平方比較判定（A4 對角線 363.7 mm）。

候選 gate（均 NOT_RUN）

- 於 `tools/paper-size-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「紙張尺寸換算」，title「紙張尺寸換算｜Gloss Tools」，description「查詢 ISO A、B 系列與北美紙張尺寸的長寬與面積，計算縮放百分比，並找出文件最小可容納的紙張尺寸。」。英文 lang=en，H1 “Paper Size Converter”，title “Paper Size Converter | Gloss Tools”，description “Look up ISO A/B and North American paper dimensions and areas, compute scaling percentages, and find the smallest paper size that fits your document.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。A4 放大到 A3 為什麼不是剛好 141.42%？ISO 尺寸以整數 mm 釘定，寬百分比為 297÷210×100=141.43%、高百分比為 420÷297×100=141.41%，完整置入取較小值 141.41%；影印機的 141% 是理論值 √2×100 的整數近似。 / Why is A4 to A3 not exactly 141.42%? ISO sizes are pinned in whole millimetres, so the width scale is 297/210×100=141.43% and the height scale is 420/297×100=141.41%; the fit scale takes the smaller value, 141.41%. The copier's 141% is the integer approximation of the theoretical √2×100.
- FAQ。A0 的面積為什麼不是剛好 1 平方公尺？1 m² 是設計定義，標準表值 841×1189 mm 的實際面積為 999949 mm²，即 0.999949 m²，本工具以實際表值計算。 / Why is A0 not exactly one square metre? One square metre is the design definition; the standard table value 841×1189 mm gives an actual area of 999949 mm², or 0.999949 m², and this tool computes from the actual table values.
- FAQ。Letter 為什麼是 215.9×279.4 mm 而不是 216×279 mm？Letter 以 8.5×11 英吋定義，1 英吋精確等於 25.4 mm，換算為 215.9×279.4 mm；216×279 是整數捨入的常見寫法，本工具以精確值計算。 / Why is Letter 215.9×279.4 mm rather than 216×279 mm? Letter is defined as 8.5×11 inches and one inch is exactly 25.4 mm, giving 215.9×279.4 mm; 216×279 is a common whole-millimetre rounding, and this tool computes with the exact values.
- FAQ。適配檢查的可縮放百分比大於 100 是什麼意思？表示文件在所選紙張的可用範圍內還可放大到該百分比而不超出；100.00% 表示恰好填滿，小於 100 表示需要縮小才能放入。 / What does a fit scale above 100% mean? The document can be enlarged to that percentage within the available area of the chosen paper; 100.00% means it fills the area exactly, and below 100% means it must be reduced to fit.
- FAQ。本工具依釘定的 ISO 216 A／B 系列與北美 Letter、Legal、Tabloid 尺寸表計算，尺寸為標準名義值；實際紙張有製造公差，印表機可列印範圍與邊界亦因機型而異，列印前請以紙張包裝與印表機規格為準。 / This tool computes from its pinned ISO 216 A/B series and North American Letter, Legal, and Tabloid size tables; dimensions are nominal standard values. Real paper has manufacturing tolerances, and printable areas and margins vary by printer, so check your paper packaging and printer specifications before printing.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://paper-size-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/paper-size-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
