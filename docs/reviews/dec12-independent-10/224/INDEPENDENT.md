# PR 224 · salary-converter

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/8b94c48c2b3673ab4525cd8c855eca5973e109d6/docs/specs/salary-converter/SPEC.md) · [8b94c48c2b3673ab4525cd8c855eca5973e109d6](https://github.com/KYStr/glossquote-labs-home/pull/224)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full.py · Python 3.12 · [重算輸出](recomputed.json) · 18/18 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。比較不同計薪基準的報價，輸出以整數元對齊。|
|scope|95|SPEC.md L16 起。固定 30 天及 240 小時模型，排除加班或契約判定。|
|userFlow|94|SPEC.md L29 起。範例用 2 個月，重設回 1 個月。零金額拒絕且不復用前次報告。|
|inputsOutputs|96|SPEC.md L51 起。含獎金年薪 70 萬除 14 得 5 萬。月薪各自換算，避免已捨入數再次放大。|
|implementation|94|SPEC.md L83 起。最大日薪 ×30×36 為 10,799,998,920，在安全整數內。有理數可確保半元入。|
|acceptance|93|SPEC.md L93 起。九項含四基準、六列、繁中英文並列揭露慣例、離線建置及隔離測試。|
|tests|96|SPEC.md L109 起。9 正常、6 失敗、3 狀態逐欄吻合。日薪 1500 轉時薪 187.5 進位至 188，另核報告。|
|handoff|93|SPEC.md L155 起。固定基線與工具目錄，另開工作及必要證據清楚。|

## 不阻擋建議

僅核固定模型，FAQ 建議限於換算慣例，避免延伸成勞動法實務解釋。
