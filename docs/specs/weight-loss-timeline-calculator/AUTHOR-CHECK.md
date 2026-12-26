# 作者檢查 / Author Check — 減重時程估算

本文件是作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN，等待非作者 reviewer 對同一候選做八節完整度審查。

## 來源查核（2026-11-30）

- 靜態換算：Wishnofsky（1958）每磅脂肪組織約 3,500 大卡；換算公制 3,500 ÷ 0.45359237 ≈ 7,716 kcal/kg。本規格釘定慣用圓整值 7,700 kcal/kg，並在 SPEC scope 揭露差距約 0.2%、所有計算只用 7,700，避免兩值混用。
- 靜態規則限制：Hall KD et al., Lancet 2011;378:826–837（PMC3880593）指出 3,500 大卡規則忽略體重下降後的代謝適應、會高估減重；SPEC 免責聲明與 FAQ 據此揭露「實際速度會趨緩」，不做動態修正。
- 速率門檻：CDC「Steps for Losing Weight」將每週約 1–2 磅描述為漸進穩定的速度；2 磅 ≈ 0.907 kg，本規格圓整釘定警告門檻為未捨入每週減重率 > 0.90 kg（略保守），SPEC scope 明示圓整方式。赤字 990 恰為 0.90（990÷1100）不警告、991 觸發，兩案釘定「以未捨入值判定」。

## 手算推導（第一種推導）

以十分之一公斤整數運算：lossTenths = currentTenths − targetTenths；totalDeficitKcal = lossTenths × 770；estimatedDays = ceil(total ÷ deficit)；weeklyLossKg = deficit ÷ 1100；里程碑 dayOffset = ceil(total × percent ÷ (100 × deficit))，體重 = 目前 − 減重 × percent ÷ 100。日期以逐月累加手算。

- `basic`：lossTenths 100 → total 77,000；77,000÷500 = 154 天整除；週率 500÷1100 = 0.4545… → 0.45；2026-12-01 +154 天逐月累加（12 月剩 30 天至 12-31、1 月 61、2 月 89、3 月 120、4 月 150）→ 2027-05-04。里程碑 25%：ceil(19,250÷500) = ceil(38.5) = 39 → 2027-01-09，體重 77.50。
- `no-start-date`：lossTenths 55 → total 42,350；ceil(42,350÷400) = ceil(105.875) = 106；25% 里程碑體重 65.5 − 1.375 = 64.125，half-up 至兩位為 64.13（釘定 half-up 而非 half-even）。
- `too-fast`：ceil(77,000÷1200) = ceil(64.166…) = 65；週率 1200÷1100 = 1.0909… → 1.09 > 0.90 → TOO_FAST；2026-01-15 +65 天 → 2026-03-21。
- `boundary-990` / `boundary-991`：total 7,700；ceil(7,700÷990) = ceil(7.777…) = 8；990÷1100 = 0.90 恰等於門檻不警告；991÷1100 = 0.9009… 顯示捨入同為 0.90 但未捨入值超限，警告觸發。
- `leap-year`：2028-02-20 +10 天，2 月有 29 日 → 2028-03-01；75% 里程碑 ceil(7.5) = 8 天 → 2028-02-28。
- `min-loss`：lossTenths 1 → total 770；ceil(770÷100) = 8；25% 體重 50 − 0.025 = 49.975 → 49.98；75% 49.925 → 49.93。
- `large-loss`：lossTenths 400 → total 308,000；308,000÷250 = 1,232 天；2026-01-01 +1,232 天逐年累加（2027-01-01 為 +365、2028-01-01 為 +730、2029-01-01 為 +1,096，含 2028 閏年）再加 136 天 → 2029-05-17。

## 獨立重算（第二種推導）

以獨立 Python 腳本（Fraction 精確有理數 + datetime.date 日期加法，依 SPEC 公式從零實作，不讀產品程式）重算全部 18 個核心案例並與 fixtures.json 深度比對：core=18、fails=0。腳本同時驗證錯誤案例的驗證順序（容量→surrogate→空白→文法→範圍→跨欄）。

## 第六輪 errata 修正落實

- 實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/weight-loss.mjs`、`public/js/controller.mjs`、`public/js/app.js`），全文無舊版 src 路徑。
- BRIEF 寫實際路徑 `docs/specs/weight-loss-timeline-calculator/`。
- disclaimerZh／disclaimerEn 在 SPEC 結果定義、FAQ 與報告形狀逐字相同；文中唯一換算引文 7,700 大卡與門檻 0.90 公斤皆與釘定值一致，無矛盾。

## 未驗證事項

- 產品九面向皆 NOT_RUN（文件階段）；瀏覽器、Network、Storage、正式 HTTPS／SEO 證據待製作階段。
- 7700 與 0.90 皆為揭露過的圓整釘定值，reviewer 可核對來源原文與圓整差距。
