# PR 387 · party-supply-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/f813c866551715f84ac30929511f3acd5b44e088/docs/specs/party-supply-calculator/SPEC.md) · [f813c866551715f84ac30929511f3acd5b44e088](https://github.com/KYStr/glossquote-labs-home/pull/387)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff3.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。依人數及時間整理活動採購量。|
|scope|94|SPEC.md L16 起。餐型、時長、來賓數三欄，無價格或存量。|
|userFlow|86|SPEC.md L28 起。修改及取消已寫，替換後晚回覆未附可比對的結果。|
|inputsOutputs|85|SPEC.md L49 起。3 小時 full 每人食物 600 g、冰 0.6 kg。時長 2.3 的格式與 STEP 規則需區分。|
|implementation|94|SPEC.md L66 起。精確分數處理 1、6/5、3/2 三段，再對採買單位向上取整。|
|acceptance|76|SPEC.md L76 起。§6 boundaries 要三類 controller 證據，§7 只有兩類。|
|tests|78|SPEC.md L92 起。10 成功、3 錯誤及 2 狀態符合，缺 state-replace-late。|
|handoff|81|SPEC.md L135 起。§8 寫「主頁基線以開工時遠端 `codex/initial-publication` 的最新 commit 為準」，與已確認的首頁基線不符。|

## 阻擋項

依 §6 先掛起 snacks-2h-small，再送 guests-zero，最後送回首筆成功。§7 無此第三案例，需補晚到不能復活、仍為 RANGE 且不可下載的字面預期。durationHours="2.3" 應先通過一位小數格式再報 STEP。FAQ 另補冰塊 2–4 小時乘 1.2 的開閉端點。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/party-supply-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
