# 酵母換算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 採用係數：King Arthur Baking 專業參考《Yeast》「To convert from fresh yeast to active dry yeast, multiply the fresh quantity by 0.4」「To convert from fresh yeast to instant dry yeast, multiply the fresh quantity by 0.33」，並註明「it is best to follow the conversion ratio provided by the manufacturer」；同頁另述為維持麵糰總重，多數製造商建議以額外水量補足乾酵母與新鮮酵母的重量差（本工具 waterAdjustmentGrams 的依據）。來源：https://www.kingarthurbaking.com/pro/reference/yeast
- 來源分歧一（家庭版 1:1）：King Arthur Baking 家庭指南（Baker's Hotline）採簡化版「multiply the fresh quantity by 0.33」換成任一種乾酵母、兩種乾酵母 1:1 互換（https://www.kingarthurbaking.com/comment/641451）；其乾酵母比較文亦稱活性乾酵母只是起步較慢、長發酵後會追上。SPEC 採專業版係數（區分兩種乾酵母、可逆換算），並在 scope 揭露與 FAQ 明示 1:1 版本的差異（7 克活性乾酵母→速發酵母：家庭版 7.0 克 vs 本工具 5.8 克）。
- 來源分歧二（Fleischmann's 不對稱規則）：Fleischmann's 官方 Yeast 101 稱以活性乾酵母取代速發酵母用多 25%、以速發酵母取代活性乾酵母用等量，並稱 1 包乾酵母等於一小塊 0.6 盎司新鮮酵母、2 盎司大塊等於 3 包（https://www.fleischmannsyeast.com/baking-basics/yeast-101/）。其互換規則不對稱（往返不回原量），SPEC 改採單一可逆係數集，並揭露此分歧；「改用活性乾酵母預留較長發酵」的提示方向與 Fleischmann's「Add 20 minutes to the rise time」一致，但 SPEC 不釘定分鐘數（發酵時間依麵糰而異，僅給方向性提示）。
- 來源分歧三（Red Star 包裝基準）：Red Star 換算表以 2 盎司新鮮酵母塊＝3 包乾酵母（每包 7 克、2¼ 茶匙）、1/3 塊（0.67 盎司、18.9 克）＝1 包為基準，並稱任一種乾酵母皆可替代（https://redstaryeast.com/yeast-conversion-chart/）。依此新鮮:乾約 2.7:1；本工具新鮮→速發為 100:33（約 3.03:1），7 克速發酵母等量新鮮酵母為 21.2 克，與 Red Star 的 18.9 克不同，已在 FAQ 逐字揭露。
- 來源分歧四（Lesaffre 區間）：Lesaffre 官方說明速發酵母用量為壓縮酵母的 1/3 至 1/4（區間而非單一係數），活性乾酵母以 35–38°C 溫水活化 10–15 分鐘，新鮮壓縮酵母含水約 68%、常見 42 克小塊與 500 克大塊（https://www.lesaffre.com/trends-mag/what-are-the-different-forms-of-yeast/）。SPEC 的 REHYDRATE_WARM_WATER 提示採其溫度與時間；42 克與 500 克案例對應其包裝規格；含水 68% 僅作 FAQ 背景，加水調整採 King Arthur 的重量差補償而非含水率建模，SPEC 已明示。
- 概念修正：概念筆記提及「速發酵母＝活性乾酵母×0.75」的常見說法；查核後該值與任何一手來源都不吻合——King Arthur 專業係數推得 ×0.33÷0.40＝×0.825，Fleischmann's 推得 ×0.80（活性乾多 25% 的倒數），家庭版為 ×1.0。SPEC 採專業係數的 ×0.825（以分數 33/40 精確運算），並在揭露段落列出各來源，不採用 0.75。
- 茶匙密度：Red Star 與 Fleischmann's 皆以 1 包＝7 克＝2¼ 茶匙定義，故乾酵母密度＝7÷2.25＝28/9 克/茶匙（約 3.111 克），兩種乾酵母相同；市面另有約 3 克或 4 克/茶匙的說法（依品牌與量法），SPEC 釘定包裝定義值並在 scope 揭露茶匙僅為輔助顯示、重量為準。新鮮酵母為濕塊，兩來源皆以重量或塊數計量，SPEC 因此拒絕新鮮酵母的體積單位（VOLUME_NOT_APPLICABLE）。

## 手算推導（先於重算）

記號：係數 fresh＝1、activeDry＝0.40、instant＝0.33；目標克數＝來源克數×目標係數÷來源係數；茶匙＝克數×9/28；包數＝克數÷7；盎司＝克數÷28.349523125；加水調整＝來源克數−目標克數。捨入 half-up（克 1 位、盎司/茶匙/包/百分比 2 位、實用茶匙最接近 ¼）。

- `fresh-to-instant-42`：42×0.33＝13.86→13.9；盎司 13.86÷28.3495＝0.4889→0.49；茶匙 13.86×9/28＝4.455→4.46（平手進位）；實用 4.455×4＝17.82→18/4＝4.50；包 13.86÷7＝1.98；活性乾等量 42×0.4＝16.8；加水 42−13.86＝28.14→28.1。
- `fresh-to-active-42`：42×0.4＝16.8；盎司 0.5926→0.59；茶匙 16.8×9/28＝5.4→5.40；實用 21.6→22/4＝5.50；包 2.40；加水 25.2。
- `packet-active-to-instant`：1 包＝7 克；速發 7×0.33÷0.40＝5.775→5.8；盎司 0.2037→0.20；茶匙 5.775×9/28＝1.85625→1.86；實用 7.425→7/4＝1.75；包 5.775÷7＝0.825→0.83（平手進位）；新鮮等量 7÷0.4＝17.5；加水 1.225→1.2。
- `instant-7-to-active`：7×0.40÷0.33＝8.4848→8.5；盎司 0.2993→0.30；茶匙 2.7273→2.73；實用 10.909→11/4＝2.75；包 1.2121→1.21；新鮮 7÷0.33＝21.2121→21.2；加水 −1.4848→-1.5。
- `instant-to-fresh-10`：10÷0.33＝30.303→30.3；盎司 1.0689→1.07；茶匙/包 null；活性乾等量 10×0.40÷0.33＝12.1212→12.1；加水 −20.303→-20.3。
- `active-to-fresh-7`：7÷0.4＝17.5；盎司 0.6173→0.62；速發等量 5.775→5.8；加水 −10.5。
- `tbsp-input-instant`：1 湯匙＝3 茶匙×28/9＝9.3333 克→9.3；活性乾 9.3333×0.40÷0.33＝11.3131→11.3；盎司 0.3991→0.40；茶匙 3.6364→3.64；實用 14.545→15/4＝3.75；包 1.6162→1.62；新鮮 28.2828→28.3；加水 −1.9798→-2.0。
- `oz-input-fresh`：0.6×28.349523125＝17.0097→17.0；活性乾 6.8039→6.8；盎司 0.24（0.6×0.4 恰為 0.24）；茶匙 2.1870→2.19；實用 8.748→9/4＝2.25；包 0.9720→0.97；速發等量 5.6132→5.6；加水 10.2058→10.2。
- `same-type-tsp`：3 茶匙×28/9＝9.3333→9.3，目標同 9.3；茶匙回算恰 3.00；包 1.3333→1.33；盎司 0.3292→0.33；加水 0.0。
- `quarter-tsp-tie`：1.125 茶匙×28/9＝3.5 克；茶匙 1.125→1.13（2 位平手進位）；實用 1.125×4＝4.5 平手→5/4＝1.25；包 0.50；盎司 0.1235→0.12；活性乾等量 4.2424→4.2；新鮮 10.6061→10.6。
- `gram-tie-rounding`：25×0.33＝8.25→8.3（0.1 位平手進位）；加水 16.75→16.8（平手）；茶匙 2.6518→2.65；實用 10.607→11/4＝2.75；包 1.1786→1.18；盎司 0.2910→0.29；活性乾等量 10.0。
- `percent-basic`：500×1.4%＝7.0 克速發；活性乾 8.4848→8.5（同 instant-7 案例）；百分比：速發 1.40、活性乾 8.4848÷500×100＝1.6970→1.70、新鮮 21.2121÷500×100＝4.2424→4.24。
- `percent-fresh-1000`：1000×2%＝20 克新鮮；速發 6.6；茶匙 2.1214→2.12；實用 8.486→8/4＝2.00；包 0.9429→0.94；盎司 0.2328→0.23；百分比新鮮 2.00、活性乾 0.80、速發 0.66；加水 13.4。
- `large-fresh-500`：500×0.33＝165.0；茶匙 53.0357→53.04；實用 212.14→212/4＝53.00；包 23.5714→23.57；盎司 5.8199→5.82；活性乾 200.0；加水 335.0。
- `max-input-10000`：10000×0.40÷0.33＝12121.2121→12121.2；盎司 427.5632→427.56；茶匙 3896.104→3896.10；實用 15584.4→15584/4＝3896.00；包 1731.6017→1731.60；新鮮 30303.0303→30303.0；加水 −2121.2121→-2121.2。
- 錯誤案例：`volume-fresh-error` 新鮮酵母用茶匙→VOLUME_NOT_APPLICABLE/amountUnit；`amount-format` 逗號→FORMAT/amount；`amount-zero-range` 0 克＜0.1→RANGE/amount；`mode-conflict` convert 模式填 flourGrams→MODE_CONFLICT/flourGrams；`percent-range` 10.001＞10→RANGE/yeastPercent；`first-error-order` fromType「dry」與 amount「1,5」並存，種類檢查（步驟 5）先於數量文法（步驟 6）→FORMAT/fromType；`percent-product-range` 10×0.01%＝0.001 克＜0.1→RANGE/yeastPercent。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/yeast-converter.py`，依 SPEC 規則從零實作：欄位順序與模式存在性檢查、千分位整數解析、Fraction 精確係數與單位換算、¼ 茶匙捨入、half-up 格式化）讀 fixtures.json 逐案深比對：core=22、controller=3、total=25、fails=0，手算值與重算全數一致，無需修正案例。往返精確性另驗：7 克活性乾→速發 231/40 克→活性乾恰回 7 克。fixtures.json JSON 有效。

## 範圍與格式檢查

- Scope 已區分 cooking-measurement-converter（一般食材密度換算）、bakers-percentage-calculator（整份配方百分比縮放）與 unit-converter（純單位換算），皆以 slug 區分、未杜撰連結；來源連結皆為 2026-12-21 查核的一手頁面。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/yeast.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/yeast-converter/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與 fixtures 逐字相同（程式驗證各出現 2 處且與 fixtures 一致），文中係數（0.40／0.33）與 fixtures 一致，提示文字在 SPEC 固定一處、結果只帶代碼。
- 未跑任何登記／coordination 指令，未使用 git，未合併；本規格包由父代理以 GitHub API 發布並登記。
