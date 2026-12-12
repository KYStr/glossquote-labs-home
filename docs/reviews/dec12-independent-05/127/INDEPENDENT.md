# PR 127 · gift-exchange-match

獨審建議退修。證據製作時尚未登記。

[固定交驗](https://github.com/KYStr/glossquote-labs-home/blob/6d964e788fd8ce1191b10731502cd473f52cfa64/tools/gift-exchange-match/VERIFICATION.md) · [6d964e788fd8ce1191b10731502cd473f52cfa64](https://github.com/KYStr/glossquote-labs-home/pull/127)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、交驗 SHA 與 26 檔差異。
[獨立核對輸出](recomputed.json) · python -B -X utf8 production_review.py · node scripts/build.mjs --mode preview × 2 · TAP 清單及 SHA-256 見 JSON
只計已列證據，未完成的必要檢查保留 NOT_RUN。分數用於定位退修項目。

|面向|分數|獨立證據|
|---|---:|---|
|functionality|85|gift-exchange-match.three 的 assignments 依 [dict(zip(['from','to'],pair)) for pair in zip('ABC',gift())] 重算為 [{'from': 'A', 'to': 'B'}, {'from': 'B', 'to': 'C'}, {'from': 'C', 'to': 'A'}]。已跑離線測試 28 項通過。實際輸入和產物未驗。|
|boundaries|84|通過的測試摘錄 “validation: root shape and types”。覆蓋以 TAP 名錄為準，未證明端點與回復全部通過。|
|privacy|64|兩語入口未見外部腳本、圖片或框架連結。未實測頁面離開與隱藏時的 Network/Storage。|
|security|71|核對固定來源，HTML 與 JS 未見直接 innerHTML 賦值、eval、持久化和請求等指定字面模式。未觀察安全標頭、執行隔離與動態輸出。|
|usability|63|兩頁靜態表單共 0 欄。需重放 gift-exchange-match.three，核對結果讀取、改稿及復原，現無實測。|
|accessibility|62|兩頁靜態狀態標記共 2 個，查無重複 id 或懸空 for、aria 關聯。無焦點順序、200% 和實測對比證據。|
|localization-seo|74|入口語言與 robots 為 ['en noindex, nofollow', 'zh-Hant noindex, nofollow']。切換語言、錯誤及正式版中繼資料未實測。|
|toolchain-provenance|87|固定 26 個 Git blob。Node v24.14.0 兩次預覽檔名與 SHA-256 一致。與提交預覽相同。未執行測試檔 []。未推定整套 check 通過。|
|compatibility|40|VERIFICATION.md L75。NOT_RUN - Real-browser rendering/interaction (Chrome/Edge, keyboard, touch, 320 px, 200% zoom, reduced motion, Network/Storage audit). - Real devices/… 本次 NOT_RUN_USER_FOCUS_INCIDENT。|

## 重現與修正範圍

- VERIFICATION.md L75 起缺必要實測。以固定版本在核准隔離環境載入兩語頁，用 gift-exchange-match.three 核對 assignments=[{'from': 'A', 'to': 'B'}, {'from': 'B', 'to': 'C'}, {'from': 'C', 'to': 'A'}]，改為無效再復原，觀察舊結果、焦點與錯誤。按原規格補瀏覽器、鍵盤、縮放、裝置及 Network/Storage 記錄。證據缺口不表示已觀察到介面失敗。

限 tools/gift-exchange-match/ 及直接相關驗證紀錄。保留原任務、作者及承接權，重交後重核 head、異動案例及未完成檢查。
