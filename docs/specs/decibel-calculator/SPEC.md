# 分貝計算 / Decibel Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-decibel-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手上有聲音的聲強（W/m²）、聲壓（Pa）或分貝位準，想互相換算、把多個音源的位準合成、或理解「相差幾 dB」代表多少倍：音響工程師在現場量到聲壓 1 Pa，要知道這是約 94 dB；兩台機器各 80 dB 與 70 dB 同時運轉，要確認合成位準不是 150 dB 而是約 80.4 dB；買喇叭時看到「+3 dB」要知道那是功率加倍、不是響度加倍。本工具在空氣中以固定參考值換算聲強位準與聲壓位準，合成多個互不相關音源的位準，並把位準差換算為聲強倍率、聲壓倍率與約略響度倍率，同時給出常見聲音對照與聽力安全方向提示。

- 桌面。設計或教學時在電腦上輸入聲壓 1 Pa，確認 93.98 dB、等值聲強 0.0025 W/m²，再對照常見聲音表。
- 行動。在現場用手機輸入兩個音源的位準，立刻看到合成位準與比最吵音源高多少。

成功結果為可手算複核的位準與倍率，且參考值、捨入與安全提示的判定規則固定。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

本工具只處理**空氣中**的未加權聲學位準。參考值依 ISO 1683:2015《Acoustics — Preferred reference values for acoustical and vibratory levels》Table 1（空氣與氣體）：聲壓參考值 p₀＝20 µPa（2×10⁻⁵ Pa）、聲強參考值 I₀＝1 pW/m²（1×10⁻¹² W/m²）。五種模式固定如下：

- `intensity`：輸入聲強 I（W/m²），輸出聲強位準 L_I＝10·log₁₀(I/I₀) 與等值聲壓。
- `pressure`：輸入均方根聲壓 p（Pa），輸出聲壓位準 L_p＝20·log₁₀(p/p₀) 與等值聲強。
- `level`：輸入位準 L（dB），輸出等值聲強 I＝I₀·10^(L/10) 與等值聲壓 p＝p₀·10^(L/20)。
- `add`：輸入 1–16 個互不相關音源的位準，輸出能量合成總位準 L_total＝10·log₁₀(Σ10^(L_i/10))。
- `difference`：輸入位準差 Δ（dB），輸出聲強倍率 10^(Δ/10)、聲壓倍率 10^(Δ/20) 與約略響度倍率 2^(Δ/10)。

等值聲壓／聲強的定義：本工具以位準為橋樑換算（p＝p₀·10^(L/20)、I＝I₀·10^(L/10)），兩參考值在特性阻抗 Z₀＝400 Rayl 時嚴格對應（p₀²/Z₀＝I₀）。實際空氣的 ρc 約 409–413 Rayl，同一平面波的 L_I 與 L_p 因此相差約 0.1–0.14 dB；本工具固定採參考值對應（400 Rayl）並在 FAQ 揭露此差異，不做溫度／氣壓修正。

MVP 必做：五種模式；輸出位準、等值聲強、等值聲壓；合成模式輸出音源數、各音源位準、最吵位準、總位準與高出最吵音源的增量；位準差模式輸出三種倍率；含位準的模式輸出常見聲音對照（固定表，見 inputsOutputs）與安全提示分級（以未捨入位準判定是否達 85 dB 參考線）。非目標為：水中聲學（參考值 1 µPa）、同相（coherent）音源合成（同相兩等強音源為 +6.02 dB，本工具只做互不相關的能量合成並揭露）、A／C 頻率加權與噪音劑量（TWA）計算、距離衰減與聲功率位準（L_W，參考值 1 pW）、頻譜／倍頻程分析、麥克風量測與校準、以及聽力診斷。

與近似工具的實質差異：

- [metronome](../metronome/SPEC.md) 與 tap-tempo 類工具處理節拍速度（BPM）；本工具處理聲學位準的對數換算與合成。
- unit-converter 類工具做線性單位換算；分貝是對數比值，本工具的核心是 10·log₁₀／20·log₁₀ 換算與能量合成，不是單位換算。
- [voltage-drop-calculator](../voltage-drop-calculator/SPEC.md) 處理電線壓降；本工具不處理電學量（電壓比的分貝雖同式，但不在本工具範圍）。

判定規則與數值表由本文固定，來源見 inputsOutputs；無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「計算模式 / Mode」：由聲強換算 / From intensity、由聲壓換算 / From pressure、由位準換算 / From level、合成多個音源 / Add sources、位準差倍率 / Level difference。
- 欄位或說明「聲強（W/m²） / Sound intensity (W/m²)」。
- 欄位或說明「聲壓（Pa，均方根） / Sound pressure (Pa, RMS)」。
- 欄位或說明「位準（dB） / Level (dB)」。
- 欄位或說明「各音源位準（dB，逗號分隔） / Source levels (dB, comma-separated)」。
- 欄位或說明「位準差（dB） / Level difference (dB)」。
- 模式說明文字隨模式切換，逐字固定：intensity「輸入聲強，換算位準與等值聲壓 / Enter intensity to get the level and equivalent pressure」；pressure「輸入均方根聲壓，換算位準與等值聲強 / Enter RMS pressure to get the level and equivalent intensity」；level「輸入位準，換算等值聲強與聲壓 / Enter a level to get the equivalent intensity and pressure」；add「輸入多個互不相關音源的位準，合成總位準 / Enter levels of uncorrelated sources to get the combined level」；difference「輸入位準差，換算聲強、聲壓與約略響度倍率 / Enter a level difference to get intensity, pressure, and approximate loudness ratios」。
- 「計算分貝 / Calculate decibels」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「計算結果 / Result」先顯示主位準，再列等值聲強／聲壓或倍率、常見聲音對照與安全提示。安全提示分級文字逐字固定：below-niosh-rel「低於 85 dB 參考線 / Below the 85 dB reference line」；at-or-above-niosh-rel「達 85 dB 參考線或以上 / At or above the 85 dB reference line」。成功才顯示「下載報告 / Download report」。文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤、欄位及適用列號。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"intensity","intensityWm2":"0.000001","pressurePa":"","levelDb":"","levelsDb":"","deltaDb":""}` 並聚焦首欄。切換模式時，該模式不使用的欄位值立即清空（與核心的 NOT_APPLICABLE 規則一致）。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串，該模式不使用的欄位必須是空字串 `""`。

欄位順序固定：`mode`、`intensityWm2`、`pressurePa`、`levelDb`、`levelsDb`、`deltaDb`。

- `mode`：只能是 `"intensity"`、`"pressure"`、`"level"`、`"add"`、`"difference"`，raw 最多 10 個 UTF-16 code units，其餘 FORMAT。
- `intensityWm2`：聲強，文法 `^(0|[1-9]\d*)(\.\d{1,10})?([eE][+-]?(0|[1-9]\d{0,2}))?$`，raw 最多 24 個 UTF-16 code units。範圍：10⁻¹⁷ ≤ I ≤ 10⁸（以精確十進位值判定；`0` 為 RANGE，對數無定義）。
- `pressurePa`：聲壓，文法同聲強，raw 最多 24 個 UTF-16 code units。範圍：10⁻⁷ ≤ p ≤ 10⁵。
- `levelDb`：位準，文法 `^-?(0|[1-9]\d*)(\.\d{1,4})?$`，raw 最多 12 個 UTF-16 code units。範圍：−50 ≤ L ≤ 200。
- `levelsDb`：音源位準清單，raw 最多 200 個 UTF-16 code units。以逗號 `,` 分隔 1–16 項；每項可有一個前導空格（逗號後），不得有尾隨空格；每項文法同 `levelDb`，範圍 −50 ≤ L_i ≤ 200。項數超過 16 為 ROW_LIMIT（row=null）；空項為 EMPTY（row 為該項 1-based 序號）；文法錯誤為 FORMAT（row 為序號）；超範圍為 RANGE（row 為序號）。
- `deltaDb`：位準差，文法同 `levelDb`，raw 最多 12 個 UTF-16 code units。範圍：−200 ≤ Δ ≤ 200。
- 各模式必填欄位：intensity 為 intensityWm2；pressure 為 pressurePa；level 為 levelDb；add 為 levelsDb；difference 為 deltaDb。其餘欄位必須是 `""`，否則 NOT_APPLICABLE。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再驗證 mode（FORMAT），再依 intensityWm2、pressurePa、levelDb、levelsDb、deltaDb 順序逐欄驗證：不適用欄位非空為 NOT_APPLICABLE；必填欄位依序 EMPTY→FORMAT→RANGE（levelsDb 依序 EMPTY→ROW_LIMIT→逐項 EMPTY→FORMAT→RANGE）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row}}`，row 為 levelsDb 的 1-based 項序號或 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| NOT_APPLICABLE | 此模式不使用此欄，請清空。 | This field is not used in this mode. Clear it. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| ROW_LIMIT | 音源數量超過上限。 | Too many sources. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

計算（double 運算，式子依 JS 左至右求值；log₁₀ 為 Math.log10、次方為 Math.pow；輸入數值為 Number(輸入字串)）：

1. intensity：L ＝ 10 × Math.log10(I / 1e-12)；等值聲壓 p ＝ 2e-5 × Math.pow(10, L / 20)（L 為未捨入值）。
2. pressure：L ＝ 20 × Math.log10(p / 2e-5)；等值聲強 I ＝ 1e-12 × Math.pow(10, L / 10)。
3. level：L 為輸入值；I ＝ 1e-12 × Math.pow(10, L / 10)；p ＝ 2e-5 × Math.pow(10, L / 20)。
4. add：S ＝ Σ Math.pow(10, L_i / 10)（依輸入順序累加）；L_total ＝ 10 × Math.log10(S)；loudest ＝ max(L_i)（精確輸入值）；increase ＝ L_total − loudest（未捨入）；等值聲強／聲壓以 L_total 代入第 3 點公式。兩等強音源時 increase ＝ 10·log₁₀(2) ＝ 3.01029995664（顯示 3.01）。
5. difference：intensityRatio ＝ Math.pow(10, Δ / 10)；pressureRatio ＝ Math.pow(10, Δ / 20)；loudnessRatioApprox ＝ Math.pow(2, Δ / 10)。響度倍率為感知近似（Stevens 響度冪定律 N ∝ I^0.3 的常用近似：+10 dB 約兩倍響），不是物理定律，欄位名與畫面標籤必須標示「約略 / approximate」。
6. 常見聲音對照：以未捨入位準 L（add 模式用 L_total）查下表，取表值 ≤ L 的最大一列；L ＜ 0 時為 null。表值與英文標籤逐字取自 MSD Manual Professional Edition「Sound Levels」表（2026-12-21 查核）；中文標籤為本工具譯文。該表原註明部分數值為 dB SPL、部分為峰值或 A 加權值，本工具僅作方向對照並在 FAQ 揭露。

| levelDb | labelZh | labelEn |
| --- | --- | --- |
| 0 | 人耳可聽見的最微弱聲音 | Faintest sound heard by human ear |
| 30 | 耳語、安靜的圖書館 | Whisper, quiet library |
| 60 | 一般談話、縫紉機、打字機 | Normal conversation, sewing machine, typewriter |
| 90 | 割草機、工坊工具、卡車交通 | Lawnmower, shop tools, truck traffic |
| 100 | 電鋸、氣動鑽、雪地摩托車 | Chain saw, pneumatic drill, snowmobile |
| 115 | 噴砂、吵鬧的音樂會、汽車喇叭 | Sandblasting, loud concert, automobile horn |
| 140 | 槍口爆音、噴射引擎 | Gun muzzle blast, jet engine |

7. 安全提示分級：以未捨入位準判定，L ≥ 85 為 `"at-or-above-niosh-rel"`，其餘為 `"below-niosh-rel"`。85 dB 參考線來自 CDC/NIOSH 建議暴露上限（REL）85 dBA、8 小時時間加權平均、3 dB 交換率（2026-12-21 查核 CDC NIOSH 噪音頁面）。本工具位準未加權且非 8 小時平均，分級僅供方向參考，不得宣稱為合規判定；safetyNoteZh／safetyNoteEn 逐字固定如下，結果區與報告一致：
   - safetyNoteZh：「NIOSH 建議暴露上限為 85 dBA（A 加權、8 小時時間加權平均）；本工具的位準未加權且非 8 小時平均，此提示僅供方向參考。」
   - safetyNoteEn："The NIOSH recommended exposure limit is 85 dBA (A-weighted, 8-hour time-weighted average); this tool's levels are unweighted and not 8-hour averages, so this indication is orientation only."
8. 捨入與輸出：捨入只在輸出時套用，各輸出獨立從未捨入值捨入。
   - 位準（levelDb、totalLevelDb、increaseOverLoudestDb）：小數 2 位，Number.prototype.toFixed(2) 語義（對 double 精確值取最近、恰中點取大者）；結果為 `"-0.00"` 時正規化為 `"0.00"`。
   - 輸入直接給出的位準回顯（level 模式的 levelDb、add 模式的 sourceLevelsDb 與 loudestLevelDb、difference 模式的 deltaDb）：以精確十進位 half-up（遠離零）格式化至小數 2 位（輸入至多 4 位小數，以整數運算：縮放 10000 後 (abs＋50)÷100 向下取整再套符號；`"-0.00"` 正規化為 `"0.00"`）。計算一律使用未捨入輸入值。
   - 聲強、聲壓與倍率（intensityWm2、pressurePa、intensityRatio、pressureRatio、loudnessRatioApprox）：6 位有效數字，Number.prototype.toPrecision(6) 語義，之後正規化：指數形式（指數 < −6 或 ≥ 6）寫為 `m.dddddeX`（X 無正號、無前導零），小數部分去除尾隨零與尾隨小數點；固定形式去除尾隨零與尾隨小數點。例：1e-12 輸出 `"1e-12"`、2e-5 輸出 `"0.00002"`、0.35565588 輸出 `"0.355656"`、10 輸出 `"10"`。輸入直接給出的聲強／聲壓同樣以此格式回顯其精確輸入值。
   - 結果欄位順序固定。intensity／pressure／level 模式：mode、levelDb、intensityWm2、pressurePa、referenceExample、safetyBand、safetyNoteZh、safetyNoteEn、disclaimerZh、disclaimerEn。add 模式：mode、sourceCount（整數）、sourceLevelsDb（字串陣列）、loudestLevelDb、totalLevelDb、increaseOverLoudestDb、intensityWm2、pressurePa、referenceExample、safetyBand、safetyNoteZh、safetyNoteEn、disclaimerZh、disclaimerEn。difference 模式：mode、deltaDb、intensityRatio、pressureRatio、loudnessRatioApprox、disclaimerZh、disclaimerEn。除 sourceCount 與 referenceExample.levelDb 為整數外，數值皆為字串；referenceExample 為 null 或 {levelDb, labelZh, labelEn}（欄位順序固定）。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以空氣中的參考值（聲壓 20 µPa、聲強 1 pW/m²）計算未加權分貝位準，結果僅供學習與估算，不能取代校準過的噪音計量測；手機應用程式的讀值未經校準。NIOSH 建議暴露上限 85 dBA 為 A 加權 8 小時平均，與本工具的未加權瞬時位準不同，本工具的安全提示僅供方向參考。聽力保護決策請諮詢專業人員。」
- disclaimerEn："This tool computes unweighted decibel levels in air using the reference values 20 µPa for sound pressure and 1 pW/m² for sound intensity. Results are for learning and estimation only and do not replace measurements with a calibrated sound level meter; phone app readings are uncalibrated. The NIOSH recommended exposure limit of 85 dBA is an A-weighted 8-hour average, which differs from this tool's unweighted instantaneous levels, so the safety indication here is orientation only. Consult a professional for hearing-protection decisions."

固定下載 `decibel-calculator-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/decibel-calculator/`。`public/js/core/decibel.mjs` 放純驗證、換算、合成與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算分兩層：輸入驗證以精確十進位（BigInt 縮放或等價方法）判定文法、範圍與位準回顯格式化；對數換算以 IEEE-754 double 與 Math.log10／Math.pow 依 inputsOutputs 固定式子與順序計算。常見聲音對照與安全分級以未捨入位準判定。不使用隨機數、不依主機時區或 locale。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算分貝」，畫面和完整報告符合核心 fixtures（含 60+60 合成與 1 Pa 換算），使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、清單列號、負位準、85 分級邊界和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。28 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `intensity-60db` | 聲強 1e-6 W/m² 換算為 60 dB 與等值聲壓 |
| `intensity-reference` | 參考聲強 1e-12 W/m² 為 0 dB |
| `intensity-double` | 聲強加倍為 +3.01 dB |
| `intensity-1wm2` | 聲強 1 W/m² 為 120 dB |
| `intensity-below-reference` | 低於參考值的聲強給負位準且無對照範例 |
| `pressure-1pa` | 聲壓 1 Pa 為 93.98 dB |
| `pressure-threshold` | 參考聲壓 20 µPa 為 0 dB |
| `pressure-20pa` | 聲壓 20 Pa 為 120 dB |
| `level-85` | 85 dB 反推聲強與聲壓且達安全參考線 |
| `level-negative` | 負位準反推且無對照範例 |
| `level-140` | 140 dB 反推聲強 100 與聲壓 200 |
| `level-decimal-echo` | 小數位準輸入以精確十進位進位顯示但以未捨入值計算 |
| `add-two-60` | 兩個 60 dB 音源合成 63.01 dB |
| `add-unequal` | 80 與 70 dB 合成 80.41 dB |
| `add-three-50` | 三個 50 dB 音源合成 54.77 dB |
| `add-ten-40` | 十個 40 dB 音源合成 50 dB |
| `add-single-75` | 單一音源合成位準不變 |
| `difference-10` | 相差 10 dB 為聲強 10 倍、聲壓 3.16228 倍、響度約 2 倍 |
| `difference-3` | 相差 3 dB 的三種倍率 |
| `difference-6` | 相差 6 dB 的三種倍率 |
| `difference-negative-20` | 相差 -20 dB 為聲強百分之一、聲壓十分之一 |
| `intensity-zero` | 聲強為零無對數定義 |
| `pressure-format` | 聲壓含逗號不合文法 |
| `level-range` | 位準超過 200 上限 |
| `add-item-range` | 合成清單第二項超出範圍並回列號 |
| `add-empty-item` | 合成清單有空項並回列號 |
| `not-applicable` | 聲強模式填了聲壓 |
| `delta-format` | 位準差含字母不合文法 |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（聲強 1e8、聲壓 1e5、位準 200、清單 16 項、位準差 ±200）、剛好超限（聲強 0、聲強 1e9、位準 200.0001、清單 17 項）、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證合成的順序不影響總位準（交換兩項總位準相同）、位準 84.9999 分級為 below、85.0000 分級為 at-or-above、對照範例在位準恰為表值時取該列、聲強→位準→聲強往返在 6 位有效數字下回到原值。

候選 gate（均 NOT_RUN）

- 於 `tools/decibel-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「分貝計算」，title「分貝計算｜Gloss Tools」，description「在空氣中以 20 µPa 與 1 pW/m² 參考值換算聲強、聲壓與分貝位準，合成多個音源並換算位準差倍率。」。英文 lang=en，H1 “Decibel Calculator”，title “Decibel Calculator | Gloss Tools”，description “Convert sound intensity, pressure, and decibel levels in air with the 20 µPa and 1 pW/m² references, combine sources, and turn level differences into ratios.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。兩個 60 dB 的音源為什麼是 63 dB 不是 120 dB？分貝是對數，互不相關的音源以能量相加：總位準＝10·log₁₀(10⁶＋10⁶)＝63.01 dB。能量加倍就是 +3.01 dB。 / Why do two 60 dB sources give 63 dB, not 120 dB? Decibels are logarithmic; uncorrelated sources add by energy: total = 10·log₁₀(10⁶ + 10⁶) = 63.01 dB. Doubling the energy adds 3.01 dB.
- FAQ。+3 dB 和 +10 dB 有什麼不同？+3.01 dB 是聲強（能量）加倍；+10 dB 是聲強 10 倍，聽起來約兩倍響。響度倍率是感知近似，不是物理定律。 / What is the difference between +3 dB and +10 dB? +3.01 dB doubles the intensity (energy); +10 dB is ten times the intensity and sounds roughly twice as loud. The loudness ratio is a perceptual approximation, not a physical law.
- FAQ。聲強位準和聲壓位準為什麼會差一點？兩參考值在阻抗 400 Rayl 時嚴格對應；實際空氣約 409–413 Rayl，同一聲波的兩種位準差約 0.1–0.14 dB。本工具固定採參考值對應，不做溫度修正。 / Why can intensity level and pressure level differ slightly? The two references correspond exactly at an impedance of 400 Rayl; real air is about 409–413 Rayl, so the two levels for the same wave differ by about 0.1–0.14 dB. This tool uses the reference correspondence and applies no temperature correction.
- FAQ。常見聲音對照表準確嗎？對照表取自 MSD Manual 的 Sound Levels 表，該表混用 dB SPL、峰值與 A 加權值，實際位準隨距離與環境變化，僅供方向對照。 / How accurate is the common-sounds table? It comes from the MSD Manual Sound Levels table, which mixes dB SPL, peak, and A-weighted values; real levels vary with distance and setting, so it is orientation only.
- FAQ。本工具以空氣中的參考值（聲壓 20 µPa、聲強 1 pW/m²）計算未加權分貝位準，結果僅供學習與估算，不能取代校準過的噪音計量測；手機應用程式的讀值未經校準。NIOSH 建議暴露上限 85 dBA 為 A 加權 8 小時平均，與本工具的未加權瞬時位準不同，本工具的安全提示僅供方向參考。聽力保護決策請諮詢專業人員。 / This tool computes unweighted decibel levels in air using the reference values 20 µPa for sound pressure and 1 pW/m² for sound intensity. Results are for learning and estimation only and do not replace measurements with a calibrated sound level meter; phone app readings are uncalibrated. The NIOSH recommended exposure limit of 85 dBA is an A-weighted 8-hour average, which differs from this tool's unweighted instantaneous levels, so the safety indication here is orientation only. Consult a professional for hearing-protection decisions.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://decibel-calculator.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/decibel-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
