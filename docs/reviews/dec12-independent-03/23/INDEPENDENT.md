# PR 23 · qr-code-maker

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/d47991b830fa775556d29e80a1d789bc77d7c508/docs/specs/qr-code-maker/SPEC.md) · [d47991b830fa775556d29e80a1d789bc77d7c508](https://github.com/KYStr/glossquote-labs-home/pull/23)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 extra.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。產生可重複匯出的 QR 圖。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。文字與連線格式、容量分級。|
|userFlow|92|SPEC.md L19 起。文字模式 M 與邊距 4，重匯結果需一致。|
|inputsOutputs|93|SPEC.md L27 起。版本 1 邊長 21，2954 超限，Wi-Fi 分隔符分別跳脫。|
|implementation|79|SPEC.md L36 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L43 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為版本尺度、超限與分隔符。 功能條件摘錄 “both languages; text and Wi-Fi flows end-to-end; downloads decode back to the exact p…”|
|tests|91|SPEC.md L55 起。抽算涵蓋版本尺度、超限與分隔符，詳見重算檔。未驗未來產品。 產品驗證要求摘錄 “(desktop, real browser): type–preview–download–decode round trip using an independent decode…”|
|handoff|71|SPEC.md L60 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-qr-code-maker 為後續候選位置有誤。|

## 重現與修正範圍

- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-qr-code-maker，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/qr-code-maker/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/qr-code-maker/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
