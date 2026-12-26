# 電線壓降計算 / Voltage Drop Calculator

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-voltage-drop-calculator-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

安裝或維修人員手上有電源電壓、負載電流、單程線路長度與預計使用的導體材質和截面積，想在施工前先估算負載端會損失多少電壓、剩多少電壓可用，並判斷這段線路是否落在常見的 3%／5% 壓降建議內。

- 桌面。設計或估價時在電腦上輸入 220 V、16 A、30 m、銅 2.5 mm²，核對壓降百分比與符合 3% 建議的最小截面積，再決定線材規格。
- 行動。現場在手機上輸入直流 12 V、5 A、10 m，立刻看到負載端只剩多少電壓，不必查表心算。

成功結果為可手算複核的壓降（V 與 %）、負載端電壓、線路功率損失、3%／5% 最長單程距離、評估結論與符合 3% 建議的最小截面積。資料只保留在目前頁面草稿，不上傳、不儲存。

## scope

固定模型：導體電阻取 IEC 60228 Class 2（絞線導體）在 20°C 的最大直流電阻表，依導體溫度以線性係數修正（銅 α20=0.00393/K、鋁 α20=0.00403/K）。壓降公式固定為 ΔV=k·I·L·Zeff，其中直流與單相交流 k=2（去程加回程）、三相交流 k=√3（線電壓壓降）；Zeff 直流為溫度修正後電阻 Rt，交流為 Rt·cosφ+X·sinφ（cosφ 為所填功率因數，sinφ=√(1−cos²φ)，假設落後功率因數，X 為所填每公里電抗）。此式為相量壓降在負載電壓方向的投影近似（BS 7671 Appendix 4 與 AS/NZS 3008.1.1 採用的標準近似式），不是電壓大小差的精確值，SPEC 與 FAQ 明示。電抗由使用者填入（預設 0.080 Ω/km）；X=0 時即純電阻近似，結果仍以同一公式計算並在畫面標示目前 X 值，不另設模式。

評估門檻固定採 NEC 210.19(A) 與 215.2(A) 資訊性註解的建議：單一分路或幹線壓降不超過 3%、幹線加分路合計不超過 5%。依 NEC 90.5(C)，資訊性註解為說明材料、不是強制規定；本工具只計算一段線路，評估結論以「符合 3% 建議／超過 3% 但在 5% 合計預算內／超過 5% 合計預算」三級呈現，並逐字揭露非強制性質（見 inputsOutputs 免責聲明與 FAQ）。部分地區法規或專案規範可能把 3%／5% 訂為強制要求，本工具不判定任何法規符合性。

非目標為載流量（ampacity）選線與溫升判定、短路電流與保護協調、集膚效應與鄰近效應修正（IEC 60287 的 Rac 修正不納入，電阻一律用直流電阻表）、接點與端子電阻、電壓暫降、諧波、領先功率因數的符號區分、AWG 尺寸直接輸入（AWG 換算僅以 FAQ 的固定公式與對照表協助使用者選 mm²）、線材價格與採購建議。

與近似工具的實質差異：

- electricity-cost-calculator 以電價與用電量算電費，不算導體電阻與壓降；本工具不涉及電價，只算一段線路的電壓損失與功率損失。
- resistor-color-code-lookup（同輪規格）以色環查電阻器阻值；本工具的「電阻」是導體每公里電阻，輸入為線路參數而非色環，兩者不重疊。

判定規則由本文定義，電阻表、溫度係數與門檻來源固定於 inputsOutputs，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「電路型式、電源電壓、負載電流 / Circuit type, source voltage and load current」
- 欄位或說明「單程長度、導體材質、截面積、導體溫度 / One-way length, conductor material, size and temperature」
- 欄位或說明「功率因數、電抗（交流） / Power factor and reactance (AC only)」
- 「計算壓降 / Calculate voltage drop」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「壓降、負載電壓與評估 / Voltage drop, load voltage and assessment」先摘要（壓降 V 與 %、負載端電壓、評估結論）再列細節（溫度修正後電阻、有效阻抗、功率損失、最長距離、建議截面積），明細在有 label 的區域呈現。成功才顯示「下載報告 / Download report」。文字可手動選取。
- 電路型式為直流時，功率因數與電抗欄位停用並顯示「直流不適用 / Not applicable for DC」；切回交流時恢復預設功率因數 0.90 與電抗 0.080。材質選鋁時，截面積選項只列 10 mm² 以上；切換材質使目前截面積不可用時，截面積重設為該材質最小可用值並標記 dirty。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。評估結論以文字加符號呈現，不只用顏色區分。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"circuitType":"single-phase","sourceVoltageV":"220","loadCurrentA":"16","oneWayLengthM":"30","conductorMaterial":"copper","wireSizeMm2":"2.5","conductorTempC":"75","powerFactor":"0.90","reactanceOhmPerKm":"0.080"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`circuitType`、`sourceVoltageV`、`loadCurrentA`、`oneWayLengthM`、`conductorMaterial`、`wireSizeMm2`、`conductorTempC`、`powerFactor`、`reactanceOhmPerKm`。

- `circuitType`（必填）：只能是 `"dc"`、`"single-phase"`、`"three-phase"`，raw 最多 12 個 UTF-16 code units。
- `sourceVoltageV`（必填）：電源電壓（伏特；三相為線電壓），文法 `^(0|[1-9]\d*)(\.\d{1,2})?$`，raw 最多 12 個 UTF-16 code units，範圍 1.00–100,000.00 V。內部以整數百分之一伏特精確解析。
- `loadCurrentA`（必填）：負載電流（安培；三相為每相線電流），文法同 sourceVoltageV，raw 最多 12 個 UTF-16 code units，範圍 0.01–10,000.00 A。內部以整數百分之一安培精確解析。
- `oneWayLengthM`（必填）：單程長度（公尺，去程長度；回程由公式係數計入，不可填往返總長），文法同 sourceVoltageV，raw 最多 12 個 UTF-16 code units，範圍 0.01–100,000.00 m。內部以整數公分精確解析。
- `conductorMaterial`（必填）：只能是 `"copper"` 或 `"aluminum"`，raw 最多 8 個 UTF-16 code units。
- `wireSizeMm2`（必填）：截面積標籤，只能是下表 19 個字串之一：`"0.5"`、`"0.75"`、`"1"`、`"1.5"`、`"2.5"`、`"4"`、`"6"`、`"10"`、`"16"`、`"25"`、`"35"`、`"50"`、`"70"`、`"95"`、`"120"`、`"150"`、`"185"`、`"240"`、`"300"`，raw 最多 4 個 UTF-16 code units。鋁導體在 IEC 60228 Class 2 表中自 10 mm² 起才有值；材質為鋁且截面積為 0.5–6 mm² 時整份失敗，錯誤碼 SIZE_UNAVAILABLE。
- `conductorTempC`（必填）：導體溫度（攝氏，整數），文法 `^-?(0|[1-9]\d*)$` 且 `"-0"` 不合文法，raw 最多 4 個 UTF-16 code units，範圍 −20–200。
- `powerFactor`（交流必填）：功率因數大小（落後），文法同 sourceVoltageV，raw 最多 4 個 UTF-16 code units，範圍 0.10–1.00。`circuitType` 為 `"dc"` 時必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE（此適用性檢查先於文法檢查）。
- `reactanceOhmPerKm`（交流必填）：每公里電抗（Ω/km），文法 `^(0|[1-9]\d*)(\.\d{1,3})?$`，raw 最多 5 個 UTF-16 code units，範圍 0.000–2.000。`circuitType` 為 `"dc"` 時必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE（先於文法檢查）。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證 circuitType（EMPTY→FORMAT）、sourceVoltageV（EMPTY→FORMAT→RANGE）、loadCurrentA（EMPTY→FORMAT→RANGE）、oneWayLengthM（EMPTY→FORMAT→RANGE）、conductorMaterial（EMPTY→FORMAT）、wireSizeMm2（EMPTY→FORMAT→SIZE_UNAVAILABLE）、conductorTempC（EMPTY→FORMAT→RANGE）、powerFactor（直流 NOT_APPLICABLE；交流 EMPTY→FORMAT→RANGE）、reactanceOhmPerKm（直流 NOT_APPLICABLE；交流 EMPTY→FORMAT→RANGE）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| SIZE_UNAVAILABLE | 鋁導體截面積自 10 mm² 起才有標準值。 | Aluminium sizes are tabulated from 10 mm² upward. |
| NOT_APPLICABLE | 此欄不適用於直流電路。 | This field does not apply to DC circuits. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

固定電阻表（逐字固定，來源：IEC 60228 Class 2 最大直流電阻，20°C；查核副本 BS EN IEC 60228:2024 Tables 3–4，見 https://mycableengineering.com/conductor-resistance/ ；單位 Ω/km，「—」表示該材質無此尺寸的表列值）：

| 截面積 mm² | 銅（裸銅） | 鋁 |
| --- | --- | --- |
| 0.5 | 36.0 | — |
| 0.75 | 24.5 | — |
| 1 | 18.1 | — |
| 1.5 | 12.1 | — |
| 2.5 | 7.41 | — |
| 4 | 4.61 | — |
| 6 | 3.08 | — |
| 10 | 1.83 | 3.08 |
| 16 | 1.15 | 1.91 |
| 25 | 0.727 | 1.20 |
| 35 | 0.524 | 0.868 |
| 50 | 0.387 | 0.641 |
| 70 | 0.268 | 0.443 |
| 95 | 0.193 | 0.320 |
| 120 | 0.153 | 0.253 |
| 150 | 0.124 | 0.206 |
| 185 | 0.0991 | 0.164 |
| 240 | 0.0754 | 0.125 |
| 300 | 0.0601 | 0.100 |

表中數值為標準規定的最大值（導體電阻不得超過此值），以此計算的壓降為偏保守估計，FAQ 逐字揭露。溫度係數固定：銅 α20=0.00393/K、鋁 α20=0.00403/K（IEC 60228 Annex B 的材料修正關係，同上來源）。溫度修正公式固定：Rt=R20×[1+α20×(t−20)]，t 為所填導體溫度（°C）。

計算（V 為電源電壓、I 為負載電流、L 為單程長度公尺、R20 為上表電阻 Ω/km、Rt 為溫度修正後電阻 Ω/km、X 為所填電抗 Ω/km、cosφ 為所填功率因數；電壓、電流、長度以整數百分之一單位精確解析，R20、α、X、cosφ 為精確十進位值，中間值以至少 15 位有效十進位數字運算，√3 與 sinφ=√(1−cos²φ) 以同精度求值，捨入只在輸出時以 half-up 套用，負值取絕對值 half-up 後保留負號）：

1. Rt=R20×[1+α20×(t−20)]。輸出 resistance20OhmPerKm、resistanceAtTempOhmPerKm 皆 half-up 至小數 4 位的字串。
2. 有效阻抗 Zeff（Ω/km）：直流 Zeff=Rt，sinPhi 為 null；交流 sinPhi=√(1−cos²φ)（half-up 至小數 4 位輸出，計算用未捨入值），Zeff=Rt×cosφ+X×sinPhi。effectiveImpedanceOhmPerKm half-up 至小數 4 位。
3. 係數 k：直流與單相為 2，三相為 √3。壓降 voltageDropV=k×I×(L÷1000)×Zeff，half-up 至小數 2 位。壓降百分比 voltageDropPercent=voltageDropV（未捨入）÷V×100，half-up 至小數 2 位。負載端電壓 loadVoltageV=V−voltageDropV（未捨入），half-up 至小數 2 位；壓降超過電源電壓時 loadVoltageV 為負值，照算不截斷，評估結論必為 exceeds-5。
4. 線路功率損失 powerLossW（僅電阻性損失，電抗不耗能）：直流與單相為 2×I²×Rt×(L÷1000)，三相為 3×I²×Rt×(L÷1000)，half-up 至小數 2 位。
5. 最長單程距離：maxLengthFor3PercentM=0.03×V÷(k×I×Zeff)×1000，maxLengthFor5PercentM=0.05×V÷(k×I×Zeff)×1000，皆 half-up 至小數 1 位（公尺）。Zeff 恆大於 0（Rt>0 且交流 cosφ≥0.10、X≥0），不發生除以零。
6. 評估 assessment 以未捨入的壓降百分比判定：≤3 為 `"within-3"`；>3 且 ≤5 為 `"within-5"`；>5 為 `"exceeds-5"`。對應標籤逐字固定：within-3 → assessmentLabelZh「符合 3% 建議」、assessmentLabelEn "Within the 3% recommendation"；within-5 →「超過 3%，但在 5% 合計預算內」、"Above 3% but within the 5% combined budget"；exceeds-5 →「超過 5% 合計預算」、"Exceeds the 5% combined budget"。
7. 建議截面積 recommendedSizeMm2：以相同材質、溫度、功率因數與電抗，依上表截面積由小到大逐一試算，取第一個使未捨入壓降百分比 ≤3 的截面積標籤字串；全部尺寸皆不合時為 null。此建議只就壓降而言，不代表該尺寸的載流量足夠，FAQ 逐字揭露。
8. 結果欄位順序固定：circuitType、sourceVoltageV（小數 2 位字串）、loadCurrentA（小數 2 位字串）、oneWayLengthM（小數 2 位字串）、conductorMaterial、wireSizeMm2、conductorTempC（整數）、powerFactor（直流 null，交流小數 2 位字串）、reactanceOhmPerKm（直流 null，交流小數 3 位字串）、resistance20OhmPerKm、resistanceAtTempOhmPerKm、sinPhi（直流 null，交流小數 4 位字串）、effectiveImpedanceOhmPerKm、voltageDropV、voltageDropPercent、loadVoltageV、powerLossW、maxLengthFor3PercentM、maxLengthFor5PercentM、assessment、assessmentLabelZh、assessmentLabelEn、recommendedSizeMm2（字串或 null）、disclaimerZh、disclaimerEn。除 conductorTempC 為整數外數值皆為字串。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具以 IEC 60228 Class 2 最大直流電阻與所填電抗估算電壓降，未計入集膚效應、鄰近效應、接點電阻與安裝方式影響，結果僅供初步估算，不取代合格電氣人員依適用法規進行的設計與驗證。」
- disclaimerEn："This tool estimates voltage drop from IEC 60228 Class 2 maximum DC resistance and the reactance you enter; it excludes skin effect, proximity effect, contact resistance, and installation-method effects. Results are preliminary estimates only and do not replace design and verification by a qualified electrician under the applicable code."

固定下載 `voltage-drop-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/voltage-drop-calculator/`。`public/js/core/voltage-drop.mjs` 放純驗證、電阻表、溫度修正、壓降與評估計算、格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算：電壓、電流、長度以整數百分之一單位解析；R20、α20、X、cosφ 以精確十進位（BigInt 分數或等價十進位運算）處理；√3 與 sinφ 以至少 15 位有效數字的十進位平方根求值；half-up 捨入以整數除法餘數或等價十進位判定，不用浮點二進位近似判定進位。評估與建議截面積一律以未捨入值判定。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「計算壓降」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、恰好 3% 邊界、鋁小尺寸、直流不適用欄位和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。20 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `basic-dc-12v` | 直流基本例，壓降 6.18% 超過 5%，建議 6 mm² |
| `basic-single-phase` | 單相 220 V、75°C 溫度修正，3.93% 落在 within-5 |
| `three-phase-pf08` | 三相 √3 係數與功率因數 0.80（sinφ=0.60）、電抗 0.080 |
| `aluminum-single` | 鋁導體、功率因數 0.60（sinφ=0.80）、建議最小鋁尺寸 10 mm² |
| `temp-correction-90` | 90°C 溫度修正（倍率 1.2751） |
| `exact-3-percent` | 壓降恰好 3.00%，評估 within-3，功率損失 11.115 進位為 11.12 |
| `exceeds-source-no-size` | 壓降超過電源電壓，負載電壓為負，無尺寸符合 3%（null） |
| `zero-reactance-pf` | 電抗 0 時功率因數仍以 cosφ 投影電阻項 |
| `reactance-dominant` | 大截面三相，電抗項大於電阻投影項，建議 185 mm² |
| `cold-minus-20` | −20°C 低溫修正（倍率 0.8428），建議 0.75 mm² |
| `voltage-range-low` | 電壓 0.99 低於下限 RANGE |
| `current-format-comma` | 電流含逗號 FORMAT |
| `length-empty` | 長度空白 EMPTY |
| `aluminum-small-size` | 鋁 2.5 mm² 無表列值 SIZE_UNAVAILABLE |
| `dc-pf-not-applicable` | 直流填功率因數 NOT_APPLICABLE |
| `ac-pf-range` | 功率因數 1.01 超界 RANGE |
| `reactance-format` | 電抗含字母 FORMAT |
| `temp-minus-zero` | 溫度 −0 不合文法 FORMAT |
| `first-error-order` | 多欄錯誤只報第一欄 |
| `input-limit` | raw 13 字元 INPUT_LIMIT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限（電壓 100,000.00 V、電流 10,000.00 A、長度 100,000.00 m、溫度 200°C、功率因數 0.10 與 1.00、電抗 2.000、截面積 300 mm²）、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證壓降百分比恰為 3 與恰為 5 時的評估歸屬、捨入邊界（x.xx5 進位，含負的負載電壓）、建議截面積為目前尺寸本身與為 null 兩種情形、三相功率損失用係數 3 而非 √3、直流 sinPhi 與 powerFactor 為 null。

候選 gate（均 NOT_RUN）

- 於 `tools/voltage-drop-calculator/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「電線壓降計算」，title「電線壓降計算｜Gloss Tools」，description「輸入電壓、電流、單程長度與導體截面積，估算電壓降、負載端電壓、功率損失與符合 3% 建議的最小截面積。」。英文 lang=en，H1 “Voltage Drop Calculator”，title “Voltage Drop Calculator | Gloss Tools”，description “Enter voltage, current, one-way length, and conductor size to estimate voltage drop, load voltage, power loss, and the smallest size meeting the 3% recommendation.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。長度要填往返總長嗎？不用，填單程長度即可，直流與單相的係數 2 已計入回程。 / Should I enter the round-trip length? No, enter the one-way length; the factor 2 for DC and single-phase already counts the return conductor.
- FAQ。3% 和 5% 是法規上限嗎？不是，這是 NEC 資訊性註解的建議（單段 3%、合計 5%），依 NEC 90.5(C) 不是強制規定；部分地區或專案規範可能另有強制要求，請依適用法規確認。 / Are 3% and 5% legal limits? No, they are recommendations in NEC informational notes (3% per run, 5% combined) and are not enforceable requirements under NEC 90.5(C); local rules or project specifications may impose mandatory limits, so check the applicable code.
- FAQ。電阻表用的是最大值嗎？是，本工具用 IEC 60228 Class 2 在 20°C 的最大直流電阻，估算結果偏保守，實際導體電阻可能較低。 / Are the resistance values maximums? Yes, this tool uses IEC 60228 Class 2 maximum DC resistance at 20 °C, so estimates are conservative and actual conductor resistance may be lower.
- FAQ。建議截面積可以直接採用嗎？建議截面積只就壓降符合 3% 建議而言，不代表該尺寸的載流量足夠，選線仍須核對載流量與保護裝置。 / Can I use the recommended size directly? The recommended size only meets the 3% voltage-drop recommendation; it does not confirm adequate ampacity, so conductor selection must still check ampacity and overcurrent protection.
- FAQ。AWG 尺寸怎麼換算？AWG 直徑 d=0.127×92^((36−n)/39) mm（ASTM B258），截面積 A=πd²/4；例如 12 AWG 為 3.31 mm²、10 AWG 為 5.26 mm²、8 AWG 為 8.37 mm²、6 AWG 為 13.30 mm²，選線時取不小於換算值的下一個 mm² 表列尺寸。 / How do I convert AWG sizes? AWG diameter is d=0.127×92^((36−n)/39) mm (ASTM B258) with area A=πd²/4; for example 12 AWG is 3.31 mm², 10 AWG is 5.26 mm², 8 AWG is 8.37 mm², and 6 AWG is 13.30 mm², so choose the next listed mm² size that is not smaller than the converted area.
- FAQ。本工具以 IEC 60228 Class 2 最大直流電阻與所填電抗估算電壓降，未計入集膚效應、鄰近效應、接點電阻與安裝方式影響，結果僅供初步估算，不取代合格電氣人員依適用法規進行的設計與驗證。 / This tool estimates voltage drop from IEC 60228 Class 2 maximum DC resistance and the reactance you enter; it excludes skin effect, proximity effect, contact resistance, and installation-method effects. Results are preliminary estimates only and do not replace design and verification by a qualified electrician under the applicable code.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://voltage-drop.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/voltage-drop-calculator/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
