# 雨水回收估算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 徑流係數表：New Mexico Office of the State Engineer《Roof-Reliant Landscaping》Chapter 7: Water Collection，Table 7-1 "Runoff Coefficients for Common Roof Materials" 原文逐字為 Metal 0.95、Asphalt 0.90、Concrete 0.90、Tar and gravel 0.80-0.85；同章明示係數為估計值，且「In a very light rain event, the runoff coefficient can equal 0.00」。來源：https://www.ose.nm.gov/WUC/Roof-Reliant-Landscaping/RRL-Chapter-7.pdf
- 單位換算：1 mm × 1 m² ＝ 0.001 m × 1 m² ＝ 0.001 m³ ＝ 1 L，為定義換算；Texas Water Development Board 手冊的英制等值（1 英寸 × 1 平方英尺 ≈ 0.623 加侖）僅作交叉核對，本工具只用公制。
- 概念修正兩項：(1) 來源對 Tar and gravel 只給區間 0.80–0.85，SPEC 釘定規劃值取下限 0.80（保守規劃），並同時輸出以 0.85 計的上限估算 harvestLitresUpperBound，避免把區間誤寫成單一來源值。(2) 來源 Table 7-1 未列陶瓦等材質，SPEC 材質清單僅含來源四種，未列材質以 ENUM 拒絕，不自創係數（`material-enum` 案例驗證 tile 被拒）。
- 坡度換算：降雨落在水平投影上，SPEC 釘定整數坡度 0–60 度查餘弦表（cos×10000，half-up 至整數）換算，不呼叫浮點三角函數；表值以已知精確值抽驗：cos 0°＝1→10000、cos 30°＝√3/2＝0.866025…→8660、cos 45°＝0.707106…→7071、cos 60°＝0.5→5000，另抽驗 cos 10°＝0.984807…→9848、cos 20°＝0.939692…→9397、cos 40°＝0.766044…→7660、cos 50°＝0.642787…→6428，皆相符。

## 手算推導（先於重算）

記號：A＝水平投影面積 m²（精確有理數）、R＝降雨 mm、C＝規劃係數、U＝上限係數、F＝初期沖刷 mm。gross＝A×R（公升，因 1 mm·m²＝1 L）；runoff＝gross×C；firstFlush＝A×F；harvest＝max(0, runoff−firstFlush)；upper＝max(0, gross×U−firstFlush)；m³＝harvest÷1000；年期間 monthly＝harvest÷12、月期間 annual＝harvest×12、單場兩者 null；捨入 half-up（2 位，m³ 3 位），皆自未捨入值一次完成。

- `basic-metal-year`：A=100、R=1000、C=0.95。gross=100,000；runoff=95,000；harvest=95,000.00；m³=95.000；monthly=95,000÷12=7,916.666…→7,916.67；annual=95,000.00。
- `asphalt-month`：A=50、R=120、C=0.90。gross=6,000；harvest=5,400.00；m³=5.400；monthly=5,400.00；annual=5,400×12=64,800.00。
- `concrete-event`：A=80、R=25、C=0.90。gross=2,000；harvest=1,800.00；m³=1.800；單場 monthly/annual 皆 null。
- `tar-gravel-range`：A=200、R=500、C=0.80、U=0.85。gross=100,000；harvest=80,000.00；upper=85,000.00；monthly=80,000÷12=6,666.666…→6,666.67。
- `sloped-30`：斜面 100、餘弦表 8660→A=100×8660÷10000=86.60。R=100、C=0.95。gross=8,660；harvest=8,227.00；m³=8.227；monthly=8,227÷12=685.5833…→685.58。
- `sloped-45-decimal`：斜面 50.25、餘弦表 7071→A=50.25×0.7071=35.531775（輸出 planAreaM2 捨入為 35.53，下游用未捨入值）。R=10、C=0.90。gross=355.31775→355.32；runoff=319.785975→319.79；m³=0.319785975→0.320。
- `first-flush`：A=100、R=50、C=0.95、F=1。gross=5,000；runoff=4,750；firstFlush=100；harvest=4,650.00。
- `first-flush-exceeds`：A=10、R=1、C=0.80、U=0.85、F=2。gross=10；runoff=8；firstFlush=20；8<20 故 harvest=0.00、firstFlushExceedsRunoff=true；upper=max(0, 8.50−20)=0.00。
- `tank-overflow`：harvest=95,000（同 basic），容量 5,000、需求 100。fill=min(100, 1900)=100.00；overflow=90,000.00；daysFromHarvest=950.00；daysFullTank=50.00。
- `tank-partial`：A=20、R=30、C=0.90。gross=600；harvest=540.00；容量 1,000、需求 25。fill=54.00；overflow=0.00；daysFromHarvest=540÷25=21.60；daysFullTank=40.00；annual=540×12=6,480.00。
- `zero-rain`：R=0→gross=runoff=harvest=0.00；firstFlush=0，0<0 為 false，旗標 false；monthly/annual 0.00。
- `decimal-rounding`：A=33.33、R=33.33、C=0.90。gross=33.33×33.33=1,110.8889→1,110.89；runoff=999.80001→999.80；m³=0.99980001→1.000（3 位 half-up 進位）；annual=999.80001×12=11,997.60012→11,997.60。
- `max-boundary`：A=100,000、R=20,000、C=0.95。gross=2,000,000,000；harvest=1,900,000,000.00；m³=1,900,000.000；monthly=1.9×10⁹÷12=158,333,333.333…→158,333,333.33。
- 錯誤案例：`area-range-high` 100000.01＞上限→RANGE/roofAreaM2；`area-format` 逗號不合文法→FORMAT/roofAreaM2；`basis-enum` "roof" 非 plan/sloped→ENUM/areaBasis；`pitch-missing` sloped 且坡度空→EMPTY/pitchDegrees；`pitch-not-applicable` plan 且坡度非空→PITCH_NOT_APPLICABLE/pitchDegrees；`pitch-range` 61＞60→RANGE/pitchDegrees；`material-enum` tile 不在釘定表→ENUM/roofMaterial；`rain-range` 20000.01＞上限→RANGE/rainfallMm；`tank-incomplete` dailyDemandLitres 為兩欄第一個空欄→TANK_INCOMPLETE/dailyDemandLitres；`demand-zero` 0＜0.01→RANGE/dailyDemandLitres；`first-error-order` roofAreaM2 先錯→FORMAT/roofAreaM2，不報材質錯誤；`input-limit` raw 13 字元＞12→INPUT_LIMIT/roofAreaM2（容量先於文法）。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/rainwater-harvesting-calculator.py`，依 SPEC 規則從零實作：百分之一單位整數解析、釘定餘弦表與係數表、Fraction 精確有理數體積與天數、half-up 捨入、驗證順序與錯誤碼）讀 fixtures.json 逐案深比對：core=25、fails=0。重算未發現手算錯誤。fixtures.json JSON 有效，共 28 案（25 core＋3 controller）。

## 範圍與格式檢查

- Scope 已區分 pool-volume（容器幾何體積）與 taiwan-water-bill（費率計算）；兩者以 slug 區分、未杜撰連結（本工作區無此二規格檔）。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/rainwater-harvesting.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/rainwater-harvesting-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同；文中係數引文（金屬 0.95、瀝青 0.90、混凝土 0.90、焦油碎石 0.80）與釘定表及 fixtures 一致，焦油碎石上限 0.85 處處標明為上限估算。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；發布與登記由 parent 處理。未執行 repo 內任何 script/build/test；重算 script 位於規格目錄之外。
