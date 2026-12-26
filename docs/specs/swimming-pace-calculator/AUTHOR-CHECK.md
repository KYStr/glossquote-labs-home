# 游泳配速 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-11-30）

- SWOLF 定義：單趟秒數＋該趟划手次數，數值越低越有效率。Garmin 官方手冊：「Your swolf score is the sum of the time for one pool length and the number of strokes for that length. For example, 30 seconds plus 15 strokes equals a swolf score of 45.」來源：https://www8.garmin.com/manuals-apac/webhelp/fenix6proseries/EN-SG/GUID-CB064B31-40F6-4303-8BDF-59885ED31FFC-9777.html
- Polar 官方手冊定義一致（30 秒＋10 次＝40），並指出 SWOLF 高度個人化、不應與他人比較；SPEC 因此不做評級、只允許同泳池長度與泳姿比較。來源：https://support.polar.com/e_manuals/vantage-v3/polar-vantage-v3-user-manual-english/swimming-metrics.htm
- 概念修正：無。概念筆記「SWOLF optional」依來源釘定為全有或全無三欄（泳池長度、單趟時間、划手次數）；泳池長度不參與分數運算，只決定可比性，SPEC 明示不做跨長度換算。

## 手算推導（先於重算）

記號：D＝距離公分、T＝總時間百分之一秒。每 100 公尺配速秒＝T×100÷D；每 50 公尺配速＝T×50÷D；speedKmh＝D×18÷(T×5)；speedMps＝D÷T。分段累計＝T×標記公分÷D 後 half-up 至百分之一秒，本段＝已捨入累計之差。

- `basic-400`：D=40000、T=48000。配速100＝48000×100÷40000＝120.00（2:00.00）；配速50＝60.00（1:00.00）；speedKmh＝720000÷240000＝3.00；speedMps＝40000÷48000＝0.8333…→0.833。分段每 50 公尺累計 60、120、…、480，每段 60.00。
- `fast-100`：D=10000、T=5550。配速100＝55.50；配速50＝27.75；speedKmh＝180000÷27750＝6.48648…→6.49；speedMps＝10000÷5550＝1.80180…→1.802。分段：50 公尺累計 27.75、終點 55.50，兩段各 27.75。
- `decimal-distance`：D=7550、T=9000。配速100＝900000÷7550＝119.20529…→119.21（1:59.21）；配速50＝450000÷7550＝59.60264…→59.60；speedKmh＝135900÷45000＝3.02；speedMps＝7550÷9000＝0.83888…→0.839。50 公尺累計＝9000×5000÷7550＝5960.26…百分之一秒→59.60；終點段＝90.00−59.60＝30.40，段距 25.50。
- `uneven-rounding`：D=15000、T=10000。配速100＝66.666…→66.67（1:06.67）；配速50＝33.333…→33.33；speedKmh＝5.40；speedMps＝1.500。累計：50 公尺 3333.33…→33.33、100 公尺 6666.66…→66.67、終點 100.00；本段依已捨入累計差為 33.33、33.34、33.33，合計恰 100.00（若各段獨立捨入會得 33.33×3＝99.99）。
- `hour-format`：D=10000、T=360000。配速100＝3600.00（1:00:00.00）；配速50＝1800.00（30:00.00）；speedKmh＝0.10；speedMps＝0.02777…→0.028。分段兩段各 1800.00。
- `minimum-distance`：D=100、T=200。配速100＝200.00（3:20.00）；配速50＝100.00（1:40.00）；speedKmh＝1.80；speedMps＝0.500。距離小於 50 公尺，只有終點列（段距 1.00、累計 02.00）。
- `swolf-25`：同 basic-400，SWOLF＝30.00＋15＝45.00（與 Garmin 官方例一致）。
- `swolf-50-decimal`：D=20000、T=25000。配速100＝125.00（2:05.00）；配速50＝62.50（1:02.50）；speedKmh＝2.88；speedMps＝0.800。分段四段各 62.50。SWOLF＝62.50＋38＝100.50。
- 錯誤案例：`distance-range-high` 10000.01 公尺＝1000001 公分＞上限 1000000→RANGE/distanceMeters；`distance-format` 逗號不合文法→FORMAT/distanceMeters；`time-component-60` 冒號後 60 不合 `[0-5]\d`→TIME_FORMAT/swimTime；`time-zero` T=0＜1→RANGE/swimTime；`swolf-incomplete` lengthTime 為三欄第一個空欄→SWOLF_INCOMPLETE/lengthTime；`strokes-range` 0＜1→RANGE/strokesPerLength；`first-error-order` distanceMeters 先錯→FORMAT/distanceMeters，不報 swimTime；`input-limit` raw 13 字元＞12→INPUT_LIMIT/distanceMeters（容量先於文法）。

## 獨立重算

以獨立 Python script（`/tmp/swim_verify.py`，依 SPEC 規則從零實作：整數公分／百分之一秒解析、時間文法、SWOLF 全有全無、Fraction 精確有理數配速與速度、half-up 捨入、分段取已捨入累計之差）讀 fixtures.json 逐案深比對：core=16、fails=0。重算未發現手算錯誤。fixtures.json JSON 有效，共 19 案（16 core＋3 controller）。

## 範圍與格式檢查

- Scope 已區分 running-pace-calculator（repo 內相對連結；跑步三向求解＋Riegel 預測）；race-time-predictor 以 slug 區分、未杜撰連結（本 checkout 無此規格檔）。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/swimming-pace.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/swimming-pace-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中 SWOLF 引文（30＋15＝45）與 fixtures 的 swolf-25 一致。
- 未跑任何登記／coordination 指令，未合併。撰寫期間 clone 輸出出現同類執行風險提示，依使用者 2026-11-30 16:58 確認與既定規則照原計劃繼續，未出現不同種類風險；未執行 repo 內任何 script/build/test。
