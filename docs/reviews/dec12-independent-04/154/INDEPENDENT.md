# PR 154 · ac-capacity-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/a83a0b9ca975c43a3d7426e138720c2485901b8c/docs/specs/ac-capacity-calculator/SPEC.md) · [a83a0b9ca975c43a3d7426e138720c2485901b8c](https://github.com/KYStr/glossquote-labs-home/pull/154)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep3.py · Python 3.12 · [重算輸出](recomputed.json) · 12/12 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。單一房間估計冷房能力，將選型建議和安裝評估分開。|
|scope|94|SPEC.md L16 起。固定估算模型，非電費或單純坪數換算。|
|userFlow|94|SPEC.md L27 起。改變條件和超界會失效，重設 10 坪和兩人。|
|inputsOutputs|96|SPEC.md L48 起。4.82 坪得 2410 kcal/h，除以 860 略大於 2.8，雖顯示 2.80 卻應選 3.6，次級 4.5。|
|implementation|95|SPEC.md L86 起。加成相加後才換單位。定值進位一次，可用縮放整數交叉相乘。|
|acceptance|93|SPEC.md L95 起。九項含慣例說明、次級與超表、下載 bytes、雙語與裝置。|
|tests|96|SPEC.md L111 起。9 核心和 3 狀態吻合，含平方公尺與超級距，晚到成功不得覆蓋 31 人的錯誤。|
|handoff|94|SPEC.md L152 起。主頁基線和同庫路徑明確，預覽、正式來源及部署分離。|

## 不阻擋建議

以文件固定係數為驗算範圍。建議將機型級距標成示例清單，避免讀者誤當現有機型目錄。
