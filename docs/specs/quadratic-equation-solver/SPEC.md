# 一元二次方程求解 / Quadratic Equation Solver

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-quadratic-equation-solver-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有一個一元二次方程式 ax²＋bx＋c＝0，想一次拿到：判別式的值與正負、根的個數與種類、每個根的小數值與可抄寫的精確形式（分數或化簡根式）、拋物線頂點與開口方向、兩根和與兩根積。本工具以精確有理數運算全程判定，判別式的正負不經浮點誤差；根以避免相消誤差的 q 形式計算，精確形式以平方自由被開方數化簡，複數根以共軛對輸出。

- 桌面。作業或報告時在電腦上輸入係數 1、−4、1，確認兩根為 2−√3 與 2＋√3（小數 0.267949 與 3.732051），把精確形式抄回文件。
- 行動。現場用手機輸入拋物線係數，立刻看到頂點座標與根，判斷軌跡是否落地。

成功結果為可手算複核的判別式分類、根（小數與精確形式一致）與頂點。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

本工具求解實係數一元二次方程式 ax²＋bx＋c＝0，係數為精確十進位數。判別式 D＝b²−4ac 以精確有理數計算，正負判定不使用浮點數。分類固定如下：

- a≠0 且 D＞0：兩個相異實根（kind＝"two-real"）。
- a≠0 且 D＝0：一個實重根（kind＝"repeated-real"，重數 2）。
- a≠0 且 D＜0：一對共軛複數根（kind＝"complex-pair"）。
- a＝0 且 b≠0：一次方程 bx＋c＝0，一個實根（kind＝"linear"）。
- a＝0、b＝0、c≠0：無解（kind＝"no-solution"）。
- a＝b＝c＝0：無限多解（kind＝"infinite-solutions"）。

MVP 必做：上述六種分類；判別式精確值與正負（a＝0 時為 null）；實根的小數（6 位）與精確形式（分數或化簡根式字串）；複數根的實部與虛部（小數與精確形式）；頂點座標（小數與精確分數）與開口方向（a＝0 時頂點為 null）；兩根和與兩根積（a＝0 時為 null）。非目標為三次以上方程式、方程式組、不等式、函數繪圖、因式分解或配方法步驟教學、含參數係數的符號運算、以及複數係數方程式。

與近似工具的實質差異：

- [triangle-calculator](../triangle-calculator/SPEC.md) 解三角形邊角關係；本工具解方程式的根，輸入是係數，輸出是根與頂點。
- rational-arithmetic 類工具做分數四則運算；本工具以有理數為內部精確運算手段，產出的是方程式的分類與根，不是運算練習。
- unit-converter 類工具只做單位換算；本工具不做單位換算，係數為無單位數值。

判定規則由本文定義，無線上資料或外部服務依賴。求根公式、q 形式（避免相消）與判別式分類為標準代數定義，逐式固定於 inputsOutputs 與 implementation。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「係數 a、b、c / Coefficients a, b, c」：方程式 ax²＋bx＋c＝0 的三個係數，可為負數與小數（至多 6 位小數），a 可為 0（退化為一次方程）。
- 「求解方程式 / Solve equation」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「求解結果 / Solution」先顯示分類（兩相異實根／重根／共軛複數根／一次方程／無解／無限多解），再列判別式、根（小數與精確形式並列）、頂點與開口、兩根和與兩根積。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。無解與無限多解以文字說明呈現，roots 為空陣列。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"a":"1","b":"-5","c":"6"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`a`、`b`、`c`。

- `a`、`b`、`c`：方程式係數，文法 `^-?(0|[1-9]\d*)(\.\d{1,6})?$`，raw 最多 16 個 UTF-16 code units。不接受正號、指數、千分位逗號、`.5` 或 `1.` 形式，前導零（如 `01`）不合法；`-0` 與 `-0.000` 合法且值為 0。範圍：絕對值不超過 1000000（以精確十進位值判定；`1000000.000001` 為 RANGE）。

驗證順序固定：先依 a、b、c 逐欄做容量與 surrogate 檢查（raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依 a、b、c 逐欄驗證 EMPTY→FORMAT→RANGE。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（全程精確有理數，不使用浮點數判定任何分類或捨入）：

1. 解析：每個係數解析為有理數（整數分子／10^k 分母）。等價整數方程式：A＝a×10⁶、B＝b×10⁶、C＝c×10⁶ 皆為整數，Ax²＋Bx＋C＝0 與原方程式同根。判別式 D＝b²−4ac 為有理數；整數判別式 D_int＝B²−4AC，D＝D_int／10¹²，正負號與 D_int 相同。
2. 分類：依 scope 的六種情形判定。a＝0 時 discriminant 與 discriminantSign 為 null。
3. 求根（a≠0、D＞0）：採 q 形式避免相消：sgn(b) 固定為 b＜0 時 −1、其餘（含 b＝0）為 ＋1；q＝−(b＋sgn(b)·√D)／2（√D 為非負實數平方根）；兩根為 q／a 與 c／q（D＞0 時 q≠0；c＝0 時 c／q＝0）。輸出順序固定為較小根在前（以精確值比較）。D＝0 時根為 −b／(2a)，重數 2。D＜0 時根為 −b／(2a) ± i·√|D|／(2|a|)，虛部為正者列第一。a＝0、b≠0 時根為 −c／b。
4. 精確形式：D_int≠0 時將 |D_int| 分解為 s²·m（s 為正整數、m 為平方自由正整數），√|D|＝s√m／10⁶。實根（D＞0）：
   - m＝1（D 為有理數平方）：根為有理數，exact 為化簡分數「p/q」（q＞0、gcd(|p|,q)＝1；q＝1 時只寫「p」；0 寫「0」），由 (−B±s)／(2A) 化簡。
   - m＞1：令 numConst＝−B、numSqrt＝s、den＝2A，根為 (numConst＋σ·numSqrt·√m)／den，σ∈{＋1,−1}。den＜0 時 numConst 與 den 同乘 −1 且 σ 反號，使 den＞0。g＝gcd(|numConst|, numSqrt, den)，三者同除以 g。sqrtTerm＝numSqrt＝1 時「√m」，否則「numSqrt√m」。numConst＝0 時 core＝σ＞0 ? sqrtTerm :「−」＋sqrtTerm，exact＝den＝1 ? core : core＋「/」＋den。numConst≠0 時 core＝numConst＋(σ＞0 ?「+」:「-」)＋sqrtTerm，exact＝den＝1 ? core :「(」＋core＋「)/」＋den。
   - D＝0：exact 為 −B／(2A) 的化簡分數。a＝0、b≠0：exact 為 −c／b 的化簡分數。
   - 複數根（D＜0）：realExact 為 −B／(2A) 的化簡分數。imagExact（虛部係數，含正負號）：m＝1 時為 s／|2A| 化簡分數；m＞1 時 g＝gcd(s,|2A|)，s′＝s／g、d′＝|2A|／g，sqrtTerm＝s′＝1 ?「√m」:「s′√m」，imagExact＝d′＝1 ? sqrtTerm : sqrtTerm＋「/」＋d′。第二根的 imagExact 為「-」＋第一根的 imagExact。
5. 小數輸出：所有小數為 6 位、half-up（恰為一半時遠離零進位）、由精確值一次捨入；「-0.000000」一律輸出「0.000000」。有理數的小數以整數運算捨入；無理根（m＞1）的捨入以精確整數比較判定：候選值由整數平方根（isqrt，含保護位數）產生，再以平方比較驗證與半界（n＋1/2）的大小並調整，不以浮點數決定進位。判別式輸出為精確十進位字串（D 的分母整除 10¹²，恰有至多 12 位小數；去除尾隨零，0 輸出「0」，不捨入）。係數回顯（result.coefficients）為解析值的正準十進位字串（去除尾隨零，-0 輸出「0」）。
6. 頂點與韋達量（a≠0）：頂點 x＝−b／(2a)，y＝−D／(4a)；xExact、yExact 為化簡分數，xDecimal、yDecimal 為 6 位小數；opening 為 a＞0 時 "up"、a＜0 時 "down"。sumOfRoots＝−b／a、productOfRoots＝c／a，格式 {decimal, exact}。a＝0 時 vertex、sumOfRoots、productOfRoots 皆為 null。
7. 結果欄位順序固定：coefficients（{a,b,c}）、kind、discriminant、discriminantSign（"positive"/"zero"/"negative" 或 null）、roots、vertex、sumOfRoots、productOfRoots、disclaimerZh、disclaimerEn。實根物件欄位順序固定：type（"real"）、decimal、exact、multiplicity（整數 1 或 2）。複數根物件欄位順序固定：type（"complex"）、realDecimal、imagDecimal、realExact、imagExact、multiplicity（恆 1）。vertex 欄位順序固定：xDecimal、xExact、yDecimal、yExact、opening。除 multiplicity 為整數外，數值皆為字串。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以精確有理數計算判別式與根，顯示小數為小數 6 位四捨五入（恰為一半時進位），精確形式（分數或根式）以規格的化簡規則表示；判別式為負時給出共軛複數根。結果僅供學習與規劃估算，重要計算請以精確形式複核。」
- disclaimerEn："This tool computes the discriminant and roots in exact rational arithmetic; displayed decimals are rounded to 6 decimal places (ties away from zero), and exact forms (fractions or radicals) follow the simplification rules in the specification. A negative discriminant yields a conjugate pair of complex roots. Results are for learning and planning estimates only; verify important calculations with the exact forms."

固定下載 `quadratic-equation-solver-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/quadratic-equation-solver/`。`public/js/core/quadratic.mjs` 放純驗證、精確求解、化簡與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算全程 BigInt 精確整數運算：係數縮放為整數 A、B、C（×10⁶），判別式 D_int＝B²−4AC 以 BigInt 計算並以正負號分類。平方自由分解：先以 100000 以下質數試除提取平方因子，餘數再以確定性 Pollard rho（多項式 f(x)＝x²＋1 mod m，起點 x＝y＝2，gcd 為 m 時依序改用 x²＋2、x²＋3… 重試）完全分解後提取平方因子；分解結果須滿足 s²·m＝|D_int| 且 m 無平方因子。不使用浮點數、隨機數，不依主機時區或 locale。
- 小數捨入以整數比較判定：有理數直接以整數除法捨入；無理根先以 isqrt（BigInt 整數平方根）加保護位數產生候選，再以平方比較（比較 σ·s√m 與有理界，兩邊平方化為 BigInt 比較）確認與半界的關係並調整至正確進位。q 形式為代數恆等式，精確運算下與標準公式同值；實作以 q 形式組織兩根計算（q／a 與 c／q），避免日後改浮點時的相消風險。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「求解方程式」，畫面和完整報告符合核心 fixtures（含精確形式與小數一致），使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、判別式為零、a＝0 三種退化、相消案例與三種 controller case 的證據。 |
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
| `two-real-simple` | 兩相異實根 2、3 |
| `two-real-radical` | 根式精確形式 2±√3 |
| `two-real-fraction` | 有理根 1/2 與 3 |
| `repeated-root` | 重根 3（重數 2） |
| `complex-pair` | 共軛複數根 −1±2i |
| `complex-radical` | 複數根虛部 √5/2 |
| `negative-leading` | 負首項係數、開口向下 |
| `cancellation` | b＝−1000000 相消案例，小根 0.000001 |
| `b-zero-real` | b＝0 兩根 ±2 |
| `c-zero` | c＝0 一根為 0 |
| `decimal-coefficients` | 小數係數、判別式 0.25 |
| `radical-fraction` | 精確形式 (−1±√2)/2 |
| `repeated-fraction` | 重根 1/2 |
| `linear` | a＝0 一次方程根 3 |
| `no-solution` | a＝b＝0、c≠0 無解 |
| `infinite-solutions` | a＝b＝c＝0 無限多解 |
| `complex-b-zero` | b＝0 複數根 ±i |
| `negative-leading-complex` | 負首項複數根 ±i |
| `large-coefficients` | 係數上限 1000000 |
| `rounding-tie` | 根 0.0000005 恰半進位 |
| `negative-zero-coefficient` | a＝-0 視為 0 |
| `coefficient-format` | 係數含逗號 |
| `empty-coefficient` | b 空白 |
| `coefficient-range` | c 超過上限 |
| `input-limit` | 係數字串過長 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（係數 ±1000000、小數 6 位、raw 16 字元）、剛好超限（1000000.000001）、錯型別、額外欄、單獨 surrogate、惡意字串、指數寫法 `1e3` 與正號 `+1` 皆 FORMAT、快速改值及晚到訊息。驗證根代回方程式的殘差（精確形式代回恆為 0；小數根代回殘差與捨入界一致）、兩根和與兩根積符合韋達定理、精確形式平方自由被開方數、複數根互為共軛。

候選 gate（均 NOT_RUN）

- 於 `tools/quadratic-equation-solver/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「一元二次方程求解」，title「一元二次方程求解｜Gloss Tools」，description「以精確有理數求解一元二次方程式：判別式分類、根的小數與精確形式、頂點與韋達量。」。英文 lang=en，H1 “Quadratic Equation Solver”，title “Quadratic Equation Solver | Gloss Tools”，description “Solve quadratic equations in exact rational arithmetic: discriminant classification, roots as decimals and exact forms, vertex, and Vieta sums.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。判別式為負時為什麼有根？實數範圍內無解，但複數範圍有兩個共軛根；本工具同時給出實部與虛部。 / Why are there roots when the discriminant is negative? There are no real solutions, but there are two conjugate complex roots; this tool shows both real and imaginary parts.
- FAQ。小數與精確形式哪個準？精確形式是準確值；小數是精確值四捨五入到 6 位的顯示，恰為一半時進位。 / Which is exact, the decimal or the exact form? The exact form is the true value; the decimal is that value rounded to 6 places, ties away from zero.
- FAQ。a 填 0 會怎樣？方程式退化為一次方程 bx＋c＝0，本工具照樣求解並標示為一次方程。 / What if a is 0? The equation becomes the linear equation bx + c = 0, and this tool solves it as a linear equation.
- FAQ。本工具以精確有理數計算判別式與根，顯示小數為小數 6 位四捨五入（恰為一半時進位），精確形式（分數或根式）以規格的化簡規則表示；判別式為負時給出共軛複數根。結果僅供學習與規劃估算，重要計算請以精確形式複核。 / This tool computes the discriminant and roots in exact rational arithmetic; displayed decimals are rounded to 6 decimal places (ties away from zero), and exact forms (fractions or radicals) follow the simplification rules in the specification. A negative discriminant yields a conjugate pair of complex roots. Results are for learning and planning estimates only; verify important calculations with the exact forms.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://quadratic-equation-solver.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/quadratic-equation-solver/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
