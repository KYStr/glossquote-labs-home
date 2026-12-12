# PR 28 · pdf-page-tools

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/8b5927312de2410de298f43f7f6fbe05184597da/docs/specs/pdf-page-tools/SPEC.md) · [8b5927312de2410de298f43f7f6fbe05184597da](https://github.com/KYStr/glossquote-labs-home/pull/28)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 extra.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。整理多份 PDF 頁面。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。合併、切分、抽取、旋轉。|
|userFlow|92|SPEC.md L15 起。空檔案區起始，再開輸出核頁序和角度。|
|inputsOutputs|93|SPEC.md L20 起。5+3 頁保序串接，90°再轉 270° 歸零，連續空白縮成單一連字號。|
|implementation|79|SPEC.md L27 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L33 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為頁數和旋轉閉合，無實檔。 功能條件摘錄 “both languages; all four modes end-to-end on the synthetic fixtures; page counts, ord…”|
|tests|91|SPEC.md L45 起。抽算涵蓋頁數和旋轉閉合，無實檔，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): full flows in both languages with the fixtures, error-list behaviou…”|
|handoff|71|SPEC.md L52 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-pdf-page-tools 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-pdf-page-tools，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/pdf-page-tools/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/pdf-page-tools/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
