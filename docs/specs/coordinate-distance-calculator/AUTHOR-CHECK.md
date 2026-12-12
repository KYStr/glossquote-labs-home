# 座標距離計算 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-11-30）

- 地球半徑：IUGG 平均半徑 R1 公布值 6371.0087714 km；概念筆記的 6371.0088 km 即其四捨五入至小數 4 位，SPEC 釘定 6371.0088 km 為精確常數，無概念修正。來源：Earth radius（IUGG R1 表）https://en.wikipedia.org/wiki/Earth_radius
- haversine 與初始方位角公式：a = sin²(Δφ/2) + cosφ1·cosφ2·sin²(Δλ/2)，c = 2·atan2(√a, √(1−a))，d = R·c；θ = atan2(sinΔλ·cosφ2, cosφ1·sinφ2 − sinφ1·cosφ2·cosΔλ)，正規化 (θ+360) mod 360。與 movable-type.co.uk 的公式頁一致。來源：https://www.movable-type.co.uk/scripts/latlong.html?from=-14.711551,-75.175929&to=-14.689651,-75.118011

## 手算推導（先於重算）

常數：R = 6371.0088。R·π/180 = 6371.0088 × 0.01745329252 ≈ 111.1950802（6371.0088×0.017 = 108.3071496，×0.00045329252 ≈ 2.8879306，合計 111.1950802）。πR ≈ 20015.1144420，πR/2 ≈ 10007.5572210，πR/3 ≈ 6671.7048140。

- `equator-east-1deg` / `equator-north-1deg` / `equator-west-1deg` / `meridian-south` / `dateline-cross`：中央角皆恰 1°（a = sin²(0.5°) ≈ 0.0000761524，c = 2·atan2(sin0.5°, cos0.5°) = 1°；跨換日線 Δλ = −359° 正規化為 +1°）。距離 111.1950802 → 111.195 km、111195 m。方位角由 atan2 符號判定：東 90.00、北 0.00、西 270.00、南 180.00。
- `same-point`：Δφ=Δλ=0，a=0，距離 0.000，方位 null（SAME_POINT）。
- `antipodal` / `pole-to-pole`：a=1，c=180°，距離 πR = 20015.1144420 → 20015.114 km、20015114 m，方位 null（ANTIPODAL）。
- `north-pole-to-equator`：a = sin²(45°) = 0.5，c = 90°，距離 πR/2 = 10007.5572210 → 10007.557 km、10007557 m；y=0、x=−1，方位 180.00。
- `diagonal-45`：a = sin²(22.5°) + cos0°·cos45°·sin²(22.5°) = 0.1464466 × 1.7071068 = 0.25，c = 2·atan2(0.5, √0.75) = 60°，距離 πR/3 = 6671.7048140 → 6671.705 km、6671705 m。y = sin45°·cos45° = 0.5，x = sin45° = 0.7071068，θ = atan(0.7071068) ≈ 35.2644 → 35.26（東北）。
- `midlat-60`：a = cos²45°·sin²45° = 0.25，c = 60°，距離同上。y = sin90°·cos45° = 0.7071068，x = cos45°·sin45° = 0.5，θ = atan(1.4142136) ≈ 54.7356 → 54.74（東北）。
- `parallel-60`：a = cos²60°·sin²(0.5°) = 0.25 × 0.0000761524 = 0.0000190381；√a ≈ 0.004363268，c ≈ 0.008726563 rad（0.4999952°），距離 ≈ 6371.0088 × 0.008726563 ≈ 55.5970109 → 55.597 km、55597 m，中央角 0.5000。y = sin1°·cos60° ≈ 0.008726203，x = sin60°·cos60°·(1−cos1°) ≈ 0.4330127 × 0.000152305 ≈ 0.000065950，θ = 90° − atan(x/y) ≈ 90 − 0.4330 = 89.5670 → 89.57（東）。
- `taipei-kaohsiung`：Δφ = −2.417°，Δλ = −1.252°。sin²(1.2085°) ≈ 0.000444819；cos25.033°·cos22.616° ≈ 0.90623 × 0.92309 ≈ 0.836390；sin²(0.626°) ≈ 0.000119368；a ≈ 0.000444819 + 0.836390 × 0.000119368 ≈ 0.000544657。c = 2·asin(√a) ≈ 2 × 0.023339 ≈ 0.046687 rad ≈ 2.6746°，距離 ≈ 6371.0088 × 0.046687 ≈ 297.3988 → 297.399 km、297399 m。y = sin(−1.252°)·cos22.616° ≈ −0.020170，x = cos25.033°·sin22.616° − sin25.033°·cos22.616°·cos1.252° ≈ 0.34848 − 0.39056 ≈ −0.042079，θ = atan2(−0.020170, −0.042079) ≈ −154.3903 → 205.61（西南）。
- 錯誤案例：`lat-out-of-range` 90.000001 > 90 → RANGE/lat1；`lon-format` 逗號不合文法 → FORMAT/lon2；`empty-lat2` → EMPTY/lat2；`too-many-decimals` 小數 7 位 → FORMAT/lon1；`input-limit` raw 13 字元 → INPUT_LIMIT/lon1（容量先於文法）；`first-error-order` lat1 先錯 → FORMAT/lat1，不報 lon1 的 999。

## 獨立重算

以獨立 Python script（`/tmp/coord_verify.py`，依 SPEC 規則從零實作：整數微度解析、Δλ 正規化、同點／對蹠整數判定、haversine、atan2 方位角、Decimal 十進字串 half-up）讀 fixtures.json 逐案深比對：core=19、fails=0。重算未發現手算錯誤；手算中 `diagonal-45` 初稿曾誤記中央角 45°，以 a=0.25 推導更正為 60° 後與重算一致（本文件手算段已用更正值）。

捨入邊界檢查：各成功案例的未捨入值距捨入邊界最近者為 `parallel-60` 中央角 0.4999952°（距 0.49995 邊界約 4.5e-5 度），遠大於雙精度跨引擎誤差（1e-12 量級），fixtures 不依賴引擎浮點細節。

## 範圍與格式檢查

- Scope 已區分 map-scale-calculator（比例尺換算，repo 內相對連結）；time-zone-converter 以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/coordinate-distance.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），全文無舊版 src 路徑；BRIEF 路徑為實際路徑 `docs/specs/coordinate-distance-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中半徑引文僅 6371.0088 公里（與 fixtures 一致）。
- fixtures.json JSON 有效，22 案（19 core + 3 controller）。未跑任何登記／coordination 指令，未合併。
- 撰寫期間同類執行風險提示在 clone 輸出上出現，依使用者 2026-11-30 16:58 確認與既定規則照原計劃繼續，未出現不同種類風險；未執行 repo 內任何 script/build/test。
