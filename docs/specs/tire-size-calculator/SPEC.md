# 輪胎尺寸計算 / Tire Size Calculator

**文件草案，產品檢查 NOT_RUN** · `spec-tire-size-calculator-20261130`

## goal

車主或準車主在手機或桌機上，手邊有胎壁上的規格字串（例如 `205/55R16`），想在換胎或升級輪圈前先知道：這條胎的理論直徑、周長、每公里轉數是多少；換成另一規格後直徑差多少百分比、時速表會差多少、離地高變多少。成功結果是輸入一或兩個規格字串後，立即得到可核對的尺寸數字與差異判讀，不需查表或手算。

與既有功能的差異：`car-depreciation-calculator` 算車輛殘值，不處理輪胎幾何；本工具只做規格字串的幾何換算與新舊比較，不估價、不查車型配適表。

## scope

MVP 必做：

- 解析單一規格字串，輸出胎壁高、總直徑（mm 與 inch）、周長、每公里轉數。
- 可選輸入新規格，輸出新胎同組尺寸、直徑差百分比、判讀帶、離地高變化；可選輸入表速，輸出換胎後實際速度。
- 雙語（zh-Hant / en）介面、錯誤訊息與 FAQ；可下載 JSON 報告 `tire-size-report.json`。

非目標：

- 不判斷某規格是否適合特定車型、輪圈寬度、ET 值、煞車或懸吊干涉；不查荷重指數與速度等級表（規格字串中的荷重/速度碼不在文法內，見 inputsOutputs）。
- 不模擬胎壓、載重、磨耗、溫度對實際滾動周長的影響；所有輸出為名義尺寸的理論值。
- 不做胎壓建議、定位或里程校正服務；判讀帶僅為本工具固定的呈現分類，不是法規門檻。
- 不連網、不儲存輸入、不上傳。

範圍界線：寬度 125–395 mm、扁平比 20–85、輪圈 10–24 inch（含半吋）；表速 0–300 km/h。超出者以錯誤回報，不截斷、不猜測。

## userFlow

1. 使用者開啟頁面，看到預填範例 `205/55R16`（目前規格）與空白的新規格、表速欄位，可直接按計算看範例結果。
2. 使用者改目前規格（必填）；想比較時填新規格；想看時速誤差時填表速（km/h）。
3. 按計算：驗證通過則顯示目前胎尺寸卡；有新規格時再顯示新胎尺寸卡與比較區（直徑差、判讀帶、離地高變化、實際速度）。結果區固定顯示免責聲明（見 inputsOutputs 逐字文本）。
4. 驗證失敗：顯示第一個錯誤（欄位與原因，雙語），舊結果與下載立即失效（dirty），不保留舊數字。
5. 修改任一欄位後狀態變 dirty，必須重新計算才有新結果；重設回到預填範例與 idle 狀態。
6. 下載：成功狀態下可下載 `tire-size-report.json`；dirty/error/cancelled 狀態不可下載。
7. 取消進行中的計算後，晚到的舊世代結果不得復活；新工作出錯後，舊工作的晚到成功不得覆蓋目前錯誤（controller 案例釘定）。

## inputsOutputs

欄位順序固定：`currentSize`、`newSize`、`indicatedSpeedKmh`。三欄皆為字串輸入；核心 API 收到非字串、缺欄或多餘欄位回 `SCHEMA`。

| 欄位 | 型別/語法 | 預設 | 必填 | 範圍 |
| --- | --- | --- | --- | --- |
| currentSize | 規格字串（見文法） | `205/55R16`（頁面預填） | 是 | 見分量範圍 |
| newSize | 規格字串或空字串 | 空（單一模式） | 否 | 同上 |
| indicatedSpeedKmh | `^\d+(\.\d)?$` 或空字串 | 空（不算實際速度） | 否 | 0–300 |

規格字串文法（先去除前後 ASCII 空格，再比對）：`^(\d{3})/(\d{2})[Rr](\d{2}(\.\d)?)$`。

- 第 1 組：斷面寬 mm，整數 125–395。
- 第 2 組：扁平比 %（胎壁高佔寬度百分比），整數 20–85。
- 第 3 組：輪圈直徑 inch，10–24，可含一位小數（半吋如 `17.5`）。
- `R` 為輻射層代號，本工具不使用其數值意義；小寫 `r` 接受並正規化為 `R`。正規化回顯格式：`<寬>/<扁平比>R<輪圈>`，輪圈整數不帶小數點（如 `16`），半吋帶一位小數（如 `17.5`）。
- 荷重指數與速度等級（如 `91V`）不在文法內；含此類尾碼的字串回 `FORMAT`，不默默忽略。

驗證順序（第一個錯誤即回報，欄位順序 currentSize → newSize → indicatedSpeedKmh）：

1. 容量：任一欄位原始長度 > 32 字元（UTF-16 code units）回 `INPUT_LIMIT`（先於文法）。
2. 孤立 surrogate 回 `UNICODE`。
3. 規格欄位：去除前後空格後為空 → currentSize 回 `EMPTY`；newSize 空為合法（單一模式）。不符合文法回 `FORMAT`；符合文法但分量超出範圍回 `RANGE`，並以 `component` 指出 `width`/`aspect`/`rim`（依 width → aspect → rim 順序檢查）。
4. 表速欄位：非空且不符合 `^\d+(\.\d)?$` 回 `FORMAT`；數值 > 300 回 `RANGE`（`component` 為 null）。

錯誤物件固定形狀：`{"ok": false, "error": {"code": ..., "field": ..., "component": ...}}`。錯誤訊息雙語（zh-Hant / en）：

- EMPTY：「請輸入目前輪胎規格。」/ "Enter the current tire size."
- FORMAT（規格）：「規格格式不正確，請用 205/55R16 這類格式。」/ "Invalid size format. Use a format like 205/55R16."
- FORMAT（表速）：「表速請輸入數字（最多一位小數）。」/ "Enter the speed as a number with at most one decimal."
- RANGE（width）：「寬度須介於 125–395 mm。」/ "Width must be between 125 and 395 mm."
- RANGE（aspect）：「扁平比須介於 20–85。」/ "Aspect ratio must be between 20 and 85."
- RANGE（rim）：「輪圈須介於 10–24 inch。」/ "Rim diameter must be between 10 and 24 inches."
- RANGE（表速）：「表速須介於 0–300 km/h。」/ "Speed must be between 0 and 300 km/h."
- INPUT_LIMIT：「輸入太長（上限 32 字元）。」/ "Input is too long (32 characters max)."
- UNICODE：「輸入含有無法處理的字元。」/ "Input contains characters that cannot be processed."
- SCHEMA：「輸入格式不正確。」/ "The input is malformed."

成功輸出固定形狀（欄位順序即報告順序）：

```json
{"ok": true, "result": {
  "current": {"size": "205/55R16", "widthMm": 205, "aspectPercent": 55, "rimInches": "16",
    "sidewallMm": "112.8", "diameterMm": "631.9", "diameterInches": "24.88",
    "circumferenceMm": "1985.2", "revolutionsPerKm": "503.7"},
  "comparison": null,
  "disclaimerZh": "…", "disclaimerEn": "…"}}
```

- `widthMm`、`aspectPercent` 為整數；`rimInches` 為正規化字串；其餘尺寸為十進字串（捨入規則見 implementation）。
- 有新規格時 `comparison` 為 `{"new": {同 current 形狀}, "diameterDiffPercent": "0.38", "verdict": "within-1", "groundClearanceChangeMm": "1.2", "actualSpeedKmh": "100.4"}`；未填表速時 `actualSpeedKmh` 為 null。無新規格時 `comparison` 為 null。
- `diameterDiffPercent` 與 `groundClearanceChangeMm` 為帶正負號語意的十進字串：負值帶 `-`，零固定寫 `0.00`/`0.0`（不寫 `-0.00`）。
- `verdict` 依未捨入直徑差絕對值：≤1% 為 `within-1`；>1% 且 ≤3% 為 `caution-3`；>3% 為 `exceed-3`。判讀文字雙語：within-1「直徑差在 1% 內」/ "Diameter difference within 1%"; caution-3「直徑差介於 1%–3%，請留意時速表與系統校正」/ "Diameter difference between 1% and 3%; check speedometer and system calibration"; exceed-3「直徑差超過 3%，不建議直接更換」/ "Diameter difference over 3%; not recommended as a direct replacement"。

免責聲明逐字釘定（結果區、報告欄位、FAQ 三處完全一致）：

- zh：「本工具依輪胎規格字面尺寸計算理論直徑、周長與時速表誤差，實際尺寸會因廠牌、胎壓、載重與磨耗而不同；結果不構成改裝或選購建議，換胎前請查車主手冊與專業店家意見。」
- en："This tool computes theoretical diameter, circumference, and speedometer error from the nominal tire size. Actual dimensions vary by brand, inflation pressure, load, and wear. The result is not fitment or purchase advice; check the owner's manual and a professional shop before changing tires."

報告下載：檔名固定 `tire-size-report.json`，內容為正規化輸入回顯與成功結果的合併物件，欄位順序固定：`currentSize`、`newSize`、`indicatedSpeedKmh`（皆正規化後字串，表速空為 `""`）、`current`、`comparison`、`disclaimerZh`、`disclaimerEn`。序列化為 UTF-8 JSON、兩空格縮排、結尾換行；同一輸入必須產生逐位元組相同檔案。

介面標籤雙語：目前規格/Current size、新規格（選填）/New size (optional)、表速 km/h（選填）/Indicated speed km/h (optional)、計算/Calculate、重設/Reset、下載報告/Download report、胎壁高/Sidewall height、總直徑/Overall diameter、周長/Circumference、每公里轉數/Revolutions per km、直徑差/Diameter difference、離地高變化/Ground clearance change、實際速度/Actual speed。

資料生命週期：輸入只存在頁面記憶體；不寫 storage、不進 URL、不上傳；離頁即丟棄。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/tire-size-calculator/`。依實作清單版面：`public/js/core/` 放純驗證、精確有理數運算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/app.js` 管事件、狀態與安全 DOM。`public/index.html` 與 `public/en/index.html` 為兩個靜態入口。`scripts/` 只做可重現 preview build、靜態 check 與 loopback serve，不取線上檔、不發布。

計算定義（2026-11-30 查證公開來源：規格字串三段意義與直徑公式見 TireSizeStudio 與 SnappyAutoTire 的規格解說；±3% 為輪胎廠 plus-sizing 指引的常見容忍帶，非法規門檻，見 SidewallMath 引 Continental 技術通告與 Rimlist plus-sizing 指引）：

- 胎壁高 sidewallMm = widthMm × aspectPercent ÷ 100（精確有理數，分母 100）。
- 輪圈 mm = rimInches × 25.4（1 inch = 25.4 mm 精確定義；rim 以十分之一 inch 整數表示時，輪圈 mm 為百分之一 mm 整數）。
- 總直徑 diameterMm = 輪圈 mm + 2 × 胎壁高（精確有理數；以百分之一 mm 整數運算：diameter100 = rimTenths × 254 + 2 × widthMm × aspectPercent）。
- 直徑 inch = diameterMm ÷ 25.4（精確有理數）。
- 周長 circumferenceMm = π × diameterMm；π 釘定為 3.141592653589793。周長與每公里轉數以此 π 計算後捨入；實作須以十進字串做 half-up（見下），且測試須確認每個 fixture 的未捨入值距捨入邊界 > 0.001，避免浮點誤差翻轉。
- 每公里轉數 revolutionsPerKm = 1,000,000 ÷ circumferenceMm（以未捨入周長計算）。
- 直徑差 diameterDiffPercent = (newDiameter − currentDiameter) ÷ currentDiameter × 100（精確有理數，π 不參與）。
- 離地高變化 = (newDiameter − currentDiameter) ÷ 2（精確有理數）。
- 實際速度 actualSpeedKmh = 表速 × newDiameter ÷ currentDiameter（精確有理數；周長比等於直徑比，π 消去）。新胎較大時實際速度高於表速；較小時低於表速。

捨入：全部輸出時才捨入、half-up（四捨五入，恰半進位）：sidewallMm、diameterMm、circumferenceMm、revolutionsPerKm、groundClearanceChangeMm、actualSpeedKmh 至小數 1 位；diameterInches、diameterDiffPercent 至小數 2 位。判讀帶以未捨入直徑差判定。負值捨入以絕對值 half-up 後加負號；捨入後為零時不帶負號。

確定性：核心為純函數，host 時區與 locale 不影響結果；無隨機。Controller 以工作世代號管理 dirty/cancel/late-result，行為由 controller fixtures 釘定。輸入以 textContent/value 處理，不當標記、selector、href 或檔名；禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。CSP：default-src 'none'、script-src 'self'、style-src 'self'、img-src 'self'、connect-src 'none'、object-src 'none'、base-uri 'none'、form-action 'none'、frame-ancestors 'none'；另設 nosniff、no-referrer。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算輪胎尺寸」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、規格分量錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。21 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `single-standard` | 單一規格 205/55R16 基本輸出 |
| `compare-plus-one` | 205/55R16 換 225/45R17，直徑差在 1% 內 |
| `compare-smaller` | 195/65R15 換 205/55R16，新胎較小，實際速度低於表速 |
| `compare-caution` | 直徑差落在 1%–3% 警示帶 |
| `compare-exceed` | 直徑差超過 3%，離地高變化 half-up 邊界 |
| `compare-identical` | 新舊同規格，差值全為零 |
| `single-suv` | 休旅規格 265/70R17 |
| `half-inch-rim` | 輪圈半吋 225/65R17.5 |
| `normalized-input` | 前後空白與小寫 r 正規化 |
| `min-boundary` | 三個分量下限 125/20R10 |
| `max-boundary` | 三個分量上限 395/85R24 |
| `compare-no-speed` | 比較模式未填表速，實際速度為 null |
| `empty-current` | 目前規格空白 |
| `bad-format` | 分隔符錯誤 |
| `width-range` | 寬度低於下限 |
| `aspect-range` | 扁平比高於上限 |
| `rim-range` | 輪圈高於上限 |
| `new-size-error-first` | 新規格錯誤且表速也錯誤，先報新規格 |
| `speed-format` | 表速非數字 |
| `speed-range` | 表速超過 300 |
| `input-too-long` | 規格字串超過 32 字元先報容量 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證胎壁高恰半捨入（112.75→112.8、101.25→101.3）、判讀帶邊界（未捨入差恰 1.00% 與 3.00%）、周長捨入邊界距離、表速 0 與 300、輪圈 10 與 24、荷重尾碼 `205/55R16 91V` 回 FORMAT。

候選 gate（均 NOT_RUN）

- 於 `tools/tire-size-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「輪胎尺寸計算」，title「輪胎尺寸計算｜Gloss Tools」，description「輸入輪胎規格，計算理論直徑、周長與換胎後的時速表誤差。」。英文 lang=en，H1 "Tire Size Calculator"，title "Tire Size Calculator | Gloss Tools"，description "Enter a tire size to compute theoretical diameter, circumference, and speedometer error after a size change."。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。直徑差多少算安全？本工具以 1% 與 3% 分帶呈現，3% 是輪胎廠 plus-sizing 指引的常見容忍帶，不是法規門檻；換胎仍須查車主手冊。 / How much diameter difference is acceptable? This tool bands differences at 1% and 3%; 3% is a common tolerance in tire-maker plus-sizing guidance, not a legal threshold. Always check the owner's manual.
- FAQ。實際速度怎麼算？表速乘以新舊直徑比；新胎較大時實際速度高於表速。 / How is actual speed computed? Indicated speed times the new-to-old diameter ratio; a larger tire makes actual speed higher than indicated.
- FAQ。為什麼算出的尺寸和實胎量測不同？本工具用規格字面尺寸，實際尺寸因廠牌、胎壓、載重與磨耗而異。免責聲明逐字同 inputsOutputs。 / Why do results differ from a measured tire? This tool uses nominal size markings; actual dimensions vary by brand, pressure, load, and wear. The disclaimer is reproduced verbatim from inputsOutputs.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://tire-size-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/tire-size-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
