# 日期間隔計算 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，明確不是獨立審查（NOT an independent review）。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。

## 來源查證（2026-12-21）

釘定算法：Howard Hinnant 的 days-from-civil / civil-from-days 整數算法（其公開演算法文件 "chrono-Compatible Low-Level Date Algorithms"，howardhinnant.github.io/date_algorithms.html），公式逐字釘定於 SPEC implementation 節，含 era/yoe/mp/doy/doe 分解與 719468 偏移常數。閏年規則（÷4 且不 ÷100，或 ÷400）與每月天數為公曆定義。星期錨點雙重核對：1970-01-01 為星期四（Unix epoch）、0001-01-01 為星期一（proleptic Gregorian，ISO 8601 曆法基準）；序號差 719162，719162 mod 7 = 3，星期四往前 3 天為星期一，兩錨點一致。序號範圍核對：z(0001-01-01) = −719162、z(9999-12-31) = 2932896，差 3,652,058。

## 來源修正（概念筆記 vs 來源）

1. 概念筆記只寫「plain day difference + add/subtract days」，未定年月日分解。分解的曆法語意有多種慣例（逐年逐月貪婪與總月數法在月末 clamp 時結果不同，例如 2020-02-29 到 2021-03-29：逐段 clamp 得 1 年 1 個月 1 天、總月數單次 clamp 得 1 年 1 個月 0 天）。SPEC 釘定總月數＋月末 clamp 單次進位法（錨點日取較早日期的「日」與錨點月天數較小值，錨點超過較晚日期時總月數減 1），理由是它使「閏日加 13 個月恰為 1 年 1 個月」「1 月 31 日加 1 個月恰為 2 月 28 日」這類直觀週年成立，且重組性質（較早日期依釘定規則加回分解三項恆等於較晚日期）可逐案驗證。此為作者釘定的產品決策，已在 SPEC scope 與 FAQ 明示，不宣稱是唯一慣例。
2. 概念筆記未定含頭尾計數。SPEC 將 inclusiveDays 定為 absoluteDays+1 的獨立輸出欄位（不做模式切換），避免使用者把「相隔天數」與「含頭尾天數」混用。
3. 年份 0000：ISO 8601 允許 0000 表示西元前 1 年，但本工具支援範圍釘定 0001–9999，0000 回 RANGE 並在錯誤文案與 FAQ 揭露，不做天文年號換算。

## 手算推導（先手算，後重算）

每個 core 案例先以每月天數累加與星期錨點手算，重點算式：

- `typical-difference`：2026 非閏年；12 月 21 日為年內第 355 天（31+28+31+30+31+30+31+31+30+31+30+21 = 355），相隔 355−1 = 354，含頭尾 355。星期：2025-01-01 星期三、2025 平年 → 2026-01-01 星期四；354 mod 7 = 4 → 12 月 21 日星期一。分解：總月數 11，錨點 2026-12-01，剩 20 天 → 0 年 11 個月 20 天。
- `same-day-leap`：同日相隔 0、含頭尾 1。2024-01-01 星期一；2 月 29 日為第 60 天，位移 59 mod 7 = 3 → 星期四。
- `backward-difference`：與 typical 交換起訖，帶號 −354、絕對 354、分解以 2026-01-01 到 2026-12-21 計同為 0 年 11 個月 20 天。
- `leap-span-366`：2023-03-01 到 2024-03-01 含 2024-02-29 → 366 天。2023-03-01 星期三；366 mod 7 = 2 → 2024-03-01 星期五。總月數 12、錨點恰等於結束日 → 1 年 0 個月 0 天。
- `century-1900`：1900 能被 100 整除但不能被 400 整除 → 非閏年，2 月 28 日次日即 3 月 1 日，相隔 1 天。1900-01-01 星期一；2 月 28 日位移 58 mod 7 = 2 → 星期三，3 月 1 日星期四。總月數候選 1、錨點 3 月 28 日超過結束日 → 退位 0 個月 1 天。
- `century-2000`：2000 能被 400 整除 → 閏年，相隔 2 天。2000-01-01 星期六；2 月 28 日位移 58 → 星期一，3 月 1 日星期三。錨點 3 月 28 日超過結束日 → 0 個月 2 天。
- `jan31-feb28`：2023 平年 2 月 28 天，1 月 31 日到 2 月 28 日 = 28 天。總月數 1、錨點日 min(31, 28) = 28，錨點恰等於結束日 → 0 年 1 個月 0 天。星期：2023-01-01 星期日；1 月 31 日位移 30 mod 7 = 2 → 星期二；2 月 28 日位移 58 → 星期二。
- `jan31-mar30`：28 + 30 = 58 天。總月數候選 2、錨點 3 月 31 日超過 3 月 30 日 → 退位 1 個月，錨點 2 月 28 日，剩 30 天 → 0 年 1 個月 30 天。3 月 30 日位移 88 mod 7 = 4 → 星期四。
- `feb29-anniversary`：2020-02-29 到 2021-02-28：2020 年 3 月起至 2021 年 2 月共 365 天。總月數 12、錨點日 min(29, 28) = 28，錨點恰等於結束日 → 1 年 0 個月 0 天。星期：2020-01-01 星期三；2 月 29 日位移 59 → 星期六；365 mod 7 = 1 → 2021-02-28 星期日。
- `feb29-13-months`：365 + 29 = 394 天。總月數 13、錨點 2021-03-29 恰等於結束日 → 1 年 1 個月 0 天。394 mod 7 = 2 → 星期一。
- `add-leap-day`：2024 閏年，2 月 28 日加 1 天 = 2 月 29 日；星期三 → 星期四。
- `subtract-year-boundary`：2023-01-01 減 1 天 = 2022-12-31；星期日 → 星期六；分解以 2022-12-31 到 2023-01-01 計 0 個月 1 天。
- `add-zero`：加 0 天結果為同日，signedDays 0、方向 same-day、分解三項 0。
- `add-365`：2023 平年，1 月 31 日加 365 天 = 2024-01-31；365 mod 7 = 1，星期二 → 星期三；總月數 12、錨點恰等於結果日 → 1 年。
- `min-date`：0001-01-01 星期一（錨點），加 1 天 = 0001-01-02 星期二。
- `max-span`：序號差 2932896 − (−719162) = 3,652,058；含頭尾 3,652,059。總月數 = 9998×12 + 11 = 119987，錨點 9999-12-01，剩 30 天；119987 = 9998×12 + 11 → 9998 年 11 個月 30 天。3,652,058 mod 7 = 4，星期一 + 4 = 星期五。
- 錯誤案例依 SPEC 驗證順序逐項手推：2023-02-29 → INVALID_DATE/startDate（2023 非閏年）；2023-04-31 → INVALID_DATE/endDate（4 月 30 天）；「2026/01/01」→ DATE_FORMAT/startDate（斜線不符文法，長度 10 未觸發容量）；0000-01-01 → RANGE/startDate；9999-12-31 加 1 天序號 2932897 超上限 → RESULT_OUT_OF_RANGE/offsetDays；difference 模式 offsetDays="5" → NOT_APPLICABLE/offsetDays（offsetDirection 為空先通過）；offsetDays="1.5" → INTEGER_FORMAT/offsetDays。

## 獨立重算

以 Python 從零實作 days-from-civil / civil-from-days（整數運算，不使用 datetime 產生 expected），逐案深比對 fixtures 的 expected：core=23、fails=0（腳本 `date-difference-calculator.py`，存於規格目錄外）。手算與重算全數吻合，無手算錯誤需修正。另以 Python datetime 的 ordinal 與 weekday 做第三方交叉核對（序號、星期、difference 帶號天數）：fails=0，與手算及重算三方一致。3 個 controller 案例為狀態案例，依 SPEC userFlow 狀態表核對（dirty 撤銷下載、cancel 後晚到結果不復活、replace 後保留新錯誤），未由核心重算覆蓋。

## 其他核對

- 八節齊全：goal、scope、userFlow、inputsOutputs、implementation、acceptance（九面向預宣告）、tests、handoff。
- 實作路徑全為 `public/js/` 版面（core/controller/DOM 分層），無舊版路徑；BRIEF 路徑為實際 `docs/specs/date-difference-calculator/`。
- disclaimerZh / disclaimerEn 在 SPEC 結果形狀、userFlow 結果區、FAQ 與 fixtures 三處逐字一致；正文數字（3,652,058、354/355、366、分解範例）與釘定規則及 fixtures 逐項相同，無互相矛盾的數字。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，九面向分數皆 null。未固定候選或未獨評前不計 ready。
