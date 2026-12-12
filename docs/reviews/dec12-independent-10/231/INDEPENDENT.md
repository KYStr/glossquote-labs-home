# PR 231 · race-time-predictor

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/304df4065f31ee63cefb2f22b388b8865a5ec947/docs/specs/race-time-predictor/SPEC.md) · [304df4065f31ee63cefb2f22b388b8865a5ec947](https://github.com/KYStr/glossquote-labs-home/pull/231)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full2.py · Python 3.12 · [重算輸出](recomputed.json) · 18/18 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。跑者由一筆成績向多距離估時。|
|scope|94|SPEC.md L16 起。非單一距離配速或分段計算，固定 Riegel 指數。|
|userFlow|94|SPEC.md L29 起。重設清除時間，自訂距離啟用條件與錯誤首序明確。|
|inputsOutputs|76|SPEC.md L51 起。10K 40 分推半馬 5295 秒，配速 251.0。自訂已知距離不一定是預測列。|
|implementation|93|SPEC.md L78 起。以未捨入秒數求配速與時間，結果順序和報告可重建。|
|acceptance|87|SPEC.md L88 起。九項涵蓋標準距離及錯誤，但自訂來源的恆等條件有歧義。|
|tests|80|SPEC.md L104 起。7 正常、8 錯誤、3 狀態符合。custom-source 與 min-custom-boundary 本身反駁無條件的已知列規則。|
|handoff|93|SPEC.md L150 起。固定首頁及工具目錄，另行 claim 與重驗分工清楚。|

## 阻擋項

§4 第 4 點與 §7 自訂列規則。custom-source 已知 15000 m、1:07:30，targetCustomM 空。輸出只列 5000、10000、21097.5、42195，無已知列。改為僅當 Dt=D1 的列存在時，預測秒數等於已知秒數；保留四列順序。補 targetCustomM=15000 產生第五列且等於 4050 秒，配對空目標案例。

限 docs/specs/race-time-predictor/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
