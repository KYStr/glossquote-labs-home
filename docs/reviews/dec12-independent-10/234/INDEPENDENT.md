# PR 234 · steps-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/70dce9d009d060b386f27db533a9097f9bd9c299/docs/specs/steps-converter/SPEC.md) · [70dce9d009d060b386f27db533a9097f9bd9c299](https://github.com/KYStr/glossquote-labs-home/pull/234)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 full2.py · Python 3.12 · [重算輸出](recomputed.json) · 22/22 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。手環步數換算步行距離，可選總消耗估算。|
|scope|94|SPEC.md L18 起。排除 GPS、跑步和實測，使用固定模型，不認證醫療或研究主張。|
|userFlow|93|SPEC.md L29 起。步幅與身高互斥，熱量開啟才需體重，關閉時熱量為 null。|
|inputsOutputs|95|SPEC.md L50 起。實際步幅取 207/500 倍身高，距離與每公里步數分別捨入。|
|implementation|94|SPEC.md L81 起。有理數不回用顯示值，原則正確。|
|acceptance|84|SPEC.md L90 起。九項含未啟用欄位、揭露及離線報告，FAQ 對實際計算量的敘述衝突。|
|tests|79|SPEC.md L106 起。10 正常、9 錯誤、3 狀態一致，首份報告 74 bytes 及 SHA-256 亦對。原捨入案例不足以識別錯用顯示值。|
|handoff|93|SPEC.md L156 起。固定四檔、基線及另立製作責任可追。|

## 阻擋項

§7 中英文 FAQ 稱只用畫面步幅。heightCm="171"、steps="100000"、strideSource="height"、calories="off"。實際 70.794 cm 得 70.79 km，畫面 70.8 cm 回算卻得 70.80 km。修 FAQ 為未捨入步幅，補此差異案例。0.413–0.415 在 §4 是兩個平均值，FAQ 不宜當成個人範圍。

限 docs/specs/steps-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
