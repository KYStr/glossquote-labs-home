# 文字大小寫轉換 / Text Case Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-text-case-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在寫程式、整理文件標題或處理貼上的文字時，常需要把同一段文字換成另一種大小寫形式：把 `XMLHttpRequest` 變成 `xml_http_request`、把英文標題排成 Title Case、把全大寫的段落改成句子大小寫。線上工具的分詞規則（縮寫如何切、數字如何處理、小詞是否大寫）各不相同，結果難以預期也難以核對。

- 桌面。在電腦上貼入 `the quick brown fox jumps over the lazy dog`，選標題大小寫，核對結果 `The Quick Brown Fox Jumps over the Lazy Dog` 與分詞清單後再貼回文件。
- 行動。在手機上輸入 `XMLHttpRequest` 選 snake_case，立刻看到 `xml_http_request` 與三個分詞結果。

成功結果為可手算複核的轉換後文字，加上分詞清單（words）、詞數（wordCount）與輸入／輸出字元數（以 Unicode code point 計），讓使用者能逐詞核對切分方式。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定九種轉換與一套分詞演算法（全部以 Unicode code point 為處理單位，不以 grapheme cluster 為單位；大小寫映射採 Unicode 預設大小寫轉換，即 ECMAScript `String.prototype.toUpperCase()`／`toLowerCase()` 不帶 locale 參數的行為，與主機地區設定無關）：

- 轉換九種：`uppercase`（全部大寫）、`lowercase`（全部小寫）、`title`（標題大小寫）、`sentence`（句子大小寫）、`camel`（camelCase）、`pascal`（PascalCase）、`snake`（snake_case）、`screaming-snake`（SCREAMING_SNAKE_CASE）、`kebab`（kebab-case）。
- 分詞（tokenizer）：依 Unicode 一般類別把文字切成詞與分隔符。詞由字母（L*）或數字（N*）起始，後續可接字母、數字、結合標記（M*）；撇號（U+0027、U+2019）在前一字元為字母或結合標記、後一字元為字母時視為詞內字元（`don't` 是一個詞）；其餘字元（空白、標點、符號、底線、連字號、emoji 等）皆為分隔符。詞內再依駝峰邊界切分（見 implementation）。
- 標題大小寫的小詞清單固定為 27 個英文小詞（a、an、and、as、at、but、by、for、from、in、into、nor、of、off、on、onto、or、over、per、so、the、to、up、upon、via、with、yet）：位於詞序列中間（非第一詞、非最後一詞）的小詞維持小寫，其餘詞首字母大寫；分隔符原樣保留。
- 句子大小寫：先整段轉小寫，再把每個句子開頭的第一個有大小寫字母大寫；句子邊界固定為句末標點（. ! ? 。 ！ ？）之後接空白。
- 識別字形式（camel／pascal／snake／screaming-snake／kebab）只保留詞，詞內撇號移除，詞與詞以固定方式連接（camel／pascal 直接相接、snake 與 screaming-snake 以 `_`、kebab 以 `-`）。

非目標為：地區性大小寫規則（土耳其語 i／İ、立陶宛語等 locale 專屬映射；本工具一律採 Unicode 預設映射，`i` 的大寫為 `I`、`İ` 的小寫為 `i` 加結合點 U+0307）；交替大小寫（aLtErNaTiNg）與反轉大小寫（tOGGLE）；中文或其他無空格語言的字典式斷詞（CJK 連續字元視為一個詞）；拼寫檢查與文法修正；把數字寫成英文單字；全形／半形轉換（全形字母 U+FF21 等依 Unicode 類別屬字母，照一般規則處理，不另做寬度轉換）。

與近似工具的實質差異：

- word-frequency（詞頻統計）計算各詞出現次數；本工具不統計頻率，只做大小寫轉換並回傳分詞清單供核對。
- placeholder-text（佔位文字產生）產生假文；本工具只轉換使用者輸入的文字，不產生內容。
- slug／URL 產生類工具通常移除非 ASCII 字元並處理音譯；本工具保留 CJK 與其他文字原樣（無大小寫的文字不變），不做音譯或移除（識別字形式僅移除分隔符與詞內撇號）。

判定規則由本文定義，無線上資料或外部服務依賴。大小寫映射的權威定義為 Unicode 預設大小寫轉換（Unicode Default Case Conversion，含 Final_Sigma 等上下文規則與 ß→SS、İ→i̇ 等完整映射）；本工具的 fixtures 只使用跨 Unicode 版本穩定的映射。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「轉換方式 / Transformation」
- 欄位或說明「文字 / Text」
- 轉換方式選項（雙語標籤逐字固定）：「全部大寫 / UPPERCASE」、「全部小寫 / lowercase」、「標題大小寫 / Title Case」、「句子大小寫 / Sentence case」、「小駝峰 / camelCase」、「大駝峰 / PascalCase」、「蛇形 / snake_case」、「全大寫蛇形 / SCREAMING_SNAKE_CASE」、「烤肉串 / kebab-case」。
- 「轉換 / Convert」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「結果 / Result」先摘要（轉換後文字）再列明細（分詞清單、詞數、輸入與輸出字元數）。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。結果文字與分詞清單以文字呈現，不只用顏色區分。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"transformation":"title","text":"the quick brown fox jumps over the lazy dog"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`transformation`、`text`。

- `transformation`（必填）：`"uppercase"`、`"lowercase"`、`"title"`、`"sentence"`、`"camel"`、`"pascal"`、`"snake"`、`"screaming-snake"`、`"kebab"`。raw 最多 32 個 UTF-16 code units。
- `text`（必填）：任意文字，raw 最多 10,000 個 UTF-16 code units（星平面字元計 2 個單位）。空字串不合法；只含空白或標點的文字合法（詞數為 0）。

驗證順序固定：

1. SCHEMA 檢查（未知／缺欄／錯型別／accessor）。
2. 逐欄容量與 surrogate 檢查（欄位順序如上；每欄先查 raw 超限 INPUT_LIMIT，再查不成對 surrogate UNICODE）。
3. `transformation`：空字串 EMPTY、非允許值 FORMAT。
4. `text`：空字串 EMPTY。

第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

分詞演算法（所有轉換共用；以 code point 為單位，類別為 Unicode 一般類別）：

1. 字元分類：字母＝類別 L*（Lu、Ll、Lt、Lm、Lo）；結合標記＝M*（Mn、Mc、Me）；數字＝N*（Nd、Nl、No）；撇號＝U+0027 或 U+2019；其餘為分隔符。
2. 詞的起始：字母或數字。詞的延續：字母、數字、結合標記；撇號在前一 code point 為字母或結合標記、且後一 code point 為字母時延續詞（詞內撇號）；否則撇號為分隔符。結合標記若無進行中的詞（詞首或分隔符之後）視為分隔符。
3. 駝峰邊界：在詞內每個大寫字母（Lu 或 Lt）的位置 i（i 不是詞首）檢查：令 p 為 i 之前最近的字母或數字（跳過結合標記與撇號），n 為 i 之後最近的字母或數字（跳過結合標記與撇號）。若 p 的類別為 Ll 或 Nd，則在 i 之前切分；若 p 的類別為 Lu 或 Lt 且 n 的類別為 Ll，則在 i 之前切分；其餘不切分。字母與數字之間不切分（`version2`、`abc123def` 各為一詞；`2Fast` 因數字後接大寫字母而切為 `2` 與 `Fast`）。Lm、Lo（含 CJK）不觸發切分（`世界Test` 為一詞）。
4. 切分後得到詞序列 words（保留原始大小寫與詞內撇號）與分隔符序列（詞與詞之間的原文片段，含開頭與結尾的分隔符）。

大小寫基本運算（皆為 Unicode 預設大小寫轉換、與地區無關）：

- `upper(s)`／`lower(s)`：對整個字串 s 套用大寫／小寫映射（含上下文規則，例如希臘文 Σ 在詞尾轉為 ς；ß 的大寫為 `SS`；İ 的小寫為 `i` 加 U+0307；ǆ 的大寫為 Ǆ）。
- `capWord(w)`（詞首大寫）：先取 `lower(w)`（整詞小寫，保留 Final_Sigma 等詞內上下文），再把其中第一個有大小寫的 code point（類別 Lu、Ll、Lt）換成其大寫映射（可擴張為多個 code point，例如 ß→SS）；若詞內沒有有大小寫的字母，原樣回傳 `lower(w)`。數字在有大小寫字母之前不影響（`2fast`→`2Fast`）。詞首大寫一律用大寫映射，不用 Unicode titlecase 映射（ǆ→Ǆ 而非 ǅ；ß→SS 而非 Ss），因為 ECMAScript 只有大寫／小寫 API。
- `stripApos(w)`：移除詞內的 U+0027 與 U+2019（僅識別字形式使用）。

九種轉換（words 為分詞結果；分隔符僅 title 保留）：

- `uppercase`：result＝`upper(text)`（整段映射，分隔符原樣保留）。
- `lowercase`：result＝`lower(text)`。
- `title`：逐詞渲染後與原分隔符交錯組回。詞索引 0 與最後一詞用 `capWord`；中間詞若 `lower(word)` 屬於小詞清單（a、an、and、as、at、but、by、for、from、in、into、nor、of、off、on、onto、or、over、per、so、the、to、up、upon、via、with、yet）則用 `lower(word)`，否則用 `capWord(word)`。詞數為 1 或 2 時所有詞皆用 `capWord`（每詞不是第一詞就是最後一詞）。小詞比對以整詞小寫為準，含撇號的詞不命中清單。連字號為分隔符，故 `mother-in-law` 的三詞分別判定（`in` 為中間小詞→小寫）。
- `sentence`：先取 `t＝lower(text)`，再掃描 t 的 code point 逐一決定是否大寫。狀態：`expectCap` 初始為 true，`pending` 初始為 false。逐字處理：(a) 若字元為句末標點（U+002E、U+0021、U+003F、U+3002、U+FF01、U+FF1F），`pending＝true`；(b) 否則若 `pending` 且字元為收尾字元（U+0022、U+0027、U+2019、U+201D、U+0029、U+005D、U+007D、U+300D、U+300F），`pending` 維持 true；(c) 否則若 `pending` 且字元為空白（Unicode White_Space 屬性字元：U+0009–U+000D、U+0020、U+00A0、U+1680、U+2000–U+200A、U+2028、U+2029、U+202F、U+205F、U+3000、U+FEFF），`pending＝false`、`expectCap＝true`；(d) 否則若 `pending`，`pending＝false`（句末標點後直接接其他字元不構成句子邊界，例如 `e.g.` 的第一個句點、`3.14` 的小數點）。處理完 (a)–(d) 後：若 `expectCap` 且字元為有大小寫字母（Lu、Ll、Lt；t 已小寫化，實際為 Ll），把該字元換成其大寫映射，`expectCap＝false`。數字、CJK 字母與結合標記不消耗 `expectCap`（`3 dogs`→`3 Dogs`；句首 CJK 後的拉丁字母仍大寫）。代名詞 `I` 不特殊處理（句子中間的 `i` 維持小寫）。
- `camel`：第一詞用 `lower(stripApos(word))`，其餘詞用 `capWord(stripApos(word))`，直接相接。詞數為 0 時結果為空字串。
- `pascal`：所有詞用 `capWord(stripApos(word))`，直接相接。
- `snake`：所有詞用 `lower(stripApos(word))`，以 `_` 連接。
- `screaming-snake`：所有詞用 `upper(stripApos(word))`，以 `_` 連接。
- `kebab`：所有詞用 `lower(stripApos(word))`，以 `-` 連接。

輸出格式：

- transformation：輸入的轉換值。
- result：轉換後文字。
- wordCount：words 的個數（整數）。
- words：分詞清單（原始詞字串陣列，順序與原文相同；詞數為 0 時為空陣列）。
- inputCodePoints：text 的 code point 數（整數；結合字元序列各計其 code point，不以 grapheme cluster 計）。
- outputCodePoints：result 的 code point 數（整數；ß→SS、İ→i̇ 等擴張會使輸出大於輸入）。
- 結果欄位順序固定：transformation、result、wordCount、words、inputCodePoints、outputCodePoints、disclaimerZh、disclaimerEn。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依固定規則轉換有大小寫文字的大小寫：標題大小寫的小詞清單、句子邊界與分詞規則皆為本工具的固定慣例，不同寫作風格（例如 AP、Chicago）可能有不同結果；土耳其語等語言的地區性大小寫規則不在本工具範圍內，轉換結果請自行核對。」
- disclaimerEn："This tool converts letter case by fixed rules: the minor-word list for title case, the sentence boundaries, and the word segmentation are this tool's fixed conventions, and other style guides (such as AP or Chicago) may differ. Locale-specific casing rules, such as those for Turkish, are out of scope, so check the result before use."

固定下載 `text-case-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/text-case-converter/`。`public/js/core/text-case.mjs` 放純驗證、分詞、大小寫轉換與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心以 code point 迭代（`for...of` 或等價方式），字元分類用 Unicode property escapes（`/\p{Lu}/u`、`/\p{Ll}/u`、`/\p{Lt}/u`、`/\p{L}/u`、`/\p{M}/u`、`/\p{N}/u`、`/\p{Nd}/u`），不得用 ASCII 範圍冒充。大小寫映射只用不帶 locale 的 `toUpperCase()`／`toLowerCase()`，禁止 `toLocaleUpperCase`／`toLocaleLowerCase`。`capWord` 必須先整詞小寫再大寫第一個有大小寫的 code point，不得用逐字小寫拼湊（會破壞 Final_Sigma 上下文：`ΟΔΟΣ` 的標題形式為 `Οδος`，不是 `Οδοσ`）。分詞不用 eval 或動態正規表達式建構，使用者輸入不參與程式。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「轉換」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點（10,000 code units 上限、只含空白的文字）、剛好越界、第一個錯誤、縮寫駝峰切分、Final_Sigma、ß 與 İ 擴張、digraph 大寫映射與三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。31 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-title` | 標題大小寫，小詞 over／the 在中間維持小寫 |
| `title-first-last-minor` | 小詞 of 在首詞、men 在尾詞皆大寫，and 在中間小寫 |
| `title-hyphen-minor` | 連字號為分隔符，mother-in-law 的 in 為中間小詞 |
| `title-sigma-word` | 整詞先小寫再詞首大寫，ΟΔΟΣ→Οδος 保留詞尾 ς |
| `title-digraph` | 詞首用大寫映射 ǆ→Ǆ，不用 titlecase 映射 ǅ |
| `title-apostrophe` | 詞內撇號保留，don't 為一詞且詞首大寫 |
| `title-cjk` | CJK 詞無大小寫原樣保留，world 詞首大寫 |
| `uppercase-basic` | 全部大寫，分隔符保留 |
| `uppercase-eszett` | ß 大寫擴張為 SS，輸出 code point 數增加 |
| `uppercase-separators` | 底線與連字號為分隔符且在全部大寫時原樣保留 |
| `lowercase-sigma` | Σ 在詞尾轉為 ς（Final_Sigma 上下文） |
| `lowercase-dotted-i` | İ 小寫為 i 加結合點 U+0307，輸出 9 個 code point |
| `sentence-basic` | 句點與問號後空白構成邊界，句首大寫 |
| `sentence-cjk-terminal` | 全形句號 。 為句末標點，CJK 不消耗句首大寫 |
| `camel-acronym` | XMLHttpRequest 切為 XML／Http／Request |
| `camel-apostrophe` | 識別字形式移除詞內撇號，don't→dont |
| `camel-digit-word` | 純數字詞原樣保留，version 2 final→version2Final |
| `camel-api-version` | API 首詞小寫、v2 的 v 大寫 |
| `camel-cjk` | CJK 詞原樣相接，hello 世界 test→hello世界Test |
| `pascal-snake-input` | snake_case 輸入切為三詞再大駝峰 |
| `pascal-digit-prefix` | 數字開頭詞的大寫落在第一個字母，2fast→2Fast |
| `snake-camel-input` | camelCase 輸入切分後以底線連接 |
| `screaming-kebab-input` | kebab-case 輸入轉全大寫蛇形 |
| `kebab-title-input` | 兩詞小寫以連字號連接 |
| `whitespace-only` | 只含空白合法，詞數 0、識別字結果為空字串 |
| `max-text-uppercase` | 輸入恰 10,000 code units 合法 |
| `empty-text` | text 空字串 EMPTY |
| `invalid-transformation` | 未知轉換值 FORMAT |
| `first-error-order` | transformation 錯誤先於 text 空白 |
| `text-input-limit` | text 10,001 code units INPUT_LIMIT |
| `unicode-surrogate` | 不成對 surrogate UNICODE |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（transformation 恰 32 code units 的未知值回 FORMAT 而非 INPUT_LIMIT）、剛好超限（transformation 33 code units INPUT_LIMIT）、錯型別、額外欄、惡意字串、快速改值及晚到訊息。驗證：`ABc` 的 camel 為 `aBc`（切為 A／Bc）；`dogs'` 的 title 為 `Dogs'`（尾撇號為分隔符保留）；`'tis` 的 title 為 `'Tis`（首撇號為分隔符）；`e.g. this works` 的 sentence 為 `E.g. This works`（第一個句點後接字母不構成邊界、第二個句點後接空白構成邊界）；`3 dogs. 4 cats` 的 sentence 為 `3 Dogs. 4 Cats`（數字不消耗句首大寫）；`hello世界Test` 為一詞（Lo 後接大寫不切分）；emoji 為分隔符（`a😀b` 的 snake 為 `a_b`，words 為 a、b）。

候選 gate（均 NOT_RUN）

- 於 `tools/text-case-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「文字大小寫轉換」，title「文字大小寫轉換｜Gloss Tools」，description「輸入文字並選擇轉換方式，把英文標題、變數名稱或段落換成大寫、小寫、標題大小寫、句子大小寫或 camelCase、snake_case 等形式，並查看分詞結果。」。英文 lang=en，H1 “Text Case Converter”，title “Text Case Converter | Gloss Tools”，description “Convert text between uppercase, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, and kebab-case, with the word segmentation shown for checking.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。標題大小寫哪些詞維持小寫？固定小詞清單為 a、an、and、as、at、but、by、for、from、in、into、nor、of、off、on、onto、or、over、per、so、the、to、up、upon、via、with、yet；小詞在標題開頭或結尾時仍大寫。 / Which words stay lowercase in Title Case? The fixed minor-word list is a, an, and, as, at, but, by, for, from, in, into, nor, of, off, on, onto, or, over, per, so, the, to, up, upon, via, with, yet; a minor word is still capitalized when it is the first or last word.
- FAQ。XMLHttpRequest 如何切分？縮寫與一般詞的邊界規則把 XMLHttpRequest 切為 XML、Http、Request，因此 snake_case 結果為 xml_http_request。 / How is XMLHttpRequest segmented? The acronym boundary rule splits XMLHttpRequest into XML, Http, and Request, so the snake_case result is xml_http_request.
- FAQ。土耳其語的 i 會如何轉換？本工具採 Unicode 預設映射、與地區無關：i 的大寫為 I，İ 的小寫為 i 加結合點（U+0307），不套用土耳其語規則。 / How is the Turkish i converted? This tool uses locale-independent Unicode default mappings: i uppercases to I and İ lowercases to i plus a combining dot (U+0307); Turkish locale rules are not applied.
- FAQ。中文詞數如何計算？中文等無大小寫文字原樣保留；連續的 CJK 字元視為一個詞，本工具不做字典式斷詞。 / How are Chinese words counted? Text without letter case, such as Chinese, is preserved unchanged; a run of CJK characters counts as one word, and no dictionary-based segmentation is performed.
- FAQ。句子大小寫如何判斷句子開頭？句末標點（. ! ? 。 ！ ？）之後接空白才構成新句子；e.g. 這類縮寫的第一個句點後接字母、不構成邊界，第二個句點後接空白則會讓下一個詞大寫，縮寫情境請自行核對。 / How does Sentence case find sentence starts? A new sentence starts only where terminal punctuation (. ! ? 。 ！ ？) is followed by whitespace; in e.g. the first period is followed by a letter and is not a boundary, while the second is followed by a space and capitalizes the next word, so check abbreviations manually.
- FAQ。本工具依固定規則轉換有大小寫文字的大小寫：標題大小寫的小詞清單、句子邊界與分詞規則皆為本工具的固定慣例，不同寫作風格（例如 AP、Chicago）可能有不同結果；土耳其語等語言的地區性大小寫規則不在本工具範圍內，轉換結果請自行核對。 / This tool converts letter case by fixed rules: the minor-word list for title case, the sentence boundaries, and the word segmentation are this tool's fixed conventions, and other style guides (such as AP or Chicago) may differ. Locale-specific casing rules, such as those for Turkish, are out of scope, so check the result before use.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://text-case-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/text-case-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
