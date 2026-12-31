# 地板用量計算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 面積法與損耗 10%：Pergo（Mohawk）官方 Project Planner：「Multiply the length by the width of your room(s)… Add a 10% waste factor to your total square footage to account for cutting, installation errors and variation in floor design… Divide the total required square footage (B) by the number of square feet covered per carton」，箱數進位；並註明每箱平方英尺依款式而異、須查包裝，Pergo Hardwood 依 NWFA 建議 15%。來源：https://pergo-cdn.azureedge.net/pdfs/Pergo_Project_Checklist.pdf
- 損耗慣例分歧：NWFA 一級材料直鋪 5%、斜鋪 10%（二手整理引用 NWFA 慣例）；Pergo 一般鋪設 10%、實木 15%。各來源依材料與鋪法不同，SPEC 因此釘定三種可選預設（simple 5／standard 10／diagonal 15，預設 standard）加自訂 0–50%，並在免責聲明揭露為估算，不宣稱單一通用值。
- 標示覆蓋與幾何覆蓋可不一致：台灣廠商規格例 1200×192 mm、14 片／箱標示「每箱 1 坪」，但單片面積 0.2304 m²×14＝3.2256 m²，與 1 坪＝400/121＝3.305785… m² 相差 2.49%。來源：https://polishin.com.tw/laminate-flooring/ 。SPEC 因此釘定標示優先、差異超過 1% 警告、sparePlanks 可為負且照實輸出。
- 單位精確定義：1 in＝25.4 mm 精確（1959 年國際碼磅協議，NIST SP 811），故 1 ft＝0.3048 m、1 ft²＝0.09290304 m² 皆精確；1 坪＝400/121 m²（6 台尺見方、1 台尺＝10/33 m），1 m²＝0.3025 坪為精確倒數。SPEC 全程以分數運算，不使用 3.3058 等截斷小數。
- 概念修正一（中間捨入）：Pergo 工作表把含損耗總面積先進位為整數平方英尺再除以每箱面積；該進位是英制工作表便利做法，會使結果依單位而異。SPEC 改為精確有理數一次進位至整箱（ceil 以精確值計算），`ceil-uses-exact-not-rounded` 案例固定此行為：以顯示值計算會少一箱。
- 概念修正二（覆蓋優先序）：概念筆記未定標示與幾何覆蓋何者優先；依 Pergo「查每箱包裝標示」的購買實務，SPEC 釘定標示優先並揭露差異，而非以幾何值取代廠商標示。

## 手算推導（先於重算）

記號：net＝淨面積（m²）、req＝net×(1＋waste/100)、plank＝單片面積、geo＝plank×每箱片數、eff＝標示（若有）否則 geo、boxes＝ceil(req/eff)、theo＝ceil(req/plank)。換算：ft²＝0.09290304 m²、坪＝400/121 m²、m²→坪×0.3025、m²→ft²÷0.09290304。

- `basic-dimensions`：net＝5×4＝20（ft² 215.28、坪 6.0500）；req＝22；plank＝1.2×0.2＝0.24、geo＝2.4；boxes＝ceil(22/2.4)＝ceil(9.1667)＝10；購買 24、剩餘 2.0000、相對淨 4.0000；theo＝ceil(91.6667)＝92、購買 100 片、剩 8。
- `direct-ping-stated`：net＝10 坪＝4000/121＝33.0579（ft² 355.83）；req＝11 坪＝36.3636；plank＝0.2304、geo＝3.2256、標示 1 坪＝3.3058 為 eff；差異＝(3.305785−3.2256)/3.2256×100＝2.49%＞1%→警告；boxes＝11 坪/1 坪＝11（恰整數）；購買 36.3636、剩餘 0；theo＝ceil(157.828)＝158、購買 154 片、剩 −4（標示大於幾何，照實輸出）。
- `imperial-ft-in`：net＝120 ft²＝11.1484（坪 3.3724）；simple 5%→req＝126 ft²＝11.7058；plank＝48×7 in＝336 in²＝0.216774、geo＝2.1677（23.3333 ft²）；boxes＝ceil(126/23.3333)＝ceil(5.4)＝6；購買 13.0064、剩餘 1.3006；theo＝126/2.3333＝54（恰整數）、購買 60、剩 6。
- `diagonal-15`：net＝12（ft² 129.17、坪 3.6300）；req＝13.8；plank＝1.38×0.193＝0.26634、geo＝2.13072；boxes＝ceil(6.4766)＝7；購買 14.9150、剩餘 1.1150；theo＝ceil(51.81)＝52、購買 56、剩 4。
- `custom-zero`：net＝10、req＝10；plank＝0.2、geo＝1.0；boxes＝10、剩餘 0；theo＝50、剩 0。
- `custom-decimal`：net＝20、7.5%→req＝21.5；boxes＝ceil(21.5/2.4)＝ceil(8.9583)＝9；購買 21.6、剩餘 0.1000；theo＝ceil(89.5833)＝90、購買 90、剩 0。
- `exact-box-boundary`：net＝20、req＝22、標示 2.2；boxes＝22/2.2＝10（恰整數不加箱）；差異＝−8.33%→警告；theo＝92、剩 8。
- `just-over-boundary`：net＝20.01（ft² 215.39、坪 6.0530）、req＝22.011；boxes＝ceil(10.005)＝11；購買 24.2、剩餘 2.1890；theo＝ceil(91.7125)＝92、購買 110、剩 18。
- `ceil-uses-exact-not-rounded`：net＝30.05（ft² 323.46、坪 9.0901）、req＝33.055；標示 35.58 ft²＝35.58×0.09290304＝3.3054901632（顯示 3.3055）；精確商＝33.055/3.3054901632＝10.0000297→boxes＝11（若以顯示值 33.0550/3.3055 計算恰為 10，會少一箱）；購買 36.3604、剩餘 3.3054；差異 2.48%→警告；theo＝ceil(143.49)＝144、購買 154、剩 10。
- `cm-units`：net＝4×3＝12、req＝13.2；plank＝1.2×0.2＝0.24、geo＝2.4；boxes＝ceil(5.5)＝6；購買 14.4、剩餘 1.2000；theo＝55、剩 5。
- `stated-close-no-warning`：標示 2.38、geo 2.4，差異＝−0.8333%→−0.83，絕對值 ≤1% 不警告；boxes＝ceil(22/2.38)＝ceil(9.2437)＝10；購買 23.8、剩餘 1.8000。
- `minimum-area`：net＝0.1×0.1＝0.01（ft² 0.11、坪 0.0030）；plank＝0.05×0.02＝0.001、geo＝0.01；boxes＝1；theo＝10、剩 0。
- `maximum-area`：net＝10000（ft² 107639.10、坪 3025.0000）；50%→req＝15000；plank＝5×1＝5、geo＝1000；boxes＝15；theo＝3000、剩 0。
- 錯誤案例：`mode-conflict` 長×寬模式 directArea 非空→MODE_CONFLICT/directArea；`room-length-format` 逗號不合文法→FORMAT/roomLength；`plank-width-range` 2000 mm＝2 m＞1→RANGE/plankWidth；`planks-per-box-integer`「9.5」非整數文法→INTEGER_FORMAT/planksPerBox（初稿誤用「10.5」，其 raw 4 字元先觸發 INPUT_LIMIT，重算查出後改為 3 字元的「9.5」）；`coverage-incomplete` 只有單位→COVERAGE_INCOMPLETE/statedCoveragePerBox；`waste-custom-range` 50.001＞50→RANGE/wastePercentCustom；`net-area-range` 200×100＝20000＞10000→RANGE/areaMode；`first-error-order` roomLength 先錯→FORMAT/roomLength，不報 plankLength。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/flooring-calculator.py`，依 SPEC 規則從零實作：欄位順序與模式存在性檢查、千分位整數解析、Fraction 精確單位換算、標示優先與 1% 警告門檻、精確 ceil、half-up 格式化）讀 fixtures.json 逐案深比對：core=21、controller=3、total=24、fails=0。重算查出一處手算案例錯誤（`planks-per-box-integer` 的 raw 長度先觸發 INPUT_LIMIT），已修正案例輸入為「9.5」並重跑全數通過；其餘手算值與重算一致。fixtures.json JSON 有效。

## 範圍與格式檢查

- Scope 已區分 tile-estimator（磚縫／填縫／黏著劑）、paint-coverage-calculator（液體覆蓋率）、brick／concrete-bag（砌體體積）與 unit-converter（純換算），皆以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/flooring.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/flooring-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中損耗數字（5／10／15）與 fixtures 的預設案例一致，警告文字在 SPEC 固定一處、報告只帶代碼。
- 未跑任何登記／coordination 指令，未使用 git，未合併；本規格包由父代理以 GitHub API 發布並登記。
