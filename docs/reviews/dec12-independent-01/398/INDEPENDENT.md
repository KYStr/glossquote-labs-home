# PR 398 · map-scale-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/91540b9ccad4b01dc72aed0419f44b5661e1416c/docs/specs/map-scale-calculator/SPEC.md) · [91540b9ccad4b01dc72aed0419f44b5661e1416c](https://github.com/KYStr/glossquote-labs-home/pull/398)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep.py · Python 3.12 · [重算輸出](recomputed.json) · 19/19 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。登山量圖和反向標距兩種任務可重現。|
|scope|94|SPEC.md L16 起。單一分母雙向換算，不推導路程成本或所需時間。|
|userFlow|92|SPEC.md L28 起。模式轉換、錯誤後重試及取消可核。|
|inputsOutputs|77|SPEC.md L49 起。精確欄位及缺欄 SCHEMA 和第一筆正向案例不相容。|
|implementation|93|SPEC.md L81 起。BigInt 毫單位與比值可重建，主單位在取整前決定。|
|acceptance|92|SPEC.md L90 起。九項涵蓋單位、越界、下載、安全、重建與隔離裝置。|
|tests|83|SPEC.md L106 起。16 核心與 3 狀態按模式投影後相符，但未決定模式外缺欄是否有錯。|
|handoff|85|SPEC.md L153 起。同庫交驗明確，主頁基線連結需與 registry 固定值一致。|

## 阻擋項

§4 首例只給 mode、scale、mapCm，預設及重設含五欄。總則稱缺欄 SCHEMA，後文又稱不讀另外兩欄。明定各模式必填、可缺和禁止鍵，補缺欄及多餘欄對照。§8 的 90a4e0cb 應與正式基線 26525d5f 分列。

限 docs/specs/map-scale-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
