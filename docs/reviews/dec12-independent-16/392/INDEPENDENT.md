# PR 392 · unix-timestamp-converter

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/0e19c6f42716eebdb1245486f94dc65af8cdbe4b/docs/specs/unix-timestamp-converter/SPEC.md) · [0e19c6f42716eebdb1245486f94dc65af8cdbe4b](https://github.com/KYStr/glossquote-labs-home/pull/392)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff7.py · Python 3.12 · [重算輸出](recomputed.json) · 17/17 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。秒與毫秒雙向轉換，固定 UTC 和台北對照。|
|scope|94|SPEC.md L16 起。自動單位、九時區與自訂格式，排除閏秒。|
|userFlow|93|SPEC.md L32 起。重設清空時間戳，自動模式有灰區，重疊取較早。|
|inputsOutputs|77|SPEC.md L54 起。UTC 合法最大值轉台北會超出固定四位年份。|
|implementation|93|SPEC.md L95 起。以整數毫秒及兩個 fold 反向比對，驗重疊、缺時段及負數。|
|acceptance|84|SPEC.md L104 起。九項要求日期及時間戳端點，未處理輸出時區跨年界。|
|tests|84|SPEC.md L120 起。9 成功、5 錯誤、3 狀態及 9 份報告吻合，含紐約夏令時兩種情境。|
|handoff|81|SPEC.md L165 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/6263e103/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§4 輸入 timestamp="253402300799999" 並指定 milliseconds。UTC 為 9999-12-31 23:59:59.999，必要的 +08:00 列已到 10000-01-01，無法輸出 YYYY。明定跨界列的 RANGE 與 field 或增加擴充年格式，補上下界轉換與負小數的 timestampSeconds。 §8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/unix-timestamp-converter/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
