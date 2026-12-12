# PR 402 · carbon-footprint-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/5ce91f2f044624b42522398aa51b90d90fcecf10/docs/specs/carbon-footprint-calculator/SPEC.md) · [5ce91f2f044624b42522398aa51b90d90fcecf10](https://github.com/KYStr/glossquote-labs-home/pull/402)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff5.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。用家戶既有數據分六類估年度排放。|
|scope|94|SPEC.md L16 起。固定係數，非正式申報，未認證外部來源。|
|userFlow|94|SPEC.md L27 起。重設月用電 300、車行 0，非法燃料不沿用舊結果。|
|inputsOutputs|95|SPEC.md L49 起。依月乘 12、週乘 52，首案六類合計 9076.4 kg，9.1 t。|
|implementation|94|SPEC.md L90 起。分項與占比都由未捨入值計算。零總量不除零，短長程界線為單程 3700 km。|
|acceptance|93|SPEC.md L101 起。九項涵蓋燃料切換、全零、上限、雙語聲明及重建。|
|tests|95|SPEC.md L117 起。8 有效、4 錯誤、3 狀態及 8 份報告雜湊一致，含半入與全零。|
|handoff|82|SPEC.md L160 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/aaa4930a6ac042ad9d98b1b21b74ef5caad8b63c/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/carbon-footprint-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
