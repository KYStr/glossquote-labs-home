# PR 394 · depth-of-field-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/e6c526038f637195fd3d14499e74feb3966ba53a/docs/specs/depth-of-field-calculator/SPEC.md) · [e6c526038f637195fd3d14499e74feb3966ba53a](https://github.com/KYStr/glossquote-labs-home/pull/394)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff2.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。拍攝前判斷最近與最遠可接受清晰範圍。|
|scope|94|SPEC.md L16 起。八個感光元件常數及自訂 CoC，不讀照片。|
|userFlow|94|SPEC.md L30 起。50 mm、f/8、3 m 重設值，未選自訂仍允空 CoC。|
|inputsOutputs|96|SPEC.md L50 起。以精確分數推 H=10.826 m（顯示），近遠限 2.355、4.131 m。|
|implementation|95|SPEC.md L88 起。總長由未捨入近遠限求得。s≥H 時避開零分母，兩個距離回 null。|
|acceptance|94|SPEC.md L98 起。九項含超焦距等號、微距、錯序、雙語下載及裝置。|
|tests|95|SPEC.md L114 起。8 有效、3 非法、3 狀態重算一致，8 筆報告雜湊通過。|
|handoff|82|SPEC.md L155 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/92b5743e93c282c068b3b8cca2ef2453e354e9fb/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/depth-of-field-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
