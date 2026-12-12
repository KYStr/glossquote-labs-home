# PR 399 · 50-30-20-budget-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/e0e721a03f2bb9b7fedb19002eb39a990fc5a3e7/docs/specs/50-30-20-budget-calculator/SPEC.md) · [e0e721a03f2bb9b7fedb19002eb39a990fc5a3e7](https://github.com/KYStr/glossquote-labs-home/pull/399)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff3.py · Python 3.12 · [重算輸出](recomputed.json) · 18/18 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。稅後月收入分配和實支差異可分開檢查。|
|scope|94|SPEC.md L18 起。三項合計 100，支出可部分提供，無帳戶連線。|
|userFlow|94|SPEC.md L33 起。重設收入及實支為空，比例回 50、30、20。|
|inputsOutputs|96|SPEC.md L54 起。最大精確類別吸收差額，同額先需求，先修正月額再乘 12。|
|implementation|95|SPEC.md L75 起。整數分母一百。未填與零分開，實支不全不產生總額。|
|acceptance|94|SPEC.md L85 起。九項涵蓋比例合計、負餘額、錯誤及語系與離線。|
|tests|96|SPEC.md L101 起。11 成功、4 錯誤、3 狀態一致。含並列、只填部分及 11 筆下載雜湊。|
|handoff|82|SPEC.md L149 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/90a4e0cb5be8d0f18358e33e013c04428bbd0bad/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/50-30-20-budget-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
