# PR 35 · metronome

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/44c38dfaf95cbe7e61863cb3e6acb8a27f8fb57c/docs/specs/metronome/SPEC.md) · [44c38dfaf95cbe7e61863cb3e6acb8a27f8fb57c](https://github.com/KYStr/glossquote-labs-home/pull/35)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 2 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 extra.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L5 起。演奏者按拍號聽節拍。目的可據輸出核對。|
|scope|93|SPEC.md L10 起。節奏、細分與重音切換。|
|userFlow|92|SPEC.md L14 起。初始停止，100 BPM 與 4/4 可改。|
|inputsOutputs|93|SPEC.md L20 起。120 BPM 首 20 拍間距 0.5 秒，30 BPM 四細分亦同。|
|implementation|64|SPEC.md L28 起。列出核心分層，重播命令缺漏。§5 以 240 BPM 每拍四等分連續十分鐘。§4 間距為 0.0625 秒，[0,600) 應有 9600 次，文件為 38400。修正常數並用假時鐘檢查排程和回收。|
|acceptance|92|SPEC.md L34 起。已核九個標識及 NOT_RUN 阻擋條件。功能核對範圍為假時鐘網格和持續事件量。 功能條件摘錄 “both languages; all signatures/subdivisions; tap tempo; accent toggle; change-while-r…”|
|tests|81|SPEC.md L46 起。抽算涵蓋假時鐘網格和持續事件量，詳見重算檔。尚需加入上述反例。 產品驗證要求摘錄 “(desktop, real browser): a 60-second run at 120 BPM with the output captured (MediaStreamDes…”|
|handoff|71|SPEC.md L51 起。獨立評審門檻可辨，指定 KYStr/glossquote-labs-metronome 為後續候選位置有誤。|

## 重現與修正範圍

- §5 以 240 BPM 每拍四等分連續十分鐘。§4 間距為 0.0625 秒，[0,600) 應有 9600 次，文件為 38400。修正常數並用假時鐘檢查排程和回收。
- §8 依文尋找製作候選會前往 KYStr/glossquote-labs-metronome，與集中來源不符。只改製作指示為 KYStr/glossquote-labs-home 的 tools/metronome/ 及 codex/ 分支，保留歷史來源。
- §5、§7 提到測試與建置，但從乾淨目錄依文找不到可複製的執行命令。列出 Node 24 離線測試、build、check 的目錄、命令、成功條件和零相依限制。

限 docs/specs/metronome/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
