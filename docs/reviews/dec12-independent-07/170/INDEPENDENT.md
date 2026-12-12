# PR 170 · trip-time-estimator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/8d2f3ec18de2885916da813361e4d19a68eac3da/docs/specs/trip-time-estimator/SPEC.md) · [8d2f3ec18de2885916da813361e4d19a68eac3da](https://github.com/KYStr/glossquote-labs-home/pull/170)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep4.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|96|SPEC.md L7 起。出發與抵達時鐘雙向估算，明示固定偏移，排除實時航班預測。|
|scope|95|SPEC.md L16 起。區分 IANA 夏令時間、日出及距離推估，保留同號不同概念的比較紀錄。|
|userFlow|94|SPEC.md L28 起。無效偏移或改稿後原報告失效，重設保留偏移預設但清空日期和時間。|
|inputsOutputs|96|SPEC.md L52 起。08:00 +08 出發，185 分後同區 11:05、目的區 +09 為 12:05。反向不自動加日。|
|implementation|96|SPEC.md L79 起。用 datetime 日期算術獨立核對民用日換算，含換日線、跨年、四分之一小時偏移。|
|acceptance|94|SPEC.md L89 起。九項涵蓋非正旅程、首錯、失效、鍵盤、裝置與下載。|
|tests|96|SPEC.md L105 起。11 核心和 3 控制狀態完整符合。成功報告的排序、LF、UTF-8 和 SHA-256 另由 Node 核對。|
|handoff|95|SPEC.md L146 起。同庫四檔固定，分開製作與正式發布，版本及作者可追。|
