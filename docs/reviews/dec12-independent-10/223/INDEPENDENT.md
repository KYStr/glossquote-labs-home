# PR 223 · bill-split-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/31e8f193505e871d2b982538dc6292e5696d7863/docs/specs/bill-split-calculator/SPEC.md) · [31e8f193505e871d2b982538dc6292e5696d7863](https://github.com/KYStr/glossquote-labs-home/pull/223)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full.py · Python 3.12 · [重算輸出](recomputed.json) · 21/21 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|96|SPEC.md L7 起。聚餐後可按固定順序逐人收款，有分到分的成功條件。|
|scope|95|SPEC.md L16 起。限單帳等分，不反推含稅原價、不處理支付。|
|userFlow|94|SPEC.md L28 起。預設三人稅前計費，改人數為零使舊報告失效，取消及替換可追。|
|inputsOutputs|97|SPEC.md L48 起。100 加 10% 稅與稅前 15% 小費，分為 4167、4167、4166 分。稅後基數用已捨入稅額。|
|implementation|94|SPEC.md L69 起。以分和千分之一百分點的整數除法單次進位，餘數依序分配，未遇浮點界限。|
|acceptance|94|SPEC.md L79 起。九項含逐人合計等於總額、狹屏、鍵盤和重新建置。|
|tests|96|SPEC.md L95 起。10 正常及 8 失敗、3 狀態重算。逐案驗合計及最大差一分，另核 10 份報告雜湊。|
|handoff|93|SPEC.md L144 起。固定首頁與四檔，工具路徑、另行 claim、上線責任可查。|
