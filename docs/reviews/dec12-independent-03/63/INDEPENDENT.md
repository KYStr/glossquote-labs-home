# PR 63 · water-intake-calculator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/9ec19fa67e2d95bd2961ea3ed02feb19b6a1ff44/docs/specs/water-intake-calculator/SPEC.md) · [9ec19fa67e2d95bd2961ea3ed02feb19b6a1ff44](https://github.com/KYStr/glossquote-labs-home/pull/63)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。比較輸入條件下的公式範圍。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。三欄固定估算，僅核算術。|
|userFlow|92|SPEC.md L14 起。70 kg 範例即時計算，不保留輸入。|
|inputsOutputs|76|SPEC.md L17 起。W1–W4 數值吻合，最大端點不符。§4 代入 300、high、hot。上端 (35×300+1050)×1.25=14437.5，半入 14438，原文 14063。修正端點並新增最大值斷言。|
|implementation|79|SPEC.md L31 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L37 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為極端端點與半入。 功能條件摘錄 “both languages; fixtures W1–W4 reproduced exactly, including cups computed from exact…”|
|tests|81|SPEC.md L49 起。抽算涵蓋極端端點與半入，詳見重算檔。尚需加入上述反例。 產品驗證要求摘錄 “(desktop, real browser): entering W2's inputs yields 2,800–3,150; the disclaimer is visible …”|
|handoff|71|SPEC.md L54 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-water-intake 為後續候選位置有誤。|

## 重現與修正範圍

- §4 代入 300、high、hot。上端 (35×300+1050)×1.25=14437.5，半入 14438，原文 14063。修正端點並新增最大值斷言。
- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-water-intake，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/water-intake-calculator/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/water-intake-calculator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
