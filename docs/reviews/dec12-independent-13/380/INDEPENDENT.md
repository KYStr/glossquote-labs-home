# PR 380 · room-heater-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/d1aa3f2a79444eac5104b66dba2b7ceec2c592df/docs/specs/room-heater-calculator/SPEC.md) · [d1aa3f2a79444eac5104b66dba2b7ceec2c592df](https://github.com/KYStr/glossquote-labs-home/pull/380)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff2.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。估算房間採暖設備的需求量。|
|scope|94|SPEC.md L16 起。限定固定隔熱模型及規格表，不替代專業評估。|
|userFlow|94|SPEC.md L27 起。重設 10 m²、2.4 m 樓高，三種隔熱與分台說明有規定。|
|inputsOutputs|73|SPEC.md L48 起。允許兩種坪換算值導致 requiredWatts 不唯一。|
|implementation|75|SPEC.md L71 起。進位以未捨入值為準，近似係數在十瓦整倍數不可替換。|
|acceptance|86|SPEC.md L83 起。九項有端點和離線，缺坪輸入進位及面積上限衝突。|
|tests|83|SPEC.md L99 起。10 有效、4 錯誤、3 狀態及 10 雜湊按精確常數相符。|
|handoff|80|SPEC.md L144 起。§8 寫「主頁基線以開工時讀回的遠端 `codex/initial-publication` head 為準」，與已確認的首頁基線不符。|

## 阻擋項

§4–5 面積 1.21 坪、2.4 m、average，400/121 得 4 m²、320 W。允用的 3.305785124 得 320.0000000032 W，進到 330 W。60.50 坪也會從合法 200 m² 變超限。禁止近似常數參與運算或驗證，補兩例。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/room-heater-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
