# PR 390 · uv-index-guide

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/360055b19c85905e67cdfe7a5d8653137b221147/docs/specs/uv-index-guide/SPEC.md) · [360055b19c85905e67cdfe7a5d8653137b221147](https://github.com/KYStr/glossquote-labs-home/pull/390)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff6.py · Python 3.12 · [重算輸出](recomputed.json) · 19/19 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|93|SPEC.md L7 起。由給定指數讀取固定分級。只驗文件一致性，不認證曝曬安全或醫學主張。|
|scope|93|SPEC.md L16 起。六種輸入選項與固定標籤，估計值明列限制。|
|userFlow|92|SPEC.md L27 起。重設為 5、III，缺省與無效輸入需分開。|
|inputsOutputs|79|SPEC.md L48 起。先按原數值推算，分級採捨入值，0 防止除零。缺欄例外與總則衝突。|
|implementation|93|SPEC.md L97 起。分開讀五級表、六種係數及雙語文案。報告保留原值、分級值及截斷旗標。|
|acceptance|86|SPEC.md L107 起。九面向含半入及截斷，缺欄錯碼有兩種解釋。|
|tests|90|SPEC.md L123 起。11 有效、5 錯誤、3 狀態與 11 份雜湊相符，含 10.5 升級、零值及預設類型。|
|handoff|80|SPEC.md L169 起。§8 寫「主頁基線以開工時 FETCH_HEAD 為準」，與已確認的首頁基線不符。|

## 阻擋項

§4 總則缺欄 SCHEMA。default-skin-type 只傳 uvIndex="4" 卻成功，省略 uvIndex 又要求 EMPTY。拆開物件形狀、必要與選填欄，明定各 field 的首錯並補缺 uvIndex、缺兩欄、錯型別。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/uv-index-guide/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
