# 地震能量換算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源與公式查核（2026-12-21）

- 能量–規模關係：Gutenberg–Richter 原始關係 log₁₀E＝1.5Ms＋11.8（E 為爾格），經 Kanamori & Anderson（1975）引用與 Okal（2019, Pure Appl. Geophys. 176:3815–3849）的歷史查核確認；1 焦耳＝10⁷ 爾格，故焦耳版為 log₁₀E＝1.5M＋4.8。USGS 比較說明《How much bigger is a magnitude 8.7 earthquake than a magnitude 5.8 earthquake?》採同一 1.5 斜率（「log(E) is proportional to 1.5M」），並給出規模差 2.9 時能量比 10^(1.5×2.9)＝22,387、振幅比 10^2.9＝794.328 的範例，本規格以 `compare-usgs-87-58` 案例鎖定。
- 來源修正一（與概念筆記的歸屬不同）：概念筆記稱 1.5M＋4.8 出自 USGS 現行說明頁；實查 USGS《Earthquake Magnitude, Energy Release, and Shaking Intensity》現行頁面給的是粗估式 log E＝5.24＋1.44Mw，並明言為 rough estimate。本規格仍釘定 Gutenberg–Richter 1.5M＋4.8（與 USGS 比較說明的斜率一致、且與 Mw 的定義斜率相容），在 SPEC scope 與 FAQ 揭露 USGS 粗估式及其在 Mw 7.0 時高約 4.7% 的差異（10^15.32＝2.089×10¹⁵ 對 10^15.3＝1.995×10¹⁵），不輸出第二套數字。
- 規模種類：USGS 明示 ML 現僅用於小型地方地震、Mw 為多數地震的報告規模且在全部範圍有效，振幅型規模對大型地震會高估或低估；本規格據此把 ML 警告門檻釘在 7.000（恰等於 7.000 不警告），且不做種類換算。地震矩 M₀ 與輻射能量為不同物理量（USGS 明示 Me 與 Mw 測量不同性質），列為非目標。
- TNT 當量：1 克 TNT 約定為 4,184 焦耳（熱化學卡路里，NIST SI 指南定義 1 cal＝4.184 J），故 1 噸＝4.184×10⁹ 焦耳；此為約定值，TNT 實測爆熱約 4,686 J/g，SPEC 明示約定性質。
- 知名事件規模：USGS《20 Largest Earthquakes in the World Since 1900》——1960 瓦爾迪維亞 9.5、1964 阿拉斯加 9.2、2004 蘇門答臘–安達曼 9.1、2011 日本東北 9.1。SPEC 參考表的能量與 TNT 為本公式計算值（9.1 → 2.818×10¹⁸ J、673.610 Mt；9.2 → 3.981×10¹⁸ J、951.499 Mt；9.5 → 1.122×10¹⁹ J、2.682 Gt），已逐項手算並經重算 script 核對。ABOVE_LARGEST_RECORDED 警告以 9.500 為界（恰等於不警告）。
- 規模上限 10.5：USGS 指出 Mw 10.5 需約 80,000 公里斷層、極不可能；下限 −2.0 涵蓋負規模微震紀錄。USGS 亦以較淺的 M6.7 北嶺與較深的 M6.8 尼斯闊利說明深度對震度的影響，FAQ 引用此例說明能量不等於損害。

## 手算推導（先於重算）

公式：log₁₀E＝1.5M＋4.8（焦耳）；尾數＝10^(小數部分)；TNT 噸數＝E／4.184×10⁹，再依階梯選單位。常用冪值：10^0.05＝1.122018、10^0.1＝1.258925、10^0.15＝1.412538、10^0.25＝1.778279、10^0.3＝1.995262、10^0.5＝3.162278、10^0.55＝3.548134、10^0.8＝6.309573、10^0.85＝7.079458、10^0.9＝7.943282、10^0.95＝8.912509。輸出尾數與 TNT 數值小數 3 位 half-up。

- `m6-energy`：log₁₀E＝9.0＋4.8＝13.8000；尾數 10^0.8＝6.309573→6.310，指數 13。TNT：6.309573×10¹³／4.184×10⁹＝15,080.24 噸→15.080 kt。
- `m7-energy`：log₁₀E＝15.3000；尾數 10^0.3＝1.995262→1.995，指數 15。TNT：476,879.14 噸→476.879 kt。
- `m5-energy`：log₁₀E＝12.3000；1.995×10¹²；TNT 476.879 t。
- `m8-energy`：log₁₀E＝16.8000；6.310×10¹⁶；TNT 15,080,242 噸→15.080 Mt。
- `m95-largest`：log₁₀E＝14.25＋4.8＝19.0500；尾數 10^0.05＝1.122018→1.122，指數 19。TNT：2.6816885×10⁹ 噸→2.682 Gt。9.500 不大於 9.500，無警告。
- `m63-decimal`：log₁₀E＝9.45＋4.8＝14.2500；尾數 10^0.25＝1.778279→1.778，指數 14。TNT：42,501.898 噸→42.502 kt。
- `m0-energy`：log₁₀E＝4.8000；6.310×10⁴＝63,095.7 J；TNT：63,095.7／4,184＝15.080 g。
- `m-min`：log₁₀E＝−3.0＋4.8＝1.8000；6.310×10¹＝63.0957 J；TNT：63.0957／4.184＝15.080 mg。
- `m-max`：log₁₀E＝15.75＋4.8＝20.5500；尾數 10^0.55＝3.548134→3.548，指數 20。TNT：8.4802435×10¹⁰ 噸→84.802 Gt。10.500＞9.500，警告 ABOVE_LARGEST_RECORDED。
- `ml-saturation`：log₁₀E＝11.1＋4.8＝15.9000；尾數 10^0.9＝7.943282→7.943，指數 15。TNT：1,898,490 噸→1.898 Mt。ML 7.400＞7.000，警告 ML_SATURATION。
- `energy-631e13`：log₁₀(6.31×10¹³)＝13＋log₁₀6.31；10^0.8＝6.309573，6.31／6.309573＝1.0000677，log₁₀≈0.0000294，故 log₁₀E＝13.8000294→13.8000；M＝(13.8000294−4.8)／1.5＝6.0000196→6.000。尾數 6.310、指數 13。
- `energy-15kt`：15 kt＝15×4.184×10¹²＝6.276×10¹³ J；log₁₀6.276：6.276／6.309573＝0.994682，log₁₀≈−0.002316，故 log₁₀E＝13.797684→13.7977；M＝8.997684／1.5＝5.998456→5.998。尾數 6.276、指數 13。
- `energy-100j`：log₁₀E＝2.0000；M＝(2−4.8)／1.5＝−1.866667→−1.867。尾數 1.000、指數 2。
- `energy-1e19`：log₁₀E＝19.0000；M＝14.2／1.5＝9.466667→9.467。尾數 1.000、指數 19。
- `energy-25mt`：2.5 Mt＝2.5×4.184×10¹⁵＝1.046×10¹⁶ J；log₁₀1.046＝0.019536，log₁₀E＝16.019536→16.0195；M＝11.219536／1.5＝7.479688→7.480。尾數 1.046、指數 16。
- `compare-delta1`：ΔM＝1.000；能量比 10^1.5＝31.6228→3.162×10^1；振幅比 10^1＝1.000×10^1。A 能量同 `m5-energy`、B 同 `m6-energy`。
- `compare-delta2`：ΔM＝2.000；能量比 10^3＝1.000×10^3；振幅比 10^2＝1.000×10^2。
- `compare-usgs-87-58`：ΔM＝2.900；能量比 10^4.35：尾數 10^0.35＝2.238721→2.239、指數 4，即 22,387（與 USGS 範例一致）；振幅比 10^2.9：尾數 7.943282→7.943、指數 2，即 794.328（USGS 寫 794）。A：log₁₀E＝13.5000、3.162×10¹³；B：log₁₀E＝17.8500、尾數 10^0.85＝7.079458→7.079、指數 17。
- `compare-negative`：ΔM＝−1.000；能量比 10^−1.5＝0.0316228→3.162×10^-2；振幅比 10^−1＝1.000×10^-1；largerEnergy 為 magnitudeA。
- `compare-equal`：ΔM＝0.000；兩比皆 1.000×10^0；log₁₀E＝9.75＋4.8＝14.5500；尾數 10^0.55＝3.548134→3.548、指數 14。
- `compare-delta01`：ΔM＝0.100；能量比 10^0.15＝1.412538→1.413×10^0；振幅比 10^0.1＝1.258925→1.259×10^0。B：log₁₀E＝9.15＋4.8＝13.9500；尾數 10^0.95＝8.912509→8.913、指數 13。
- 錯誤案例：`magnitude-range` 10.6＞10.500→RANGE/magnitude；`magnitude-format` 逗號不合文法→FORMAT/magnitude；`magnitude-empty`→EMPTY/magnitude；`energy-zero` 0 不大於 0→RANGE/energyValue；`energy-too-small` 10 J 的 log₁₀E＝1.0＜1.8→RANGE/energyValue；`energy-too-large` 1e21 的 log₁₀E＝21.0＞20.55→RANGE/energyValue；`not-applicable` to-energy 填 magnitudeB→NOT_APPLICABLE/magnitudeB；`mode-format`「energy」非列舉→FORMAT/mode。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/earthquake-energy-calculator.py`，依 SPEC 規則從零實作：Decimal 50 位精度、log₁₀E 以整數 L4 精確運算、尾數以 Decimal 冪次、TNT 階梯與 1000 進位、to-magnitude 以 Decimal log₁₀ 對精確正規化焦耳計算、milli 整數範圍與警告判定）讀 fixtures.json 逐案深比對：core=29、fails=0；3 個 controller 案例另以核心交叉核對嵌入的 lateResult，一致。

精度關係：產品核心固定為 IEEE-754 double（Math.pow／Math.log10）與 toFixed(k)；重算以 50 位真值 half-up。script 逐輸出檢查真值與捨入邊界的距離，最小邊界距離為 0.00938（scaled 單位，`compare-delta01`），遠大於 double 誤差（約 10⁻¹² 相對）；另以 Node 實際執行 Math.pow／Math.log10 與 toFixed 核對全部尾數、log₁₀E 與反推規模，結果與 fixtures 一致。重算過程抓到一處規格不一致並已修正：重設預設值原把 energyUnit 設為 "joules"，但 to-energy 模式下該欄不適用、核心會回 NOT_APPLICABLE；已改為空字串並在 SPEC 說明 to-magnitude 顯示時預選 joules，fixtures 同步修正後重跑全數通過。手算另有兩處筆誤經重算更正：`m63-decimal` 的 TNT 初稿寫 42.501 kt，正確為 42.502 kt（42,501.898 噸）；SPEC 知名地震表的 9.1／9.2 TNT 初稿寫 673.612／951.497 Mt，正確為 673.610／951.499 Mt，皆已修正。fixtures.json JSON 有效，共 32 案（29 core＋3 controller）。

## 範圍與格式檢查

- Scope 已區分 decibel-calculator（聲學分貝）、unit-converter 類工具（純單位換算）與震度／即時資料工具；地震矩、損害預測、種類換算明列非目標；USGS 粗估式 log E＝5.24＋1.44Mw 的不採用理由已在 scope 與 FAQ 揭露，文中常數（1.5、4.8、4.184×10⁹、31.6228、22,387、794.328）與 fixtures 一致。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/earthquake-energy.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/earthquake-energy-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；發布與登記由 parent 依 GitHub API 路徑處理。本機 home clone 未被觸碰。
