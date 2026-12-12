# PR 230 · dew-point-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/8b89efbe27da257c130bea8f70d5e4abc8865232/docs/specs/dew-point-calculator/SPEC.md) · [8b89efbe27da257c130bea8f70d5e4abc8865232](https://github.com/KYStr/glossquote-labs-home/pull/230)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full2.py · Python 3.12 · [重算輸出](recomputed.json) · 22/22 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。由室內溫濕度估結露，有實際比較目的。|
|scope|94|SPEC.md L16 起。限定水面露點，不含霜點或體感指數。|
|userFlow|94|SPEC.md L26 起。25°C 與 60% 重設值，改稿、取消及舊回覆時禁止下載。|
|inputsOutputs|77|SPEC.md L46 起。一般案例得 16.7°C 及 13.8 g/m³。飽和時恆等承諾與浮點管線在半入處相衝。|
|implementation|81|SPEC.md L77 起。對數定義域有保護，但 double 逆運算未保護分級跨界。|
|acceptance|85|SPEC.md L86 起。九項含捨入後分級，飽和半入值的期待結果不唯一。|
|tests|85|SPEC.md L102 起。13 正常、6 錯誤、3 狀態相符，未涵蓋飽和的半入分級門檻。|
|handoff|93|SPEC.md L152 起。有固定基線、候選及另行 claim，與產品閘門分開。|

## 阻擋項

§4、§7 以 temperature="12.95"、relativeHumidity="100"。Node double 得 γ=17.27×12.95/(237.7+12.95)，Td=12.949999999999998，r(Td)=12.9，分為 comfortable。r(T)=13，應為 mostly-comfortable。明定 RH=100 時先直接採 T 再捨入，FAQ 區分原值與顯示精度，增此案例，其他濕度公式不動。

限 docs/specs/dew-point-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
