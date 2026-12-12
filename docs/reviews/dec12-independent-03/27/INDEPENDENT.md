# PR 27 · markdown-preview

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/7766505e7b641f02a8f56077942a592347b433e2/docs/specs/markdown-preview/SPEC.md) · [7766505e7b641f02a8f56077942a592347b433e2](https://github.com/KYStr/glossquote-labs-home/pull/27)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 extra.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。預覽 Markdown 排版與匯出。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。文字解析與原始標記顯示分開。|
|userFlow|92|SPEC.md L15 起。空編輯起始，重匯一致且離開失效。|
|inputsOutputs|93|SPEC.md L21 起。標題與原始標記跳脫符合，未推論完整解析器安全。|
|implementation|79|SPEC.md L32 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L38 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為純文字跳脫及單一標題。 功能條件摘錄 “both languages; every section 4 construct renders per the fixtures; counts follow the…”|
|tests|91|SPEC.md L50 起。抽算涵蓋純文字跳脫及單一標題，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): type the sample document and compare preview/export against opening…”|
|handoff|71|SPEC.md L55 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-markdown-preview 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-markdown-preview，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/markdown-preview/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/markdown-preview/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
