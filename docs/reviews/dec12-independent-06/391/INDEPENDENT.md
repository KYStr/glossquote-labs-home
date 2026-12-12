# PR 391 · aqi-interpreter

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/79cb2002f7a10a1eeec1e0bde27d1a56e7d00586/docs/specs/aqi-interpreter/SPEC.md) · [79cb2002f7a10a1eeec1e0bde27d1a56e7d00586](https://github.com/KYStr/glossquote-labs-home/pull/391)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 4 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 gaps.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|93|L7 兩種輸入的解讀目標具體。|
|scope|88|L16 兩制、固定資料與輸出分開。外部及健康內容未核。|
|userFlow|93|L41 切模式、改稿、重跑與停用舊報告有定義。|
|inputsOutputs|92|L63 依文件斷點插值，20.0 例兩制分別 72 及 71。|
|implementation|91|L87 以各表精度及先修約後插值核對，未背書資料時效。|
|acceptance|86|L193 九項齊，實際健康用語與外部出處尚需查驗。|
|tests|77|L209 宣稱核心 18，實有 19。逐筆核 AQI 數值或錯誤，未驗全部文案和三狀態。|
|handoff|90|L260 交驗路徑與後續任務分開，數量紀錄待同步。|

## 重現與修正範圍

- §7 篩選 kind=core 得 19 筆，再加 3 個 controller 共 22 筆，首句寫 18+3。將清單、總數和作者紀錄統一，補自動比對 ID 集合。資料出處與分級用語另須校驗。

限 docs/specs/aqi-interpreter/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
