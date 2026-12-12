# PR 165 · school-entry-year

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/5719e8694bcb005721557ec5fb62ce5b0ef1acef/docs/specs/school-entry-year/SPEC.md) · [5719e8694bcb005721557ec5fb62ce5b0ef1acef](https://github.com/KYStr/glossquote-labs-home/pull/165)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep5.py · Python 3.12 · [重算輸出](recomputed.json) · 16/16 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。依生日和查詢日列出學年對照，桌面及行動情境清楚。|
|scope|95|SPEC.md L16 起。固定 9 月 1 日模型，排除緩讀、特殊資格與個別學區。|
|userFlow|94|SPEC.md L27 起。查詢日不得早於生日，空值與無效日各有錯誤，取消時保留草稿。|
|inputsOutputs|95|SPEC.md L46 起。六歲生日與 9 月 1 日比較，9 月 2 日延一屆。閏日滿六歲在 3 月 1 日，未出生的學年起始足歲為 null。|
|implementation|95|SPEC.md L113 起。以整數、日期和十二列推導複算，幼幼班 E−4，國一 E+6，高三 E+11，無時區漂移。|
|acceptance|93|SPEC.md L122 起。九項含百年閏年規則、民國年、日期上下界、離線與隔離下載。|
|tests|96|SPEC.md L138 起。逐欄核 8 個有效、5 個錯誤、3 個狀態。含四班及 12 年列，8 份報告另以 Node 確認雜湊。|
|handoff|94|SPEC.md L182 起。四檔及基線固定，同庫交驗與現行任務流程可辨。|

## 不阻擋建議

本審查僅驗固定推算模型。對外應清楚標示推估，個人入學及分班以學校公告為準。1912–2199 是輸入範圍，推算可跨界。
