# 座標距離計算 / Coordinate Distance Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-coordinate-distance-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有兩個地點的經緯度，想知道兩點沿地球表面的最短距離與從起點出發的初始方向，不想打開地圖軟體或查公式。

- 桌面。規劃行程時貼上兩組座標，核對直線距離與大致方位，再決定交通方式。
- 行動。戶外活動前在手機上核對登山口到山屋的直線距離與方位，作為行前估算。

成功結果為可手算複核的公里距離、中央角與 0–360 度初始方位角（附八方位名稱）。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

球面地球模型：半徑固定 6371.0088 km（IUGG 平均半徑 R1 公布值 6371.0087714 km 四捨五入至小數 4 位，2026-11-30 查核），haversine 公式算中央角與大圓距離，球面三角公式算初始方位角。非目標為橢球測地線、道路／航線距離、海拔與地形修正、地址查詢、即時定位、磁偏角修正；方位角為真北起算。

與近似工具的實質差異：

- [map-scale-calculator](../map-scale-calculator/SPEC.md) 是地圖比例尺與實際距離的換算（圖面距離 × 比例），輸入不含經緯度；本工具由兩組經緯度算球面距離與方位，不處理圖面量測。
- time-zone-converter 處理時區時刻換算，與座標幾何無關。

判定規則由本文定義，無線上資料或外部服務依賴。球面近似與橢球測地線的差異約在 0.3% 量級，免責聲明逐字揭露（見 inputsOutputs）。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「起點緯度、起點經度 / Start latitude and longitude」
- 欄位或說明「訖點緯度、訖點經度 / End latitude and longitude」
- 「計算距離與方位 / Calculate distance and bearing」是主要操作。「交換起訖點 / Swap points」互換兩組座標並使舊結果失效。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「大圓距離與初始方位 / Great-circle distance and initial bearing」先摘要再列細節。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變（含交換起訖點），立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。方位角為 null 時顯示固定說明文字（同點／對蹠點）。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"lat1":"25.033","lon1":"121.565","lat2":"22.616","lon2":"120.313"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null。JSON fixture 即介面。

- 四欄皆為必填十進位度數字串：lat1、lon1、lat2、lon2，驗證順序即此順序。文法：可選負號、整數部為 `0` 或非零開頭數字、可選小數部 1–6 位；無空白、無正號、無指數、無千分位。raw 每欄最多 12 個 UTF-16 code units。
- 範圍：緯度 −90 至 90 度，經度 −180 至 180 度（含端點）。內部以整數微度（度 × 1,000,000）精確解析，文法上限 6 位小數保證整數解析無誤差。

先容量、再 surrogate、再該欄文法與範圍，逐欄依 lat1、lon1、lat2、lon2 順序，第一個錯誤即整份失敗。錯誤碼：raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE、空字串 EMPTY、文法不合 FORMAT、超出範圍 RANGE。整份失敗回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

計算（φ 為緯度、λ 為經度，皆弧度；Δλ 先以整數微度正規化至 (−180°, 180°]，即 Δλ ≤ −180° 時加 360°、Δλ > 180° 時減 360°）：

1. 同點判定（整數微度精確比較）：φ1=φ2 且 Δλ=0，或兩點同為北極（φ=90°）或同為南極（φ=−90°）。對蹠判定：φ2=−φ1 且 |Δλ|=180°，或一點北極另一點南極。
2. a = sin²(Δφ/2) + cosφ1·cosφ2·sin²(Δλ/2)，a 夾至 [0,1]。中央角 c = 2·atan2(√a, √(1−a))；同點 c=0，對蹠 c=π（不經浮點 atan2）。
3. 距離 d = R·c，R = 6371.0088 km。弧度換算固定為微度 × π / 180,000,000（π 為宿主 Math.PI 雙精度值）。
4. 初始方位角 θ = atan2(sinΔλ·cosφ2, cosφ1·sinφ2 − sinφ1·cosφ2·cosΔλ)，轉度後以 (θ+360) mod 360 正規化至 [0,360)。同點或對蹠時 θ 無定義：initialBearingDeg=null、compassZh=null、compassEn=null，bearingStatus 分別為 SAME_POINT、ANTIPODAL；其餘 bearingStatus=OK。極點出發的方位角依上式計算（例如北極至赤道 0° 經線為 180.00）。
5. 八方位由未捨入 θ 決定：index = floor(((θ+22.5) mod 360)/45)，對照表固定為 0 北/N、1 東北/NE、2 東/E、3 東南/SE、4 南/S、5 西南/SW、6 西/W、7 西北/NW。
6. 捨入一律 half-up、只在輸出時套用：以雙精度值展開至小數 20 位的十進字串做 half-up。distanceKm 小數 3 位、distanceM 整數（由未捨入公里值 ×1000 後捨入）、centralAngleDeg 小數 4 位、initialBearingDeg 小數 2 位。方位角捨入後若為 360.00 顯示 0.00（正規化在捨入前完成，捨入結果 360.00 固定改寫為 0.00，八方位仍由未捨入值決定）。
7. 結果欄位順序固定：lat1、lon1、lat2、lon2（正規回顯：去除小數尾零，−0 回顯 0）、distanceKm、distanceM、centralAngleDeg、initialBearingDeg、compassZh、compassEn、bearingStatus、disclaimerZh、disclaimerEn。數值皆為字串，null 為 JSON null。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以球面地球（半徑 6371.0088 公里）計算大圓距離與初始方位角，結果為估算值，不考慮地球橢球形狀、地形與高度，不得作為導航、測量或安全決策依據。」
- disclaimerEn："This tool calculates great-circle distance and initial bearing on a spherical Earth (radius 6371.0088 km). Results are estimates that ignore the Earth's ellipsoidal shape, terrain, and altitude, and must not be used for navigation, surveying, or safety decisions."

固定下載 `coordinate-distance-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/coordinate-distance-calculator/`。`public/js/core/coordinate-distance.mjs` 放純驗證、微度解析、haversine 與方位角計算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 三角函數使用宿主 Math.sin/cos/atan2/sqrt 雙精度；同點與對蹠以整數微度判定先行，不依賴浮點容差。輸出捨入依 inputsOutputs 的十進字串 half-up，跨引擎差異僅可能出現在捨入邊界 1e-12 量級，fixtures 刻意避開此類邊界（見 AUTHOR-CHECK）。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算距離與方位」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、同點／對蹠／換日線／極點和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改、交換起訖點和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。19 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `equator-east-1deg` | 赤道向東 1 度，距離 R·π/180、方位 90 |
| `equator-north-1deg` | 赤道向北 1 度，方位 0 |
| `equator-west-1deg` | 赤道向西 1 度，方位 270 |
| `meridian-south` | 同經線南行 1 度，方位 180 |
| `same-point` | 同點距離 0、方位 null（SAME_POINT） |
| `antipodal` | 對蹠點距離 πR、方位 null（ANTIPODAL） |
| `dateline-cross` | 跨換日線 Δλ 正規化為 1 度 |
| `north-pole-to-equator` | 北極至赤道，中央角 90 度、方位 180 |
| `pole-to-pole` | 南北極互為對蹠 |
| `diagonal-45` | (0,0)→(45,45)，a=0.25、中央角 60 度 |
| `midlat-60` | (45,0)→(45,90)，中央角 60 度、方位 54.74 |
| `parallel-60` | 緯線 60 度東行 1 度，方位略偏北 89.57 |
| `taipei-kaohsiung` | 台北→高雄一般案例，方位西南 |
| `lat-out-of-range` | 緯度 90.000001 超界 RANGE |
| `lon-format` | 經度含逗號 FORMAT |
| `empty-lat2` | 空欄 EMPTY |
| `too-many-decimals` | 小數 7 位 FORMAT |
| `input-limit` | raw 13 字元 INPUT_LIMIT |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（±90、±180）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證同點距離 0、對蹠距離 πR、Δλ 正規化兩端、方位角 0/90/180/270 四正向、交換起訖點後方位角依公式重算（不保證差 180 度）。

候選 gate（均 NOT_RUN）

- 於 `tools/coordinate-distance-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「座標距離計算」，title「座標距離計算｜Gloss Tools」，description「輸入兩組經緯度，計算球面大圓距離、中央角與初始方位角。」。英文 lang=en，H1 “Coordinate Distance Calculator”，title “Coordinate Distance Calculator | Gloss Tools”，description “Enter two latitude/longitude points to get the great-circle distance, central angle, and initial bearing.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。距離是直線還是道路距離？這是球面大圓距離（地表最短路徑），不是道路距離。 / Is this road distance? No, it is the great-circle distance along the Earth's surface, not a road route.
- FAQ。為什麼方位角會隨路徑改變？本工具給的是起點的初始方位角，大圓路徑上航向會逐漸改變。 / Why does the bearing change along the route? This tool gives the initial bearing at the start point; heading changes gradually along a great-circle path.
- FAQ。本工具以球面地球（半徑 6371.0088 公里）計算大圓距離與初始方位角，結果為估算值，不考慮地球橢球形狀、地形與高度，不得作為導航、測量或安全決策依據。 / This tool calculates great-circle distance and initial bearing on a spherical Earth (radius 6371.0088 km). Results are estimates that ignore the Earth's ellipsoidal shape, terrain, and altitude, and must not be used for navigation, surveying, or safety decisions.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://coordinate-distance.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/coordinate-distance-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
