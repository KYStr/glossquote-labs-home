# PR 46 · placeholder-text-generator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/7c7440c10052ee6aa40884ccf52cd685805191f3/docs/specs/placeholder-text-generator/SPEC.md) · [7c7440c10052ee6aa40884ccf52cd685805191f3](https://github.com/KYStr/glossquote-labs-home/pull/46)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。版面測試可重建相同填充文。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。詞庫與固定種子，無寫作代筆。|
|userFlow|92|SPEC.md L14 起。以 seed 42 和三段開場，重跑不該漂移。|
|inputsOutputs|76|SPEC.md L19 起。seed 42 的首句長度 11，索引 1/3/2/0/2。§4 要求截六位，首抽截斷為 0.601103，文件為 0.601104。固定取整語義並重出前八抽，保留全精度比對。|
|implementation|79|SPEC.md L27 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L33 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為抽數順序和截斷定義。 功能條件摘錄 “both UI languages; both content languages; all units; seed editing and increment; cla…”|
|tests|81|SPEC.md L45 起。抽算涵蓋抽數順序和截斷定義，詳見重算檔。尚需加入上述反例。 產品驗證要求摘錄 “(desktop, real browser): the initial state matches the (Latin, paragraphs, 3, seed 42, openi…”|
|handoff|71|SPEC.md L50 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-placeholder-text-generator 為後續候選位置有誤。|

## 重現與修正範圍

- §4 要求截六位，首抽截斷為 0.601103，文件為 0.601104。固定取整語義並重出前八抽，保留全精度比對。
- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-placeholder-text-generator，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/placeholder-text-generator/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/placeholder-text-generator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
