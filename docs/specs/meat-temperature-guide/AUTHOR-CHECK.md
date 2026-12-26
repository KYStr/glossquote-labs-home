# 肉類熟度溫度表 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者對自己規格的檢查，**不是獨立審查**，產品九面向皆 NOT_RUN、分數 null。

## 檢查範圍

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。
- 29 個字面案例（26 core＋3 controller）。每個 core 案例先手算推導（下表），再以獨立 Python script 從零實作 SPEC 規則重算並逐案深比對；script 位於規格目錄外（build7/api-work/recalc/meat-temperature-guide.py），不隨規格交付。
- 實作路徑全為 `public/js/` 版面（core／controller／app／worker-handler），BRIEF 路徑為實際 repo 路徑 `docs/specs/meat-temperature-guide/`，符合 run-6 errata。
- disclaimerZh／disclaimerEn 在 SPEC 的 inputsOutputs 定義處與 FAQ 各出現一次且逐字相同（已程式驗證各 2 處），fixtures 中每個成功案例的 disclaimer 欄位與之相同（重算 script 以同一字串建構 expected 並深比對通過）。
- SPEC 內所有溫度數字與固定表一致：145°F（62.8°C）、160°F（71.1°C）、165°F（73.9°C）、140°F（60.0°C）、靜置 3 分鐘、熟度參考點 125／135／145／150／160°F，FAQ 引用的 135°F（57.2°C）為同一換算公式的結果。

## 來源查核（2026-12-21）

- 安全最低溫度與靜置：USDA FSIS《Safe Minimum Internal Temperature Chart》（https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart ，Last Updated: Apr 14, 2025）原文逐列查核：Beef, Pork, Veal and Lamb Steaks, Chops and Roasts 145°F（62.8°C）＋靜置至少 3 分鐘；Ground Meats 160°F（71.1°C）；Ground Poultry 165°F；Ham, Fresh or Smoked (Uncooked) 145°F（62.8°C）＋靜置至少 3 分鐘；Fully Cooked Ham (to Reheat) USDA 檢驗工廠包裝 140°F（60°C）、其他 165°F（73.9°C）；All Poultry 165°F（73.9°C）；Eggs 160°F（71.1°C）；Fish & Shellfish 145°F（62.8°C）；Leftovers 165°F（73.9°C）；Casseroles 165°F（73.9°C）。前提句「Cook all food to these minimum internal temperatures, as measured with a food thermometer, before removing food from the heat source.」一併固定於 SPEC scope。
- 熟度參考點：Certified Angus Beef 的 Degree of Doneness 圖表（最終溫度 Rare 125°F、Medium-rare 135°F、Medium 145°F、Medium-well 150°F、Well done 160°F），經 Palmer's Direct to You 轉載頁（https://palmersdirecttoyou.com/degrees-of-steak-doneness/）與其他轉載交叉核對一致。Beef Checkoff 的食品安全量表（145°F 稱 medium-rare、160°F 稱 medium、170°F 稱 well done）與 ThermoWorks 的區間量表數字不同，已在 SPEC scope 與 FAQ 揭露，本工具固定採 CAB 烹飪量表。

## 來源修正（與概念筆記的差異）

1. 概念筆記寫「全熟火腿復熱 165°F」：FSIS 原文分兩種——USDA 檢驗工廠包裝者 140°F（60°C）、其他 165°F（73.9°C）。SPEC 固定為兩個形態與兩列，不合併為單一數字。
2. FSIS 的 Ground Poultry 列原文只標 165°F、未標 °C：本工具輸出依固定公式計算的 73.9°C，SPEC 已揭露此列的 °C 為計算值而非原文標示。
3. 概念筆記寫「魚 145°F」：FSIS 列名為 Fish & Shellfish 且無靜置要求；SPEC 逐字固定列名與靜置 0，不自行添加靜置。
4. FSIS 原文標示的 °C（62.8／71.1／73.9／60）與固定公式 °C=(°F−32)×5/9 half-up 至小數 1 位的結果逐一相同，故 SPEC 以計算值為準且與原文無衝突（60 顯示為 60.0，僅小數位數差異）。
5. 熟度來源分歧：CAB 圖表給的是最終溫度參考點而非區間；SPEC 把參考點固定為分級區間下界（125≤T<135 為 rare 等），此區間化是本工具的固定分類方式，已在 SPEC 明示，不把區間誤寫為 CAB 原文。另有轉載指出 CAB 圖表在部分版本止於 medium-well 150°F；多個 CAB 轉載（Palmer's、Product Bible 等）均列 Well done 160°F，本工具固定 160°F 並在此記錄來源差異。

## 手算推導（第一推導）

換算公式：°C=(°F−32)×5/9，half-up 至小數 1 位；°F=°C×9/5+32 精確值判定、顯示 half-up 至小數 1 位。

| 案例 | 手算 |
| --- | --- |
| beef-whole-lookup | 查表 whole-cuts：145°F；(145−32)×5/9=565/9=62.777…→62.8；靜置 3；無量測→判定與熟度 null。 |
| beef-medium-rare-below | T=135.0<145→below-minimum；差距 135−145=−10.0；(135−32)×5/9=515/9=57.222…→57.2；135 落入 [135,145)→medium-rare，T<145→警告 true。 |
| beef-145-rest-pending | T=145.0≥145，靜置要求 3 且未填→meets-temperature-rest-pending；差距 0.0；[145,150)→medium。 |
| beef-145-rest-3 | T=145.0，靜置 3≥3→meets-minimum。 |
| beef-150-rest-2 | (150−32)×5/9=590/9=65.555…→65.6；差距 5.0；靜置 2<3→rest-too-short；[150,160)→medium-well。 |
| beef-celsius-62-8-meets | 62.8×9/5+32=113.04+32=145.04→顯示 145.0；差距 0.04→0.0；精確值 145.04≥145 且靜置未填→meets-temperature-rest-pending；[145,150)→medium。 |
| beef-celsius-62-7-below | 62.7×9/5+32=112.86+32=144.86→顯示 144.9；差距 −0.14→−0.1；144.86<145→below-minimum；[135,145)→medium-rare，警告 true。 |
| beef-rare-125 | (125−32)×5/9=465/9=51.666…→51.7；差距 −20.0；[125,135)→rare，警告 true。 |
| beef-well-done-160 | (160−32)×5/9=640/9=71.111…→71.1；差距 15.0；靜置 3→meets-minimum；T≥160→well-done。 |
| ground-beef-160 | 查表 ground-meats 160°F、71.1°C、靜置 0；T=160≥160→meets-minimum；非 whole-cut→熟度 null。 |
| ground-pork-155 | (155−32)×5/9=615/9=68.333…→68.3；差距 155−160=−5.0→below-minimum。 |
| poultry-165 | 查表 poultry-all 165°F；(165−32)×5/9=665/9=73.888…→73.9；差距 0.0→meets-minimum。 |
| ground-poultry-lookup | 查表 ground-poultry 165°F、計算 73.9°C、靜置 0；無量測→null。 |
| ham-usda-plant-140 | 查表 140°F；(140−32)×5/9=60.0；T=140≥140→meets-minimum。 |
| ham-other-140-below | 查表 165°F；差距 140−165=−25.0→below-minimum；量測 °C 60.0。 |
| ham-fresh-rest-5 | 查表 145°F＋靜置 3；(146−32)×5/9=570/9=63.333…→63.3；差距 1.0；靜置 5≥3→meets-minimum。 |
| fish-145 | 查表 fish-shellfish 145°F、62.8°C、靜置 0；form 回 null；T=145→meets-minimum。 |
| leftovers-170 | 查表 165°F；(170−32)×5/9=690/9=76.666…→76.7；差距 5.0→meets-minimum。 |
| 錯誤案例 | form-mismatch：fresh-smoked-uncooked 在全域允許值但 beef 不允許→INVALID_COMBINATION；form-not-applicable：eggs 不分形態→NOT_APPLICABLE；unit-missing：量測非空、單位空→EMPTY；unit-not-applicable／rest-not-applicable：量測空時單位／靜置非空→NOT_APPLICABLE；temp-format："14a.5" 不合文法→FORMAT；temp-range：300.1>300.0→RANGE；input-limit："145.55" raw 6 字元>5→INPUT_LIMIT（容量先於文法）。 |

## 獨立重算（第二推導）

以 Python（Fraction 精確有理數、整數餘數 half-up）從零實作 SPEC 的驗證順序、對應表、換算、判定與熟度分級，對 26 個 core 案例逐案深比對 expected，結果 core=26、fails=0，與手算全部一致。重算未發現手算錯誤。Controller 案例為狀態 fixtures，依 SPEC userFlow 狀態表核對（dirty 後舊結果失效、cancel 後晚到結果不復活、replace 後保留新錯誤），未以核心重算覆蓋。

## 未驗證項

產品交驗、Chrome／Edge、正式 HTTPS／SEO、Network／Storage、原生對話及部署皆 NOT_RUN，分數 null。未固定候選或未獨評前不計 ready。
