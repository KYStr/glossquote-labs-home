# PR 227 · ping-area-converter

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/6d7cc4cd18a273b0d386b19b85b883573d097cba/docs/specs/ping-area-converter/SPEC.md) · [6d7cc4cd18a273b0d386b19b85b883573d097cba](https://github.com/KYStr/glossquote-labs-home/pull/227)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full.py · Python 3.12 · [重算輸出](recomputed.json) · 27/27 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。看房及估價需要四種面積互換和直接查表。|
|scope|95|SPEC.md L16 起。排除建材量、費用和冷房能力，畳明示為概略。|
|userFlow|94|SPEC.md L29 起。空值重設與 30 坪範例不同，改稿失效、取消與逾時回覆均明確。|
|inputsOutputs|91|SPEC.md L50 起。由 (60/33)² 及 0.3048² 推得兩個精確係數，1.701 m² 換 1.05 畳半入至 1.1。|
|implementation|94|SPEC.md L93 起。輸出各自從精確 m² 分數取整，速查表獨立。匯出含原字串與結果。|
|acceptance|95|SPEC.md L103 起。九項覆蓋兩個半入邊界、整張表、語系、離線與隔離下載。|
|tests|96|SPEC.md L119 起。10 正常、13 錯誤、3 狀態與完整 100 列表皆相符。10 筆以雙欄物件重算雜湊。|
|handoff|93|SPEC.md L175 起。四檔、固定 README、製作目標與 CAS 回讀規則清楚。|

## 不阻擋建議

§4 的 0.3025 與 0.09290304 為精確有限小數，括注「整數」宜改成「精確值」。換算公式與測資無歧義。
