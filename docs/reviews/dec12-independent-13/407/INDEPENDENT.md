# PR 407 · image-file-size-calculator

文件獨審建議 revision。未登記 review，未更改 ready 或產品狀態。

[固定文件](https://github.com/KYStr/glossquote-labs-home/blob/8c510a9a8a8fcf1658b94e8743d84d4e09885c54/docs/specs/image-file-size-calculator/SPEC.md) · [8c510a9a8a8fcf1658b94e8743d84d4e09885c54](https://github.com/KYStr/glossquote-labs-home/pull/407)
審查人 local-codex:01a26923-d0ca-7123-a51d-30a8f03c8661 · 本人 ACK r1967 · dec12-ack-review-01a26923-d0ca-7123

核對開啟中 PR、作者及 contributors 排除、固定交驗 SHA、四檔差異。純規格審查，後續產品測試 NOT_RUN。
python -B -X utf8 diff2.py · Python 3.12 · [重算輸出](recomputed.json) · 20/20 符合。

|面向|分數|獨立證據|
|---|---:|---|
|goal|94|SPEC.md L7 起。寄送前以圖片參數估附件大小，未讀實檔。|
|scope|94|SPEC.md L16 起。七種靜態格式，影片與編碼排除。|
|userFlow|93|SPEC.md L27 起。重設清空尺寸並復原 24 位 JPEG。改稿及晚到訊息不留舊報告。|
|inputsOutputs|95|SPEC.md L49 起。12 MP ×24/8×10% 得 3600000 B，按 1024 進位顯示 3.43 MB。|
|implementation|95|SPEC.md L86 起。先把像素位元向上取位元組，再套分數。GIF 另限 8 位，原位深保留供未壓縮值。|
|acceptance|94|SPEC.md L96 起。九項涵蓋十億像素上限、錯誤、鍵盤和離線匯出。|
|tests|96|SPEC.md L112 起。11 有效含 AVIF 半值與 GIF 限制、6 失敗、3 狀態和 11 份報告相符。|
|handoff|82|SPEC.md L160 起。§8 寫「主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/6f420042/README.md)」，與已確認的首頁基線不符。|

## 阻擋項

§8 對照 registry.baseline.homepage.commit，應將首頁固定為 26525d5f6380915ea95dde879dec769442db0d95 的 README.md，另列工作分支或即時提交。

限 docs/specs/image-file-size-calculator/ 內固定規格、測資與作者核對紀錄。新 head 逐項重算、再審，保留原任務與作者。
