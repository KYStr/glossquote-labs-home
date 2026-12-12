# PR 146 · oven-temperature-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/acfe72ccf073cb5fa8d55281aff8ae262215a24d/docs/specs/oven-temperature-converter/SPEC.md) · [acfe72ccf073cb5fa8d55281aff8ae262215a24d](https://github.com/KYStr/glossquote-labs-home/pull/146)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep3.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。食譜與兩種烤箱設定同時比對。|
|scope|78|SPEC.md L16 起。列出三種輸入，但要求 14 列表格無法從文件完整取得。|
|userFlow|84|SPEC.md L27 起。重設 180°C。雙欄操作明確，常駐表行數矛盾。|
|inputsOutputs|77|SPEC.md L47 起。Gas ½ 取成對 250°F，普通 120°C 換算則 248°F。定義只含 12 個 Gas 值。|
|implementation|94|SPEC.md L94 起。查表、精確溫差與平手取高溫可實作。|
|acceptance|74|SPEC.md L102 起。九項齊，但要求 14 列逐格比對無法成立。|
|tests|86|SPEC.md L118 起。11 核心和 3 狀態按 12 列均相符，需補完整表長和鍵集合斷言。|
|handoff|94|SPEC.md L159 起。四檔固定，另取製作，無匯出範圍一致。|

## 阻擋項

§2、3、4、6 要求 14 列，但 §4 只有 ¼、½ 和 1 至 10，合計 12。依文列舉合法鍵無法產生另兩列。各節統一為 12，加入唯一鍵與數量斷言，保留既有配對。

限 docs/specs/oven-temperature-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
