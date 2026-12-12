# PR 384 · brick-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/f3a6e9d8b1047c2ad8aca895911bdc5eaa70bdbc/docs/specs/brick-calculator/SPEC.md) · [f3a6e9d8b1047c2ad8aca895911bdc5eaa70bdbc](https://github.com/KYStr/glossquote-labs-home/pull/384)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff3.py · Python 3.12 · [重算輸出](recomputed.json) · 14/14 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。估單面磚牆的材料與灰漿，不推結構強度。|
|scope|94|SPEC.md L16 起。矩形開口最多十列，固定磚種與自訂尺寸互斥。|
|userFlow|94|SPEC.md L28 起。預設紅磚 4×2.5 m，零灰縫情境可核。|
|inputsOutputs|82|SPEC.md L50 起。開口可省略和缺欄一律 SCHEMA 的總則互斥。|
|implementation|95|SPEC.md L105 起。精確磚面 0.0168 m²，10 m² 淨 596 塊，未捨入加 5% 後買 625 塊，砂漿約 196.4 L。|
|acceptance|92|SPEC.md L117 起。九項含開口來源列、錯序、狀態、離線及窄屏。|
|tests|87|SPEC.md L133 起。8 有效、3 錯誤、3 狀態均符合，未用省略 openings 的輸入檢查。|
|handoff|82|SPEC.md L175 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/58544b0db98576ea449b2ae182a2243193e33586/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 從 standard-wall 刪除 openings，總則判 SCHEMA、欄位規則視同 []。明列可缺與依磚種必備或禁止的欄位及錯誤 field，補省略與空陣列等價例。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/brick-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
