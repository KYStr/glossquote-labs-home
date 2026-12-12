# PR 377 · retirement-withdrawal-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/e1cd772171e3463943ebd006e2352de1e69a42c8/docs/specs/retirement-withdrawal-calculator/SPEC.md) · [e1cd772171e3463943ebd006e2352de1e69a42c8](https://github.com/KYStr/glossquote-labs-home/pull/377)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff4.py · Python 3.12 · [重算輸出](recomputed.json) · 18/18 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。兩個固定假設模型供比較，不核定財務建議。|
|scope|94|SPEC.md L16 起。區分提領年數模擬、年支出乘 25 的目標。|
|userFlow|93|SPEC.md L30 起。預設空餘額、5% 與 2%，切換模式與表格分開。|
|inputsOutputs|74|SPEC.md L53 起。同一輸入可能顯示尚有缺口又已達標，混用精確餘額與顯示利率。|
|implementation|94|SPEC.md L76 起。按年初提領、剩餘計息。整數分與有理冪逐年重算，包含百年上限及部分年。|
|acceptance|87|SPEC.md L87 起。九面向含耗盡與衝突輸入，缺對極小缺口的自洽檢查。|
|tests|84|SPEC.md L103 起。12 有效、3 錯誤、3 狀態及 12 份報告全部吻合。現有達標例恰在目標上。|
|handoff|81|SPEC.md L149 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/4e358ce6fdc3ae2bbf4755570096d90f5a8dc734/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 four-percent 設 annualSpending=400、currentPortfolio=9999，目標 10000、差額 1，顯示率 4.00 卻 meetsRule=true。達標用 currentPortfolio≥25×annualSpending 的未捨入比較。補差一元、恰等、超一元案例。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/retirement-withdrawal-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
