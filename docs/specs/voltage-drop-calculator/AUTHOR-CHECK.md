# 電線壓降計算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 電阻表：IEC 60228 Class 2（絞線）最大直流電阻、20°C，銅（裸銅）與鋁，0.5–300 mm² 選錄。查核副本為 BS EN IEC 60228:2024 Tables 3–4 的選錄表，逐值核對：銅 2.5 mm²=7.41、10 mm²=1.83、35 mm²=0.524、240 mm²=0.0754 Ω/km；鋁 10 mm²=3.08、16 mm²=1.91、150 mm²=0.206 Ω/km，鋁自 10 mm² 起才有表列值。來源：https://mycableengineering.com/conductor-resistance/
- 溫度修正：Rt=R20×[1+α20×(t−20)]，銅 α20=0.00393/K、鋁 α20=0.00403/K，同上來源（IEC 60228 Annex B 材料修正關係）。90°C 銅倍率 1+0.00393×70=1.2751，與來源範例（10 mm²、90°C 得 2.3334 Ω/km）一致，本規格 `temp-correction-90` 採同一組數字交叉驗證。
- 壓降公式：ΔV=k·I·L·(R·cosφ+X·sinφ)，單相 k=2、三相 k=√3，sinφ=√(1−cos²φ)，為 BS 7671 Appendix 4 與 AS/NZS 3008.1.1 採用的相量投影近似式；直流與單相的係數 2 計入回程導體。來源：https://thecabledex.com/en/knowledge/voltage-drop-formula/ 與 https://ECalPro.com/blog/voltage-drop-calculation-wrong
- 評估門檻：NEC 210.19(A) 與 215.2(A) 資訊性註解建議單段壓降不超過 3%、幹線加分路合計不超過 5%；依 NEC 90.5(C) 資訊性註解不是強制規定。SPEC 因此把三級評估寫成「建議」用語並在 FAQ 逐字揭露，不寫成法規上限。來源：https://www.sparkyready.com/blog/nec-voltage-drop-3-and-5-percent
- AWG 換算（FAQ 用）：直徑 d=0.127×92^((36−n)/39) mm、截面積 A=πd²/4（ASTM B258）。重算驗證 12 AWG=3.31、10 AWG=5.26、8 AWG=8.37、6 AWG=13.30 mm²，與 FAQ 所引一致。來源：https://en.wikipedia.org/wiki/American_Wire_Gauge
- 概念修正：概念筆記只寫「導體電阻固定表→壓降%」。查核後兩點修正寫入 SPEC：(1) IEC 60228 表列值是電阻最大值而非典型值，結果偏保守，FAQ 明示；(2) 純電阻式 ΔV=k·I·L·R 在功率因數非 1 或大截面時會低估，SPEC 改採含電抗的完整投影式並讓使用者填 X（預設 0.080 Ω/km），X=0 時退化為純電阻近似，範圍在 scope 明示。集膚／鄰近效應（IEC 60287）不納入，列為非目標並在免責聲明揭露。

## 手算推導（先於重算）

記號：Rt=R20×[1+α(t−20)]；Zeff 直流=Rt、交流=Rt·cosφ+X·sinφ；壓降=k·I·(L/1000)·Zeff（k：直流／單相 2、三相 √3≈1.7320508）；壓降%=壓降÷V×100；功率損失直流／單相=2I²Rt(L/1000)、三相=3I²Rt(L/1000)；最長距離=p×V÷(k·I·Zeff)×1000（p=0.03／0.05）；建議截面積為同材質由小到大第一個未捨入壓降%≤3 者。捨入皆 half-up，只在輸出套用。

- `basic-dc-12v`：R20=7.41、t=20→Rt=7.41、Zeff=7.41。壓降=2×5×0.01×7.41=0.741→0.74；%=0.741÷12×100=6.175→6.18；負載=11.259→11.26；損失=2×25×7.41×0.01=3.705→3.71；最長3%=0.36÷74.1×1000=4.86→4.9、最長5%=8.10→8.1；exceeds-5；建議需 R≤3.6，6 mm²（3.08）合、4 mm²（4.61）不合→"6"。
- `basic-single-phase`：Rt=7.41×(1+0.00393×55)=7.41×1.21615=9.0117；cosφ=1、X=0→Zeff=9.0117。壓降=2×16×0.03×9.0117=8.6512→8.65；%=3.9324→3.93；負載=211.35；損失=15.36×9.0117=138.42；最長3%=6.6÷288.37×1000=22.9、最長5%=38.1；within-5；建議需 Rt≤6.875，4 mm²（Rt=5.6065）合→"4"。
- `three-phase-pf08`：Rt=0.524；sinφ=√(1−0.64)=0.60；Zeff=0.524×0.8+0.08×0.6=0.4672。壓降=√3×40×0.1×0.4672=√3×1.8688=3.2369→3.24；%=0.8518→0.85；負載=376.76；損失=3×1600×0.524×0.1=251.52；最長3%=11.4÷32.37×1000=352.2、最長5%=587.0；within-3；建議需 Zeff≤1.6455，10 mm²（1.83×0.8+0.048=1.512）合、6 mm²（2.512）不合→"10"。
- `aluminum-single`：鋁 16 mm² R20=1.91、t=20→Rt=1.91；sinφ=√(1−0.36)=0.80；Zeff=1.91×0.6+0.1×0.8=1.226。壓降=2×32×0.05×1.226=3.9232→3.92；%=1.7833→1.78；負載=216.08；損失=2×1024×1.91×0.05=195.584→195.58；最長3%=84.1、最長5%=140.2；within-3；建議需 Zeff≤2.0625，鋁最小尺寸 10 mm²（3.08×0.6+0.08=1.928）即合→"10"。
- `temp-correction-90`：Rt=1.83×1.2751=2.3334（與來源範例一致）；Zeff=2.3334。壓降=2×10×0.02×2.3334=0.9334→0.93；%=0.8116→0.81；負載=114.07；損失=0.4×100×2.3334÷10=9.33（2×100×2.3334×0.02）；最長3%=3.45÷46.67×1000=73.9、最長5%=123.2；within-3；建議需 R20≤6.764，4 mm²（4.61）合→"4"。
- `exact-3-percent`：壓降=2×5×0.03×7.41=2.223→2.22；%=2.223÷74.1×100=3.00 恰好，評估 within-3（≤3 以未捨入值判定）；負載=71.877→71.88；損失=2×25×7.41×0.03=11.115→11.12（half-up 邊界）；最長3%=30.0、最長5%=50.0；建議需 R≤7.41，2.5 mm² 恰合→"2.5"。
- `exceeds-source-no-size`：壓降=2×90×0.1×36=648.00；%=5400.00；負載=12−648=−636.00（不截斷）；損失=2×8100×36×0.1=58320.00；最長3%=0.36÷6480×1000=0.06→0.1、最長5%=0.09→0.1；exceeds-5；建議需 R≤0.02，300 mm²（0.0601）仍不合→null。
- `zero-reactance-pf`：Rt=3.08；Zeff=3.08×0.6+0=1.848。壓降=2×20×0.04×1.848=2.9568→2.96；%=1.3440→1.34；負載=217.04；損失=2×400×3.08×0.04=98.56；最長3%=6.6÷73.92×1000=89.3、最長5%=148.8；within-3；建議需 R≤6.875，4 mm² 合、2.5 mm²（Zeff=4.446>4.125）不合→"4"。
- `reactance-dominant`：Rt=0.0754×1.21615=0.0917；Zeff=0.0917×0.8+0.08×0.6=0.0734+0.048=0.1214（電抗項 0.048 與電阻投影項 0.0734 同量級）。壓降=√3×200×0.2×0.12136=8.4079→8.41；%=2.2126→2.21；負載=371.59；損失=3×40000×0.09170×0.2=2200.75；最長3%=11.4÷42.04×1000=271.2、最長5%=452.0；within-3；建議需 R20≤0.1198，185 mm²（0.0991）合、150 mm²（0.124）不合→"185"。
- `cold-minus-20`：Rt=12.1×[1+0.00393×(−40)]=12.1×0.8428=10.1979。壓降=2×3×0.005×10.1979=0.3059→0.31；%=1.2747→1.27；負載=23.69；損失=2×9×10.1979×0.005=0.9178→0.92；最長3%=0.72÷61.19×1000=11.8、最長5%=19.6；within-3；建議需 R20≤28.47，0.75 mm²（24.5）合、0.5 mm²（36）不合→"0.75"。
- 錯誤案例：`voltage-range-low` 0.99<1.00→RANGE/sourceVoltageV；`current-format-comma` 逗號不合文法→FORMAT/loadCurrentA；`length-empty`→EMPTY/oneWayLengthM；`aluminum-small-size` 鋁 2.5 mm² 無表列值→SIZE_UNAVAILABLE/wireSizeMm2；`dc-pf-not-applicable` 直流填功率因數→NOT_APPLICABLE/powerFactor（適用性先於文法）；`ac-pf-range` 1.01>1.00→RANGE/powerFactor；`reactance-format` 電抗含字母→FORMAT/reactanceOhmPerKm；`temp-minus-zero` "-0" 明文排除→FORMAT/conductorTempC；`first-error-order` sourceVoltageV 先錯→FORMAT/sourceVoltageV，不報 loadCurrentA；`input-limit` raw 13 字元>12→INPUT_LIMIT/oneWayLengthM（容量先於文法與範圍）。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/voltage-drop-calculator.py`，依 SPEC 規則從零實作：Decimal 40 位精度、電阻表與 α 值、溫度修正、sinφ 與 √3 以 Decimal 平方根、half-up 捨入、評估以未捨入百分比、建議截面積逐尺寸試算、完整驗證順序）讀 fixtures.json 逐案深比對：core=20、fails=0。fixtures.json JSON 有效，共 23 案（20 core＋3 controller）。

重算抓到一處手算設計錯誤並已修正：`reactance-format` 原輸入 "0.0800" 為 6 字元，超過該欄 raw 上限 5，依 SPEC 容量先於文法的順序應回 INPUT_LIMIT 而非預期的 FORMAT。已把該案輸入改為 "0.08a"（5 字元、文法錯誤），SPEC 測試表同步改述，修正後重算全數通過。10 個成功案例的手算數值與重算全數一致，無數值修正。

## 範圍與格式檢查

- Scope 已區分 electricity-cost-calculator（電費試算，不算電阻壓降）與同輪 resistor-color-code-lookup（色環查電阻器阻值），皆以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/voltage-drop.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/voltage-drop-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同；文中引用的電阻值（7.41、1.83、0.524、0.0754、3.08、1.91、0.206）、溫度倍率（1.2751、0.8428、1.21615）與 AWG 換算值（3.31、5.26、8.37、13.30 mm²）皆與固定表、公式及 fixtures 一致，評估標籤在 SPEC、fixtures 與報告形狀逐字相同。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；本包由主代理以 GitHub API 發布並登記。未執行 repo 內任何 script/build/test；重算 script 位於規格目錄之外（`build7/api-work/recalc/`），不隨規格提交。
