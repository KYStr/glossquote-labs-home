# PR 156 · moving-box-estimator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/a536732ba0512afc595c924b242ee220211bf7ed/docs/specs/moving-box-estimator/SPEC.md) · [a536732ba0512afc595c924b242ee220211bf7ed](https://github.com/KYStr/glossquote-labs-home/pull/156)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep2.py · Python 3.12 · [重算輸出](recomputed.json) · 11/11 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。按住宅與習慣採買三種紙箱、兩種耗材，揭露估計限制。|
|scope|86|SPEC.md L16 起。和搬家清單、計重切分明確，但計費重量引用回到本文件。|
|userFlow|94|SPEC.md L28 起。切換選項會撤銷原下載，取消和重設有明確草稿。|
|inputsOutputs|77|SPEC.md L48 起。同一錯型別有兩種失敗形狀。套房 15 箱分配 5、8、2 合計正確。|
|implementation|87|SPEC.md L76 起。純整數模型及零相依架構可行。先序列化再拒 accessor 的順序需釐清。|
|acceptance|94|SPEC.md L86 起。九項包含三尺寸合計、耗材、下載及離線重建。|
|tests|85|SPEC.md L102 起。按第 2 步重算 8 核心、3 狀態均相符，toggle-not-boolean 與開頭總則矛盾。|
|handoff|93|SPEC.md L142 起。四檔固定且另開製作，外部比較連結需修。|

## 阻擋項

§4 套房預設只把 manyBooks 改成字串 yes。首段要求 SCHEMA 的 field=null，第 2 步及 toggle-not-boolean 卻要求 manyBooks。將整體結構與欄位錯型分列，明定安全檢查 own descriptors 後才可估容量，補不觸發 getter 的案例。§2 包裹計費重量連結由 SPEC.md 改為該規格固定位置。

限 docs/specs/moving-box-estimator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
