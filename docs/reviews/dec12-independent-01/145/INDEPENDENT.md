# PR 145 · coffee-brew-ratio

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/ea00dfbb1d076eb3eedd47e1f3d4afae204d578d/docs/specs/coffee-brew-ratio/SPEC.md) · [ea00dfbb1d076eb3eedd47e1f3d4afae204d578d](https://github.com/KYStr/glossquote-labs-home/pull/145)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep.py · Python 3.12 · [重算輸出](recomputed.json) · 12/12 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。廚房電子秤情境，兩種已知量皆能產出四段目標。|
|scope|94|SPEC.md L17 起。與食譜、烘焙百分比分界清楚，排除計時及匯出。|
|userFlow|94|SPEC.md L30 起。模式和預設切換回 dirty，取消後舊結果不復活。|
|inputsOutputs|78|SPEC.md L52 起。反解先捨入 D，故 B/W 的證明忽略捨入。|
|implementation|94|SPEC.md L89 起。純核心、Worker 與 DOM 分層，資源回收與 Node 24 離線命令齊。|
|acceptance|93|SPEC.md L99 起。九項含四段總量、鍵盤及實機窄屏，無下載符合範圍。|
|tests|85|SPEC.md L115 起。9 核心與 3 狀態均相符，但上界反例未覆蓋。|
|handoff|94|SPEC.md L155 起。四檔定位與同庫開啟 PR 明確。|

## 阻擋項

§4 水量模式輸入 10.5 ml、比例 10、悶蒸倍數 5。D=11，B=55，W=105，故 55/105>5/10，文件 B/W≤M/R 不成立。S 仍為 50。保留算法，改證 B≤W/2+3<W（W≥100）並補反例。

限 docs/specs/coffee-brew-ratio/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
