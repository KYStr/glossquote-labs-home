# 纖維攝取建議 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，明確不是獨立審查（NOT an independent review）。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。

## 來源查證（2026-12-21）

釘定來源：衛生福利部國民健康署《國人膳食營養素參考攝取量》第八版。查核路徑：國健署「國人膳食營養素參考攝取量專區」第八版頁面（2025-11-21 更新，仍公告第八版，含總表與碳水化合物章節 PDF）；表格數值以碳水化合物章節表二為準，並與兩個獨立整理來源逐格交叉核對（生寶生技整理文、營養誌整理文，兩者均標示資料來源為國健署第八版表二／總表），成人四個年齡層 × 兩性 × 四活動量共 30 格（71+ 為 3 欄）全數一致：

- 19–30：男 26/30/34/38、女 20/23/27/29
- 31–50：男 25/29/34/37、女 20/23/27/29
- 51–70：男 24/27/32/35、女 20/22/25/28
- 71+：男 23/27/30、女 18/21/24（無「高」欄）

基準與加量同樣交叉核對一致：AI 以每 1,000 大卡 14 公克為換算基準；懷孕第二、三期 +5 公克、哺乳期 +7 公克（懷孕第一期 +0）；第八版因證據不足未訂 UL。美國 DRI（IOM 2005）同為 14 公克/1,000 大卡基準，作為旁證，未採用其表格（本工具釘定台灣表）。

## 來源修正（概念筆記 vs 來源）

1. 概念筆記寫「年齡/性別表」，但來源表是年齡×性別×**活動量**三維（同一性別年齡層低與高活動量可差 12 公克）。SPEC 依來源加入 `activityLevel` 輸入，不壓成單一數字。
2. 71 歲以上來源表只有三個活動量欄。SPEC 不外推「高」欄數值，改以 ACTIVITY_UNAVAILABLE 拒絕並在錯誤文案與 FAQ 揭露。
3. 來源表另有未成年年齡層，但本次查核未能從國健署原文逐格核實未成年各格（專區 PDF 未能以文字擷取逐格比對）。SPEC 依「不自創未核實數值」原則，v1 只涵蓋 19 歲以上，19 歲以下回 RANGE 並明示，留待後續版本逐格查核後擴充。此為範圍縮減，已在 SPEC scope 與 FAQ 揭露。
4. 懷孕加量來源只寫第二、三期 +5；第一期 +0 為「無加量」的直接讀法，SPEC 以獨立選項 `pregnancy-1` 明示 +0，避免使用者誤以為未填。

## 手算推導（先手算，後重算）

每個 core 案例先以釘定表格與公式手算，重點算式：

- `typical-female-35`：31–50 女稍低 = 23；差距 23−14 = 9.0；14×100/23 = 60.869… → 60.9；50 ≤ 60.869 < 80 → below。
- `male-exact-met`：19–30 男適度 = 34；34×100/34 = 100.0 → met；差距 0.0。
- `band-boundary-30-low` / `band-boundary-31-low`：30 歲屬 19–30（男低 26）：13×100/26 = 50.0 → below（恰好 50 不屬 well-below）；31 歲屬 31–50（男低 25）：13×100/25 = 52.0 → below。
- `senior-71-boundary`：71+ 女低 = 18；9×100/18 = 50.0 → below。
- `well-below-49-5`：31–50 女低 = 20；9.9×100/20 = 49.5 → well-below；差距 20−9.9 = 10.1。
- `near-half-up`：51–70 男適度 = 32；26×100/32 = 81.25 → half-up 81.3；80 ≤ 81.25 < 100 → near。
- `near-80-boundary`：19–30 女適度 = 27；21.6×100/27 = 80.0 → near（恰好 80 不屬 below）；差距 27−21.6 = 5.4。
- `surplus-met`：19–30 男高 = 38；45×100/38 = 118.421… → 118.4 → met；差距 38−45 = −7.0；超出 7.0。
- `pregnancy-second`：19–30 女稍低 23 + 5 = 28；20×100/28 = 71.428… → 71.4 → below。
- `lactation`：31–50 女適度 27 + 7 = 34；30×100/34 = 88.235… → 88.2 → near。
- `pregnancy-first`：19–30 女低 20 + 0 = 20；20×100/20 = 100.0 → met。
- `density-below`：密度目標 2000×14/1000 = 28.0；14×1000/2000 = 7.0；14×1000 = 14000 < 14×2000 = 28000 → meetsDensity false。
- `density-met`：2400×14/1000 = 33.6；34×1000/2400 = 14.166… → 14.2；34000 ≥ 33600 → true。
- `density-exact-14`：28×100/27 = 103.703… → 103.7 → met；28000 ≥ 28000 → true（恰好 14 算達到）。
- `intake-zero`：51–70 女稍低 = 22；0×100/22 = 0.0 → well-below；差距 22.0。
- `max-age-120`：120 歲屬 71+；女低 = 18；18×100/18 = 100.0 → met。
- 錯誤案例依 SPEC 驗證順序逐項手推：18 歲 RANGE/ageYears；75 歲高活動量 ACTIVITY_UNAVAILABLE/activityLevel；男性 pregnancy-2 LIFE_STAGE_NOT_APPLICABLE/lifeStage；sex="other" ENUM/sex；攝取 "12.34" DECIMAL_FORMAT/currentIntakeGrams；熱量 499 RANGE/dailyEnergyKcal。

## 獨立重算

以 Python（Fraction 精確有理數，從零實作 SPEC 的驗證順序、查表、判定與 half-up 捨入）逐案深比對 fixtures 的 expected：core=24、fails=0（腳本 `fiber-intake-calculator.py`，存於規格目錄外）。手算與重算全數吻合，無手算錯誤需修正。3 個 controller 案例為狀態案例，依 SPEC userFlow 狀態表核對（dirty 撤銷下載、cancel 後晚到結果不復活、replace 後保留新錯誤），未由核心重算覆蓋。

## 其他核對

- 八節齊全：goal、scope、userFlow、inputsOutputs、implementation、acceptance（九面向預宣告）、tests、handoff。
- 實作路徑全為 `public/js/` 版面（core/controller/DOM 分層），無舊版路徑；BRIEF 路徑為實際 `docs/specs/fiber-intake-calculator/`。
- disclaimerZh / disclaimerEn 在 SPEC 結果形狀、userFlow 結果區、FAQ 與 fixtures 三處逐字一致；正文所有表格數值（26/30/34/38 等、+5/+7、14 公克/1,000 大卡）與釘定表格逐格相同，無互相矛盾的數字。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，九面向分數皆 null。未固定候選或未獨評前不計 ready。
