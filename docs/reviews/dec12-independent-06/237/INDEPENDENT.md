# PR 237 · calories-burned-calculator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/417937247273364d82476ff3eb7b8268c4cf7b4c/docs/specs/calories-burned-calculator/SPEC.md) · [417937247273364d82476ff3eb7b8268c4cf7b4c](https://github.com/KYStr/glossquote-labs-home/pull/237)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 4 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 gaps.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|93|L7 以使用者指定時長與活動比較估計量。|
|scope|89|L63 僅依內附活動資料驗算，外部表源未驗。|
|userFlow|92|L387 勾選順序、上限及撤銷舊結果有說明。|
|inputsOutputs|93|L63 60×3.8×30/60 得 114。三活動順序與逐列取整後加總相符。|
|implementation|74|L387 有模組與腳本名稱，缺 Node 24 版本及執行契約。|
|acceptance|90|L476 已列九項與未執行不得放行。|
|tests|87|L343、438 按內附表重算 8 成功與 12 錯誤，未全驗控制器。|
|handoff|82|L522 注重產品交驗，未明定規格退修、製作另取 claim 與命令。|

## 重現與修正範圍

- §4–5 僅稱 standard tool scripts 和 repository Node test setup。從乾淨目錄無法依文確定 Node 版本、預覽建置、測試、靜態檢查及重建比對命令。補齊 Node 24、工具根目錄、四個 script、零依賴與成功條件、固定規格及同 ID 修訂和製作另行 claim。另按 §8 檢驗表源。

限 docs/specs/calories-burned-calculator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
