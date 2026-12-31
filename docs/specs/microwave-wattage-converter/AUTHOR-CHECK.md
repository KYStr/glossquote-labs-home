# 微波功率換算 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，**不是獨立審查**（NOT an independent review）；產品九面向皆 NOT_RUN、分數 null。

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。
- 27 筆字面案例（24 core＋3 controller）。`basic-lower-wattage` 核對點為「1000W 指示 3:00、700W 機型，精確 257.14 秒、實用 4:15」。

## 手算推導（先手算，再獨立重算）

公式：有效功率＝機型功率×火力%÷100；因子＝包裝功率×100÷(機型功率×火力%)；精確秒數＝包裝總秒數×因子；實用秒數＝精確值捨入至最接近的 5 秒（中點進位、下限 5）；攪拌點＝精確值一半捨入至最接近的 5 秒（實用≤10 秒為 null）；能量 kJ＝包裝功率×包裝總秒數÷1000。

| 案例 | 手算 |
| --- | --- |
| basic-lower-wattage | 總秒 180；因子 1000/700＝10/7＝1.428571…→1.4286；精確 180×10/7＝1800/7＝257.142857…→257.14；實用 257.14÷5＝51.43→51×5＝255（4:15）；差 75；百分比 (10/7−1)×100＝42.857…→42.86；能量 1000×180/1000＝180.000；攪拌 128.571÷5＝25.71→26×5＝130；含靜置 255＋120＝375 |
| higher-wattage | 總秒 150；因子 1000/1200＝5/6＝0.8333；精確 125.00；實用 125（2:05）；差 −25；百分比 −16.666…→−16.67；攪拌 62.5÷5＝12.5 中點進位→65 |
| same-wattage | 總秒 285；因子 1；精確 285.00；實用 285（4:45）；攪拌 142.5÷5＝28.5 中點進位→145；含靜置 285＋60＝345 |
| power-level-half | 有效 1000×50/100＝500.00；因子 2.0000（恰等於 2，不警告）；精確 240.00；實用 240（4:00）；百分比 100.00；攪拌 120 |
| power-level-70 | 有效 700.00；因子 1100/700＝11/7＝1.571428…→1.5714；精確 180×11/7＝1980/7＝282.857…→282.86；實用 282.86÷5＝56.57→285（4:45）；差 105；百分比 57.142…→57.14；能量 1100×180/1000＝198.000；攪拌 141.428÷5＝28.29→140 |
| tie-nearest-five | 總秒 102；因子 1.25；精確 127.50；127.5÷5＝25.5 中點進位→130（2:10）；差 28；攪拌 63.75÷5＝12.75→65 |
| small-time-minimum | 總秒 10；因子 2/3＝0.6667；精確 6.666…→6.67；實用 6.67÷5＝1.33→5（0:05）；差 −5；百分比 −33.333…→−33.33；實用≤10 攪拌 null |
| ratio-over-two | 因子 1500/600＝2.5＞2 警告；精確 300.00；實用 300（5:00）；差 180；百分比 150.00；攪拌 150 |
| ratio-under-half | 因子 600/1500＝0.4＜0.5 警告；精確 120.00；實用 120（2:00）；差 −180；百分比 −60.00；攪拌 60 |
| duty-cycle-short | 有效 500.00；因子 2.0000；精確 40.00；實用 40（0:40）＜60 且火力＜100 警告；攪拌 20 |
| standing-carried | 因子 1200/900＝4/3＝1.3333；精確 320.00；實用 320（5:20）；差 80；百分比 33.333…→33.33；能量 288.000；攪拌 160；含靜置 320＋180＝500 |
| max-watts-boundary | 3000/3000 因子 1；精確 60.00；實用 60（1:00）；攪拌 30；能量 180.000 |
| min-watts-boundary | 100/100 因子 1；精確 30.00；實用 30（0:30）；攪拌 15；能量 100×30/1000＝3.000 |
| seconds-leading-zero | 秒欄 `05` 合法；總秒 65；精確 65.00；實用 65（1:05）；攪拌 32.5÷5＝6.5 中點進位→35 |

錯誤案例手算核對：`watts-range-low` 99＜100→RANGE/referenceWatts；`watts-integer-format` `70.0` raw 4 字元未超限、非整數文法→INTEGER_FORMAT/actualWatts；`seconds-range` 60＞59→RANGE/packageSeconds；`seconds-format` `5a`→FORMAT/packageSeconds；`total-time-zero` 0×60＋0＝0→跨欄 RANGE/packageSeconds；`minutes-range` 121＞120→RANGE/packageMinutes；`power-range-zero` 0＜1→RANGE/powerLevelPercent；`standing-range` 31＞30→RANGE/standingMinutes；`first-error-order` referenceWatts 空白先於 actualWatts 文法→EMPTY/referenceWatts；`watts-input-limit` `10000` raw 5 字元＞4→INPUT_LIMIT/referenceWatts（容量先於文法與範圍）。

獨立重算：`api-work/recalc/microwave-wattage-converter.py`（位於規格目錄外）以 Fraction 精確有理數從零實作 SPEC 規則，逐案深比對結果 **core=24、fails=0、total=27**，手算與重算全數一致，無手算錯誤。Controller 案例為狀態案例，依 SPEC userFlow 表核對，不由核心重算覆蓋。

## 來源查證與修正

- 能量等值公式（時間與功率成反比）為物理定義（能量＝功率×時間）；USDA FSIS《Cooking Safely in the Microwave Oven》支持其適用前提與限制：微波加熱不均勻會留冷點、應中途攪拌或旋轉、加熱時間因機型功率與效率而異、務必留靜置時間且靜置會完成加熱、之後以食物溫度計檢查中心溫度。本工具的攪拌點、靜置不縮放與免責聲明依此固定。
- 修正一（概念筆記「50% 火力≈全火力兩倍時間」）：GE Appliances 對火力段的說明是能量在該百分比的時間內輸出（火力 7 為 70% 的時間、火力 3 為 30% 的時間），即平均功率模型只在平均能量上成立；傳統機型以開／關週期達成、變頻機型連續輸出降低功率，兩者加熱均勻度不同。SPEC 因此把火力百分比固定為平均功率模型，並新增 `SHORT_TIME_DUTY_CYCLE` 警告（火力＜100 且實用時間＜60 秒），不宣稱低火力與全火力加熱效果等同。
- 修正二（靜置時間）：概念筆記未定靜置處理；依 USDA FSIS「靜置會完成加熱」且靜置靠傳導而非微波輸入，SPEC 固定靜置分鐘原樣保留、不乘以換算因子，並以 `standing-carried` 案例鎖定。
- 功率定義：SPEC 明示功率指輸出功率而非輸入耗電功率（機身標籤可能同時列出較高的輸入值），包裝未標示功率時不猜測預設值。
- 實用秒數刻度：微波爐計時以分：秒設定，本工具固定捨入至最接近的 5 秒（中點進位、下限 5 秒）作為建議設定，精確值同時輸出供複核；此為本工具的實用刻度決定，非來源標準，已在 SPEC 明示。

## 一致性檢查

- disclaimerZh／disclaimerEn 在 SPEC 內各出現 2 處（定義處與 FAQ），且與 fixtures 14 個成功 core 案例的結果欄位逐字相同（程式驗證通過）。
- SPEC、BRIEF、fixtures 內無 `src/*.mjs` 路徑；實作路徑全為 `public/js/` 版面（core/controller/app/worker-handler）。
- BRIEF 路徑為實際 repo 路徑 `docs/specs/microwave-wattage-converter/`。
- 報告固定檔名 `microwave-wattage-converter-report.json`，canonical compact JSON（key 升序、末尾 LF、上限 2,097,152 bytes）；警告門檻（因子 2、1/2、60 秒）與案例判定一致，因子恰等於 2 不警告以 `power-level-half` 鎖定。
- 未跑任何 registry/coordination 指令、未用 git、未開 PR；產品檢查、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN。
