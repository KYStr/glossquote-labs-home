# PR 379 · grocery-budget-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/354c16abacab2d9d935667f032f401834f8ccf9f/docs/specs/grocery-budget-calculator/SPEC.md) · [354c16abacab2d9d935667f032f401834f8ccf9f](https://github.com/KYStr/glossquote-labs-home/pull/379)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff4.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。家庭自行備餐按週及月估算，限固定表算術，未驗外部市價。|
|scope|94|SPEC.md L16 起。兩項食物計畫、15 組人數，排除外食。|
|userFlow|93|SPEC.md L29 起。重設回四人預設，計畫錯誤與零人戶分開。|
|inputsOutputs|76|SPEC.md L49 起。規格將調整前後月額差混作捨入，與一人戶案例不符。|
|implementation|95|SPEC.md L120 起。重讀雙表 30 個值。按組合小計，先做戶量因子並捨入週總額再乘 4.333。|
|acceptance|87|SPEC.md L131 起。九項檢查人數與計畫切換，總額差值說明會誤導對帳。|
|tests|94|SPEC.md L147 起。9 有效、5 拒絕、3 狀態一致。含一、二、三、四、五、七人戶與 9 份雜湊。|
|handoff|82|SPEC.md L193 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/db626e48/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 第 8 點用 single-adult-male-thrifty 重現。調整前月小計 319.3、調整後總額 383，差 63.7，非僅差 0.10–0.40。分列戶量調整與捨入，刪除無條件的差額界限。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/grocery-budget-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
