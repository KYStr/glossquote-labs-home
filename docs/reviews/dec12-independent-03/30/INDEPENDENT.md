# PR 30 · text-to-speech-reader

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/1b8dac4bb3369cec073ff2b7d637ed47e54f86f4/docs/specs/text-to-speech-reader/SPEC.md) · [1b8dac4bb3369cec073ff2b7d637ed47e54f86f4](https://github.com/KYStr/glossquote-labs-home/pull/30)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 extra.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。分句朗讀長文。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。依瀏覽器可用語音分段。|
|userFlow|92|SPEC.md L14 起。缺 API 有替代訊息，離開停止。|
|inputsOutputs|76|SPEC.md L21 起。中文三句，450 字無分隔硬切為 200/200/50。§4 的 450 字例稱逗號位置已知，缺字面位置與預期分塊端點。補齊分隔符索引及精確結果以區分硬切。|
|implementation|79|SPEC.md L29 起。列出核心分層，重播命令缺漏。|
|acceptance|92|SPEC.md L35 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為句界與無分隔硬切。 功能條件摘錄 “both languages; the state machine transitions of section 3 (against the fake engine a…”|
|tests|81|SPEC.md L47 起。抽算涵蓋句界與無分隔硬切，詳見重算檔。尚需加入上述反例。 產品驗證要求摘錄 “(desktop, real browser): one manual listening check per language (zh-TW and en short fixture…”|
|handoff|71|SPEC.md L53 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-text-to-speech-reader 為後續候選位置有誤。|

## 重現與修正範圍

- §4 的 450 字例稱逗號位置已知，缺字面位置與預期分塊端點。補齊分隔符索引及精確結果以區分硬切。
- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-text-to-speech-reader，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/text-to-speech-reader/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/text-to-speech-reader/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
