# 氣炸鍋換算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 新鮮食材規則：KitchenAid 官方指引「How to use an air fryer: settings and tips」原文：「Conventional oven baking to air frying: Reduce the air fryer temperature to 25°F below suggested oven temperature, then reduce the cook time by 20 percent.」來源：https://www.kitchenaid.com/countertop-appliances/pinch-of-help/how-to-use-an-air-fryer?utm_source=ocm+crm&utm_medium=email&utm_campaign=2026-en-us-sda-tg-mql-om_sdaonbgsg_coven-na-na_na-dopp-om&utm_content=s1a&utm_term=na_na&lid=am92mh424lvv 。SPEC 釘定溫度偏移 −25°F、時間因子 4/5（減少 20%），兩數皆出自同一製造商的同一段指引，不拼湊不同來源的區間中點。
- 冷凍食材規則：Instant Brands UK 官方換算表原文：「As a general rule, reduce the oven temperature by 20°C and reduce the cooking time by around 20–25% for fresh food. For many frozen foods, keep the temperature the same but reduce the cooking time by around 50%.」來源：https://instantpot.co.uk/air-frying-101-how-to-convert-oven-cooking-times-to-your-air-fryer/ 。KitchenAid 指引未涵蓋冷凍包裝食品，SPEC 對冷凍採用 Instant Brands UK 的「溫度不變、時間減半」單一規則（因子 1/2），並明示來源分工。
- 來源分歧（已揭露）：Instant Brands UK 對新鮮食材建議降低 20°C（約 36°F）、時間減少 20–25%，與 KitchenAid 的 25°F（約 13.9°C）、20% 不同；其他製造商手冊亦有 10°C 等不同偏移。SPEC 釘定 KitchenAid 規則集為唯一正準，scope 與免責聲明揭露結果因機型而異，不宣稱存在通用標準。
- 概念修正一（攝氏偏移）：概念筆記寫「25°F（約 14°C）」。25°F 溫度間隔精確等於 125/9 °C＝13.888…°C，既非 14°C 更非常見圖表的 15°C（15°C 間隔等於 27°F）。SPEC 因此只釘定華氏正準偏移：先換算為 °F、套用 ±25°F、再換算回 °C；同一物理溫度以 °F 或 °C 輸入得到相同精確結果（`celsius-input` 案例固定此行為：200°C→392°F→367°F→186.11°C，而非 200−15＝185°C）。
- 概念修正二（反向換算）：製造商指引只公布烤箱→氣炸鍋方向。SPEC 把反向定義為精確算術逆運算（＋25°F、×5/4；冷凍 ×2），並明示建議設定與整數分鐘的捨入使來回換算不必然回到原值（`forward-small-time` 與 `reverse-roundtrip-asymmetry` 成對固定：7 分鐘→6 分鐘→8 分鐘）。
- 概念修正三（旋風食譜）：Instant Brands UK 對風扇烤箱食譜仍建議套用同一換算，其他指引則主張旋風食譜溫度不變。SPEC 將旋風／風扇食譜列為非目標，輸入一律視為一般靜止空氣烤箱食譜，FAQ 要求使用者先依原食譜說明換算，避免同一工具內兩套互相矛盾的溫度規則。
- 警告門檻：常見籃式氣炸鍋上限美規 400°F、歐規 200°C、下限約 180°F／80°C，依輸入單位的建議設定判定，恰等於門檻不警告（`celsius-frozen-boundary` 固定 200°C 不警告、`frozen-tie-half-up` 固定 400°F 不警告）。

## 手算推導（先於重算）

記號：inF／inC＝輸入溫度精確值；convF＝inF＋偏移（新鮮正向 −25、反向 ＋25、冷凍 0）；convC＝(convF−32)×5/9；設定＝精確值捨入至最接近的 5 度（中點進位）；exact＝分鐘×因子（新鮮正向 4/5、冷凍正向 1/2、反向 5/4、冷凍反向 2）；conv＝max(1, exact 四捨五入至整數)；check＝clamp(exact×3/4 四捨五入, 1, conv)；shake＝clamp(exact×1/2 四捨五入, 1, conv)。

- `basic-oven-to-airfryer`：inC＝368×5/9＝204.44；convF＝375、convC＝343×5/9＝190.56；設定 375／190；exact＝24、conv 24、check 18、shake 12、差 −6。
- `celsius-input`：inF＝200×9/5＋32＝392；convF＝367、convC＝335×5/9＝186.11；設定 365／185；時間同上 24／18／12。
- `frozen-keep-temp`：inC＝393×5/9＝218.33；偏移 0，設定 425／220；exact＝10、check＝round(7.5)＝8、shake 5；425＞400→ABOVE_COMMON_MAX。
- `reverse-fresh`：inC＝190.56；convF＝400、convC＝204.44；設定 400／205；exact＝30、check＝round(22.5)＝23、shake 15、差 ＋6。
- `reverse-frozen`：inF＝180×9/5＋32＝356；設定 355／180；exact＝20、check 15、shake 10、差 ＋10。
- `time-rounding`：convF＝325、convC＝293×5/9＝162.78；設定 325／165；exact＝14.40→conv 14；check＝round(10.8)＝11、shake＝round(7.2)＝7（自精確值，非自 14）。
- `frozen-tie-half-up`：exact＝7.50→conv 8（中點進位）；check＝round(5.625)＝6、shake＝round(3.75)＝4；設定 400 恰等於上限不警告。
- `minimum-time-floor`：convF＝275、convC＝135.00；exact＝0.80→conv 1；check＝round(0.6)＝1、shake＝round(0.4)＝0→clamp 1、差 0。
- `below-common-min`：convF＝175、convC＝143×5/9＝79.44；設定 175／80；175＜180→BELOW_COMMON_MIN；exact＝48、check 36、shake 24。
- `above-common-max`：inC＝260.00；convF＝475、convC＝443×5/9＝246.11；設定 475／245→ABOVE_COMMON_MAX。
- `celsius-low-boundary`：inF＝90×9/5＋32＝194；convF＝169、convC＝137×5/9＝76.11；設定 170／75；75＜80→BELOW_COMMON_MIN；exact＝8、check 6、shake 4。
- `decimal-temp`：inC＝318.5×5/9＝176.94；convF＝325.5、convC＝293.5×5/9＝163.06；設定 325／165。
- `setting-tie-half-up`：inC＝320.5×5/9＝178.06；convF＝327.5 恰在 325／330 中點→設定 330；convC＝295.5×5/9＝164.17→設定 165。
- `forward-small-time`：exact＝5.60→conv 6；check＝round(4.2)＝4、shake＝round(2.8)＝3。
- `reverse-roundtrip-asymmetry`：exact＝7.50→conv 8；與上一案成對（7→6→8，來回不對稱）。
- `maximum-time`：exact＝384、check 288、shake 192、差 −96。
- `celsius-frozen-boundary`：inF＝392、設定 390／200；200 恰等於上限不警告；exact＝10、check 8、shake 5。
- 錯誤案例：`temp-range-low` 199＜200→RANGE/temperature；`time-zero` 0＜1→RANGE/timeMinutes；`time-integer-format`「9.5」非整數文法→INTEGER_FORMAT/timeMinutes（初稿誤用「12.5」，其 raw 4 字元先觸發 INPUT_LIMIT，重算查出後改為 3 字元的「9.5」）；`direction-format`「oven」非允許值→FORMAT/direction；`first-error-order` direction 先錯→FORMAT/direction，不報 temperature；`time-input-limit`「1000」raw 4 字元→INPUT_LIMIT/timeMinutes；`temp-empty` 空字串→EMPTY/temperature。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/air-fryer-converter.py`，依 SPEC 規則從零實作：欄位順序與容量檢查、十分位整數解析、Fraction 精確溫度換算與偏移、5 度刻度中點進位、時間因子與 clamp、警告門檻、half-up 格式化）讀 fixtures.json 逐案深比對：core=24、controller=3（狀態案例依 SPEC userFlow 表核對）、total=27、fails=0。重算查出一處手算案例錯誤（`time-integer-format` 的 raw 長度先觸發 INPUT_LIMIT），已修正案例輸入為「9.5」並重跑全數通過；其餘手算值與重算一致。fixtures.json JSON 有效。

## 範圍與格式檢查

- Scope 已區分 oven-temperature-converter（純單位等值換算）、meat-temperature-guide（中心溫度表）、microwave-wattage-converter（功率縮放時間）與 cooking-measurement-converter（份量換算），皆以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/air-fryer.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/air-fryer-converter/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中規則數字（25°F、0.8、1.25、0.5、2）與 fixtures 的因子字串一致，警告文字在 SPEC 固定一處、報告只帶代碼。
- 未跑任何登記／coordination 指令，未使用 git，未合併；本規格包由父代理以 GitHub API 發布並登記。
