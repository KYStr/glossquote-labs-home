# PR 250 · car-depreciation-calculator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/efad9c067e608d72b02078755e24357d5635b3b7/docs/specs/car-depreciation-calculator/SPEC.md) · [efad9c067e608d72b02078755e24357d5635b3b7](https://github.com/KYStr/glossquote-labs-home/pull/250)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 4 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 gaps.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|L7 以車價和車齡估算，排除實際報價保證。|
|scope|94|L16 三種模型，使用者費率表不需外部資料。|
|userFlow|93|L29 七欄草稿執行時投影為五欄，改稿與重設有測資。|
|inputsOutputs|95|L53 用上年捨入值迭代，100 萬五年 15% 為 443705。|
|implementation|94|L85 逐年整數和首個到下限年度可以重現。|
|acceptance|93|L94 九項及瀏覽器要求已列。|
|tests|84|L110 索引只含 16 個 ID，漏掉 table-half-used。其餘含控制器逐筆重算共 17 案。|
|handoff|92|L154 有固定文件和集中交驗，測試索引待同步。|

## 重現與修正範圍

- §7 將索引 ID 與 fixtures.json 作差，唯一遺漏 table-half-used。50 萬、兩年、20/15/12/10 四列的預期為 40 萬再 34 萬，未使用的列仍須驗證。補列索引與行為、加一個未使用列越界案例並同步數量與作者核對。

限 docs/specs/car-depreciation-calculator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
