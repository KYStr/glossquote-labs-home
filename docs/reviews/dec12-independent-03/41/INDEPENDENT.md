# PR 41 · barcode-generator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/e43bd1b647b2dce13cbc72dc337c84d70d07a3f0/docs/specs/barcode-generator/SPEC.md) · [e43bd1b647b2dce13cbc72dc337c84d70d07a3f0](https://github.com/KYStr/glossquote-labs-home/pull/41)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 early.py (per PR inputs in source)
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。印標籤前預覽可掃描條碼。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。三制式與校驗碼生成、驗證分開。|
|userFlow|92|SPEC.md L14 起。以 SKU-1024 起始，下載應與預覽模組同序。|
|inputsOutputs|93|SPEC.md L19 起。四組校驗為 1/44/26/62，兩組 95 位元相符。|
|implementation|64|SPEC.md L27 起。列出核心分層，重播命令缺漏。§5 輸入 48 個 A 且 scale=10。含安靜區共 583 模組，輸出 5830 px，超過文件宣稱的 2000 px 以下。修正上界並納入 §7。|
|acceptance|92|SPEC.md L33 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為最大放大倍率及安靜區。 功能條件摘錄 “both languages; all three symbologies; check-digit compute and validate paths; downlo…”|
|tests|81|SPEC.md L45 起。抽算涵蓋最大放大倍率及安靜區，詳見重算檔。尚需加入上述反例。 產品驗證要求摘錄 “(desktop, real browser): enter each fixture through the real UI in both languages; download …”|
|handoff|71|SPEC.md L50 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-barcode-generator 為後續候選位置有誤。|

## 重現與修正範圍

- §5 輸入 48 個 A 且 scale=10。含安靜區共 583 模組，輸出 5830 px，超過文件宣稱的 2000 px 以下。修正上界並納入 §7。
- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-barcode-generator，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/barcode-generator/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/barcode-generator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
