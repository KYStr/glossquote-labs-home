# PR 368 · blood-pressure-checker

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/f8a034e4c1bd81c3c21cb7fb221c0bb6fec8f683/docs/specs/blood-pressure-checker/SPEC.md) · [f8a034e4c1bd81c3c21cb7fb221c0bb6fec8f683](https://github.com/KYStr/glossquote-labs-home/pull/368)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 4 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 different.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。兩個整數對照固定分級。限文件內資料一致性，醫學內容未核證。|
|scope|92|SPEC.md L16 起。僅單次結果，不取代診斷，提醒和聲明規定明確。|
|userFlow|90|SPEC.md L28 起。重設空白及晚到回覆可核，狀態只給文字檢查點。|
|inputsOutputs|70|SPEC.md L48 起。7 欄規則、結果物件下載及另附聲明三者衝突。|
|implementation|91|SPEC.md L70 起。以兩個門檻序列取較高等級，14 組分級和中英標籤符合表列。|
|acceptance|78|SPEC.md L108 起。九項要求完整下載及畫面，文件欠缺可同時成立的輸出形狀。|
|tests|62|SPEC.md L124 起。重算 20 案。14 筆少兩欄、1 筆錯誤碼不合，其餘 2 錯誤與 3 狀態語義相符。|
|handoff|82|SPEC.md L172 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/c8ca5fd3bdfd3322891e58e42d710cc2ca4fe33a/README.md)」，與已確認的首頁基線不符。|

## 重現與修正範圍

- §4、§5、§7 的 normal-typical（118、76）等 14 筆均缺 adviceZh、adviceEn，result-only 下載也無法附逐字免責聲明。補齊結果與下載欄位、字面測資及報告核對。decimal-systolic 的 120.5 長 5，應先報 INPUT_LIMIT，另用 12.5 測 INTEGER_FORMAT。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/blood-pressure-checker/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
