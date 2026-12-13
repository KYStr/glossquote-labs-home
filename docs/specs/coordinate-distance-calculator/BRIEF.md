# 座標距離計算 / Coordinate Distance Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-coordinate-distance-calculator-20261130`

使用者手上有兩個地點的經緯度（例如地圖上複製的座標、登山口與山屋、兩個分店），想立刻知道兩點之間沿地球表面的最短距離是多少、從起點出發的初始方向往哪邊。本工具輸入起訖兩點的緯度與經度，以球面 haversine 公式算出大圓距離、中央角與初始方位角（附八方位中文名稱），不查地圖、不做路徑規劃。

MVP 範圍。兩點座標（十進位度數）的大圓距離（公里與公尺）、中央角、初始方位角與八方位名稱；同點、對蹠點、跨換日線與極點等邊界有固定行為。非目標為橢球測地線（Vincenty／Karney）、道路或航線距離、海拔與地形修正、地址或地名查詢、即時定位。

首個可觀察案例。赤道向東 1 度（`equator-east-1deg`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/coordinate-distance-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/coordinate-distance-calculator/`，固定分支與 PR 交驗。
