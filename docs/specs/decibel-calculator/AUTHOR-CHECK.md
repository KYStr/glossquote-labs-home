# 分貝計算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源與公式查核（2026-12-21）

- 參考值：ISO 1683:2015 Table 1（空氣與氣體）：聲壓 20 µPa、聲強 1 pW/m²（＝1×10⁻¹² W/m²）。查核來源：ISO 1683:2015 預覽文本 Table 1；NPL「Sound Pressure Level and Intensity Level」技術指南（20 µPa 與 1 pW/m² 於 1932 年由 American Standards Association 同時訂定，阻抗 400 Rayl 時嚴格對應，空氣 1 bar、20 °C 時 ρc≈409 Rayl）。
- 公式：L_I＝10·log₁₀(I/I₀)、L_p＝20·log₁₀(p/p₀)（p 為均方根聲壓）；20 與 10 的差異來自 I ∝ p²。合成（互不相關）：L_total＝10·log₁₀(Σ10^(L_i/10))。倍率：聲強 10^(Δ/10)、聲壓 10^(Δ/20)。
- 安全參考線：CDC/NIOSH 建議暴露上限（REL）85 dBA、8 小時時間加權平均、3 dB 交換率（查核 CDC NIOSH「Noise-Induced Hearing Loss」頁面與 NIOSH 噪音公報）。本工具位準未加權且非 8 小時平均，分級僅供方向參考，已在 SPEC、安全提示與免責聲明逐字揭露。
- 常見聲音對照表：MSD Manual Professional Edition「Sound Levels」表（0／30／60／90／100／115／140 dB 與英文標籤逐字取用；中文為本工具譯文）。該表原註明部分數值為 dB SPL、部分為峰值或 A 加權值，SPEC 與 FAQ 已揭露僅供方向對照。
- 響度倍率：2^(Δ/10) 為 Stevens 響度冪定律（N ∝ I^0.3）的常用近似（+10 dB 約兩倍響），屬感知近似而非物理定律，欄位名 `loudnessRatioApprox` 與畫面標籤已標示「約略」。

來源修正（概念筆記與來源的差異，已釘入 SPEC 並揭露）：

1. 概念筆記「兩等強音源 +3.01 dB」精確值為 10·log₁₀(2)＝3.01029995664，顯示 3.01；且此值僅適用於互不相關（能量相加）音源，同相音源為 +6.02 dB。本工具固定能量合成，同相合成列為非目標並在 scope 揭露。
2. L_I 與 L_p 數值相等僅在特性阻抗 400 Rayl 時成立；實際空氣約 409–413 Rayl，差約 0.1–0.14 dB。本工具以位準為橋樑定義等值量（400 Rayl 對應），不做溫度修正，FAQ 已揭露。
3. NIOSH 85 dBA 是 A 加權 8 小時平均，不是瞬時未加權位準的合規門檻；安全分級因此只作方向提示，safetyNote 逐字揭露。
4. MSD 對照表混用 dB SPL／峰值／A 加權值（原表註腳），對照僅供方向，FAQ 已揭露。

## 手算推導（先於重算）

記號：I₀＝1×10⁻¹² W/m²、p₀＝2×10⁻⁵ Pa。常用對數值：log₁₀(2)＝0.30102999566、log₁₀(3)＝0.47712125472、log₁₀(5)＝0.69896999959、log₁₀(9)＝0.95424250944、√2≈1.41421356、√3≈1.73205081、√10≈3.16227766。輸出：位準小數 2 位 half-up；聲強／聲壓／倍率 6 位有效數字後去尾隨零；輸入位準回顯以精確十進位 half-up 至 2 位。

- `intensity-60db`：L＝10·log₁₀(10⁻⁶/10⁻¹²)＝10·log₁₀(10⁶)＝60.00；p＝2×10⁻⁵×10³＝0.02。對照取 60 列；60＜85 為 below。
- `intensity-reference`：L＝10·log₁₀(1)＝0.00；p＝2×10⁻⁵＝0.00002。對照取 0 列。
- `intensity-double`：L＝10·log₁₀(2×10⁶)＝10×(6.30102999566)＝63.0102999566→63.01；p＝0.02×√2≈0.0282842712→0.0282843。
- `intensity-1wm2`：L＝10·log₁₀(10¹²)＝120.00；p＝2×10⁻⁵×10⁶＝20。對照取 115 列（115≤120＜140）。
- `intensity-below-reference`：L＝10·log₁₀(0.9)＝10×(0.95424250944−1)＝−0.4575749056→−0.46；p＝2×10⁻⁵×10^(−0.0228787)＝2×10⁻⁵×0.9486833≈1.8973666×10⁻⁵→0.0000189737。L＜0 對照為 null。
- `pressure-1pa`：L＝20·log₁₀(1/(2×10⁻⁵))＝20·log₁₀(50000)＝20×(4.69896999959)＝93.9793999918→93.98；I＝p²/400＝1/400＝0.0025。對照取 90 列；≥85 為 at-or-above。
- `pressure-threshold`：L＝20·log₁₀(1)＝0.00；I＝1×10⁻¹²（指數形式輸出 `1e-12`）。
- `pressure-20pa`：L＝20·log₁₀(10⁶)＝120.00；I＝400/400＝1。
- `level-85`：I＝10⁻¹²×10^8.5＝3.16227766017×10⁻⁴→0.000316228；p＝2×10⁻⁵×10^4.25＝2×10⁻⁵×17782.7941≈0.355655882→0.355656。85≥85 為 at-or-above；對照取 60 列（60≤85＜90）。
- `level-negative`：I＝10⁻¹²×10⁻¹＝1×10⁻¹³→`1e-13`；p＝2×10⁻⁵×10^(−0.5)＝2×10⁻⁵×0.316227766≈6.32455532×10⁻⁶→0.00000632456。對照 null。
- `level-140`：I＝10⁻¹²×10¹⁴＝100；p＝2×10⁻⁵×10⁷＝200。對照取 140 列。
- `level-decimal-echo`：輸入 63.005 回顯以精確十進位 half-up 為 63.01；計算用未捨入值：I＝10⁻¹²×10^6.3005＝10⁻¹²×1.99756076844×10⁶≈1.99756077×10⁻⁶→0.00000199756；p＝2×10⁻⁵×10^3.15025＝2×10⁻⁵×1413.3509≈0.028267018→0.028267。
- `add-two-60`：L_total＝10·log₁₀(10⁶＋10⁶)＝60＋10·log₁₀(2)＝63.0102999566→63.01；increase＝3.0102999566→3.01；I＝2×10⁻⁶→0.000002；p＝0.02×√2→0.0282843。
- `add-unequal`：L_total＝10·log₁₀(10⁸＋10⁷)＝80＋10·log₁₀(1.1)＝80.4139268516→80.41；increase＝0.4139268516→0.41；I＝1.1×10⁻⁴→0.00011；p＝0.2×√1.1＝0.2×1.04880884817≈0.2097617696→0.209762。（初稿手算誤把聲壓倍率寫成 1.1 而得 0.22；聲壓倍率應為 √1.1，重算抓出後已修正，見下。）
- `add-three-50`：L_total＝50＋10·log₁₀(3)＝54.7712125472→54.77；increase＝4.7712125472→4.77；I＝3×10⁻⁷→`3e-7`；p＝2×10⁻⁵×10^2.7385606＝2×10⁻⁵×547.722558≈0.0109544512→0.0109545。對照取 30 列。
- `add-ten-40`：L_total＝40＋10·log₁₀(10)＝50.00；increase＝10.00；I＝10×10⁻⁸＝1×10⁻⁷→`1e-7`；p＝2×10⁻⁵×10^2.5＝2×10⁻⁵×316.227766≈0.00632455532→0.00632456。
- `add-single-75`：L_total＝75.00；increase＝0.00；I＝10⁻¹²×10^7.5＝3.16227766017×10⁻⁵→0.0000316228；p＝2×10⁻⁵×10^3.75＝2×10⁻⁵×5623.41325≈0.112468265→0.112468。
- `difference-10`：聲強 10¹＝10；聲壓 10^0.5＝√10≈3.16227766017→3.16228；響度 2¹＝2。
- `difference-3`：聲強 10^0.3≈1.99526231497→1.99526；聲壓 10^0.15≈1.41253754462→1.41254；響度 2^0.3≈1.23114441334→1.23114。
- `difference-6`：聲強 10^0.6≈3.98107170553→3.98107；聲壓 10^0.3→1.99526；響度 2^0.6≈1.51571656651→1.51572。
- `difference-negative-20`：聲強 10⁻²＝0.01；聲壓 10⁻¹＝0.1；響度 2⁻²＝0.25。
- 錯誤案例：`intensity-zero` 聲強 0 對數無定義→RANGE/intensityWm2；`pressure-format` 逗號不合文法→FORMAT/pressurePa；`level-range` 201＞200→RANGE/levelDb；`add-item-range` 第二項 250＞200→RANGE/levelsDb row 2；`add-empty-item` 第二項為空→EMPTY/levelsDb row 2；`not-applicable` intensity 模式填 pressurePa→NOT_APPLICABLE/pressurePa；`delta-format` 字母不合文法→FORMAT/deltaDb。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/decibel-calculator.py`，依 SPEC 規則從零實作：Decimal 60 位精度、log₁₀ 以 Decimal.ln 計算、10^x 以 Decimal.exp 計算、位準以 ROUND_HALF_UP 量化至 0.01、6 位有效數字格式化依 SPEC 的 toPrecision(6) 正規化規則、輸入回顯以精確十進位量化、清單逐項驗證含列號）讀 fixtures.json 逐案深比對：core=28、fails=0；3 個 controller 案例另以核心交叉核對嵌入的 lateResult，一致。

精度關係：產品核心固定為 IEEE-754 double 與 Math.log10／Math.pow、toFixed(2)／toPrecision(6)；重算以 60 位真值 half-up。script 逐輸出檢查真值與捨入邊界的距離：位準輸出最小邊界距離為 0.00107 dB（`add-unequal` 的 80.4139268516 對邊界 80.415），6 位有效數字輸出最小相對邊界距離為 4.8×10⁻⁷（`difference-3` 的響度倍率 1.23114441334），皆遠大於 double 對數／次方運算的相對誤差（約 10⁻¹⁵–10⁻¹²），故 double 與真值捨入在全部 fixtures 上一致。

重算抓到一處手算錯誤並已修正：`add-unequal` 初稿聲壓誤用聲強倍率 1.1（得 0.22），正確為聲壓倍率 √1.1≈1.04880885（得 0.209762）；fixtures 已修正並重跑全數通過，修正過程即上文手算段的括號註記。其餘手算值與重算全數一致。fixtures.json JSON 有效，共 31 案（28 core＋3 controller）。

## 範圍與格式檢查

- Scope 已區分 metronome／tap-tempo（節拍速度）、unit-converter（線性換算）與 voltage-drop-calculator（電學量）；水中參考值、同相合成、加權與劑量、距離衰減、聲功率位準明列非目標。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/decibel.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/decibel-calculator/`；disclaimerZh／disclaimerEn 與 safetyNoteZh／safetyNoteEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，常數（20 µPa、1 pW/m²、85 dBA、3.01 dB）與 fixtures 數值一致（例如 `pressure-1pa` 93.98、`add-two-60` 63.01）。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；發布與登記由 parent 依 GitHub API 路徑處理。本機 home clone 未被觸碰。
