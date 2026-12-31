# 號碼檢核碼驗證 / Luhn Validator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-luhn-validator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上貼上一串帶檢核碼的數字（例如公開測試卡號 4242424242424242），立刻知道它是否通過 Luhn 檢核、總和是多少、末位應該是多少；或輸入自己編號的前段，算出正確的檢核碼與完整號碼。全部運算在本機完成，號碼不離開頁面。

- 桌面。開發付款表單或編號系統時，用公開測試號碼核對檢核邏輯，並逐位看加倍明細除錯。
- 行動。收到一串號碼時，快速確認它抄寫格式是否自洽（例如核對 IMEI 類編號的末位）。

成功結果是明確的通過／未通過判定（或產生的檢核碼），附可手算複核的逐位明細、資訊性的卡別辨識與遮罩顯示。資料只保留在目前頁面草稿。

## scope

固定模型：ISO/IEC 7812-1:2017 Annex B 的 Luhn 公式（mod 10 檢核，2026-12-21 查核標準摘要與 Stripe 的演算法說明）。釘定規則：

- 號碼由左至右寫成數字串；最右一位是檢核碼（check digit），其餘是前段（payload）。
- 自右起算位置（最右為位置 1）：偶數位置的數字加倍；加倍值大於 9 時減 9（等價於把加倍值的兩位數字相加）。加倍映射固定為 0→0、1→2、2→4、3→6、4→8、5→1、6→3、7→5、8→7、9→9。
- 全部位置的貢獻值相加得總和 S；S 能被 10 整除（S mod 10 = 0）時號碼通過檢查。
- 產生檢核碼：對前段以「檢核碼位置先視為空缺」的方式計算——前段自右起的奇數位置加倍（即完整號碼的偶數位置），貢獻值總和記為 payloadSum；檢核碼 = (10 − (payloadSum mod 10)) mod 10。恆有恆等式：完整號碼總和 = payloadSum + 檢核碼。
- 已知偵測能力（寫入 FAQ）：可偵測所有單一位數錯誤與絕大多數相鄰位對調；09 與 90 的對調無法偵測（兩者貢獻相同）。

兩種模式（mode）：

- `validate`：輸入完整號碼（2–19 位），輸出通過／未通過、總和、實際檢核碼與期望檢核碼。
- `generate`：輸入前段（1–18 位），輸出檢核碼與補齊的完整號碼。

卡別辨識（資訊性，兩種模式皆輸出）：依下表 IIN 前綴規則辨識，表格依 Baymard Institute 的卡號格式參考表（已含 Mastercard 2 系列），並與兩個獨立發表的 IIN 表交叉核對（2026-12-21 查核）。規則依表列順序逐一比對、第一個符合者勝出；前綴比對僅在位數不少於該前綴長度時進行，範圍以該長度前綴的整數值比較。

| 順序 | brandId | 名稱（中／英） | IIN 前綴規則 | 預期長度 |
| --- | --- | --- | --- | --- |
| 1 | amex | American Express（美國運通） / American Express | 前 2 位為 34 或 37 | 15 |
| 2 | diners | Diners Club（大來卡） / Diners Club | 前 3 位為 300–305，或前 2 位為 36、38、39 | 14–19 |
| 3 | jcb | JCB / JCB | 前 4 位為 3528–3589 | 16–19 |
| 4 | visa | Visa（威士） / Visa | 前 1 位為 4 | 13、16、19 |
| 5 | mastercard | Mastercard（萬事達） / Mastercard | 前 2 位為 51–55，或前 4 位為 2221–2720 | 16 |
| 6 | discover | Discover（發現卡） / Discover | 前 4 位為 6011，前 3 位為 644–649，前 2 位為 65，或前 6 位為 622126–622925 | 16–19 |
| 7 | unionpay | UnionPay（銀聯） / UnionPay | 前 2 位為 62 | 16–19 |

Discover 的 622126–622925 與 UnionPay 的 62 重疊；依表列順序，622126–622925 開頭者判定為 Discover，其餘 62 開頭者為 UnionPay。卡別與長度對照僅供參考：不在表內的號碼回 brandId null，不代表號碼錯誤；長度不符預期只回 lengthMatchesBrand false，不影響 Luhn 判定。

非目標：判斷卡片或帳號是否真實存在或可用、查詢發卡銀行或 BIN 資料庫、驗證有效期限／安全碼／持卡人資料、產生可用的真實卡號、其他檢核算法（Verhoeff、Damm、ISBN/ISSN 檢核、IBAN mod-97）、條碼生成。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `barcode-generator` 把資料編碼成條碼圖形；本工具不產生任何圖形，只驗算數字檢核碼。
- 密碼工具（如 password-generator）產生或評估密碼強度；本工具不處理密碼，只做 mod 10 檢核運算。
- `isbn` 類工具用 ISBN 的加權檢核（mod 11／mod 10 權重 1、3）；本工具固定為 Luhn 的加倍映射，不可互換。

判定規則由本文定義，無線上資料或外部服務依賴。測試與範例一律使用公開測試號碼或合成數字，永不使用真實卡號。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「模式 / Mode」：選項「驗證完整號碼 / Validate a full number」「產生檢核碼 / Generate check digit」
- 欄位「號碼（可含空格或連字號分組） / Number (spaces or hyphens may group digits)」：`validate` 模式輸入含檢核碼的完整號碼；`generate` 模式輸入不含檢核碼的前段。欄位說明依模式切換：「輸入含最後一位檢核碼的完整號碼。 / Enter the full number including its final check digit.」或「輸入不含檢核碼的前段，工具會補上檢核碼。 / Enter the digits before the check digit; the tool appends it.」輸入框固定 `autocomplete="off"`、`spellcheck="false"`、`inputmode="numeric"`，不觸發瀏覽器卡號自動填入。
- 「執行檢查 / Run check」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`classic-validate`，79927398713），明示範例並等待手動執行。
- 結果先摘要判定（「通過 Luhn 檢查 / Passes the Luhn check」「未通過 Luhn 檢查 / Fails the Luhn check」或「檢核碼已產生 / Check digit generated」），再列總和、實際與期望檢核碼、卡別與長度對照、遮罩與分組顯示，最後列逐位明細表（位置、數字、是否加倍、貢獻值）。成功才顯示「下載報告 / Download report」；報告僅含遮罩號碼，不含完整數字（見 inputsOutputs）。結果區固定顯示免責聲明：「本工具僅在本機以 Luhn 公式檢查號碼的檢核碼結構，號碼不會傳送或儲存；通過 Luhn 檢查只表示數字抄寫格式正確，不代表卡片或帳號真實存在或可用。請勿在不信任的網站輸入真實卡號。」 / "This tool checks only the Luhn check-digit structure locally in your browser; numbers are never transmitted or stored. Passing the Luhn check means only that the digits are structurally consistent, not that a card or account exists or can be used. Never enter a real card number on a site you do not trust." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含判定、總和、卡別與逐位明細。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"validate","number":"79927398713"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `mode`：列舉字串，僅 `"validate"`、`"generate"`，raw 最多 16 單元。預設 `"validate"`。
- `number`：號碼字串，raw 最多 37 單元（19 位數字加最多 18 個分隔符）。文法固定為 ASCII 數字群以單一空格（U+0020）或單一連字號（U+002D）分隔：`^[0-9]+([ -][0-9]+)*$`。不接受開頭／結尾分隔符、連續分隔符、全形數字、字母或其他字元。正規化為移除全部空格與連字號後的數字串；前導零保留（全程以字串處理，不轉成數值）。預設 `"79927398713"`。

欄位順序：`mode` → `number`。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

驗證順序：

1. 容量：任一欄 raw 長度超過其上限 → INPUT_LIMIT（依欄位順序逐欄查）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（同欄位順序）。
3. `mode`：空字串 EMPTY；不在列舉內 ENUM。
4. `number`：空字串 EMPTY；不符文法 → NUMBER_FORMAT；正規化後位數不在模式範圍內（validate 2–19、generate 1–18）→ RANGE。

計算（全程整數運算，無捨入、無浮點）：

1. 設正規化數字串為 d（長度 n）。自右起位置 p = 1..n（p=1 為最右位）。p 為偶數時貢獻值 = 加倍映射（2×digit，>9 時減 9）；p 為奇數時貢獻值 = digit 本身。
2. `validate`：luhnSum = 全部貢獻值總和；sumMod10 = luhnSum mod 10；valid = (sumMod10 = 0)；checkDigit = 最右位數字；payloadSum = 對 d 去掉最右位後的前段，以步驟 3 的方式計算的總和；expectedCheckDigit = (10 − (payloadSum mod 10)) mod 10。恆有 luhnSum = payloadSum + checkDigit。
3. `generate`：payloadSum = 前段自右起奇數位置加倍後的貢獻值總和（即補上檢核碼後完整號碼的偶數位置貢獻）；checkDigit = (10 − (payloadSum mod 10)) mod 10；完整號碼 = 前段 + checkDigit；luhnSum = payloadSum + checkDigit；sumMod10 = 0；valid = true；expectedCheckDigit = checkDigit。
4. digitSteps：對完整號碼（validate 為輸入、generate 為補齊後）逐位輸出陣列，順序由左至右；每項 `{index, digit, positionFromRight, doubled, contribution}`，index 自 0 起，digit 與 contribution 為整數，doubled 為位置是否偶數。
5. 卡別辨識：對完整號碼依 scope 表列順序比對；matchedPrefix 為實際比對用的前綴字串（如 `"4"`、`"34"`、`"300"`、`"3528"`、`"622126"`）；expectedLengths 為整數陣列（範圍展開，如 16–19 展開為 [16,17,18,19]）；lengthMatchesBrand = 位數是否在 expectedLengths 內。無符合規則時 brandId、brandNameZh、brandNameEn、matchedPrefix、expectedLengths、lengthMatchesBrand 皆為 null。
6. maskedNumber：位數 n ≥ 10 時為前 6 位 + 「•」（U+2022）×(n−10) + 後 4 位；5 ≤ n ≤ 9 時為「•」×(n−4) + 後 4 位；n ≤ 4 時為「•」×n。
7. groupedNumber：brandId 為 amex 且 n = 15 時以 4-6-5 分組；brandId 為 diners 且 n = 14 時以 4-6-4 分組；其餘自左起每 4 位一組（最後一組 1–4 位）；組間以單一空格分隔。

結果 `{mode, digits, payloadDigits, digitCount, valid, verdictZh, verdictEn, luhnSum, sumMod10, payloadSum, checkDigit, expectedCheckDigit, brandId, brandNameZh, brandNameEn, matchedPrefix, expectedLengths, lengthMatchesBrand, maskedNumber, groupedNumber, digitSteps, disclaimerZh, disclaimerEn}`：

- digits：完整號碼（validate 為正規化輸入；generate 為補齊後號碼）。payloadDigits：validate 為 digits 去掉最右位；generate 為正規化輸入。digitCount = digits 長度。
- verdictZh／verdictEn 逐字釘定：validate 且 valid 為「通過 Luhn 檢查」/ "Passes the Luhn check"；validate 且未通過為「未通過 Luhn 檢查」/ "Fails the Luhn check"；generate 為「檢核碼已產生」/ "Check digit generated"。
- brandNameZh／brandNameEn 依 scope 表格逐字（如 visa 為「Visa（威士）」/ "Visa"）。

disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：

- disclaimerZh：「本工具僅在本機以 Luhn 公式檢查號碼的檢核碼結構，號碼不會傳送或儲存；通過 Luhn 檢查只表示數字抄寫格式正確，不代表卡片或帳號真實存在或可用。請勿在不信任的網站輸入真實卡號。」
- disclaimerEn："This tool checks only the Luhn check-digit structure locally in your browser; numbers are never transmitted or stored. Passing the Luhn check means only that the digits are structurally consistent, not that a card or account exists or can be used. Never enter a real card number on a site you do not trust."

固定下載 `luhn-validator-report.json`。報告為遮罩版物件 `{mode, maskedNumber, digitCount, valid, luhnSum, sumMod10, payloadSum, checkDigit, expectedCheckDigit, brandId, brandNameZh, brandNameEn, expectedLengths, lengthMatchesBrand, disclaimerZh, disclaimerEn}`——刻意不含 digits、payloadDigits、groupedNumber 與 digitSteps，避免把完整號碼寫入檔案。內容為該物件的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請填寫必填欄位。 / Fill in the required field.」
- ENUM：「請選擇有效模式。 / Choose a valid mode.」
- NUMBER_FORMAT：「號碼只能含數字，並可用單一空格或連字號分組。 / Use digits only, grouped with single spaces or hyphens.」
- RANGE：「位數超出允許範圍（驗證 2–19 位、產生檢核碼 1–18 位）。 / Digit count is outside the allowed range (2–19 digits to validate, 1–18 to generate).」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/luhn-validator/`。`public/js/core/luhn.mjs` 放純驗證、檢核運算、卡別比對與格式化。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

演算法固定如下（整數運算；不得以浮點或主機時區替代；數字串全程以字元逐位處理，不把整串轉成 Number）：

- `contribution(digit, doubled)`：doubled 為 false 回 digit；為 true 時 v = 2×digit，v > 9 回 v − 9，否則回 v。
- `luhnSum(digits)`：自右起位置 p = 1..n，累加 contribution(digit, p 為偶數)。
- `payloadSum(payload)`：自右起位置 q = 1..m，累加 contribution(digit, q 為奇數)。
- `checkDigitFor(payload)`：(10 − (payloadSum(payload) mod 10)) mod 10。
- 驗證錨點：`luhnSum("79927398713") = 70`；`checkDigitFor("7992739871") = 3`；`luhnSum("4242424242424242") = 80`；`checkDigitFor("0") = 0`。實作測試必須逐一核對錨點。
- 卡別比對：依 scope 表列順序，對每條規則在位數足夠時取對應長度前綴、以整數值比較範圍；第一個符合者勝出。比對不得使用正規表達式回溯或浮點。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。號碼不進 URL、history、console、日誌或執行證據；輸入框固定 autocomplete="off"。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「執行檢查」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log；報告不含完整號碼。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。23 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256，並驗證報告不含完整 digits。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `classic-validate` | 經典範例 79927398713 總和 70 通過 |
| `classic-invalid` | 末位改 0 後總和 67 未通過，期望檢核碼 3 |
| `visa-test` | 公開測試號 4242424242424242 總和 80，Visa 長度符合 |
| `visa-grouped-input` | 空格分組輸入正規化後與無分組同結果 |
| `mastercard-2series` | 2221 開頭判定 Mastercard（2 系列） |
| `amex-15` | 15 位 Amex，4-6-5 分組 |
| `discover-622126` | 622126 開頭優先判定 Discover 而非 UnionPay |
| `unionpay-62` | 620000 開頭判定 UnionPay |
| `jcb-3528` | 3528 開頭判定 JCB |
| `diners-14` | 300 開頭 14 位 Diners，4-6-4 分組 |
| `generate-classic` | 前段 7992739871 產生檢核碼 3 |
| `generate-odd-payload` | 奇數位前段 12345 產生檢核碼 5 |
| `generate-even-payload` | 偶數位前段 1234 產生檢核碼 4 |
| `generate-zero` | 前段 0 產生檢核碼 0，完整號碼 00 |
| `visa-19` | 19 位上限，Visa 長度符合 |
| `brand-length-mismatch` | Visa 前綴但 14 位，長度不符仍通過 Luhn |
| `transposition-09-90` | 901 通過，顯示 09↔90 對調不可偵測 |
| `number-format-letters` | 含字母回 NUMBER_FORMAT |
| `range-too-short` | 驗證僅 1 位回 RANGE |
| `input-limit` | raw 38 單元回 INPUT_LIMIT |
| `empty-number` | 空字串回 EMPTY |
| `mode-enum` | 模式不在列舉回 ENUM |
| `fullwidth-digits` | 全形數字回 NUMBER_FORMAT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：連字號分組與空格分組正規化相同、開頭與結尾分隔符回 NUMBER_FORMAT、連續分隔符回 NUMBER_FORMAT、產生模式 19 位前段回 RANGE、驗證 20 位回 RANGE、前導零保留（如 091 通過且 digits 不變）、恆等式 luhnSum = payloadSum + checkDigit 對所有成功案例成立、產生的完整號碼再以 validate 模式驗證必通過、622925 與 622926 的 Discover／UnionPay 邊界、2720 與 2721 的 Mastercard 邊界、3589 與 3590 的 JCB 邊界、305 與 306 的 Diners 邊界、報告內容不含完整 digits 與 digitSteps。性質檢查：任一成功案例把任一位數字改成另一數字後必未通過（單一位錯誤全偵測）；相鄰對調除 09↔90 外必未通過。

候選 gate（均 NOT_RUN）

- 於 `tools/luhn-validator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「號碼檢核碼驗證」，title「號碼檢核碼驗證｜Gloss Tools」，description「在本機以 Luhn 公式驗證號碼檢核碼或產生檢核碼，附逐位加倍明細與資訊性卡別辨識；號碼不傳送、不儲存。」。英文 lang=en，H1 “Luhn Validator”，title “Luhn Validator | Gloss Tools”，description “Validate a number's Luhn check digit or generate one locally, with a digit-by-digit breakdown and informational card-brand detection; numbers are never sent or stored.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。Luhn 檢查怎麼算？自右起偶數位置的數字加倍（大於 9 減 9），全部貢獻值相加，總和能被 10 整除即通過。例如 79927398713 的總和是 70，所以通過。 / How does the Luhn check work? Double every second digit from the right (subtracting 9 when the result exceeds 9), add all contributions, and the number passes when the total is a multiple of 10. For example, 79927398713 totals 70, so it passes.
- FAQ。通過檢查代表卡片是真的嗎？不代表。通過只表示數字抄寫格式自洽，不代表卡片或帳號存在或可用；本工具不查詢任何銀行資料。 / Does passing mean the card is real? No. Passing means only that the digits are structurally consistent; it does not mean a card or account exists or can be used, and this tool never queries bank data.
- FAQ。哪些錯誤抓不到？所有單一位數錯誤都抓得到，相鄰兩位對調幾乎都抓得到，唯獨 09 與 90 互換抓不到（兩者貢獻相同）。 / Which errors slip through? Every single-digit error is caught, and nearly every adjacent transposition is caught, except swapping 09 with 90, whose contributions are identical.
- FAQ。卡別辨識準嗎？卡別依公開 IIN 前綴表辨識、僅供參考；發卡機構可新增範圍，不在表內的號碼會顯示未辨識，長度不符也不影響 Luhn 判定。 / Is brand detection authoritative? Brands are identified from a published IIN prefix table for reference only; issuers can add ranges, unlisted numbers show as unrecognized, and a length mismatch does not change the Luhn verdict.
- FAQ。可以輸入真實卡號嗎？本工具僅在本機以 Luhn 公式檢查號碼的檢核碼結構，號碼不會傳送或儲存；通過 Luhn 檢查只表示數字抄寫格式正確，不代表卡片或帳號真實存在或可用。請勿在不信任的網站輸入真實卡號。 / Can I enter a real card number? This tool checks only the Luhn check-digit structure locally in your browser; numbers are never transmitted or stored. Passing the Luhn check means only that the digits are structurally consistent, not that a card or account exists or can be used. Never enter a real card number on a site you do not trust.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://luhn-validator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/luhn-validator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
