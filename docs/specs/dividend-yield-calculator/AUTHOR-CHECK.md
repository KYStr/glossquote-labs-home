# 股息殖利率 / Dividend Yield Calculator — AUTHOR-CHECK

作者自查紀錄，明確不是獨立審查（NOT an independent review）。產品九面向皆 NOT_RUN。

## 來源核實（2026-11-30 查閱）

- 殖利率 = 每股股利 ÷ 每股股價、配發率 = 每股股利 ÷ 每股盈餘：標準財務定義，多個公開來源一致（股利以每股計、殖利率分母為市價、配發率分母為盈餘）。
- 股票股利換股數：臺灣證券交易所除權除息計算結果表列公式「減除股利參考價 =（除權息前收盤價－息值）÷（1＋無償配股率）」，無償配股率 = 每股股票股利 ÷ 每股面額；台股面額多為每股 10 元，故股票股利 1 元 = 每股配 0.1 股、每 1,000 股配 100 股。本 SPEC 將面額一般化為可輸入欄位（預設 10），因 2014 年起開放彈性面額。
- 概念修正紀錄：概念筆記的「合計殖利率」有兩種慣例（股票股利以面額金額直接除以股價，或以配股率計）。本 SPEC 釘定配股率慣例：股票股利殖利率 = 股票股利 ÷ 面額 × 100，理由是每股可配股數以股價計值時股價相消，且與證交所無償配股率定義一致；SPEC 明示不建模除權後股價調整，合計不是報酬保證。未採用「股票股利金額 ÷ 股價」慣例。
- 配發率分子釘定：現金配發率 = 現金股利 ÷ EPS；合計配發率 =（現金股利＋股票股利金額）÷ EPS，因股票股利金額即每股資本化的盈餘金額，與 EPS 同為每股金額。

## 手算推導（先手算）

百分比皆以未捨入精確值計算、輸出時 half-up 至 2 位。

- basic-cash：2.5÷50=0.05→5.00；股票 0→0.00；合計 5.00；股數 0；配發率 2.5÷5=50.00、合計同 50.00。
- stock-only：現金 0→0.00；股票 1÷10=0.1→10.00；合計 10.00；每股 0.1000 股、每 1,000 股 100.00 股；EPS 未填→null、EPS_OMITTED。
- combined：4÷80=5.00；0.5÷10=5.00；合計 10.00；每股 0.0500、每 1,000 股 50.00；現金配發率 4÷8=50.00；合計配發率 4.5÷8=0.5625→56.25。
- half-up-boundary：1÷32=0.03125→3.125%，half-up 至 2 位為 3.13（half-even 會給 3.12，本案例釘定 half-up）。
- flexible-par：0.5÷20=2.50；0.1÷1=10.00；合計 12.50；每股 0.1000；配發率 0.5÷2=25.00、0.6÷2=30.00。
- payout-over-100：6÷60=10.00；配發率 6÷5=120.00，不截斷。
- eps-not-positive：1÷10=10.00；0.5÷10=5.00；合計 15.00；EPS −2≤0→配發率 null、EPS_NOT_POSITIVE。
- zero-dividends：全 0.00；配發率 0÷3=0.00、OK。
- total-unrounded：100.49÷10000=1.0049%→1.00；10.049÷1000=1.0049%→1.00；合計未捨入 2.0098%→2.01（與分項捨入和 2.00 差 0.01，釘定合計由未捨入值計算）；每股股數 10.049÷1000=0.010049→0.0100；每 1,000 股 10.049→10.05。
- small-values：0.05÷0.5=10.00；0.01÷10=0.10；合計 10.10；每股 0.0010、每 1,000 股 1.00；配發率 0.05÷0.2=25.00、0.06÷0.2=30.00。
- 錯誤案例依驗證順序（容量→surrogate→文法→範圍，欄位序 price→cash→stock→par→eps）手查：price-zero RANGE、price-empty EMPTY、cash-negative DECIMAL_FORMAT（無號文法）、stock-too-precise DECIMAL_FORMAT（5 位小數）、par-zero RANGE、eps-format DECIMAL_FORMAT、input-limit INPUT_LIMIT（17 字元，容量先於文法）。

## 獨立重算（第二種方法）

以 Python `fractions.Fraction` 精確有理數寫獨立腳本（非產品程式），從輸入字串重算 10 個成功核心案例的全部數值欄位，與手算值逐項比對：10/10 MATCH。再以另一支讀取 fixtures.json 的檢查腳本重算 17 個核心案例：core=17、fails=0。fixtures.json 經 `python3 -m json.tool` 驗證為合法 JSON。

## 第六輪 errata 修正自查

1. 實作路徑：SPEC implementation 節僅用 `public/js/core/` 與 `public/js/app.js`（依 docs/IMPLEMENTATION-CHECKLIST.md 版面），全文無舊版路徑寫法。
2. BRIEF 路徑：BRIEF 明寫 repo 實際路徑 `docs/specs/dividend-yield-calculator/`，無過時路徑。
3. 報告／免責／引文一致：goal 節固定免責聲明逐字出現在 result 的 disclaimerZh／disclaimerEn 與 FAQ；SPEC 內所有比率引文（面額 10 元、每 1,000 股配 100 股）與釘定公式一致，無互相矛盾的費率或欄位。

## 範圍自查

- 與 stock-profit-calculator（買賣損益）、stock-average-cost（均價）、compound-interest-calculator（複利成長）的差異已寫入 SPEC scope；本 checkout 無前兩者規格檔，未虛構連結。
- 九面向已於 SPEC acceptance 節預宣告，產品分數皆 null／NOT_RUN；作者未自審自過。
