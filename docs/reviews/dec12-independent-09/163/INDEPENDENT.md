# PR 163 · ring-size-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/6947befa921090dbd0ac3304666df5da896b2f81/docs/specs/ring-size-converter/SPEC.md) · [6947befa921090dbd0ac3304666df5da896b2f81](https://github.com/KYStr/glossquote-labs-home/pull/163)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep5.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。跨國網購對照內圍及戒號，有具體決策。|
|scope|94|SPEC.md L16 起。六種來源共用 mm，排除品牌寬窄修正和四分之一號。|
|userFlow|78|SPEC.md L26 起。§3 承諾介於兩尺寸時再列相鄰尺寸，表外卻只有單邊。|
|inputsOutputs|81|SPEC.md L46 起。21 列內徑、歐圍與日圍均重算相符，半號間距說明錯誤。|
|implementation|93|SPEC.md L110 起。先以百分之一 mm 運算再顯示，等距取大，結果及報告可重建。|
|acceptance|86|SPEC.md L120 起。九項齊，但顯示與機器值在表外如何比對未說明。|
|tests|88|SPEC.md L136 起。14 核心與 3 狀態符合，10 份報告雜湊吻合。邊界已有 null 案例，缺對應顯示驗收。|
|handoff|94|SPEC.md L181 起。候選、基線、製作 claim 與重審路徑齊。|

## 阻擋項

§3、§4、§7 以 circ-min-boundary 的 40.0 mm 重現，最近列 44.2，差 4.2，fit=between，adjacentRow=null。FAQ 和操作卻保證顯示相鄰尺寸。明定表外單邊提示、無另一列及兩語對照，對 40.0、70.0 補顯示驗收。另 US 6、6.5 的內圍差 53.1−51.9=1.2 mm，非約 0.64 mm，刪除錯誤理由，保留 0.30 mm 固定門檻。

限 docs/specs/ring-size-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
