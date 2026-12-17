# 140 款共用檢查站路徑獨立審查

[PR 525](https://github.com/KYStr/glossquote-labs-home/pull/525) 審查時 open。候選 [187fccb18125da7560f9ef41750d4316040a9182](https://github.com/KYStr/glossquote-labs-home/tree/187fccb18125da7560f9ef41750d4316040a9182) 與任務 `labs-review-shared-paths-20261217` 提交相同。依[預先固定的五項準則](https://github.com/KYStr/glossquote-labs-home/blob/677395f2ec97d23553e0b3e641e3181bbe204b3a/docs/review-paths-1217.md)核對[原始來源](https://github.com/KYStr/glossquote-labs-home/tree/c37aa23744a595d7b66cfc1f06e43314c6a2e044)。

**退修**。兩個沿用的工具在中英文頁初始化時均拋出錯誤。維持原檢查入口與 DNS，交回原 owner 修正並再次交驗。

本人 `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:demo` 已讀回舊 ACK 與當前合約及主頁基線，核對登記冊 revision 2141、作者、owner、contributors。曾唯讀查核舊站的路徑與測試方法，未撰寫或編輯候選版本。原作者提示兩個啟動問題後，本人以固定版程式另行重現。

| 項目 | 分數 | 本人重跑與證據 |
|---|---:|---|
| scope | 98 | Windows、Python 3.12、Node 24.14.0。由固定提交匯出建置程式，對照 ZIP 內 1,636 個原始檔的長度與 SHA-256，再執行 build.py 完整重建。140 工具與目錄的 141 個 slug 均唯一，9 個工具的主機標籤與 slug 相異。新建 2,209 檔，含 573 個覆寫檔。所有檔案雜湊均與交驗包一致。 |
| routing | 96 | worker.test.mjs 七項通過。verify.mjs 逐筆核對 1,633 個資產、282 張中英文入口、563 個轉向、601 個 JS 模組及 4,204 筆引用。另以 BeautifulSoup 讀 UTF-8 HTML，全部入口 canonical、語言替代、回主站及目錄連結、語言切換、同站程式入口正確。141 組 robots 和 sitemap 逐一對應。 |
| isolation | 95 | 原始 CSP、路徑規則和允許清單與封存相同。獨立 HEAD 請求核對 1,633 個新站、1,627 個舊站檔案，另核對固定模擬的 206、304、ETag、拒絕轉送認證及移除追蹤標頭。原 JS 掃描未見共用儲存、服務工作執行緒、cookie 或跨頁通道。各路徑仍共用同一來源。 |
| behavior | 72 | 8 個動態 import、9 個以 import.meta.url 定位的資產均存在。百分比工具在 Node 上以實際程式配受控 DOM、Worker 訊息測試 12 項通過。另由回應取出內嵌 Worker 原始碼，以獨立 JS 執行環境核對 20% × 150 得 30，空輸入回 EMPTY。下列兩個啟動缺陷阻擋通過。 |
| release | 94 | 發行設定僅移除路由宣告，舊站原始資產逐檔保留。既有版本回退方案及上線後逐站驗證、網域歸屬及移除紀錄的順序合理。140 份 release.json 均維持 PENDING。未執行發布、真實瀏覽器或 DNS 變更。 |

## 阻擋問題

- **PTH-01**　`bmi-tdee-calculator/js/app.js` 第 128 行。載入正式候選的 ES 模組，以合成 DOM 提供 sex 與 system 單選欄位、年齡 30、身高 175、體重 70。zh-Hant 與 en 均於首次 update 讀取 undefined.find。輸入集合在 els.sexInputs，取值卻用 state.sexInputs。應能初始化及依選取值重新計算。
- **PTH-02**　`jwt-decoder/js/app.mjs` 第 19 行。為兩語提供空白文件與視窗物件，使用預設格式化器直接啟動，無需輸入任何資料。兩語均於建構 Intl.DateTimeFormat 時出現 TypeError。dateStyle、timeStyle 與 timeZoneName 同用造成衝突。應能初始化，以相容的欄位組合顯示本地日期與時間。

兩個程式檔均與原 R3 相同。建議原 owner 僅在新站產物對固定雜湊的這兩處作最小修正，保留舊站原件。新 commit 需重跑產物、路由、內容安全與模組檢查，加做兩語啟動、切換與範例回歸。同一候選所有必要項目通過前不得退役舊站。產品級瀏覽器、媒體及裝置驗收、正式 HTTPS 核對另計。

封存 ZIP 的 SHA-256 為 `d94d62dc036e602fa9db2a9a708c3441800e0c3d44e5d9289b7808f010dbab96`。本次產物清單 SHA-256 為 `dc7f8d258f3baa649a2c52d90ab53812470bfde62223455bc8f183a93d228254`。