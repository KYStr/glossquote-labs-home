# PR 155 · tv-viewing-distance

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/1b6147ac5d8652fe43f46614a54dfdb810b4faa8/docs/specs/tv-viewing-distance/SPEC.md) · [1b6147ac5d8652fe43f46614a54dfdb810b4faa8](https://github.com/KYStr/glossquote-labs-home/pull/155)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep3.py · Python 3.12 · [重算輸出](recomputed.json) · 13/13 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。依房間距離反推電視尺寸，或依吋數判定距離，排除醫學建議。|
|scope|82|SPEC.md L16 起。固定倍率可重算，但水平視角與標示換算關聯不準確。|
|userFlow|94|SPEC.md L36 起。兩數同填走正向 fit，重設回 55 吋，距離留空。|
|inputsOutputs|95|SPEC.md L57 起。55 吋寬 121.8 cm，高 68.5 cm。300 cm 反推理想區間 59.1 至 78.7 吋。|
|implementation|94|SPEC.md L85 起。16:9 幾何及取整前距離比較可分離，狀態與報告有明確契約。|
|acceptance|86|SPEC.md L95 起。九項兼顧正反向與報告，使用者說明需與幾何一致。|
|tests|86|SPEC.md L111 起。10 核心與 3 狀態吻合，含 path 錯誤。FAQ 所提角度未被測資驗證。|
|handoff|94|SPEC.md L151 起。固定路徑、引用、另行製作與正式來源均可查。|

## 阻擋項

§2、§7 以 30° 附近視角說明 2.0 與 2.5 倍。用文件的 16:9，水平角為 2 atan(16/(2×倍率×√337))，兩者約 24.6° 和 19.8°。保留經驗倍率及算例，移除不符的角度對應與未固定的背書，雙語說明改為自訂選購參考。

限 docs/specs/tv-viewing-distance/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
