# PR 173 · chinese-zodiac-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/b68311b57e79ddbbae922a0672b4bd8fe299ba3a/docs/specs/chinese-zodiac-calculator/SPEC.md) · [b68311b57e79ddbbae922a0672b4bd8fe299ba3a](https://github.com/KYStr/glossquote-labs-home/pull/173)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 calendar_review.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。以春節日為固定年界，清楚區分出生與查詢日。|
|scope|95|SPEC.md L16 起。排除立春及天文推算，表含 1959 和 2036 邊界資料。|
|userFlow|94|SPEC.md L39 起。兩日期均可重設為空，出生日期錯誤不再提供舊報告。|
|inputsOutputs|96|SPEC.md L60 起。2025 年 1 月 15 日早於 1 月 29 日，按表取 2024，干支甲辰。生肖和天干分別按 12 與 10 循環。|
|implementation|94|SPEC.md L143 起。以公曆日期相減驗區間，各年表列日期另比對 .NET ChineseLunisolarCalendar，78 列相符。|
|acceptance|93|SPEC.md L153 起。九項含表界、查詢空值、雙語、下載、離線及指定瀏覽器。|
|tests|96|SPEC.md L169 起。12 核心及 3 狀態相符，含 1960 年初、2035 年底與逾期不外推。8 筆報告以 Node 核驗。|
|handoff|94|SPEC.md L214 起。固定規格、日曆表修訂及另開製作任務的責任可辨。|

## 不阻擋建議

以規格的固定表為準。本機 Node Intl 的 Chinese calendar 在 2027 及 2030 有一日差異，.NET 對照與固定表完全一致。勿改用系統日曆覆蓋表格。
