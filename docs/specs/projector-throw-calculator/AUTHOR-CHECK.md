# 投影距離計算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 投影比定義：投影距離 ÷ 畫面寬度。BenQ 官方知識庫：「Throw Ratio = Throw Distance ÷ Image Width」，並以投影比 2.0 說明每 1 ft 畫面寬度需 2 ft 距離（D/W = 2/1）；投影距離定義為鏡頭至布幕面。來源：https://www.benq.com/en-us/knowledge-center/knowledge/what-is-throw-ratio-for-projectors.html
- BenQ FAQ 再次確認同一公式，並指出投影比規格以使用完整原生解析度寬度為前提；非完整寬度（例如 16:9 投影機投 4:3）需改用以高度為基準的修正公式。來源：https://www.benq.com/en-us/golf-simulator-projector/qa.html
- 單位：1 in ＝ 25.4 mm 為國際吋精確定義，1 ft ＝ 12 in ＝ 304.8 mm，本規格以有理數 127/5 與 1524/5 mm 精確換算。
- 概念修正：無公式修正。概念筆記「以寬度為準」與原廠定義一致，予以釘定並揭露。依 BenQ 的完整寬度前提，本規格把畫面比例釘定為完整投影畫面的比例，非原生比例內容的寬度換算列為非目標（原廠的高度修正公式不納入），SPEC scope 與免責聲明已明示。量測基準釘定為鏡頭前端至布幕面；部分超短焦機型原廠以機身背面為基準，免責聲明要求安裝前以原廠手冊複核。

## 手算推導（先於重算）

記號：長度先換算為 mm（1 in＝25.4 mm、1 ft＝304.8 mm）；比例寬 w、比例高 h，S＝w²＋h²。以對角線輸入時寬度 W＝對角線×w÷√S；高度 H＝W×h÷w；對角線 G＝W×√S÷w；距離 D＝投影比×W；求寬度 W＝D÷投影比；求投影比 R＝D÷W。√337≈18.35755975（16:9）、√356≈18.86751346（16:10）、√522≈22.84731932（21:9）、√25＝5（4:3）。輸出 half-up：mm 與吋小數 2 位、公尺小數 3 位、投影比小數 3 位，各自從精確值捨入。

- `basic-169`：對角線 100 in＝2540 mm。W＝2540×16÷18.35755975＝40640÷18.35755975≈2213.8019→2213.80；H＝2213.8019×9÷16≈1245.2635→1245.26；D＝1.5×2213.8019≈3320.7028→3320.70，公尺 3.321；R＝1.500。
- `width-mode`：W＝4000÷2＝2000.00；H＝1125.00；G＝2000×18.35755975÷16≈2294.6950→2294.69；吋＝2294.6950÷25.4≈90.3423→90.34。
- `ratio-43`：W＝200 cm＝2000 mm；H＝1500.00；G＝√(2000²＋1500²)＝2500.00；吋＝2500÷25.4≈98.4252→98.43；R＝3000÷2000＝1.500。
- `diag-43`：W＝2540×4÷5＝2032.00；H＝1524.00；D＝1.2×2032＝2438.40，公尺 2.4384→2.438。
- `zoom-distance`：W＝3048×16÷18.35755975≈2656.5622→2656.56；H≈1494.3162→1494.32；Dmin＝1.32×2656.5622≈3506.6621→3506.66；Dmax＝2.15×2656.5622≈5711.6087→5711.61；公尺 3.507。
- `zoom-width`：Wmax＝3500÷1.32≈2651.5152→2651.52；Wmin＝3500÷2.15≈1627.9070→1627.91；H＝2651.5152×9÷16≈1491.4773→1491.48；G＝2651.5152×18.35755975÷16≈3042.205→3042.21；吋≈119.7726→119.77。
- `ust`：W、H 同 basic-169；D＝0.25×2213.8019≈553.4505→553.45，公尺 0.553。
- `custom-219`：W＝210 cm＝2100.00；H＝2100×9÷21＝900.00；G＝2100×22.84731932÷21≈2284.7319→2284.73；吋≈89.9517→89.95；D＝3150.00，公尺 3.150。
- `feet-distance`：D＝10 ft＝3048.00 mm；W＝3048÷1.5＝2032.00；H＝1143.00；G＝2032×18.35755975÷16≈2331.4101→2331.41；吋≈91.7870→91.79；公尺 3.048。
- `ratio-diag169`：W 同 basic-169；R＝2540÷2213.8019＝√337÷16≈1.1473475→1.147。
- `diag-1610`：W＝40640÷18.86751346≈2153.9208→2153.92；H＝2153.9208×10÷16≈1346.2005→1346.20；D＝1.6×2153.9208≈3446.2733→3446.27，公尺 3.446。
- 錯誤案例：`ratio-range-low` 0.099＜0.100→RANGE/throwRatio；`zoom-order` 上限 1.5 未大於下限 1.5→RANGE_ORDER/throwRatioMax；`distance-not-applicable` 求距離模式 distanceValue 非空→NOT_APPLICABLE/distanceValue；`ratio-mode-filled` 求投影比模式 throwRatio 非空→NOT_APPLICABLE/throwRatio；`custom-missing-height` custom 時 aspectHeight 為空→EMPTY/aspectHeight；`preset-custom-filled` 預設比例時 aspectWidth 非空→NOT_APPLICABLE/aspectWidth；`distance-range-high` 101 m＝101000 mm＞100000→RANGE/distanceValue；`ratio-format` 逗號不合小數文法→FORMAT/throwRatio。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/projector-throw-calculator.py`，依 SPEC 規則從零實作：mm 有理數換算、模式適用性與驗證順序、寬度基準投影比、含 √S 的整數平方根 half-up 捨入、變焦窗）讀 fixtures.json 逐案深比對：core=19、fails=0。重算未發現手算錯誤。fixtures.json JSON 有效，共 22 案（19 core＋3 controller）。

## 範圍與格式檢查

- Scope 已區分 tv-viewing-distance（觀看舒適度，非鏡頭安裝距離）與 unit-converter 類工具；鏡頭位移、投影偏移、梯形校正與亮度估算明列非目標。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/projector-throw.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/projector-throw-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中投影比定義與 fixtures 的 basic-169（1.5×寬度＝距離）一致。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；發布與登記由 parent 依 GitHub API 路徑處理。本機 home clone 未被觸碰。
