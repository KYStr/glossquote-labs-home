# 體表面積計算 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自查，**不是**獨立審查。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。

## 來源查核（2026-11-30）

- Mosteller：BSA (m²) = √(身高 cm × 體重 kg ÷ 3600)。來源 Mosteller RD, "Simplified calculation of body-surface area", N Engl J Med. 1987;317(17):1098。與概念筆記一致，無修正。
- Du Bois：BSA (m²) = 0.007184 × 身高(cm)^0.725 × 體重(kg)^0.425。來源 Du Bois D, Du Bois EF, "A formula to estimate the approximate surface area if height and weight be known", Arch Intern Med. 1916;17:863–871（doi:10.1001/archinte.1916.00080130010002）。常數與兩指數經多個二手來源交叉核對一致（StatPearls、Harvard BioNumbers 引原論文、香港衛生署計算頁），無修正。已知限制：原始推導僅九名受試者，已在 SPEC scope 與 FAQ 揭露「經驗公式、非直接量測」。
- 概念修正：無。惟釘定輸入界線（身高 30–300 cm、體重 1–500 kg）為本工具的輸入界線，SPEC 明示不宣稱為醫學界線。

## 手算推導（第一推導）

Mosteller 以平方夾擠手算：對每個成功案例，先算 q = H×W÷3600，再驗證 (M−0.0005)² ≤ q < (M+0.0005)²，其中 M 為 fixtures 的 mostellerM2；夾擠成立即證明 half-up 至小數 3 位為 M（q 恰等於下界平方時依 half-up 進位，本組案例無此情形）。

| 案例 | q = H×W÷3600 | M | (M−0.0005)² | (M+0.0005)² |
| --- | --- | --- | --- | --- |
| basic-180-80 | 4 | 2.000 | 3.99800025 | 4.00200025 |
| typical-170-65 | 3.069444… | 1.752 | 3.06775225 | 3.07125625 |
| child-120-30 | 1 | 1.000 | 0.99900025 | 1.00100025 |
| small-100-15 | 0.416666… | 0.645 | 0.41538025 | 0.41667025 |
| tall-heavy-190-100 | 5.277777… | 2.297 | 5.27391225 | 5.27850625 |
| decimal-input | 2.769826… | 1.664 | 2.76723225 | 2.77056025 |
| min-boundary | 0.008333… | 0.091 | 0.00819025 | 0.00837225 |
| max-boundary | 41.666666… | 6.455 | 41.66057025 | 41.67348025 |
| same-mosteller-160-90 | 4 | 2.000 | 3.99800025 | 4.00200025 |
| typical-175-70 | 3.402777… | 1.845 | 3.40218025 | 3.40587025 |
| tall-light-200-72 | 4 | 2.000 | 3.99800025 | 4.00200025 |

其中 basic-180-80、child-120-30、same-mosteller-160-90、tall-light-200-72 的 q 為完全平方（4 或 1），M 為精確整數。small-100-15 的 q 與上界平方僅差約 3.6×10⁻⁶，是全組最接近捨入邊界者；double 跨引擎誤差約 10⁻¹⁵ 量級，不改變捨入。

Du Bois 以常用對數手算：log₁₀(D) = log₁₀(0.007184) + 0.725·log₁₀(H) + 0.425·log₁₀(W)，其中 log₁₀(0.007184) = −2.1436337。各案例三項與總和如下，10^總和 即未捨入 Du Bois 值（與第二推導的高精度值一致至所示位數）：

| 案例 | 0.725·log₁₀H | 0.425·log₁₀W | log₁₀D 總和 | D（未捨入） |
| --- | --- | --- | --- | --- |
| basic-180-80 | 1.6350726 | 0.8088132 | 0.3002521 | 1.9964210 |
| typical-170-65 | 1.6170755 | 0.7704882 | 0.2439300 | 1.7535977 |
| child-120-30 | 1.5074064 | 0.6277765 | −0.0084507 | 0.9807295 |
| small-100-15 | 1.4500000 | 0.4998388 | −0.1937949 | 0.6400370 |
| tall-heavy-190-100 | 1.6520964 | 0.8500000 | 0.3584627 | 2.2827728 |
| decimal-input | 1.6086285 | 0.7564818 | 0.2214766 | 1.6652392 |
| min-boundary | 1.0709129 | 0.0000000 | −1.0727208 | 0.0845822 |
| max-boundary | 1.7959129 | 1.1470623 | 0.7993415 | 6.3000136 |
| same-mosteller-160-90 | 1.5979870 | 0.8305531 | 0.2849064 | 1.9271094 |
| typical-175-70 | 1.6262026 | 0.7841667 | 0.2667356 | 1.8481430 |
| tall-light-200-72 | 1.6682467 | 0.7893663 | 0.3139794 | 2.0605321 |

差值與百分比由未捨入值手算，例如 basic-180-80：2.0000000 − 1.9964210 = 0.0035790 → 0.004；0.0035790 ÷ 1.9964210 × 100 = 0.1793 → 0.18。tall-light-200-72：2 − 2.0605321 = −0.0605321 → −0.061；−0.0605321 ÷ 2.0605321 × 100 = −2.9377 → −2.94。其餘案例同法。

錯誤案例逐案對照 SPEC 驗證順序手查：height-empty（EMPTY）、weight-format（"70kg" 不合文法 DECIMAL_FORMAT）、height-below-range（29.99 < 30 RANGE）、weight-above-range（500.01 > 500 RANGE）、height-zero（0 < 30 RANGE）、height-too-long（18 字元 > 16，容量先於文法 INPUT_LIMIT）、schema-extra-field（未知欄位 age，SCHEMA）。

## 獨立重算（第二推導）

以獨立 Python script（mpmath 50 位精度）依 SPEC 公式與驗證規則從零重算全部 18 個 core 案例並與 fixtures.json 深度比對：core=18、fails=0。script 同時重算捨入邊界距離：最接近邊界者為 small-100-15 的 Mosteller（距邊界約 2.8×10⁻⁶ m²）與 child-120-30 的 differencePercent（縮放後距 0.5 邊界 0.009），皆遠大於 double 誤差，跨引擎穩定。fixtures.json 為合法 JSON，共 21 案（18 core + 3 controller）。

## 第六輪 errata 修正落實

- 實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/`、`public/js/app.js`），全文無舊版 src 路徑。
- BRIEF 寫實際路徑 `docs/specs/body-surface-area-calculator/`。
- 免責聲明中英文在 SPEC goal、結果欄位（disclaimerZh／disclaimerEn）、FAQ 與報告形狀逐字相同；文中公式常數（3600、0.007184、0.725、0.425）與釘定值一致，無費率引文衝突。

## 其他

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。Scope 已區分 bmi-tdee-calculator（相對連結，該規格檔存在於本 checkout）與 waist-height-ratio-calculator（本 checkout 無此規格檔，僅以 slug 區分、未杜撰連結）。
- 撰寫期間 clone 輸出出現同類執行風險提示，依使用者已確認的同類提示規則照原計劃繼續，未出現不同種類風險；未執行 repo 內任何 script／build／test，未跑任何登記指令。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，分數 null。未固定候選或未獨評前不計 ready。
