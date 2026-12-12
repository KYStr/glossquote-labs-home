# PR 164 · sunrise-sunset-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/f1f14924fae8e114c9b8f8e0caeba72922c64d30/docs/specs/sunrise-sunset-calculator/SPEC.md) · [f1f14924fae8e114c9b8f8e0caeba72922c64d30](https://github.com/KYStr/glossquote-labs-home/pull/164)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff7.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。給定地點、日期及固定偏移求三個時刻與日長。|
|scope|94|SPEC.md L16 起。限定日序模型，無動態時區及定位。|
|userFlow|86|SPEC.md L28 起。重設空日期與台北座標，跨兩日偏移的顯示規則未覆蓋。|
|inputsOutputs|77|SPEC.md L50 起。角度與整日判定可重建，偏移聲稱的界限不成立。|
|implementation|94|SPEC.md L91 起。用赤緯與仰角求交角驗算。兩時角差先除去偏移再取整，不由畫面相減。|
|acceptance|85|SPEC.md L100 起。九項有越界測試，缺合法參數交叉組合。|
|tests|86|SPEC.md L116 起。7 正常、4 錯誤、3 狀態相符。台北 05:04、18:46，日長 822 分。|
|handoff|94|SPEC.md L161 起。四檔及固定首頁交代明確。|

## 阻擋項

§4 第 8 步以 2026-06-21、緯度 65、經度 −180、偏移 +14:00 重現。合法組合的日出為 03:00（+1）、日落 01:03（+2）。dayOffset 不限 −1、0、1。保留 floor，刪除錯誤界限，支援正負多日、雙語標示與報告，同時驗跨日兩端及時長。

限 docs/specs/sunrise-sunset-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
