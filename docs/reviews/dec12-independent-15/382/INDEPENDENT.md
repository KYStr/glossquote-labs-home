# PR 382 · storage-unit-estimator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/34b2ea5fa6065fe0883e87dae6961f19c80de22f/docs/specs/storage-unit-estimator/SPEC.md) · [34b2ea5fa6065fe0883e87dae6961f19c80de22f](https://github.com/KYStr/glossquote-labs-home/pull/382)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff5.py · Python 3.12 · [重算輸出](recomputed.json) · 16/16 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。搬家選倉先估體積及走道空間。|
|scope|94|SPEC.md L16 起。21 件表與自訂、最多 30 列，排除實際裝載保證。|
|userFlow|94|SPEC.md L27 起。預設三列與範例四列可區分。重複列分別計入。|
|inputsOutputs|78|SPEC.md L47 起。單件先捨入再乘數量，合法非零物件可被完全忽略。|
|implementation|92|SPEC.md L71 起。由各尺寸重算 21 品項及六種倉位的面積、坪數、容量均符。|
|acceptance|86|SPEC.md L123 起。九項涵蓋跨檔、超量及邊界，缺小體積被歸零的處理。|
|tests|85|SPEC.md L139 起。8 正常、5 錯誤、3 狀態相符。3.15×1.25=3.9375，顯示 3.94，精確值判斷檔位。|
|handoff|82|SPEC.md L183 起。§8 寫「主頁基線以開工時讀回的遠端 `codex/initial-publication` head 為準」，與已確認的首頁基線不符。|

## 阻擋項

§4 自訂 10×10×10 cm、quantity=99。單件 0.001 m³ 先取 0.00，整列、預留及佔用率歸零，實際相加 0.099 m³。明定以精確自訂體積累加再捨入，或明示及阻止小於可分辨體積的輸入，補多件邊界。§7 分清顯示值與未捨入值的不變量。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/storage-unit-estimator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
