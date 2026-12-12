# PR 144 · ev-charging-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/548ffc2efc37072e11080e229d24c281683e7c79/docs/specs/ev-charging-calculator/SPEC.md) · [548ffc2efc37072e11080e229d24c281683e7c79](https://github.com/KYStr/glossquote-labs-home/pull/144)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep.py · Python 3.12 · [重算輸出](recomputed.json) · 11/11 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|96|SPEC.md L7 起。家用隔夜和出行快充都能用車上 SOC 與額定功率決定停留時間，明示只供估算。|
|scope|95|SPEC.md L16 起。與瓦數估帳單及換電排程有區隔，排除即時讀車及分時費率。|
|userFlow|94|SPEC.md L28 起。功率捷徑只改草稿。先成功再輸入效率 101%，舊報告失效，取消保留草稿。|
|inputsOutputs|96|SPEC.md L49 起。60 kWh 的 20→80% 補 36，效率九成取電 40，7 kW 得 343 分鐘。小額 0.825 由未捨入量推得牆端 0.9375。|
|implementation|94|SPEC.md L77 起。有理數只在輸出取整。下一事件回合才結算，世代、pagehide 與 Blob 回收規則可重做。|
|acceptance|95|SPEC.md L87 起。九項含充電邊界、零請求、鍵盤、真實下載與重建，列出 320px、200% 及 Chrome/Edge。|
|tests|96|SPEC.md L103 起。獨立 Decimal 逐欄核 8 個核心含三種錯誤、3 個 controller。下載成功物件另算排序 UTF-8 加 LF 的 SHA-256。|
|handoff|95|SPEC.md L141 起。四檔與作者校驗值吻合。要求另建 production claim、固定 head、來源及部署分開。|
