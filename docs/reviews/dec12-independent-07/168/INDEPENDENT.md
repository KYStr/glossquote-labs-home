# PR 168 · video-file-size-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/4bf07b24a0342fa9a77ff899488aa862ddbf9a5d/docs/specs/video-file-size-calculator/SPEC.md) · [4bf07b24a0342fa9a77ff899488aa862ddbf9a5d](https://github.com/KYStr/glossquote-labs-home/pull/168)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep4.py · Python 3.12 · [重算輸出](recomputed.json) · 13/13 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|96|SPEC.md L7 起。錄影前依片長估大小或依容量反算時長，明示位元率與容器限制。|
|scope|95|SPEC.md L16 起。與下載時間、媒體讀取和時間碼分界明確，無檔案存取。|
|userFlow|94|SPEC.md L30 起。切模式保留非生效欄位，重設十分鐘和 64 GiB，錯誤後不可下載舊值。|
|inputsOutputs|97|SPEC.md L53 起。8 Mbps 加 192 kbps 共 8192000 bps，600 秒得 614400000 bytes。64 GiB 可錄 67108 秒，餘 884736 bytes。|
|implementation|95|SPEC.md L115 起。位元率分母 20 可整除縮放因子，精確 bytes 另算四種顯示值。反推時間向下取整。|
|acceptance|94|SPEC.md L124 起。九項含欄位生效條件、邊界、真實下載與鍵盤、資源釋放及隔離裝置。|
|tests|96|SPEC.md L140 起。10 核心和 3 狀態相符，含極小目標、四種係數、錯誤時長與過期回覆。Node 另核報告。|
|handoff|94|SPEC.md L180 起。固定四檔、基線與製作位置一致，另驗正式來源與部署。|
