# PR 396 · golden-hour-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/7c7fd00a0a4e2f655a0807a737ac48832011d4c1/docs/specs/golden-hour-calculator/SPEC.md) · [7c7fd00a0a4e2f655a0807a737ac48832011d4c1](https://github.com/KYStr/glossquote-labs-home/pull/396)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff7.py · Python 3.12 · [重算輸出](recomputed.json) · 19/19 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。攝影規劃區別日出日落與四個光照窗。|
|scope|94|SPEC.md L16 起。正午仰角及三個固定高度另算，非即時氣象。|
|userFlow|86|SPEC.md L28 起。夏令時間由使用者選偏移，跨兩日標記缺定義。|
|inputsOutputs|77|SPEC.md L50 起。同一日序可重算各角度，但時間換日上界錯誤。|
|implementation|94|SPEC.md L97 起。時角對稱，兩個黃金窗長度相等；極晝夜及缺一個交點有區分。|
|acceptance|85|SPEC.md L106 起。九項含極區、區間、離線及匯出。缺經度與時區合法極值交叉。|
|tests|86|SPEC.md L122 起。12 正常、4 錯誤及 3 狀態符合。台北兩個黃金窗各 49 分、藍調各 10 分。|
|handoff|81|SPEC.md L178 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/a4724e30/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 第 8 步以 2026-06-21、緯度 65、經度 −180、偏移 +14:00 重現。合法組合的日出為 03:00（+1）、日落 01:03（+2）。dayOffset 不限 −1、0、1。保留 floor，刪除錯誤界限，支援正負多日、雙語標示與報告，同時驗跨日兩端及時長。 四個窗的起訖應用相同規則。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/golden-hour-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
