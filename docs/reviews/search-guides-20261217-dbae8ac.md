# 首頁實作指南獨立審查

2026-12-17（台北）｜[PR 523](https://github.com/KYStr/glossquote-labs-home/pull/523)｜僅涵蓋首頁靜態內容維護

- 任務 `labs-home-search-guides-20261217`，原承接 `gq-guides-20261217-claim-01a283db`，無產品 specId。
- Reviewer `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20:job`。未參與候選製作，已核對登記冊的 owner、作者及 contributors。本人確認規則的操作 `gq-job-acknowledge-9213f575-d3c2-40a6-bd16-2d096facedcd`，revision 2130。模型後端身分未獨立查驗。
- [原始版本](https://github.com/KYStr/glossquote-labs-home/tree/14abb09a64547ca11bf71a6e75ce432317cf214f)及[預先固定的五項準則](https://github.com/KYStr/glossquote-labs-home/blob/d024cc903b4d10de38460b3ee37b4d64d538b939/docs/search-guides-20261217.md)均已核對。審查時 open PR head 與 [候選 dbae8ac8ff22978a20b2a8088aa85383aef3386d](https://github.com/KYStr/glossquote-labs-home/tree/dbae8ac8ff22978a20b2a8088aa85383aef3386d) 一致。

## 結論

同意此固定版本通過首頁內容維護的五項驗收。各項獨立評定，沒有以平均分或測試總數代替內容檢查。

| 面向 | 分數 | 我的檢查與結果 |
| --- | ---: | --- |
| content | 94 | 閱讀八篇指南，獨立重算下表例子。依八個正式工具頁的 HTML 逐一對照名稱、單位、選項、算法或限制。 |
| discoverability | 96 | 繁中首頁每篇有兩條直接連結，分別來自實作指南清單及工具卡片。每篇具對應工具入口、延伸閱讀及返回首頁。正式版十個頁面的標題、摘要各有十個相異值，各有一個 H1、正確自指 canonical 和 og:url，與 sitemap 一一相符。預覽版十頁均為 noindex、nofollow，沒有 canonical 或 sitemap，robots 禁止爬取。 |
| preservation | 97 | 兩語各 47 個工具目的地與原版、目錄、這次讀取的正式首頁完全相同。保留雙語切換、同語檢查區。兩種模式的 _headers、_redirects、robots.txt 與原版同位元，catalog、wrangler 設定、工具和後端均未改。HTML 檢查未發現腳本、內嵌事件、表單、iframe 或追蹤資源。 |
| build | 98 | 在獨立來源副本執行下方命令，測試 77 項全過。另以獨立解析器核對預覽 97、正式 109 筆站內 href 和片段 ID，沒有無效連結或孤立頁。兩套產物與作者副本逐檔同位元。 |
| release | 94 | 由指定提交重建，保留指紋及發行界線。查核 docs/search-guides-result.md 的發版和回復方式，僅以 dist-production 作靜態發布來源。實際發布後仍要核對 HTTPS。 |

## 例子與線上邊界

逐一對正式工具的 `https://<host>.glossquote.com/index.html` 進行不跟隨轉址的公開 GET，皆為 200，頁面自指網址正確。比對公開說明和欄位，獨立計算數值。下表末欄為當時 HTML 的 SHA-256 前 12 碼。

| host | 獨立重算與工具邊界 | 摘要 |
| --- | --- | --- |
| printsize | 3000 × 2000 像素在 300 PPI 為 25.4 × 16.93 公分。寬 300 mm 為 254 PPI，達 300 PPI 至少寬 3544 像素。工具只輸入數字。 | a81e360e95fe |
| tiles | 一坪按 3.306 ㎡，60 cm 方磚面積法進位為 10 片，三坪共 28 片。淨 11 ㎡、每箱 4 片，備料從 0% 改 10% 時由 8 箱增至 9 箱。不推定切割排版。 | 0cd1b0c995de |
| cuts | 修邊後留 2390 mm，只計相鄰兩道 3 mm 鋸縫。三件各長 790、794、795、800 mm 的單支餘額依序為 14、2、−1、−16 mm，負值須改用另一支。 | b1261910fd99 |
| subtitles | 13250–15750 ms 提前 1250 ms 為 12000–14500 ms，時長 2500 ms。全段固定平移無法自動消除漂移。 | 9bb6bc789cde |
| bilingual-subs | 10–13 秒與三段範例交集除以聯集依序為 71.4%、50%、20%。另須互為唯一最佳，配對採主時間軸。 | e0487ec93f70 |
| reconcile | 訂單與品項複合鍵對應後，僅左、僅右、數量不同各一筆。確認工具按原字串比較、最多三組鍵，鍵值去空白不影響比較欄位。 | dc4da36b629e |
| restock | 112 ÷ 14 × (3 + 7) + 8 − 31 = 57。12 件一包需 5 包，涵蓋期末剩 11。交期 4 天則到貨前短 1 件。 | f7322cc0e5a9 |
| hours | 跨日 22:40 到 06:15 扣休息 45 分鐘得 410 分鐘，6.83 小時。兩段先累加再換算得 13.67 小時，跨日歸開始日。 | 4822004ac9cf |

## 重建與限制

Windows、Node 24.14.0、Python 3.12.5、Beautiful Soup 4.14.3。核對來源差異及測試預期後，以 git archive 從候選與原始版本分別取得 package.json、catalog.json、wrangler.jsonc、public、scripts、test 與 coordination/work-registry.json。在候選隔離副本執行下列命令，結束碼均為 0。

```text
npm.cmd test
node scripts/check.mjs
node scripts/build.mjs --mode preview
node scripts/check-generated.mjs --mode preview
node scripts/build.mjs --mode production
node scripts/check-generated.mjs --mode production
node scripts/release.mjs
node scripts/check-generated.mjs --mode production
```

另建原版預覽及正式版比對。預覽 14 檔，正式 15 檔。依斜線分隔的相對路徑排序，每檔串接路徑、NUL、檔案 SHA-256 小寫十六進位字串、LF，再對整體取 SHA-256。

- 預覽 `5039ee96f1a0bf0715008e2b563302ad2d8359880e3119d3601ad1f8d5d11dd4`
- 正式 `52f6df1a573c59c2008da5504d04d4bbed3d0e317ce8b3b7326c4cb4a094b81e`

非阻擋改善建議是將字幕平移範例的閱讀用箭頭換為可直接貼入 SRT 的 ASCII 箭頭，補貨範例的「七天後」改為「到貨七天後」以免與下單日混淆。本文僅涵蓋明列的五項靜態驗收。未執行裝置畫面、桌面操作、各工具的端到端 GUI、正式站新版 HTTPS、搜尋排名或 AI 引用驗證。保留前版部署識別，發版後逐一比對 HTML、樣式、sitemap、robots、轉址及 404，若有退化且無後續版本，將流量回復至已核對的前版。
