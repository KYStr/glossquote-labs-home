# PR 48 · svg-to-png-converter

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/447d5be71e4a3e4b25aa883f912fed4cbac04751/docs/specs/svg-to-png-converter/SPEC.md) · [447d5be71e4a3e4b25aa883f912fed4cbac04751](https://github.com/KYStr/glossquote-labs-home/pull/48)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。將單張向量圖按尺寸轉點陣圖。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。明確區分清理、尺寸推導與輸出。|
|userFlow|92|SPEC.md L14 起。可貼上、拖放或用內建範例，回報移除項目。|
|inputsOutputs|93|SPEC.md L18 起。3×2 指定寬 100 得 67 高，8192×4096 正好達 33554432。|
|implementation|79|SPEC.md L39 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L45 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為長寬比例半入及畫布面積上限。 功能條件摘錄 “both languages; paste and file paths; all three sizing modes; all three background ch…”|
|tests|91|SPEC.md L57 起。抽算涵蓋長寬比例半入及畫布面積上限，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): fixtures pasted and loaded via file in both languages; the sample e…”|
|handoff|71|SPEC.md L62 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-svg-to-png-converter 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-svg-to-png-converter，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/svg-to-png-converter/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/svg-to-png-converter/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
