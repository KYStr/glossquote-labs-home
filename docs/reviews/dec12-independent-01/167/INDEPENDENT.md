# PR 167 · download-time-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/9d865432902652718d572d3f162518e640ae6268/docs/specs/download-time-calculator/SPEC.md) · [9d865432902652718d572d3f162518e640ae6268](https://github.com/KYStr/glossquote-labs-home/pull/167)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。單檔從已知速度與開工時間算完工時刻，無真實測速。|
|scope|96|SPEC.md L16 起。SI 與 IEC 分開，速率 bit 與 byte 分開。無 URL 讀檔、排程或多檔。|
|userFlow|94|SPEC.md L29 起。速度快捷鍵回 dirty，留空開始時刻只由 controller 補當地值，核心拒空。重設復原 1GB。|
|inputsOutputs|96|SPEC.md L51 起。2 GiB 在 12.5 MB/s 為 171.79869184 秒。59.6 秒顯示 1:00，但 10:00 開始仍於 10:00 分鐘內結束。|
|implementation|94|SPEC.md L89 起。BigInt 分子分母可實作，獨立 Fraction 重算。固定 Worker 來源與快照時間，定義回收及零持久儲存。|
|acceptance|93|SPEC.md L99 起。九面向含錯誤首序、改稿、斷網、Worker、真鍵盤與下載，要求隔離瀏覽器，區分候選與正式 SEO。|
|tests|95|SPEC.md L115 起。12 核心及 3 狀態完整重算，含 1.5 秒半入、跨日、超 24 小時及微小時長。每筆成功報告另算 UTF-8 雜湊。|
|handoff|94|SPEC.md L157 起。文件包四檔與交驗一致。分開 ACK、claim、證據、接受與發布，維持同庫 tools 路徑。|

## 不阻擋建議

FAQ 的 100 MB、100 Mbps 在預設效率下正好為 8 秒，中文可精簡為「預設效率下約 8 秒」。
