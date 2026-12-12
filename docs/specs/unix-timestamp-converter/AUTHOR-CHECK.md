# Unix 時間戳轉換 — 作者檢查

作者為本輪 run 6 規格作者（subagent，任務 `unix-timestamp-converter`）。作者文件核對，待非作者 readiness；作者不得稱自己的文件為獨審。

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。
- 讀過 `docs/SPECIFICATION-STOCK.md` 與既有規格 `docs/specs/retry-budget/`（BRIEF／SPEC／fixtures／AUTHOR-CHECK），格式與之對齊：SPEC 八節、9 面向 acceptance、核心＋controller fixtures、固定下載檔名與 canonical JSON 規則。
- 已比對本 checkout 的 `docs/specs/` 與 coordination registry：`date-difference`、`days-until` 查無（2026-11-21 以 grep 檢索兩處，無命中）；最相近的既有工具為 `time-zone-converter`（時區對時區換算）與 `cron-explainer`（週期排程），實質差異見 SPEC scope 節。

## 案例數

17 個案例：14 個字面核心案例、3 個 controller 案例（`state-dirty-error`、`state-cancel-late`、`state-replace-late`）。

## 雙推導記錄

每個數字先手算（方法一：錨點＋日數手算，見下），再用第二種方法獨立重算（方法二：Python `datetime`／`zoneinfo` 腳本，僅用標準函式庫，從 fixture 的 input 重新推導 expected，逐項比對 fixtures.json；成功案例 9/9 一致，0 失敗）。兩種推導一致才定稿。

手算錨點（方法一）：2024-01-01T00:00:00Z = 1,704,067,200。推導：1970→2024 共 54 年，54×365 = 19,710 日；閏日 1972、1976、1980、1984、1988、1992、1996、2000、2004、2008、2012、2016、2020 共 13 日；合計 19,723 日 × 86,400 = 1,704,067,200。方法二以 `datetime(2024,1,1,tzinfo=utc).timestamp()` 得同一值。

| 案例 | 方法一（手算） | 方法二（Python datetime／zoneinfo） |
| --- | --- | --- |
| `epoch-zero` | 定義：時間戳 0 即紀元；台北 +08:00，故 08:00:00；1970-01-01 為星期四 | 一致：0／0，UTC 與台北 ISO／RFC 皆符 |
| `ms-auto-detect` | 1,700,000,000,000 為 13 位整數，≥10^12 判毫秒；錨點往回 47 日又 1 時 46 分 40 秒：1,704,067,200 − (47×86,400 + 6,400) = 1,704,067,200 − 4,067,200 = 1,700,000,000 秒，即 2023-11-14T22:13:20Z；台北 +8h 為 11-15 06:13:20，紐約 −5h（11 月為 EST）為 11-14 17:13:20 | 一致 |
| `negative-one` | −1 秒即紀元前 1 秒：1969-12-31 23:59:59Z；台北 1970-01-01 07:59:59 | 一致 |
| `negative-day` | −86,400 秒即紀元前恰 1 日：1969-12-31 00:00:00Z；台北同日 08:00 | 一致 |
| `fractional-seconds` | 0.5 s = 500 ms；1,700,000,000.5 s = 1,700,000,000,500 ms；UTC 22:13:20.500 | 一致 |
| `taipei-midnight-to-timestamp` | 錨點起：2024 閏年 366 日＋2025 年 365 日＝731 日至 2026-01-01；2026 年 1–10 月 304 日至 11-01，再加 20 日＝324 日至 11-21；共 1,055 日 ×86,400＝91,152,000；1,704,067,200＋91,152,000＝1,795,219,200（11-21 00:00 UTC）；台北午夜為 UTC 前一日 16:00，減 8×3,600＝1,795,190,400 | 一致：1,795,190,400 |
| `leap-day` | 錨點起：1 月 31 日＋2 月 28 日＝59 日至 2-29 00:00；1,704,067,200＋59×86,400＝1,709,164,800；加 12 時＝1,709,208,000 | 一致：1,709,208,000 |
| `dst-overlap-earlier` | 2026 年 11 月第一個星期日為 11-01（11-01 為星期日，見方法二），美國東部夏令結束於該日 02:00 EDT→01:00 EST，故 01:30 出現兩次；較早者為 EDT（UTC−4），即 05:30 UTC。11-01 00:00 UTC＝1,795,219,200−20×86,400＝1,793,491,200；加 5.5 時＝1,793,511,000 | 一致：1,793,511,000，fold=1（較晚者，EST）為 1,793,514,600，已排除 |
| `dst-gap` | 2026 年 3 月第二個星期日為 03-08（03-01 為星期日），美國東部夏令開始於該日 02:00 EST→03:00 EDT，故 02:30 不存在；方法二 roundtrip 得 03:30，確認缺失 | 規則斷言（NONEXISTENT_LOCAL_TIME），roundtrip 驗證一致 |
| `ambiguous-unit` | 100,000,000,000＝10^11，落入 10^11 ≤ N < 10^12 模糊區間，按釘版規則須明確選單位 | 規則斷言（AMBIGUOUS_UNIT） |
| `leap-second-rejected` | 依 POSIX 定義每日固定 86,400 秒，`60` 秒無對應時間戳，拒絕 | 規則斷言（LEAP_SECOND_UNSUPPORTED） |
| `invalid-date` | 2026÷4＝506.5，非閏年，故 2026-02-29 不存在 | 規則斷言（INVALID_DATE） |
| `out-of-range` | 上界 253,402,300,799＝9999-12-31T23:59:59Z；手算：0001-01-01 至 10000-01-01 共 9,999×365＋(⌊9999/4⌋−⌊9999/100⌋+⌊9999/400⌋＝2,499−99＋24＝2,424)＝3,652,059 日；減 1 日得 3,652,058 日，×86,400＋86,399＝315,537,897,599（自 0001 年起算）；減 0001→1970 的 62,135,596,800 得 253,402,300,799；故 253,402,300,800 超界 1 秒 | 一致（方法二直接算出上界 253,402,300,799） |
| `custom-format` | token 逐項代換：UTC 1970/01/01 00:00:00，台北 1970/01/01 08:00:00 | 一致 |

範圍下界另核：0001-01-01＝−62,135,596,800 秒（719,162 日 ×86,400，方法二一致）；毫秒下界為其 ×1,000。

## 來源核對（概念筆記與外部事實）

- 閏秒：概念筆記稱「閏秒要釘版」，未給數字。查核後釘版：POSIX 每日固定 86,400 秒、不計閏秒；IERS 公告 1972–2016 年共插入 27 次正閏秒，最近一次 2016-12-31 23:59:60；該閏秒與 2017-01-01T00:00:00Z 共用 1483228800（來源：IERS Bulletin C／NIST 閏秒表，經公開檢索核實；SPEC 內已寫明，不依賴概念筆記的未註明數字）。
- DST 規則：2026 年美國東部夏令開始 03-08、結束 11-01（3 月第二個、11 月第一個星期日），以 Python `zoneinfo`（IANA 資料庫）roundtrip 驗證，非憑印象。
- 概念筆記第 29 條稱「支援時區選擇（UTC／Asia/Taipei 等）」且「顯示 UTC 與 Asia/Taipei」：SPEC 採兩者並存——結果恆顯示 UTC＋Asia/Taipei，另加一個自選時區（9 個固定值），無衝突。
- `date-difference`／`days-until` 在概念筆記中以「若存在」為條件；本 checkout 查無，SPEC scope 節已如實寫明查無，並寫下日後出現時的區分規則。

## 未完成／NOT_RUN

- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，九項產品分數 null。未固定候選或未獨評前不計 ready。
- 方法二腳本（`/tmp/utc_recompute.py`、`/tmp/utc_check.py`）為作者驗算用，未進 repo；fixtures 的 expected 不由產品程式產生。


## 主統籌修訂（原自查僅限舊版）
Reject display year overflow and floor negative Unix seconds。新增 taipei-overflow, lower-bound, last-local-ms, negative-fraction，共 21 案，待獨審，未驗產品。
