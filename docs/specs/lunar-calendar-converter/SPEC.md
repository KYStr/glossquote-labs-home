# 農曆換算 / Lunar Calendar Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-lunar-calendar-converter-20261130` · 2026-12-21 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者手邊有一個公曆日期或農曆日期，想知道對應的另一邊日期，並確認是否落在閏月、該農曆月有幾天、該年干支為何。

- 桌面。填入公曆日期查農曆生日與節慶對應日，或填入農曆年月日（含是否閏月）查公曆日期，用於生日、紀念日與舊文件日期核對。
- 行動。手機上快速核對今年農曆生日落在哪一天、某個公曆日期是否為閏月期間。

使用情境為日期換算。資料只保留在目前頁面草稿；換算結果是曆法對照，不是命理判斷。

## scope

MVP 必做：公曆→農曆與農曆→公曆雙向換算；閏月明示輸入與輸出；農曆月天數、農曆年天數、該日在農曆年中的序日（dayOfLunarYear）；干支年名（正月初一為界）；中英文農曆月名與日名；固定 JSON 報告下載。

固定界線：支援公曆日期 1900-01-31 至 2100-12-31（含端點）；農曆輸入年份 1900–2100，且換算結果不得超出上述公曆範圍（農曆 2100 年臘月初一＝公曆 2100-12-31 為最後可換算日）。輸入為曆法日期、不含時刻；日期邊界採中國曆法慣例的 UTC+8 午夜（香港天文台對照表所用基準），工具不做時區轉換，使用者所在時區的「今天」由使用者自行填入公曆日期。

資料來源與固定方式：農曆月大小與閏月位置由天文朔望決定，無法以公式精確推得，本工具固定一張逐年資料表 `LUNAR_INFO`（農曆 1900–2100 年，每年一個 17 位元打包碼，編碼定義與全表見 inputsOutputs），錨點固定為公曆 1900-01-31＝農曆 1900 年正月初一。權威核對來源為香港天文台《公曆與農曆日期對照表》（Gregorian-Lunar Calendar Conversion Table，1901–2100，https://www.hko.gov.hk/en/gts/time/conversion.htm ）；本表與該對照表在重疊範圍逐項核對一致（核對紀錄見 AUTHOR-CHECK）。香港天文台對照表自 1901 年起，本工具 1900 年段（1900-01-31 至 1901-02-18）依錨點與 1900 年打包碼推得，並以天文台 1901 年表邊界（1901-01-01＝農曆 1900 年冬月十一、1901-02-19＝辛丑年正月初一）核對一致。干支年名以正月初一更換，依香港天文台慣例（該台以農曆正月初一作為干支年份分界）；以立春為界的八字／生肖慣例不在本工具範圍。

近似工具差異（scope 邊界）：

- chinese-zodiac（生肖查詢）：以出生日期判定生肖與命理資訊。本工具只做日期換算並給干支年名，不輸出個人生肖判定、不做運勢或八字推論；干支的十二地支與生肖同序，但本工具不把地支轉成生肖結論。
- moon-phase（月相）：給月相與朔望時刻。本工具不輸出月相、月齡或節氣時刻，只給曆法日期對照。
- date-difference-calculator（日期間隔）：計算兩日期相差天數。本工具不接受兩個日期、不輸出間隔；dayOfLunarYear 是農曆年內序日，不是日期差。
- workdays（工作日）：依公曆週末與假日推算。本工具不判定假日或工作日。

非目標：生肖運勢、八字、黃曆宜忌、二十四節氣日期與時刻、節日清單、農曆生日逐年推算清單、範圍外年份外推、農曆日期的模糊輸入（如「二零二五」中文數字）解析。

效能界線：單次換算只做整數加減與查表（逐年累加至多 201 步、逐月至多 13 步），無網路、無浮點運算。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位或說明「換算方向 / Conversion direction」
- 欄位或說明「公曆日期 / Gregorian date」
- 欄位或說明「農曆年、月、日、是否閏月 / Lunar year, month, day and leap-month flag」
- 「換算日期 / Convert date」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個案例，明示範例並等待手動執行。
- 「換算結果 / Conversion result」先摘要（對應日期大字呈現，含農曆日期標籤與干支）再列細節（是否閏月、該月天數、農曆年天數、年內序日、該年閏月），明細在有 label 的區域呈現。成功才顯示「下載報告 / Download report」。文字可手動選取。
- 方向選「公曆轉農曆」時，農曆四欄停用並顯示「此方向不需填農曆日期 / Lunar date fields are not used in this direction」；方向選「農曆轉公曆」時，公曆日期欄停用並顯示「此方向不需填公曆日期 / The Gregorian date field is not used in this direction」。停用欄位的值一律視為空字串送入核心。
- 結果為閏月時，摘要必須同時顯示「閏」字標示與月份，不得只顯示月份數字。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照。閏月以文字加符號呈現，不只用顏色區分。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"mode":"gregorian-to-lunar","gregorianDate":"2024-02-10","lunarYear":"","lunarMonth":"","lunarDay":"","leapMonth":""}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field=null、row=null。JSON fixture 即介面。所有欄位皆為字串。

欄位順序固定：`mode`、`gregorianDate`、`lunarYear`、`lunarMonth`、`lunarDay`、`leapMonth`。

- `mode`（必填）：只能是 `"gregorian-to-lunar"` 或 `"lunar-to-gregorian"`，raw 最多 18 個 UTF-16 code units。
- `gregorianDate`（依 mode）：文法 `^\d{4}-\d{2}-\d{2}$`（四位年、兩位月、兩位日，連字號固定），raw 最多 10 個 UTF-16 code units。mode 為 gregorian-to-lunar 時必填；mode 為 lunar-to-gregorian 時必須是空字串 `""`，非空整份失敗，錯誤碼 NOT_APPLICABLE。
- `lunarYear`（依 mode）：整數文法 `^(0|[1-9]\d*)$`，raw 最多 4 個 UTF-16 code units，範圍 1900–2100。mode 為 lunar-to-gregorian 時必填；mode 為 gregorian-to-lunar 時必須是空字串，錯誤碼 NOT_APPLICABLE。
- `lunarMonth`（依 mode）：整數文法同上，raw 最多 2 個 UTF-16 code units，範圍 1–12。適用性同 lunarYear。
- `lunarDay`（依 mode）：整數文法同上，raw 最多 2 個 UTF-16 code units，範圍 1–30（該月實際天數的跨欄檢查另見下）。適用性同 lunarYear。
- `leapMonth`（依 mode）：只能是 `"true"` 或 `"false"`，raw 最多 5 個 UTF-16 code units。mode 為 lunar-to-gregorian 時必填；mode 為 gregorian-to-lunar 時必須是空字串，錯誤碼 NOT_APPLICABLE。

驗證順序固定：先逐欄做容量與 surrogate 檢查（欄位順序如上；raw 超限 INPUT_LIMIT、不成對 surrogate UNICODE），再依序驗證：mode（EMPTY→FORMAT）；mode 為 gregorian-to-lunar 時：gregorianDate（EMPTY→FORMAT→INVALID_GREGORIAN_DATE→DATE_OUT_OF_RANGE），再依 lunarYear、lunarMonth、lunarDay、leapMonth 順序檢查 NOT_APPLICABLE（非空即失敗，field 為該欄）；mode 為 lunar-to-gregorian 時：gregorianDate 非空→NOT_APPLICABLE；lunarYear（EMPTY→FORMAT→RANGE）；lunarMonth（EMPTY→FORMAT→RANGE）；lunarDay（EMPTY→FORMAT→RANGE）；leapMonth（EMPTY→FORMAT）；跨欄檢查依序：leapMonth 為 `"true"` 且該年閏月不等於 lunarMonth→LEAP_MONTH_NOT_IN_YEAR（field=leapMonth）；lunarDay 大於該月實際天數→DAY_NOT_IN_MONTH（field=lunarDay）；換算結果晚於 2100-12-31→DATE_OUT_OF_RANGE（field=null）。第一個錯誤即整份失敗，回 `{ok:false,error:{code,field,row:null}}`。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

錯誤訊息（雙語逐字固定，畫面與報告一致）：

| code | zh-Hant | en |
| --- | --- | --- |
| EMPTY | 此欄不可空白。 | This field must not be empty. |
| FORMAT | 格式不正確，請依欄位說明輸入。 | Invalid format. Follow the field instructions. |
| RANGE | 超出允許範圍。 | Value is out of range. |
| INPUT_LIMIT | 輸入太長。 | Input is too long. |
| UNICODE | 輸入含有不完整的字元。 | Input contains an incomplete character. |
| NOT_APPLICABLE | 此欄不適用於目前的換算方向。 | This field does not apply to the current conversion direction. |
| INVALID_GREGORIAN_DATE | 此公曆日期不存在。 | This Gregorian date does not exist. |
| DATE_OUT_OF_RANGE | 超出支援日期範圍（1900-01-31 至 2100-12-31）。 | Outside the supported date range (1900-01-31 to 2100-12-31). |
| LEAP_MONTH_NOT_IN_YEAR | 該農曆年沒有這個閏月。 | This lunar year has no such leap month. |
| DAY_NOT_IN_MONTH | 該農曆月沒有這一天。 | This lunar month has no such day. |
| SCHEMA | 輸入結構不正確。 | Invalid input structure. |
| OUTPUT_LIMIT | 報告太大，無法產生。 | The report is too large to produce. |

固定資料表（逐字固定）：`LUNAR_INFO` 為農曆 1900–2100 年的打包碼陣列，索引 `year − 1900`。每碼為 17 位元整數（0x00000–0x1FFFF），編碼定義固定如下：

- 位元 0–3（最低 4 位）：閏月月份，0 表示該年無閏月，1–12 表示閏月跟在該月之後（例如 6 表示閏六月）；13–15 在本表不出現。
- 位元 16：閏月天數，1 為 30 日、0 為 29 日（無閏月時忽略）。
- 位元 15 至 4：正月至臘月的天數，月份 m（1–12）對應位元 `16 − m`，1 為 30 日、0 為 29 日。

全表（每列十年，列首為起始年）：

```text
1900: 04bd8 04ae0 0a570 054d5 0d260 0d950 16554 056a0 09ad0 055d2
1910: 04ae0 0a5b6 0a4d0 0d250 1d255 0b540 0d6a0 0ada2 095b0 14977
1920: 04970 0a4b0 0b4b5 06a50 06d40 1ab54 02b60 09570 052f2 04970
1930: 06566 0d4a0 0ea50 16a95 05ad0 02b60 186e3 092e0 1c8d7 0c950
1940: 0d4a0 1d8a6 0b550 056a0 1a5b4 025d0 092d0 0d2b2 0a950 0b557
1950: 06ca0 0b550 15355 04da0 0a5b0 14573 052b0 0a9a8 0e950 06aa0
1960: 0aea6 0ab50 04b60 0aae4 0a570 05260 0f263 0d950 05b57 056a0
1970: 096d0 04dd5 04ad0 0a4d0 0d4d4 0d250 0d558 0b540 0b6a0 195a6
1980: 095b0 049b0 0a974 0a4b0 0b27a 06a50 06d40 0af46 0ab60 09570
1990: 04af5 04970 064b0 074a3 0ea50 06b58 05ac0 0ab60 096d5 092e0
2000: 0c960 0d954 0d4a0 0da50 07552 056a0 0abb7 025d0 092d0 0cab5
2010: 0a950 0b4a0 0baa4 0ad50 055d9 04ba0 0a5b0 15176 052b0 0a930
2020: 07954 06aa0 0ad50 05b52 04b60 0a6e6 0a4e0 0d260 0ea65 0d530
2030: 05aa0 076a3 096d0 04afb 04ad0 0a4d0 1d0b6 0d250 0d520 0dd45
2040: 0b5a0 056d0 055b2 049b0 0a577 0a4b0 0aa50 1b255 06d20 0ada0
2050: 14b63 09370 049f8 04970 064b0 168a6 0ea50 06b20 1a6c4 0aae0
2060: 092e0 0d2e3 0c960 0d557 0d4a0 0da50 05d55 056a0 0a6d0 055d4
2070: 052d0 0a9b8 0a950 0b4a0 0b6a6 0ad50 055a0 0aba4 0a5b0 052b0
2080: 0b273 06930 07337 06aa0 0ad50 14b55 04b60 0a570 054e4 0d160
2090: 0e968 0d520 0daa0 16aa6 056d0 04ae0 0a9d4 0a2d0 0d150 0f252
2100: 0d520
```

錨點固定：公曆 1900-01-31＝農曆 1900 年正月初一。表值為十六進位小寫五位（不足補零，首碼 04bd8 即 0x04bd8）；實作儲存為整數陣列，數值須與上表逐一相同。

解碼與換算（全程整數運算，無浮點、無捨入）：

1. `leapMonthOfYear(y)`＝`LUNAR_INFO[y−1900] & 0xF`；`leapMonthLength(y)`＝閏月為 0 時 0，否則位元 16 為 1 時 30、為 0 時 29；`monthLength(y,m)`＝位元 `16−m` 為 1 時 30、為 0 時 29；`yearLength(y)`＝十二個月天數和＋閏月天數。月份序列固定為：正月、（閏正月，若有）、二月、（閏二月，若有）、…、臘月、（閏臘月，若有），閏月緊跟在同號正月之後。
2. 公曆日期序數：`daysBeforeYear(y) = (y−1)×365 + ⌊(y−1)/4⌋ − ⌊(y−1)/100⌋ + ⌊(y−1)/400⌋`；`daysBeforeMonth(y,m)` 為該年 m 月之前各月天數和，月天數固定 `[31,28,31,30,31,30,31,31,30,31,30,31]`，閏年（y 能被 4 整除且（不能被 100 整除或能被 400 整除））二月為 29；`ordinal(y,m,d) = daysBeforeYear(y) + daysBeforeMonth(y,m) + (d−1)`。公曆日期有效性：月 1–12、日 1 至該月天數，否則 INVALID_GREGORIAN_DATE。`offset = ordinal(輸入) − ordinal(1900,1,31)`；offset<0 或輸入晚於 2100-12-31 時 DATE_OUT_OF_RANGE。
3. 公曆→農曆：自 y=1900 起，當 offset ≥ yearLength(y) 時 offset −= yearLength(y)、y += 1；此時 offset 即該農曆年內序日減一，dayOfLunarYear = offset + 1。依月份序列逐月扣減：offset < 該月天數時，該月即結果月，lunarDay = offset + 1，isLeapMonth 依該月是否為閏月；否則 offset −= 該月天數後續下一個月。
4. 農曆→公曆：offset = Σ yearLength(1900..y−1) ＋ 目標月之前月份序列天數和 ＋ (lunarDay − 1)；目標月為閏月時，其之前包含同號正月。公曆日期＝錨點加 offset 日：以 ordinal 反推（先以年為單位扣減公曆年天數、再以月為單位扣減），結果晚於 2100-12-31 時 DATE_OUT_OF_RANGE（field=null）。
5. 干支：天干表固定 `["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"]`（拼音 `["Jia","Yi","Bing","Ding","Wu","Ji","Geng","Xin","Ren","Gui"]`），地支表固定 `["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"]`（拼音 `["Zi","Chou","Yin","Mao","Chen","Si","Wu","Wei","Shen","You","Xu","Hai"]`）。天干索引＝`(lunarYear − 4) mod 10`，地支索引＝`(lunarYear − 4) mod 12`；ganzhiZh＝天干＋地支（如「乙巳」），ganzhiEn＝天干拼音＋"-"＋地支拼音（如 "Yi-si"）。
6. 月名：中文月名表固定 `["正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","臘月"]`，閏月加前綴「閏」（如「閏六月」）；英文月名為序數＋" lunar month"，序數表固定 `["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th"]`，閏月前綴 "Leap "（如 "Leap 6th lunar month"）。日名：中文日名表固定 `["初一","初二","初三","初四","初五","初六","初七","初八","初九","初十","十一","十二","十三","十四","十五","十六","十七","十八","十九","二十","廿一","廿二","廿三","廿四","廿五","廿六","廿七","廿八","廿九","三十"]`（索引為 lunarDay−1）；英文日名為 "Day "＋lunarDay。lunarDateLabelZh＝lunarYear＋"年"＋月名＋日名（如「2025年閏六月初一」）；lunarDateLabelEn＝英文月名＋", day "＋lunarDay＋", "＋lunarYear（如 "Leap 6th lunar month, day 1, 2025"）。
7. 結果欄位順序固定：mode、gregorianDate（"YYYY-MM-DD" 字串，年四位、月日兩位補零）、gregorianYear（整數）、gregorianMonth（整數）、gregorianDay（整數）、lunarYear（整數）、lunarMonth（整數）、lunarDay（整數）、isLeapMonth（布林）、lunarMonthLength（整數，該農曆月天數）、lunarYearLength（整數，該農曆年總天數）、dayOfLunarYear（整數，1 起算，閏月期間接續正月之後計）、leapMonthOfYear（整數，0 表示該年無閏月）、ganzhiZh、ganzhiEn、lunarMonthNameZh、lunarMonthNameEn、lunarDayNameZh、lunarDayNameEn、lunarDateLabelZh、lunarDateLabelEn、disclaimerZh、disclaimerEn。兩種方向的成功結果欄位集合相同（同時給出公曆與農曆兩邊）。

免責聲明逐字固定，結果區、報告與 FAQ 三處完全相同：

- disclaimerZh：「本工具依香港天文台《公曆與農曆日期對照表》（1901–2100）核對的固定資料表換算，支援公曆 1900-01-31 至 2100-12-31；農曆年份以正月初一為界，干支亦隨正月初一更換。遠期新月接近午夜的月份，後續曆書可能相差一日；重要日子請再以當地曆書確認。」
- disclaimerEn："This tool converts with a pinned data table checked against the Hong Kong Observatory Gregorian-Lunar Calendar Conversion Table (1901–2100) and supports Gregorian dates from 1900-01-31 to 2100-12-31. The lunar year and its ganzhi name change on the first day of the first lunar month. For far-future months whose new moon falls close to midnight, later almanacs may differ by one day; confirm important dates with a local almanac."

固定下載 `lunar-calendar-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/lunar-calendar-converter/`。`public/js/core/lunar-calendar.mjs` 放純驗證、固定資料表 `LUNAR_INFO`、解碼、雙向換算與格式化（不接觸 DOM／網路／storage，測試能直接 import）；`public/js/controller.mjs` 管草稿、工作世代及資源；`public/js/app.js` 用安全 DOM API 綁表單；`public/js/worker-handler.mjs` 為固定訊息處理器。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

- 核心運算：全程整數加減與位元運算，不用 `Date` 物件、不用浮點、不用主機時區；公曆序數依 inputsOutputs 的 daysBeforeYear／daysBeforeMonth 公式，農曆逐年逐月扣減的步數上限固定（年 201 步、月 13 步）。資料表以整數陣列內嵌於核心，值須與 inputsOutputs 全表逐一相同；建置檢查須驗證表長 201、每碼介於 0x00000–0x1FFFF、最低 4 位不大於 12、每年 yearLength 介於 353–385，任一不符即建置失敗。
- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「換算日期」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤、錨點日、範圍末日、閏月首末日、2033 閏十一月、小月三十日、不存在的閏月、公曆 2 月 29 日（1900 不閏／2024 閏）和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴、資料表 201 碼與 SPEC 全表逐一比對。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。24 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `anchor-1900` | 錨點日 1900-01-31＝農曆 1900 年正月初一（庚子、閏八月年） |
| `hko-1901-jan1` | 1901-01-01＝農曆 1900 年冬月十一，與天文台 1901 年表一致 |
| `leap4-1906-start` | 1906-05-23＝閏四月初一（閏月 30 日；正四月自 1906-04-24 起） |
| `cny-2024-eve` | 2024-02-09＝農曆 2023 年臘月三十（癸卯年最後一日，序日 384） |
| `cny-2024` | 2024-02-10＝農曆 2024 年正月初一（甲辰） |
| `gregorian-leap-day-2024` | 2024-02-29＝農曆 2024 年正月二十（公曆閏日） |
| `cny-2025-eve-short` | 2025-01-28＝農曆 2024 年臘月廿九（臘月 29 日、無三十） |
| `leap6-2025-start` | 2025-07-25＝閏六月初一（正六月 30 日、序日 178） |
| `leap6-2025-end` | 2025-08-22＝閏六月廿九（閏六月 29 日、序日 206） |
| `mid-autumn-2025` | 農曆 2025 年八月十五→公曆 2025-10-06（農曆轉公曆方向） |
| `leap2-2023` | 農曆 2023 年閏二月初一→公曆 2023-03-22 |
| `cny-2026` | 2026-02-17＝農曆 2026 年正月初一（丙午） |
| `leap11-2033` | 2033-12-22＝閏十一月初一（2033 閏月為十一月，非簡化規則的七月） |
| `after-leap11-2033` | 農曆 2033 年臘月初一→公曆 2034-01-20（閏十一月之後） |
| `range-end-2100` | 2100-12-31＝農曆 2100 年臘月初一（庚申，範圍末日） |
| `gregorian-invalid-date` | 2025-02-29 不存在→INVALID_GREGORIAN_DATE |
| `gregorian-before-range` | 1900-01-30 在錨點之前→DATE_OUT_OF_RANGE |
| `gregorian-format` | "2025/01/29" 文法不符→FORMAT |
| `day-not-in-month` | 農曆 2025 年二月三十（該月 29 日）→DAY_NOT_IN_MONTH |
| `leap-month-not-in-year` | 農曆 2024 年閏六月（該年無閏月）→LEAP_MONTH_NOT_IN_YEAR |
| `lunar-after-range` | 農曆 2100 年臘月初二→公曆 2101-01-01 超出範圍→DATE_OUT_OF_RANGE |
| `not-applicable-lunar-field` | 公曆方向填了農曆年→NOT_APPLICABLE |
| `lunar-month-range` | 農曆月 13→RANGE |
| `input-limit` | 公曆日期 raw 11 字元→INPUT_LIMIT（容量先於文法） |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：1900-02-29 不存在（1900 非公曆閏年）、2000-02-29 存在（2000 為公曆閏年）；每個農曆年的正月初一與前一日（前年臘月末日）往返一致；農曆→公曆→農曆往返對全部 73,384 個支援日逐日一致（offset 0 至 73,383）；閏月首日與前一日（正月末日）相鄰；dayOfLunarYear 在正月初一為 1、在該年最後一日等於 lunarYearLength。資料表檢查：201 碼、每碼最低 4 位不大於 12、每年 yearLength 介於 353–385、閏月年份共 74 年（1900–2100）。

候選 gate（均 NOT_RUN）

- 於 `tools/lunar-calendar-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist、資料表與 SPEC 全表逐一比對）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「農曆換算」，title「農曆換算｜Gloss Tools」，description「公曆與農曆日期雙向換算（1900–2100），含閏月、月天數與干支年名，依香港天文台對照表核對的固定資料表計算。」。英文 lang=en，H1 “Lunar Calendar Converter”，title “Lunar Calendar Converter | Gloss Tools”，description “Convert between Gregorian and Chinese lunar calendar dates (1900–2100), with leap months, month lengths and ganzhi year names, from a pinned table checked against the Hong Kong Observatory conversion table.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。閏月怎麼填？農曆轉公曆時，閏月日期須把「是否閏月」選為是；該年沒有這個閏月會直接報錯，不會自動改成正月。 / How do I enter a leap-month date? For lunar-to-Gregorian conversion, set the leap-month flag to yes; a leap month that does not exist in that year is an error, never silently treated as the regular month.
- FAQ。為什麼臘月有時沒有三十日？農曆月有 29 或 30 日，由朔望決定；臘月 29 日的年份除夕就是廿九，本工具以固定資料表判定並報錯不存在的日期。 / Why does the twelfth month sometimes have no day 30? Lunar months have 29 or 30 days set by the new moons; in a 29-day twelfth month, New Year's Eve is day 29, and this tool rejects dates that do not exist.
- FAQ。干支從哪一天換？本工具依香港天文台慣例，以正月初一為新年干支的開始；以立春為界的八字或生肖慣例不在本工具範圍。 / When does the ganzhi year change? Following Hong Kong Observatory practice, this tool changes the ganzhi name on the first day of the first lunar month; conventions that switch at the Start of Spring are out of scope.
- FAQ。本工具依香港天文台《公曆與農曆日期對照表》（1901–2100）核對的固定資料表換算，支援公曆 1900-01-31 至 2100-12-31；農曆年份以正月初一為界，干支亦隨正月初一更換。遠期新月接近午夜的月份，後續曆書可能相差一日；重要日子請再以當地曆書確認。 / This tool converts with a pinned data table checked against the Hong Kong Observatory Gregorian-Lunar Calendar Conversion Table (1901–2100) and supports Gregorian dates from 1900-01-31 to 2100-12-31. The lunar year and its ganzhi name change on the first day of the first lunar month. For far-future months whose new moon falls close to midnight, later almanacs may differ by one day; confirm important dates with a local almanac.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://lunar-calendar-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/lunar-calendar-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
