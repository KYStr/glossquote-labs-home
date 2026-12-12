# PR 135 · discount-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/0f2c7e279dce435552069dc8d92376ac36bb023d/docs/specs/discount-calculator/SPEC.md) · [0f2c7e279dce435552069dc8d92376ac36bb023d](https://github.com/KYStr/glossquote-labs-home/pull/135)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep2.py · Python 3.12 · [重算輸出](recomputed.json) · 10/10 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。現場核對單件折扣與整批結帳，清楚揭露模型假設。|
|scope|95|SPEC.md L16 起。兩重折扣、每件券及稅後實付與購物車、單位比價工具可區分。|
|userFlow|94|SPEC.md L27 起。逐步檢視原價到含稅價，改價停用舊下載。取消保留欄位，重設還原 1000。|
|inputsOutputs|96|SPEC.md L49 起。1000 先八折再九折，未稅 720，稅後 756，折減 28.00%。負值由限抵處理。|
|implementation|94|SPEC.md L85 起。整數分與基點的半入可用純函式重現。Worker、DOM 和離線重建分離。|
|acceptance|94|SPEC.md L95 起。九項包含鍵盤、真下載、離線安全、窄屏和重建，列裝置與固定 SHA。|
|tests|95|SPEC.md L111 起。逐欄重算 7 核心和 3 狀態，含半分、超額券、錯誤金額及舊回覆。成功報告另算雜湊。|
|handoff|94|SPEC.md L149 起。候選四檔與作者核對一致，製作另取任務，來源和上線可區分。|
