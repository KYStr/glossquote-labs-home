# PR 371 · hiking-time-estimator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/c38663f3c8ef0fe752a5516b93e4984c4d148955/docs/specs/hiking-time-estimator/SPEC.md) · [c38663f3c8ef0fe752a5516b93e4984c4d148955](https://github.com/KYStr/glossquote-labs-home/pull/371)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff2.py · Python 3.12 · [重算輸出](recomputed.json) · 19/19 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。距離和高程轉移動時間，不含休息。|
|scope|94|SPEC.md L16 起。平地、上坡與緩陡下降分列，不作導航。|
|userFlow|94|SPEC.md L27 起。預設 12 km、爬升 600 m，重設取消舊工作可查。|
|inputsOutputs|86|SPEC.md L47 起。144+60=204 分，等效距離 16.75 km。descent-default-none 省略 descentType 卻符合選填例外。|
|implementation|94|SPEC.md L75 起。把各項化分數後才取整，緩坡負調整以零為下界。|
|acceptance|92|SPEC.md L85 起。九面向含陡降、無下降、窄屏與離線建置。|
|tests|92|SPEC.md L101 起。12 正常、4 錯誤、3 狀態及 12 雜湊相符。總則對缺欄的定義應明列特例。|
|handoff|81|SPEC.md L147 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/c8ca5fd3bdfd3322891e58e42d710cc2ca4fe33a/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 總則稱缺欄 SCHEMA，後文與 descent-default-none 允許缺 descentType。列明必填 distanceKm、ascentM，其他兩欄可缺，補同時缺兩個選填欄及缺必填欄的對照。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/hiking-time-estimator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
