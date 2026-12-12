# PR 236 · vo2max-calculator

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/30d67be295be66714f292722cea0660631d97176/docs/specs/vo2max-calculator/SPEC.md) · [30d67be295be66714f292722cea0660631d97176](https://github.com/KYStr/glossquote-labs-home/pull/236)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 4 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 vo2.py
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|§1 兩種定距／定時測驗可估值，區分估算與實測。|
|scope|94|§1 限 Cooper 與 1.5 英里，年齡及性別成對且選填。|
|userFlow|79|§2 每次編輯及執行都增加序號。新輸入失敗及成功兩種情境未分開。|
|inputsOutputs|94|§3–4 2404.4 m 得 42.4659…，先捨入至 42.5 才查表。720 秒得 43.75→43.8。|
|implementation|93|§5 有 npm test、check、build:preview、check:generated:preview 及 loopback 命令。|
|acceptance|85|§6 列九面向，替換的行為驗收會因 §7 與 fixture 分歧而不一致。|
|tests|72|§7 24 核心全符，11 份報告另核 SHA-256。2 個狀態符合，第三個結果與序號矛盾，測資結構描述也不符。|
|handoff|92|§8 固定版本、雙建置、HTTP 及未驗項可追，驗收與合併分開。|

## 重現與修正範圍

- §7 state-replace-late 要求 B 成功，fixture 卻以 10001 m 產生 RANGE。載入序號 1、提交 A 為 2、編輯 B 為 3，再執行依 §2 應為 4，fixture 仍是 3。固定每步增量，分別驗 B 合法成功與本地驗證拒絕後舊回覆均不覆寫。
- §7 宣稱 coreCases、controllerCases、serialization 三組，實檔為扁平陣列，依 kind 分組。明定結構與 cooper-basic 下載斷言。外部研究與產品未驗。

限 docs/specs/vo2max-calculator/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
