# 三角形計算 / Triangle Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-triangle-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有三角形的部分量測值，想把其餘的邊、角、面積與高一次求出來：木工在下料前量到兩邊與夾角，要確認第三邊長與切角；測量或課堂作業給了兩角與一邊，要反推其餘邊長；拿到三邊長度時要確認這是不是直角三角形、面積多大。本工具依已知組合的種類（SSS、SAS、ASA、AAS、SSA）求解，輸出三邊、三角度、面積、周長、三條高、內切圓半徑、外接圓半徑與分類（銳角／直角／鈍角、等邊／等腰／不等邊），SSA 有兩個解時兩個都列出，讓使用者能依實際情境選正確的那一個。

- 桌面。作業或設計時在電腦上輸入三邊 3、4、5，確認角 C 為直角、面積 6、高分別為 4、3、2.4，再拿去對照圖面。
- 行動。在現場用手機輸入量到的兩邊與夾角，立刻看到第三邊與其餘兩角，決定切料角度。

成功結果為可手算複核的全部邊角與衍生量，且分類判定規則固定。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

本工具在歐氏平面幾何下求解三角形，採標準記號：邊 a、b、c 分別對角 A、B、C（邊 a 對角 A，餘類推）。邊長為無單位數值，角度以度為單位。五種模式的欄位分配固定如下（使用者須先把自己的三角形對應到此記號；頁面以文字說明各欄位的對應關係）：

- SSS：已知三邊 sideA、sideB、sideC。
- SAS：已知兩邊與其夾角，固定為 sideA、sideB 與夾角 angleC。
- ASA：已知兩角與其夾邊，固定為 angleA、angleB 與夾邊 sideC。
- AAS：已知兩角與一邊的對邊，固定為 angleA、angleB 與 sideA。
- SSA：已知兩邊與一邊的對角，固定為 sideA、sideB 與 angleA（角 A 對邊 a）。此模式可能有 0、1 或 2 個解。

直角三角形不另設模式：直角情形由上述五種模式涵蓋（例如 SSS 3、4、5 或 SAS 夾角 90°），分類輸出會標示 right。

MVP 必做：五種模式求解；輸出三邊、三角度（度與弧度）、面積、周長、三條高、內切圓半徑、外接圓半徑、角度分類（acute／right／obtuse）與邊長分類（equilateral／isosceles／scalene）；SSA 雙解同時輸出兩個解（solutionCount=2，順序固定為角 B 為銳角的解在前）。非目標為座標輸入（兩點或三點座標）求解、三角形繪圖與互動拖曳、球面與雙曲幾何、邊長單位換算、三角函數值反查、以及證明或步驟教學內容。

與近似工具的實質差異：

- [quadratic-equation-solver](../quadratic-equation-solver/SPEC.md) 解一元二次方程式的根；本工具解的是三角形邊角關係，輸入是邊與角，輸出是完整三角形與其衍生量。
- [projector-throw-calculator](../projector-throw-calculator/SPEC.md) 只處理投影比與畫面寬高的直角幾何換算；本工具求解任意三角形的全部邊角。
- unit-converter 類工具只做單位換算；本工具不做單位換算，邊長為無單位數值。

判定規則由本文定義，無線上資料或外部服務依賴。求解公式為餘弦定理、正弦定理與海龍公式（Kahan 排序形式），屬標準歐氏幾何定義，逐式固定於 inputsOutputs 與 implementation。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「求解模式 / Solve mode」：三邊 SSS / Three sides (SSS)、兩邊夾角 SAS / Two sides and included angle (SAS)、兩角夾邊 ASA / Two angles and included side (ASA)、兩角與對邊 AAS / Two angles and a side (AAS)、兩邊與對角 SSA / Two sides and an angle (SSA)。
- 欄位或說明「邊 a、邊 b、邊 c / Side a, Side b, Side c」：邊 a 對角 A、邊 b 對角 B、邊 c 對角 C。
- 欄位或說明「角 A、角 B、角 C（度） / Angle A, Angle B, Angle C (degrees)」。
- 模式說明文字隨模式切換，逐字固定：SSS「輸入三邊長度 / Enter the three side lengths」；SAS「輸入邊 a、邊 b 與夾角 C / Enter sides a and b and the included angle C」；ASA「輸入角 A、角 B 與夾邊 c / Enter angles A and B and the included side c」；AAS「輸入角 A、角 B 與邊 a / Enter angles A and B and side a」；SSA「輸入邊 a、邊 b 與角 A；此模式可能有兩個解 / Enter sides a and b and angle A; this mode can have two solutions」。
- 「計算三角形 / Solve triangle」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「求解結果 / Solutions」先顯示解的個數，再逐解列出邊、角、面積、周長、高、半徑與分類；SSA 雙解時以「解 1 / Solution 1」「解 2 / Solution 2」區分。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。SSA 雙解時兩解並列顯示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"sss","sideA":"3","sideB":"4","sideC":"5","angleA":"","angleB":"","angleC":""}` 並聚焦首欄。切換求解模式時，該模式不使用的欄位值立即清空（與核心的 NOT_APPLICABLE 規則一致）。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，該模式不使用的欄位必須是空字串 `""`。

欄位順序固定：`mode`、`sideA`、`sideB`、`sideC`、`angleA`、`angleB`、`angleC`。

- `mode`：只能是 `"sss"`、`"sas"`、`"asa"`、`"aas"`、`"ssa"`，raw 最多 3 個 UTF-16 code units，其餘 FORMAT。
- `sideA`、`sideB`、`sideC`：邊長，文法 `^(0|[1-9]\d*)(\.\d{1,6})?$`，raw 最多 14 個 UTF-16 code units。範圍：大於 0 且不超過 1000000（以精確十進位值判定；`0`、`0.000` 為 RANGE）。
- `angleA`、`angleB`、`angleC`：角度（度），文法同邊長，raw 最多 12 個 UTF-16 code units。範圍：大於 0 且小於 180（180 與 0 皆為 RANGE）。
- 各模式必填欄位：SSS 為 sideA、sideB、sideC；SAS 為 sideA、sideB、angleC；ASA 為 angleA、angleB、sideC；AAS 為 angleA、angleB、sideA；SSA 為 sideA、sideB、angleA。其餘欄位必須是 `""`，否則 NOT_APPLICABLE。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再驗證 mode（FORMAT），再依 sideA、sideB、sideC、angleA、angleB、angleC 順序逐欄驗證：不適用欄位非空為 NOT_APPLICABLE；必填欄位依序 EMPTY→FORMAT→RANGE。逐欄通過後做跨欄幾何檢查（依模式，見下）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

跨欄幾何檢查（以輸入的精確十進位值判定，輸入小數至多 6 位，以整數 micro 單位（值×10⁶）精確比較）：

- SSS：取最長邊（並列時取 sideA、sideB、sideC 順序中最早者），比較其餘兩邊之和與最長邊：相等為 DEGENERATE（field 為最長邊欄位）；小於為 TRIANGLE_INEQUALITY（field 為最長邊欄位）；大於才繼續。
- ASA、AAS：angleA＋angleB ≥ 180 為 ANGLE_SUM（field 為 angleB）。
- SAS：無跨欄檢查（正邊長與 (0,180) 夾角恆有解）。
- SSA：見計算步驟的解存在判定，無解為 NO_SOLUTION（field 為 sideA）。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| NOT_APPLICABLE | 此模式不使用此欄，請清空。 | This field is not used in this mode. Clear it. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |
| ANGLE_SUM | 兩角之和必須小於 180 度。 | The two angles must sum to less than 180 degrees. |
| TRIANGLE_INEQUALITY | 任一邊必須小於其他兩邊之和。 | Each side must be shorter than the sum of the other two. |
| DEGENERATE | 三邊恰好共線，無法形成三角形。 | The three sides are exactly collinear and do not form a triangle. |
| NO_SOLUTION | 以這些條件無法形成三角形。 | No triangle satisfies these conditions. |

計算（角度內部以弧度 double 運算：rad ＝ deg×π/180，deg ＝ rad×180/π，π 為 Math.PI；邊長 double 值為 Number(輸入字串)）：

1. SSS：以餘弦定理求角，A ＝ acos(clamp((b²＋c²−a²)/(2bc)))，B、C 類推；clamp 為 Math.min(1, Math.max(-1, v))，式子依 JS 左至右求值（(b*b + c*c - a*a) / (2*b*c)）。
2. SAS：c ＝ sqrt(a²＋b²−2ab·cosC)；A ＝ atan2(a·sinC, b−a·cosC)；B ＝ π−A−C（弧度）。
3. ASA：C 的度數以精確十進位計算 180−A−B；k ＝ c/sin(C)；a ＝ k·sin(A)；b ＝ k·sin(B)。
4. AAS：C 同上；k ＝ a/sin(A)；b ＝ k·sin(B)；c ＝ k·sin(C)。
5. SSA：sinB ＝ b·sin(A)/a。sinB > 1＋10⁻¹² 為 NO_SOLUTION。sinB ≥ 1−10⁻¹² 時唯一候選 B ＝ π/2（切線解，輸出角 B 固定為 90.0000）。其餘情形候選為 B1 ＝ asin(sinB) 與 B2 ＝ π−B1。候選保留條件為 A＋B < π−10⁻¹²（弧度）；無候選保留為 NO_SOLUTION。解的順序為 B 較小者在前。每個保留候選：C ＝ π−A−B；c ＝ a·sin(C)/sin(A)。
6. 面積一律以 Kahan 排序海龍公式自三邊計算：邊排序為 x ≥ y ≥ z，area ＝ 0.25×sqrt((x+(y+z))×(z−(x−y))×(z+(x−y))×(x+(y−z)))，依式子左至右求值。周長 perimeter ＝ a+b+c；半周長 s ＝ perimeter/2；高 heightA ＝ 2×area/a（B、C 類推）；內切圓半徑 inradius ＝ area/s；外接圓半徑 circumradius ＝ a×b×c/(4×area)（(a*b*c)/(4*area) 左至右）。
7. 分類（以未捨入值判定）：角度分類取三角度數（輸入角以精確輸入值、計算角以 rad×180/π）的最大值 M：|M−90| ≤ 10⁻⁹ 為 right；M > 90 為 obtuse；其餘為 acute。邊長分類以未捨入邊長（輸入邊以其 double 值、計算邊以計算值）兩兩比較：|u−v| ≤ 10⁻⁹×max(u,v) 視為相等；三對皆相等為 equilateral；任一對相等為 isosceles；其餘為 scalene。
8. 捨入與輸出：捨入只在輸出時套用，各輸出獨立從未捨入值捨入，不調整角度和（顯示的三角度數各自捨入後總和可能為 179.9999 或 180.0001，屬預期，不做校正）。邊長、角度（度）、面積、周長、高、半徑小數 4 位；弧度小數 6 位。輸入直接給出的邊與角（以及 ASA/AAS 以精確十進位算出的角 C、SSA 切線解的角 B=90）以精確十進位 half-up 格式化（micro 單位整數運算：(micro＋50)÷100 向下取整後組字串，以 4 位為例）；計算值以 Number.prototype.toFixed(k) 語義格式化（對 double 精確值取最近、恰中點取大者）。弧度輸出為內部弧度值（輸入角為 deg×π/180 的 double 結果）。結果欄位順序固定：mode、solutionCount（整數）、solutions、disclaimerZh、disclaimerEn。solutions 每個解的欄位順序固定：sideA、sideB、sideC、angleA、angleB、angleC、angleARad、angleBRad、angleCRad、area、perimeter、heightA、heightB、heightC、inradius、circumradius、angleClass、sideClass。除 solutionCount 為整數外，數值皆為字串；angleClass 為 "acute"/"right"/"obtuse"，sideClass 為 "equilateral"/"isosceles"/"scalene"。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以歐氏平面幾何計算三角形，邊長為無單位數值、角度以度為單位；結果經四捨五入顯示，分類（銳角／直角／鈍角與等邊／等腰／不等邊）依未捨入值與規格容差判定。SSA 模式可能有兩個解，本工具會同時列出。結果僅供學習與規劃估算，施工或量測請以實際量測複核。」
- disclaimerEn："This tool solves triangles in Euclidean plane geometry with unitless side lengths and angles in degrees; displayed values are rounded, while classification (acute/right/obtuse and equilateral/isosceles/scalene) uses unrounded values with the tolerances pinned in the specification. SSA mode can have two solutions, and this tool lists both. Results are for learning and planning estimates only; verify by direct measurement before construction or surveying."

固定下載 `triangle-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/triangle-calculator/`。`public/js/core/triangle.mjs` 放純驗證、求解、分類與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算分兩層：輸入驗證與跨欄幾何檢查以整數 micro 單位（BigInt 或安全整數）精確判定（三角不等式、退化、角和）；三角求解以 IEEE-754 double 與 Math 三角函數依 inputsOutputs 固定式子與順序計算，分類容差固定為角度 10⁻⁹ 度、邊長相對 10⁻⁹，SSA 解存在容差固定為 10⁻¹²。不使用隨機數、不依主機時區或 locale。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算三角形」，畫面和完整報告符合核心 fixtures（含 SSA 雙解兩解並列），使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、退化與三角不等式、SSA 切線與無解、模式不適用欄位和三種 controller case 的證據。 |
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
| `sss-345` | SSS 3-4-5 直角三角形 |
| `sss-equilateral` | SSS 等邊三角形邊長 2 |
| `sas-isosceles-right` | SAS 兩邊 1、1 夾直角 |
| `asa-306090` | ASA 30°、60° 與夾邊 10 |
| `aas-45` | AAS 45°、45° 與對邊 6 |
| `ssa-two-solutions` | SSA 雙解 A=30°、a=6、b=10 |
| `ssa-tangent` | SSA 切線單解 A=30°、a=5、b=10 |
| `ssa-single-longer` | SSA a>b 單解 A=30°、a=10、b=6 |
| `ssa-right-known` | SSA 已知角為直角 A=90°、a=10、b=6 |
| `ssa-impossible` | SSA 無解 A=30°、a=4、b=10 |
| `sss-degenerate` | SSS 退化 2+3=5 |
| `sss-inequality` | SSS 違反三角不等式 2+3<6 |
| `sss-obtuse-isosceles` | SSS 鈍角等腰 5、5、8 |
| `sss-acute-scalene` | SSS 銳角不等邊 4、5、6 |
| `asa-isosceles` | ASA 等腰 50°、50° 與夾邊 10 |
| `sas-obtuse` | SAS 鈍角夾角 a=3、b=4、C=120° |
| `sss-decimal` | SSS 小數邊 2.5、6、6.5 |
| `asa-angle-sum` | ASA 兩角和達 190° |
| `sss-not-applicable` | SSS 模式填了角度 |
| `sas-empty-angle` | SAS 缺夾角 |
| `side-format` | 邊長含逗號 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（邊長 1000000、角度 179.999999、小數 6 位）、剛好超限（邊長 0、角度 180）、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證 SSA 的 a=b 情形只保留一解（B2 使 A+B=180 被排除）、SSS 三邊等比放大時角度與分類不變、顯示角度各自捨入不做總和校正、模式切換後不適用欄位被清空。

候選 gate（均 NOT_RUN）

- 於 `tools/triangle-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「三角形計算」，title「三角形計算｜Gloss Tools」，description「以 SSS、SAS、ASA、AAS、SSA 五種已知組合求解三角形全部邊角、面積與高，SSA 雙解同時列出。」。英文 lang=en，H1 “Triangle Calculator”，title “Triangle Calculator | Gloss Tools”，description “Solve a triangle from SSS, SAS, ASA, AAS, or SSA givens, with all sides, angles, area, and heights; both SSA solutions are listed.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。SSA 為什麼有兩個解？已知兩邊與一邊的對角時，符合條件的三角形可能有兩個；本工具把兩個解都列出，請依實際情境選正確的一個。 / Why does SSA have two solutions? Two sides and an opposite angle can match two different triangles; this tool lists both, so pick the one that matches your situation.
- FAQ。顯示的三個角度加起來為什麼不是剛好 180？每個角度各自四捨五入到小數 4 位，顯示總和可能差 0.0001；分類與計算使用未捨入值。 / Why do the displayed angles not sum to exactly 180? Each angle is rounded independently to 4 decimal places, so the displayed sum can differ by 0.0001; classification and computation use unrounded values.
- FAQ。直角三角形要用哪個模式？任何模式都可以，例如 SSS 輸入 3、4、5 或 SAS 夾角填 90；分類會標示 right。 / Which mode solves a right triangle? Any mode works, for example SSS with 3, 4, 5 or SAS with a 90-degree included angle; the classification shows right.
- FAQ。本工具以歐氏平面幾何計算三角形，邊長為無單位數值、角度以度為單位；結果經四捨五入顯示，分類（銳角／直角／鈍角與等邊／等腰／不等邊）依未捨入值與規格容差判定。SSA 模式可能有兩個解，本工具會同時列出。結果僅供學習與規劃估算，施工或量測請以實際量測複核。 / This tool solves triangles in Euclidean plane geometry with unitless side lengths and angles in degrees; displayed values are rounded, while classification (acute/right/obtuse and equilateral/isosceles/scalene) uses unrounded values with the tolerances pinned in the specification. SSA mode can have two solutions, and this tool lists both. Results are for learning and planning estimates only; verify by direct measurement before construction or surveying.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://triangle-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/triangle-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
