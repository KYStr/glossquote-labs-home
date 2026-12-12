# PR 45 · morse-code-translator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/b612c14d1c69ea9366a3312a2ca60a8ae887481c/docs/specs/morse-code-translator/SPEC.md) · [b612c14d1c69ea9366a3312a2ca60a8ae887481c](https://github.com/KYStr/glossquote-labs-home/pull/45)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。文字及摩斯符號雙向核對。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。字元、帶標記連音及播放。|
|userFlow|92|SPEC.md L14 起。SOS 初值，音訊不可用時替代提示。|
|inputsOutputs|93|SPEC.md L19 起。SOS、PARIS、連續 SOS 分別 27/43/23 單位。|
|implementation|79|SPEC.md L28 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L34 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為間隔與連寫差異。 功能條件摘錄 “both languages; both directions; every character round-trips exactly, and all five pr…”|
|tests|91|SPEC.md L46 起。抽算涵蓋間隔與連寫差異，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): fixtures typed/pasted through the real UI in both languages; playba…”|
|handoff|71|SPEC.md L51 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-morse-code-translator 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-morse-code-translator，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/morse-code-translator/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/morse-code-translator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
