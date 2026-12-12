# PR 166 · moon-phase-calculator

文件獨審建議 accepted。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/a07fd30d844486b74683d38217d62781526033e9/docs/specs/moon-phase-calculator/SPEC.md) · [a07fd30d844486b74683d38217d62781526033e9](https://github.com/KYStr/glossquote-labs-home/pull/166)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 calendar_review.py · Python 3.12 · [重算輸出](recomputed.json) · 20/20 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|95|SPEC.md L7 起。依指定日期看代表月相及下一次朔望，本模型用 UTC 正午，已揭露近似。|
|scope|95|SPEC.md L16 起。以平均朔望月計算，和太陽事件、睡眠週期有別。|
|userFlow|94|SPEC.md L27 起。日期錯誤和改稿後舊報告失效，重設日期空白與 +08:00。|
|inputsOutputs|96|SPEC.md L47 起。以民用序日加 1721425 另算 JDN。2000-01-06 日序 2451550，月齡 29.4，下一個朔距 0.1 日。|
|implementation|95|SPEC.md L83 起。十進正餘數處理參考點前日期，日期取整前加偏移，月相與照亮比分別計算。|
|acceptance|94|SPEC.md L92 起。九項含實際日期輸入、離線報告、鍵盤及 Chrome/Edge。|
|tests|96|SPEC.md L108 起。17 核心和 3 狀態相符，含閏日、前後端點、非 15 分偏移及早於參考日。12 個下載雜湊由 Node 確認。|
|handoff|94|SPEC.md L155 起。四檔固定，另取製作及發布的命令與責任明確。|
