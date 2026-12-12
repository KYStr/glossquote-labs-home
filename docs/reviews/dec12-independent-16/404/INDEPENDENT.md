# PR 404 · food-storage-guide

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/c5c6d814582e2aa1c7c6a9e9eaf949758b42adcd/docs/specs/food-storage-guide/SPEC.md) · [c5c6d814582e2aa1c7c6a9e9eaf949758b42adcd](https://github.com/KYStr/glossquote-labs-home/pull/404)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff6.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|93|SPEC.md L7 起。比較固定起算日和查詢日。限表內運算，未驗食品安全或期限來源。|
|scope|93|SPEC.md L16 起。30 項與三地點表，包裝日期、空格及不適用分開。|
|userFlow|78|SPEC.md L30 起。今天預設稱取當地日期，重設卻為空字串，執行前補值時機未指定。|
|inputsOutputs|73|SPEC.md L55 起。純函式若省略 todayDate 會讀裝置日期，違反同輸入重現；缺欄總則另有衝突。|
|implementation|80|SPEC.md L86 起。以日期相減驗下界，區別 0、負值及 PKG，核心時間來源須固定。|
|acceptance|85|SPEC.md L138 起。九項含跨日與下載，未覆蓋同輸入換日期的非決定性。|
|tests|84|SPEC.md L154 起。9 有效、3 錯誤及 3 狀態相符。所有字面成功案已有 todayDate，故無法發現缺日期歧義。|
|handoff|80|SPEC.md L197 起。§8 寫「主頁基線以開 PR 時的 `codex/initial-publication` 最新 FETCH_HEAD 為準」，與已確認的首頁基線不符。|

## 阻擋項

§3–4 重設後只填 startDate，todayDate="" 會違反日期文法。將 ground-beef-fridge-use-soon 刪除 todayDate，依總則是 SCHEMA，依後文卻取當地日，跨日不同。由 controller 固定注入日期後才送純核心，明定重設、空字串及省略，補跨午夜與條件 packageDate 測試。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/food-storage-guide/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
