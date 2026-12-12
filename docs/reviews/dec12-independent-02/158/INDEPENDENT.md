# PR 158 · lottery-number-picker

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/038d3f8b114b20fbcf31949c912d18713fc470ec/docs/specs/lottery-number-picker/SPEC.md) · [038d3f8b114b20fbcf31949c912d18713fc470ec](https://github.com/KYStr/glossquote-labs-home/pull/158)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 deep2.py · Python 3.12 · [重算輸出](recomputed.json) · 15/15 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|87|SPEC.md L7 起。可按種子重現選號，排除預測，但機率措辭失準。|
|scope|94|SPEC.md L16 起。限三種組合規則和排除清單，無投注和開獎查詢。|
|userFlow|95|SPEC.md L36 起。產生後複製與下載同時有效，改稿和取消皆關閉，重設清空種子。|
|inputsOutputs|76|SPEC.md L58 起。固定 32 位種子和分區消耗順序具體，等機率保證不成立。|
|implementation|94|SPEC.md L113 起。用整數乘積及整除重算 partial Fisher–Yates，第二區額外消耗一次，組間不重設。|
|acceptance|83|SPEC.md L122 起。九項覆蓋重現、複製與文字下載，誠實文案的驗收預期需改。|
|tests|93|SPEC.md L138 起。重算 12 核心與 3 狀態含恰滿池、重複第三列及十組。逐筆另算無結尾 LF 的文字。|
|handoff|94|SPEC.md L181 起。四檔固定、另取製作和真環境門檻可追。|

## 阻擋項

§4 第 7 點與 FAQ 未區分工具輸出和理想開獎。令 lotto649、setCount=1、exclude 空白。13,983,816 種組合無法均分 2^32 個種子，固定種子重跑更只有單一結果。刪除生成器完全等機率的中英文保證，明示決定性與無預測能力，同步 FAQ 和驗收，不需改動既有抽樣序列。

限 docs/specs/lottery-number-picker/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
