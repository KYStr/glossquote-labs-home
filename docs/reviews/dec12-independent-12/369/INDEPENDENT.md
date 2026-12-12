# PR 369 · cholesterol-checker

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/69f3b12b9212a96e56386314d99e2f05f7662b09/docs/specs/cholesterol-checker/SPEC.md) · [69f3b12b9212a96e56386314d99e2f05f7662b09](https://github.com/KYStr/glossquote-labs-home/pull/369)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 different.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。四值依字面表各自判級。本次未認證醫療事實。|
|scope|93|SPEC.md L16 起。只驗單筆及差值，不推用藥或風險。|
|userFlow|92|SPEC.md L27 起。預設四欄及改動後失效可重現，結果頁要求雙語聲明。|
|inputsOutputs|75|SPEC.md L50 起。nonHdl 稱正整數又允許非正。整體取四項最高 severity。|
|implementation|94|SPEC.md L124 起。各欄整數和半開區間可重算，HDL 40–59 採文件標籤。|
|acceptance|79|SPEC.md L134 起。九項含完整報告與聲明，僅序列化 result 不能同時滿足。|
|tests|83|SPEC.md L150 起。9 有效、5 錯誤、3 狀態及 9 報告重算相符，但聲明無法出現在既定物件。|
|handoff|81|SPEC.md L196 起。§8 寫「主頁基線以開工時遠端最新 `codex/initial-publication` 為準（本分支基於 `c8ca5fd3`）」，與已確認的首頁基線不符。|

## 阻擋項

§4 的 all-desirable 只含 values、classifications、nonHdl、overall，無法在只下載 result 時逐字提供要求的雙語聲明。明定聲明欄及同步報告測資。total=1、hdl=2、ldl=1、triglycerides=1 時差為 −1，刪除必為正整數的相反敘述並補非正案例。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/cholesterol-checker/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
