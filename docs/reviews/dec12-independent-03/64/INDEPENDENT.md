# PR 64 · time-zone-converter

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/0a79db03da1b683abadea0b11343b2f662fc3d51/docs/specs/time-zone-converter/SPEC.md) · [0a79db03da1b683abadea0b11343b2f662fc3d51](https://github.com/KYStr/glossquote-labs-home/pull/64)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。比較同一瞬間不同地區的當地時刻。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。依 Intl 處理缺時與重複時段。|
|userFlow|92|SPEC.md L14 起。以固定日期開始，需說明跳時與重複時間。|
|inputsOutputs|93|SPEC.md L17 起。Node Intl 核對紐約跳時後 03:30 及重複 01:30 的兩個 UTC 時刻。|
|implementation|79|SPEC.md L28 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L34 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為紐約兩個 01:30 與缺時位移。 功能條件摘錄 “both languages; fixtures Z1–Z5 reproduced exactly, including offsets, day shifts, the…”|
|tests|91|SPEC.md L46 起。抽算涵蓋紐約兩個 01:30 與缺時位移，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): entering Z3 shows the gap banner and the 03:30 resolved reading; en…”|
|handoff|71|SPEC.md L51 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-time-zone-converter 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-time-zone-converter，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/time-zone-converter/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/time-zone-converter/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
