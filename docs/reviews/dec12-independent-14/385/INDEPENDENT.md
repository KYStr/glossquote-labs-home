# PR 385 · generator-size-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/b2310876b59962a50dd43d4afdd53a3a80fe4cb7/docs/specs/generator-size-calculator/SPEC.md) · [b2310876b59962a50dd43d4afdd53a3a80fe4cb7](https://github.com/KYStr/glossquote-labs-home/pull/385)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff3.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|93|SPEC.md L7 起。器材清單轉估算需求，限文件算術，不認證電氣安全。|
|scope|94|SPEC.md L16 起。只取最大單台啟動增量，排除同時啟動。|
|userFlow|93|SPEC.md L28 起。預設兩列，範例三列。逐列錯誤附 1 起算位置。|
|inputsOutputs|95|SPEC.md L47 起。預設範例總運轉 482，最大額外量 1008，peakW 1490。|
|implementation|94|SPEC.md L73 起。先比較增量並取首筆同值。需求 603 除 800 後向上取一位，突波估算決定表列 2.0。|
|acceptance|85|SPEC.md L102 起。九項含過量列、同值、分級選擇及雙語提示，FAQ 把增量說成總啟動值。|
|tests|94|SPEC.md L118 起。9 有效、5 錯誤及 3 狀態符合。9 份報告雜湊已核。|
|handoff|80|SPEC.md L163 起。§8 寫「主頁基線以開工時讀回的遠端 `codex/initial-publication` head 為準」，與已確認的首頁基線不符。|

## 阻擋項

§7 中英文 FAQ 以最大啟動瓦數描述加項，與 §4 最大增量不符。fridge-lights-tv 用 482+1200 會得 1682，正確為 482+(1200−192)=1490。按 running 與 starting 差額修明兩語，補最大啟動值與最大增量落在不同列的案例。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/generator-size-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
