# PR 252 · screen-ppi-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/c8c11e12d1ee9cc684956fc0103a088cc2a0984a/docs/specs/screen-ppi-calculator/SPEC.md) · [c8c11e12d1ee9cc684956fc0103a088cc2a0984a](https://github.com/KYStr/glossquote-labs-home/pull/252)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep.py · Python 3.12 · [重算輸出](recomputed.json) · 21/21 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。桌面與賣場換算實體像素密度，成效可核。|
|scope|95|SPEC.md L16 起。排除 DPI 沖印、雙機比較與反解長寬比。|
|userFlow|94|SPEC.md L30 起。失效、取消與重設至 27 吋 QHD 都有預期。|
|inputsOutputs|76|SPEC.md L50 起。輸入文法與輸出說明對 6.10 有相反判定。|
|implementation|94|SPEC.md L76 起。未捨入密度推導寬高、點距。獨立高精度平方根核對。|
|acceptance|93|SPEC.md L85 起。九面向含尺寸邊界與跨語報告、重建及裝置條件。|
|tests|85|SPEC.md L101 起。18 核心及 3 狀態一致，缺尾零歧義用例。|
|handoff|94|SPEC.md L151 起。四檔範圍、製作路徑與重交門檻明確。|

## 阻擋項

§4 以 diagonalIn="6.10"、widthPx="1920"、heightPx="1080" 執行。1–2 位小數語法應成功回傳 6.1，結果段卻稱不合文法。刪除衝突說明並補尾零合法及三位小數拒絕對照。

限 docs/specs/screen-ppi-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
