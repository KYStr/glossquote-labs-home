# PR 157 · pet-age-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/6d76d1b14832f3c8488ca7090c7916e4576096b4/docs/specs/pet-age-converter/SPEC.md) · [6d76d1b14832f3c8488ca7090c7916e4576096b4](https://github.com/KYStr/glossquote-labs-home/pull/157)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep3.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。飼主依固定分段估算年齡，清楚排除醫療建議。|
|scope|94|SPEC.md L16 起。貓和犬四體型的月份邊界與斜率可區分。|
|userFlow|93|SPEC.md L27 起。切換物種後體型條件清晰，重設歲月為空。|
|inputsOutputs|80|SPEC.md L48 起。中型犬 42 月第三段為 18 月，貢獻 7.5，總計 31.5。三段不會同時含小數。|
|implementation|94|SPEC.md L97 起。依月份線性分配，階段用精確值。可用整數分子避免重複取整。|
|acceptance|84|SPEC.md L107 起。九項涵蓋階段與三段明細，雙語說明有誤。|
|tests|78|SPEC.md L123 起。12 核心和 3 控制狀態皆相符。另窮舉 1901 個合法物種體型及月齡組合，分段顯示和均等於總值。|
|handoff|94|SPEC.md L168 起。固定四檔與分開製作條件可核。|

## 阻擋項

§7 FAQ 的中型犬 3 歲 6 個月，第三段算 18 個月，文稱只算半年。§4 及 FAQ 說分項可能差 0.1，但已完成段必為 15、9 或 0，只有一段可含小數，故兩者相等。修雙語示例、移除誤差敘述並補總和不變式。

限 docs/specs/pet-age-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
