# 床墊尺寸查詢 / Mattress Size Lookup

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-mattress-size-lookup-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

買床墊、床架或床包時，使用者手上有商品頁的尺寸名稱（例如「Queen」「6 尺加大」）或自己量到的寬×長，需要知道它實際是幾公分、對應其他市場哪個尺寸、或放進現有床架間隙是否合適，而不是被同名不同尺寸誤導。同名尺寸在不同市場並不相同：台灣俗稱 Queen 的 6 尺加大雙人是 182×188 公分，美規 Queen 是 60×80 英吋（152.4×203.2 公分），英規 King 是 150×200 公分，歐規 King 是 160×200 公分。

- 桌面。在電腦上查台灣標準雙人（5 尺）的確切尺寸與其他市場最近對應，核對床包商品頁的公分數後再下單。
- 行動。在家具店用手機輸入量到的床架內徑與想買的床墊尺寸，立刻看到單側間隙與是否落在建議範圍。

成功結果為可手算複核的名目尺寸（公分、公釐、英吋、英呎英吋、台尺、面積）、其他市場最近對應尺寸與差異分數；反查模式的前五名最接近標準尺寸與逐項差異；適配模式的總間隙、單側間隙與五級判定。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定尺寸表與計算規則（全部以 0.1 公釐整數單位精確運算；1 英吋＝25.4 公釐精確值；1 台尺＝10/33 公尺＝1000/33 公分精確值，1 台寸＝1/33 公尺）：

- 三種模式。查詢模式：以市場與尺寸名稱查詢該尺寸的完整尺寸與其他三個市場各自的最近對應尺寸。反查模式：輸入寬×長（公分），在指定市場（或全部市場）中依固定差異分數排序，輸出前五名最接近的標準尺寸與逐項差異。適配模式：輸入床墊寬×長與床架內徑寬×長，輸出總間隙、單側間隙與五級判定，並給出該床墊的建議床架內徑範圍。
- 尺寸表共 22 個尺寸，寬×長順序固定，逐字釘定如下。台灣表為名目公分值（台尺規格的慣用標示值），並同時輸出台尺精確換算公分供對照；美規表以英吋為正準值，公分由英吋×2.54 精確換算（不採用品牌頁常見的整數約值，如 Twin 常寫 97×191 公分）；英規表的英呎英吋名稱為業界慣用稱呼（如 4'6"），與公分精確換算值略有差異，工具輸出的英呎英吋一律由公分精確換算，慣用稱呼只作標籤。

台灣（市場代碼 `tw`），來源：床大師《床墊尺寸對照表》2026 年版（2026-12-21 查核）。台尺精確換算：3 尺＝90.91 公分、3.5 尺＝106.06 公分、5 尺＝151.52 公分、6 尺＝181.82 公分、6.2 尺＝187.88 公分、7 尺＝212.12 公分（皆以 1 台尺＝1000/33 公分計算，顯示小數兩位）。名目公分值與精確換算值的差異來自品牌取整慣例：其他台灣來源亦有標示 90×188、150×188、180×188、180×210 公分者（床墊超市），本工具釘定下表一組，差異以免責聲明揭露。

| sizeId | 名稱（zh／en） | 台尺（寬×長） | 名目公分（寬×長） |
| --- | --- | --- | --- |
| tw-single-3 | 標準單人（3尺）／ Standard Single (3 chi) | 3×6.2 | 91×188 |
| tw-single-35 | 加大單人（3.5尺）／ Large Single (3.5 chi) | 3.5×6.2 | 106×188 |
| tw-double-5 | 標準雙人（5尺）／ Standard Double (5 chi) | 5×6.2 | 152×188 |
| tw-double-6 | 加大雙人（6尺）／ Large Double (6 chi) | 6×6.2 | 182×188 |
| tw-double-7 | 特大雙人（6×7尺）／ Extra-Large Double (6×7 chi) | 6×7 | 182×212 |

美國（市場代碼 `us`），來源：Avocado Green Mattress 尺寸指南（2026-12-21 查核），與多數美國尺寸表一致的六個標準尺寸。少數來源將 Twin 寬標為 39 英吋、Full 寬標為 53 英吋，本工具釘定下表英吋值，公分由英吋精確換算。

| sizeId | 名稱（zh／en） | 英吋（寬×長） | 公分（寬×長，精確換算） |
| --- | --- | --- | --- |
| us-twin | 單人 Twin／ Twin | 38×75 | 96.52×190.50 |
| us-twin-xl | 加長單人 Twin XL／ Twin XL | 38×80 | 96.52×203.20 |
| us-full | 雙人 Full／ Full (Double) | 54×75 | 137.16×190.50 |
| us-queen | Queen／ Queen | 60×80 | 152.40×203.20 |
| us-king | King／ King | 76×80 | 193.04×203.20 |
| us-cal-king | 加州 King／ California King | 72×84 | 182.88×213.36 |

英國（市場代碼 `uk`），來源：National Bed Federation 尺寸指引（經 Which? 與英國尺寸表 2026-12-21 查核）。英國業界接受的製造公差為標示寬長 ±2 公分，反查模式的 `within-tolerance` 門檻即以此為據。

| sizeId | 名稱（zh／en） | 公分（寬×長） | 慣用稱呼 |
| --- | --- | --- | --- |
| uk-small-single | 小單人／ Small Single | 75×190 | 2'6"×6'3" |
| uk-single | 單人／ Single | 90×190 | 3'×6'3" |
| uk-small-double | 小雙人／ Small Double | 120×190 | 4'×6'3" |
| uk-double | 雙人／ Double | 135×190 | 4'6"×6'3" |
| uk-king | King／ King | 150×200 | 5'×6'6" |
| uk-super-king | Super King／ Super King | 180×200 | 6'×6'6" |

歐洲（市場代碼 `eu`），來源：Time4Sleep 歐洲床墊尺寸指南（2026-12-21 查核）。歐洲各國命名不一致（160 公分在不同國家可稱 double、queen 或 king；法國經典雙人為 140×190 公分），本工具釘定下表五個 200 公分長的尺寸，以公分為準。

| sizeId | 名稱（zh／en） | 公分（寬×長） |
| --- | --- | --- |
| eu-single | 單人／ Single | 90×200 |
| eu-small-double | 小雙人／ Small Double | 120×200 |
| eu-double | 雙人／ Double | 140×200 |
| eu-king | King／ King | 160×200 |
| eu-super-king | Super King／ Super King (Grand King) | 180×200 |

- 最近對應與反查排序規則固定：差異分數 score＝|寬差|＋|長差|（以 0.1 公釐單位計算，輸出換算為公釐小數一位）。排序依（score 升序、|寬差| 升序、|長差| 升序、市場順序 tw＜us＜uk＜eu、表內順序）決定。180×200 同時為 uk-super-king 與 eu-super-king 的尺寸，反查 180×200 時兩者皆為 exact，依市場順序 uk-super-king 排名第一、eu-super-king 第二。輸入寬×長不自動交換方向：寬大於長時發出 `WIDTH_EXCEEDS_LENGTH` 警告並照輸入方向計算。
- 反查品質分級固定（以未捨入單位判定）：寬差與長差皆為 0 為 `exact`；非 exact 且 |寬差|≤20 公釐且 |長差|≤20 公釐為 `within-tolerance`；其餘 score≤100.0 公釐為 `close`；其餘為 `nearest-only`。
- 適配判定固定（以單側間隙判定，單側間隙＝總間隙÷2，假設床墊置中；以總間隙單位整數比較，單位為 0.1 公釐）：總間隙＜0 為 `does-not-fit`（放不進去）；0≤總間隙＜200（單側＜10 公釐）為 `tight`（偏緊，可能需擠壓）；200≤總間隙≤508（單側 10–25.4 公釐）為 `good`（落在業界建議的單側約 0.5–1 英吋間隙範圍）；508＜總間隙≤1016（單側 25.4–50.8 公釐）為 `loose`（間隙偏大，建議加止滑墊或填縫條）；總間隙＞1016（單側＞50.8 公釐）為 `mismatch`（尺寸不合，多半是規格買錯）。整體判定取寬、長兩維嚴重度較高者，嚴重度順序固定為 does-not-fit＞mismatch＞loose＞tight＞good。建議床架內徑範圍＝床墊尺寸＋20 公釐至＋508 公釐（總間隙對應 `good` 區間）。
- 兩人共睡每人寬度固定輸出寬度÷2，不依尺寸名稱推測睡的人數。

非目標為：床包、被套與寢具尺寸建議（床包深度與寢具規格屬寢具選購，本工具只給床墊名目尺寸）；床架外徑、房間配置與搬運路線規劃；依身高或體型推薦尺寸；嬰兒床、RV、Olympic Queen、Emperor 等非上表規格；訂製尺寸報價；把名目尺寸當作特定商品的保證尺寸（實際尺寸以商品標示與實測為準）。

與近似工具的實質差異：

- clothing-size 與 shoe-size 類工具處理服飾與鞋類尺碼換算；本工具處理床墊的市場名目尺寸表、跨市場對應與床架適配。
- unit-converter 類工具做任意長度單位換算；本工具的換算只服務於釘定的 22 個床墊尺寸與其對應、反查與適配判定。

判定規則由本文與上表定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「模式 / Mode」
- 欄位或說明「市場與尺寸名稱（查詢模式） / Market and size (lookup mode)」
- 欄位或說明「寬×長公分（反查模式） / Width × length in cm (match mode)」
- 欄位或說明「床墊與床架內徑（適配模式） / Mattress and frame inner size (fit mode)」
- 「查詢 / Look up」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「結果 / Result」先摘要（尺寸與最近對應、反查第一名、或適配判定）再列明細（各單位尺寸、差異表、間隙表、警告）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。警告以文字標示，不只用顏色。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"lookup","region":"tw","sizeId":"tw-double-5","widthCm":"","lengthCm":"","frameWidthCm":"","frameLengthCm":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`mode`、`region`、`sizeId`、`widthCm`、`lengthCm`、`frameWidthCm`、`frameLengthCm`。

- `mode`（必填）：`"lookup"`、`"match"` 或 `"fit"`。raw 最多 16 個 UTF-16 code units。
- `region`：查詢模式必填，`"tw"`、`"us"`、`"uk"` 或 `"eu"`；反查模式必填，`"all"`、`"tw"`、`"us"`、`"uk"` 或 `"eu"`（`all` 表示全部市場）；適配模式必須為空字串。raw 最多 8 個 UTF-16 code units。
- `sizeId`：查詢模式必填，須為上表 22 個 sizeId 之一且屬於所選市場；反查與適配模式必須為空字串。raw 最多 32 個 UTF-16 code units。
- `widthCm`：反查模式必填（量到的寬度），適配模式必填（床墊寬度），查詢模式必須為空字串。十進位文法見下，範圍 30–300 公分。raw 最多 12 個 UTF-16 code units。
- `lengthCm`：反查模式必填（量到的長度），適配模式必填（床墊長度），查詢模式必須為空字串。範圍 30–300 公分。raw 最多 12 個 UTF-16 code units。
- `frameWidthCm`：適配模式必填（床架內徑寬度），查詢與反查模式必須為空字串。範圍 30–320 公分。raw 最多 12 個 UTF-16 code units。
- `frameLengthCm`：適配模式必填（床架內徑長度），查詢與反查模式必須為空字串。範圍 30–320 公分。raw 最多 12 個 UTF-16 code units。

數值文法：十進位 `^(0|[1-9]\d*)(\.\d{1,2})?$`（小數至多兩位，不接受正負號、千分位、指數或多位前導零）。數值以百分之一公分解析（值×100），即 0.1 公釐整數單位；尺寸表正準值同以 0.1 公釐單位表示（台灣、英國、歐洲表公分×100；美規表英吋×254）。全程整數與精確有理數運算。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 容量與 surrogate 檢查：依欄位順序查 raw 上限（INPUT_LIMIT）與不成對 surrogate（UNICODE）。
3. `mode`：空字串 EMPTY、非允許值 FORMAT。
4. 依模式逐欄驗證，欄位順序為 `region`、`sizeId`、`widthCm`、`lengthCm`、`frameWidthCm`、`frameLengthCm`：適用欄位空字串 EMPTY、非允許值或文法不合 FORMAT、數值超出範圍 RANGE；`sizeId` 為已知 sizeId 但不屬於所選市場回 SIZE_NOT_IN_REGION；不適用欄位非空回 NOT_APPLICABLE。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field}}`，field 為欄位名，SCHEMA 時為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此模式不使用這個欄位，請留空。 | This mode does not use this field; leave it empty. |
| SIZE_NOT_IN_REGION | 這個尺寸不屬於所選市場，請重新選擇。 | This size does not belong to the selected market. Choose again. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

警告（不使整份失敗，依下列固定順序輸出代碼陣列；訊息雙語逐字固定）：

| code | 觸發條件 | zh-Hant | en |
| --- | --- | --- | --- |
| WIDTH_EXCEEDS_LENGTH | 反查或適配模式輸入寬度大於長度 | 寬度大於長度，請確認寬與長沒有填反；工具照輸入方向計算，不自動交換。 | Width exceeds length. Check that width and length are not swapped; the tool calculates as entered and does not swap them. |
| MATCH_NOT_EXACT | 反查第一名品質不是 exact | 沒有完全符合的標準尺寸，以下為最接近的結果，請以差異欄位判斷。 | No standard size matches exactly. The closest sizes are shown; judge by the difference columns. |

計算（中間值為 0.1 公釐整數單位或精確有理數；捨入只在輸出套用。half-up 指絕對值小數部分恰為一半時進位、再套用符號，負零一律輸出為正零。公分與英吋與台尺輸出小數兩位、公釐與分數輸出小數一位、英呎英吋的英吋部分小數一位、面積小數兩位）：

1. 尺寸表正準值：台灣、英國、歐洲表寬長單位＝公分×100；美規表單位＝英吋×254。
2. 查詢模式：由正準單位推導各輸出。公分＝單位÷100（恰為小數兩位）；公釐＝單位÷10（小數一位）；英吋＝單位÷254，half-up 至小數兩位；英呎英吋：總英吋精確值單位÷254，英呎＝總英吋÷12 向下取整，餘英吋＝總英吋－12×英呎，half-up 至小數一位，餘英吋捨入為 12.0 時英呎加一、餘英吋為 0.0；台尺：台灣尺寸取表內台尺值（小數兩位），其他市場為公分×33÷1000（即單位×33÷100000），half-up 至小數兩位；台尺精確公分（僅台灣尺寸）：台尺×1000÷33，half-up 至小數兩位，其餘市場為 null；面積平方公分＝（寬單位÷100）×（長單位÷100），平方公尺＝平方公分÷10000，half-up 至小數兩位；平方英呎＝平方公分÷929.0304（1 平方英呎＝929.0304 平方公分精確值），half-up 至小數兩位；兩人共睡每人寬度＝寬單位÷200 公分，half-up 至小數兩位。最近對應：對其他三個市場各依排序規則（score＝|寬差單位|＋|長差單位|、|寬差|、|長差|、表內順序）取第一名，差異為查詢尺寸減對應尺寸，輸出帶號小數兩位公分（正值帶「+」、負值帶「-」、零為「0.00」），score 輸出為公釐小數一位（score 單位÷10）。
3. 反查模式：輸入寬長解析為單位值。候選為 region 指定的市場尺寸（`all` 為全部 22 個）。逐候選計算寬差＝輸入寬－候選寬、長差＝輸入長－候選長（單位），score＝|寬差|＋|長差|。排序依（score 升序、|寬差| 升序、|長差| 升序、市場順序 tw＜us＜uk＜eu、表內順序），取前五名。品質分級：寬差與長差皆 0 為 exact；否則 |寬差|≤200 且 |長差|≤200（單位，即 20 公釐）為 within-tolerance；否則 score≤1000（100.0 公釐）為 close；否則 nearest-only。差異輸出帶號小數兩位公分，score 輸出公釐小數一位。
4. 適配模式：寬總間隙單位＝床架寬單位－床墊寬單位，長總間隙同理。單側間隙公分＝總間隙單位÷200，half-up 至小數兩位（判定用未捨入單位值）。判定（以總間隙單位 G 比較）：G＜0 為 does-not-fit；0≤G＜200 為 tight；200≤G≤508 為 good；508＜G≤1016 為 loose；G＞1016 為 mismatch。整體判定取嚴重度較高者（does-not-fit＞mismatch＞loose＞tight＞good）。建議床架內徑下限＝床墊單位＋200、上限＝床墊單位＋508，輸出公分小數兩位。

輸出格式（尺寸字串小數位數如上；rank 與英呎為整數；exactMatch 為布林值）：

查詢模式結果欄位順序固定：mode、region、sizeId、nameZh、nameEn、widthCm、lengthCm、widthMm、lengthMm、widthIn、lengthIn、widthFtIn、lengthFtIn、widthTaiChi、lengthTaiChi、widthTaiChiExactCm、lengthTaiChiExactCm、areaSqM、areaSqFt、widthPerSleeper2Cm、equivalents、warnings、disclaimerZh、disclaimerEn。

- widthFtIn 與 lengthFtIn 為物件，欄位順序固定：feet、inches（inches 為小數一位字串）。
- equivalents 為三個物件的陣列，依市場順序 tw、us、uk、eu 跳過查詢市場本身。欄位順序固定：region、sizeId、nameZh、nameEn、widthDiffCm、lengthDiffCm、scoreMm、exactMatch。

反查模式結果欄位順序固定：mode、regionFilter、inputWidthCm、inputLengthCm、matches、bestQuality、warnings、disclaimerZh、disclaimerEn。

- inputWidthCm 與 inputLengthCm 為輸入值的正規化小數兩位字串。matches 為五個物件的陣列，欄位順序固定：rank、region、sizeId、nameZh、nameEn、widthCm、lengthCm、widthDiffCm、lengthDiffCm、scoreMm、quality。bestQuality 為第一名的 quality。

適配模式結果欄位順序固定：mode、mattressWidthCm、mattressLengthCm、frameWidthCm、frameLengthCm、widthGapTotalCm、lengthGapTotalCm、widthGapPerSideCm、lengthGapPerSideCm、widthVerdict、lengthVerdict、verdict、recommendedFrameWidthMinCm、recommendedFrameWidthMaxCm、recommendedFrameLengthMinCm、recommendedFrameLengthMaxCm、warnings、disclaimerZh、disclaimerEn。

- 總間隙與單側間隙為帶號小數兩位字串（負值帶「-」，正值與零不帶「+」；負零輸出「0.00」）。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具的尺寸為各市場慣用名目尺寸，實際床墊與床架尺寸會因品牌與製造公差而有數公分差異；同名尺寸在不同市場並不相同。購買床墊、床架或寢具前，請以商品標示與實際量測的床架內徑為準。」
- disclaimerEn："Sizes in this tool are nominal market sizes; actual mattresses and frames vary by a few centimetres between brands and manufacturing tolerances, and the same size name differs between markets. Before buying a mattress, frame, or bedding, rely on the product label and your measured frame inner dimensions."

固定下載 `mattress-size-lookup-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/mattress-size-lookup/`。`public/js/core/mattress-size.mjs` 放釘定尺寸表（22 個尺寸的正準單位值、市場順序與表內順序）、純驗證、換算、排序、判定、捨入與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程整數與有理數：尺寸以 0.1 公釐整數單位表示；英吋、台尺、面積換算以 BigInt 分子分母精確運算，排序與判定以整數比較，不用浮點。half-up 以餘數與分母兩倍比較判定；英呎英吋的進位（餘英吋捨入為 12.0）以整數判定。尺寸表資料寫死於核心並附來源註解，不取線上資料。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「查詢」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點（寬 30 與 300、床架 320）、剛好越界、第一個錯誤、反查同分平手、品質分級邊界（20 公釐、100.0 公釐）、適配邊界（總間隙 200、508、1016 單位）與三種 controller case 的證據。 |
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
| `lookup-tw-double-5` | 台灣標準雙人 152×188 與三市場最近對應 |
| `lookup-us-queen` | 美規 Queen 152.40×203.20，台尺換算 5.03×6.71 |
| `lookup-uk-double` | 英規 Double 135×190，台尺 4.455 進位 4.46 |
| `lookup-eu-king` | 歐規 King 160×200，英呎英吋 5'3.0"×6'6.7" |
| `lookup-tw-single-3` | 台灣標準單人 91×188，台尺精確值 90.91 |
| `lookup-us-cal-king` | 加州 King 與台灣特大雙人差異 22.4 公釐 |
| `lookup-tw-double-7` | 台灣特大雙人 6×7 尺 182×212 |
| `match-exact-tw` | 152×188 反查第一名 exact |
| `match-us-queen-cm` | 152.4×203.2 反查，同分平手依寬差排序 |
| `match-brand-variant` | 150×188 品牌變體，within-tolerance 邊界 20 公釐 |
| `match-region-uk` | 限定英規市場反查 |
| `match-width-exceeds` | 寬大於長警告與同分市場順序平手 |
| `match-90x200` | 90×200 反查，close 邊界 score 100.0 |
| `fit-good` | 單側間隙 15 公釐，good |
| `fit-tight` | 單側間隙 2.5 與 2.0 公釐，tight |
| `fit-does-not-fit` | 寬度間隙負值，does-not-fit |
| `fit-loose` | 單側間隙 30 公釐，loose |
| `fit-mismatch` | 單側間隙 90 公釐，mismatch |
| `fit-boundary-good` | 總間隙恰 508 單位，good 上限邊界 |
| `size-region-mismatch` | 尺寸不屬於所選市場 SIZE_NOT_IN_REGION |
| `size-unknown` | 未知 sizeId FORMAT |
| `width-range` | 寬 29.99 RANGE |
| `width-format` | 小數三位 FORMAT |
| `lookup-frame-not-applicable` | 查詢模式填床架欄 NOT_APPLICABLE |
| `first-error-order` | 多欄錯誤只報 mode |
| `fit-frame-range` | 床架寬 329 RANGE |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（寬 300、床架 320 恰好合法）、剛好超限（寬 300.01 RANGE、床架 320.01 RANGE、寬 29.99 RANGE）、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：反查輸入恰為某尺寸時該尺寸 score 為 0 且品質為 exact（180×200 時 uk-super-king 與 eu-super-king 皆 exact，依市場順序 uk-super-king 第一、eu-super-king 第二）；寬差恰 20 公釐且長差恰 20 公釐為 within-tolerance，任一為 20.1 公釐則非；score 恰 100.0 為 close，100.1 為 nearest-only；適配總間隙恰 200 單位為 good、199 為 tight、509 為 loose、1016 為 loose、1017 為 mismatch、−1 為 does-not-fit；英呎英吋餘英吋捨入為 12.0 時英呎進位；查詢美規尺寸的公分恰為英吋×2.54（例如 Queen 152.40）。

候選 gate（均 NOT_RUN）

- 於 `tools/mattress-size-lookup/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「床墊尺寸查詢」，title「床墊尺寸查詢｜Gloss Tools」，description「查詢台灣、美國、英國與歐洲床墊名目尺寸，換算公分、英吋與台尺，反查量到的尺寸最接近哪個標準規格，並檢查床墊與床架內徑的間隙是否合適。」。英文 lang=en，H1 “Mattress Size Lookup”，title “Mattress Size Lookup | Gloss Tools”，description “Look up nominal mattress sizes for Taiwan, the US, the UK, and Europe, convert between centimetres, inches, and Taiwanese chi, match measured dimensions to the nearest standard size, and check mattress-to-frame fit.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。台灣的 Queen 和美規 Queen 一樣大嗎？不一樣。台灣俗稱 Queen 的 6 尺加大雙人是 182×188 公分，美規 Queen 是 60×80 英吋（152.4×203.2 公分），寬度差近 30 公分，買床包與床架時請以公分數為準。 / Is a Taiwan “Queen” the same as a US Queen? No. The Taiwan 6-chi large double, often called Queen locally, is 182×188 cm, while a US Queen is 60×80 in (152.4×203.2 cm). Always compare centimetres before buying bedding or a frame.
- FAQ。為什麼台灣 5 尺寫 152 公分，台尺換算卻是 151.52 公分？5 台尺以精確值 1 台尺＝1000/33 公分換算為 151.52 公分，品牌標示的 152 公分是取整後的名目值；本工具同時顯示名目值與台尺精確換算值，實際商品請以標示與實測為準。 / Why is a Taiwan 5-chi listed as 152 cm when the exact conversion is 151.52 cm? Five Taiwanese chi at exactly 1000/33 cm per chi is 151.52 cm; the 152 cm on product labels is a rounded nominal value. This tool shows both, and the product label and your measurement decide.
- FAQ。床墊和床架之間留多少間隙合適？業界建議單側約 10–25.4 公釐（約 0.5–1 英吋），太緊會擠壓床墊邊緣，單側超過 50.8 公釐多半是規格買錯。請量床架內徑（內側到內側），不要量外徑。 / How much gap should there be between mattress and frame? Industry guidance is about 10–25.4 mm (roughly 0.5–1 in) per side. Too tight compresses the mattress edge; over 50.8 mm per side usually means the wrong size. Measure the frame's inner dimensions, not the outside.
- FAQ。反查結果說 within-tolerance 是什麼意思？表示量到的寬與長和該標準尺寸的差異各在 20 公釐以內，落在英國業界接受的製造公差範圍，實務上可視為該規格，但仍建議以實測值選購床包與床架。 / What does “within-tolerance” mean in match results? Both width and length differ from that standard size by at most 20 mm, inside the UK trade's accepted manufacturing tolerance. Treat it as that size in practice, but still size bedding and frames from your measurement.
- FAQ。本工具的尺寸為各市場慣用名目尺寸，實際床墊與床架尺寸會因品牌與製造公差而有數公分差異；同名尺寸在不同市場並不相同。購買床墊、床架或寢具前，請以商品標示與實際量測的床架內徑為準。 / Sizes in this tool are nominal market sizes; actual mattresses and frames vary by a few centimetres between brands and manufacturing tolerances, and the same size name differs between markets. Before buying a mattress, frame, or bedding, rely on the product label and your measured frame inner dimensions.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://mattress-size-lookup.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/mattress-size-lookup/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
