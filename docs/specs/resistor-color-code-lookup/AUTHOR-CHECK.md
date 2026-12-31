# 電阻色碼查詢 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 色碼表：IEC 60062:2016 Table 1（色環值）。查核來源逐值核對：有效數字 black 0、brown 1、red 2、orange 3、yellow 4、green 5、blue 6、violet 7、grey 8、white 9；倍率 black ×1 至 white ×10⁹、gold ×0.1、silver ×0.01、pink ×0.001；容差 brown ±1%（F）、red ±2%（G）、orange ±0.05%（W）、yellow ±0.02%（P）、green ±0.5%（D）、blue ±0.25%（C）、violet ±0.1%（B）、grey ±0.01%（L）、gold ±5%（J）、silver ±10%（K）、無容差環 ±20%（M）；溫度係數 black 250、brown 100、red 50、orange 15、yellow 25、green 20、blue 10、violet 5、grey 1 ppm/K，white 無值。來源：https://thescience360.com/simulations/resistor-color-code/ （標示 IEC 60062:2016 表）、https://encyclopedia.thefreedictionary.com/Electronic+color+code#cite_ref-MIL_HDBK_199C_7-0 （IEC 60062:2016 完整表含字母碼）、https://standards.iteh.ai/catalog/standards/iec/3c8583d5-16b0-46d5-8c09-72e4aff48a72/iec-60062-2004?reviews=true （IEC 60062:2004 Table 1 對照舊版值）。
- 來源修正（概念筆記與來源衝突，依來源修正）：
  1. 概念筆記寫 grey 容差 ±0.05%。IEC 60062:2016 表列 grey 為 ±0.01%（字母 L），±0.05% 是 orange（W）；2004 版 Table 1 中 grey 容差無值、orange 為 ±0.05%。部分舊零件與舊圖表以 grey 表示 ±0.05%，SPEC 採 2016 版值（grey ±0.01%、orange ±0.05%、yellow ±0.02%），並在免責聲明與 FAQ 逐字揭露舊零件差異，不提供舊版模式。`grey-tolerance-2016` 與 `orange-tolerance` 兩案鎖定此修正。
  2. 概念筆記只提 gold ×0.1 與 silver ×0.01 倍率。IEC 60062:2016 新增 pink ×0.001（10⁻³），SPEC 倍率角色納入 pink 並以 `pink-multiplier` 案鎖定；pink 無容差與溫度係數值，容差／溫度係數角色不允許 pink。
  3. 溫度係數 green 為 20 ppm/K、black 為 250 ppm/K、grey 為 1 ppm/K（部分簡化圖表省略此三值）；SPEC 依 2016 完整表固定，溫度係數角色允許 black–grey 共 9 色，不允許 white（無表列值）。
- E 系列：概念筆記提及反查可含 E6／E12／E24 標準值處理。SPEC 定案不做 E 系列吸附：反查回傳全部 2 位（4 環）或 3 位（5 環）有效數字可表示值中相對偏差最小者（平手取較小），E 系列值為其子集，FAQ 逐字揭露。理由：色碼本身可表示全部 2／3 位有效數字，E 系列是選購偏好而非色碼規則，混入會使同一目標在不同 E 假設下得到不同色環。
- 零歐姆跳線（單一黑環）與 SMD 標記不在 IEC 60062 色環 3–6 環範圍，列非目標；band1 為 black（前導零）回 COLOR_NOT_ALLOWED。

## 手算推導（先於重算）

記號：標稱值=有效數字×10^倍率指數；最小值=標稱值×(1−容差÷100)、最大值=標稱值×(1+容差÷100)，皆精確有限小數不捨入；顯示值依數值選 Ω（<1,000）、kΩ（<1,000,000）、MΩ（<1,000,000,000）、GΩ 並以正規十進位呈現；反查偏差=(候選−目標)÷目標×100，half-up 至小數 2 位（絕對值進位、保留負號）。

- `basic-4band-4k7`：47×10²=4700→4.7 kΩ；±5%（J）：4700×0.95=4465、×1.05=4935→4.465 kΩ／4.935 kΩ。
- `three-band-no-tolerance`：22×10¹=220 Ω；無容差環 ±20%（M）：220×0.8=176、×1.2=264。
- `five-band-1pct`：100×10¹=1000→1 kΩ；±1%（F）：990（990 Ω）、1010（1.01 kΩ），顯示單位跨界。
- `six-band-tempco`：220×10⁰=220 Ω；±1%：217.8、222.2；第 6 環 red=50 ppm/K。
- `gold-multiplier-subohm`：47×10⁻¹=4.7 Ω；±5%：4.465、4.935。
- `silver-multiplier`：47×10⁻²=0.47 Ω；±10%（K）：0.423、0.517。
- `pink-multiplier`：10×10⁻³=0.01 Ω；±5%：0.0095、0.0105。
- `grey-tolerance-2016`：100×10⁰=100 Ω；grey ±0.01%（L）：100×(1−0.0001)=99.99、×(1+0.0001)=100.01。
- `orange-tolerance`：10×10²=1000→1 kΩ；orange ±0.05%（W）：999.5（999.5 Ω）、1000.5（1.0005 kΩ）。
- `max-value`：999×10⁹=999,000,000,000→999 GΩ；violet ±0.1%（B）：×0.999=998,001,000,000（998.001 GΩ）、×1.001=999,999,000,000（999.999 GΩ）。
- `six-band-grey-tempco`：100 Ω ±1%：99、101；第 6 環 grey=1 ppm/K。
- `encode-exact-4band`：目標 4700，2 位有效數字候選 47×10²=4700 精確命中，偏差 0.00；色環黃、紫、紅、金；±5% 範圍同 `basic-4band-4k7`。
- `encode-tie-smaller`：目標 4755，3 位候選 475×10¹=4750 與 476×10¹=4760 絕對差皆 5，平手取較小 4750；偏差=(4750−4755)÷4755×100=−500÷4755=−0.105152…→−0.11；色環黃、紫、綠、棕、棕；±1%：4750×0.99=4702.5、×1.01=4797.5→4.7025 kΩ／4.7975 kΩ。
- `encode-subohm`：目標 0.47，候選 47×10⁻²=0.47 精確命中；色環黃、紫、銀、銀；±10%：0.423、0.517。
- `encode-nearest-4band`：目標 5150，2 位候選 51×10²=5100 與 52×10²=5200 絕對差皆 50，平手取較小 5100；偏差=(5100−5150)÷5150×100=−50÷5150×100=−0.97087…→−0.97；色環綠、棕、紅、金；±5%：4845、5355。
- 錯誤案例：`gold-as-digit` band1=gold，數字角色不允許 gold→COLOR_NOT_ALLOWED/band1；`white-tolerance` band4=white，容差角色不允許 white→COLOR_NOT_ALLOWED/band4；`band5-not-applicable` 4 環填 band5→NOT_APPLICABLE/band5；`encode-bandcount-3` 反查環數 3→NOT_APPLICABLE/bandCount（環數適用性先於色環欄位）；`target-zero-range` 目標 0 不大於 0→RANGE/targetOhms；`first-error-order` band1=gold 先錯→COLOR_NOT_ALLOWED/band1，不報 band4 的 white。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/resistor-color-code-lookup.py`，依 SPEC 規則從零實作：整數有效數字×10 冪指數表示阻值、容差以百分之百分點整數運算、正規十進位字串由整數組裝、反查以 Fraction 精確比較相對偏差並平手取小、偏差 half-up 以整數餘數判定、完整驗證順序）讀 fixtures.json 逐案深比對：core=21、fails=0。fixtures.json JSON 有效，共 24 案（21 core＋3 controller）。

重算抓到一處手算設計錯誤並已修正：`encode-nearest-4band` 初稿以目標 5000 手算最近候選為 5100（誤以 E24 序列思考，漏了 50×10²=5000 本身即精確可表示）。已把該案目標改為 5150（候選 5100 與 5200 等距、平手取較小 5100，偏差 −0.97%），SPEC 測試表與上節手算推導同步改述，修正後重算全數通過。其餘 14 個成功案例的手算數值與重算全數一致。

## 範圍與格式檢查

- Scope 已區分 voltage-drop-calculator（導體壓降，輸入為線路參數）與 unit-converter 類工具（單位換算），皆以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/resistor-color-code.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/resistor-color-code-lookup/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同；文中引用的色碼值（47×10²=4700、grey ±0.01%、orange ±0.05%、pink ×0.001、溫度係數 250／100／50／15／25／20／10／5／1 ppm/K）皆與固定表及 fixtures 一致，容差字母（M／K／J／F／G／W／P／D／C／B／L）在 SPEC、fixtures 與報告形狀逐字相同。
- 未跑任何登記／coordination 指令，未使用 git，未開 PR；本包由主代理以 GitHub API 發布並登記。未執行 repo 內任何 script/build/test；重算 script 位於規格目錄之外（`build7/api-work/recalc/`），不隨規格提交。
