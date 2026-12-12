# PR 174 · filament-usage-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/599649b23a0e4103eb019e90190d7def7c70e4ea/docs/specs/filament-usage-calculator/SPEC.md) · [599649b23a0e4103eb019e90190d7def7c70e4ea](https://github.com/KYStr/glossquote-labs-home/pull/174)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep4.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。備料前換算長度、重量、剩餘量與成本。|
|scope|94|SPEC.md L16 起。與貨運計重和預拌袋數分界清楚，標示密度是模型常數。|
|userFlow|94|SPEC.md L27 起。換模式與負剩餘處理明確，重設長度 10，取消和晚回覆有定義。|
|inputsOutputs|79|SPEC.md L47 起。每公尺重量算式成立，文件釘定的最小進位距離不成立。|
|implementation|94|SPEC.md L116 起。以未取整截面與密度推導各量，逐項最終取整可重現。|
|acceptance|93|SPEC.md L125 起。九項含恰空、負剩餘、鍵盤和實際下載。|
|tests|83|SPEC.md L141 起。11 核心和 3 狀態相符，作者對所有案例的取整下界陳述錯誤。|
|handoff|87|SPEC.md L184 起。作者核對數字需與正文同步更正，交驗範圍清楚。|

## 阻擋項

§4 與 AUTHOR-CHECK 聲稱距最近半入平局均至少 0.0024。spool-petg-preset 的線徑 1.75、密度 1.27 得 π×0.875²×1.27 = 3.05470798176，距 3.055 僅 0.00029201824。重算全輸出界限或刪除錯誤下界，補此反例，保留原表和值。

限 docs/specs/filament-usage-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
