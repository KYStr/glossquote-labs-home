# PR 372 · hba1c-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/77643a64ee2d140a73c7132ee6febf7a1c7afaaf/docs/specs/hba1c-converter/SPEC.md) · [77643a64ee2d140a73c7132ee6febf7a1c7afaaf](https://github.com/KYStr/glossquote-labs-home/pull/372)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 different.py · Python 3.12 · [重算輸出](recomputed.json) · 16/16 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。同一數值在四種單位顯示，限文件定義，未核醫學主張。|
|scope|93|SPEC.md L16 起。固定模型換算，明確排除診斷。|
|userFlow|94|SPEC.md L27 起。預設 7%，改 2.9 失效並回 RANGE，取消與重設明確。|
|inputsOutputs|91|SPEC.md L49 起。20% 推得 IFCC 195.08265，顯示 195。分級以未捨入值判定。|
|implementation|79|SPEC.md L85 起。§5 文字範圍到 6.4，未覆蓋兩位輸入 6.41–6.49。另兩迴歸式不可視為精確等式。|
|acceptance|87|SPEC.md L112 起。九項含跨單位與分級，但需以同一精度定義邊界。|
|tests|86|SPEC.md L128 起。10 正常、3 錯誤、3 狀態及 10 份下載吻合，未含 6.45。|
|handoff|82|SPEC.md L173 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/c8ca5fd/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 接受 value="6.45"、unit="a1c-percent"，依未捨入值屬 prediabetes；§5 寫 5.7–6.4，留下空檔。統一為 5.7≤x<6.5 並補例。1.5944 與 28.7/18 僅近似，保留指定常數並去掉精確等同的敘述。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/hba1c-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
