# 分期有效利率 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，明確不是獨立審查。

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。
- 去重：parent 已於 registry rev 1882 核對 40 件候選 slug/task id 無碰撞；本件 scope 鄰居中 mortgage-amortization 規格存在於本 checkout 並以相對連結引用，credit-card-payoff-calculator 與 debt-payoff-planner 不在本 checkout 的 docs/specs/，僅以 slug 區分，未杜撰連結。
- 公式來源：普通年金現值 PV = PMT × (1 − (1+r)^−n) / r 與有效年利率 (1+r)^12 − 1 為標準年金數學，2026-11-30 以公開來源核對（PV 公式與「名目 12% 月複利之有效年利率為 (1.01)^12 − 1 = 12.68%」的對照例皆吻合）。概念筆記與來源一致，無修正。SPEC 明定此為數學定義、不等同法規揭露口徑，disclaimer 逐字固定於結果、報告與 FAQ。
- 第六輪 errata 修正：implementation 路徑全為 handbook 的 public/js/ 版面（public/js/core/installment.mjs、public/js/controller.mjs、public/js/app.js、public/js/worker-handler.mjs），全文無 src/*.mjs；BRIEF 路徑為實際路徑 docs/specs/installment-effective-rate-calculator/；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中費率引文僅 12.68%（與 fixtures 一致）。

## 測資推導（手算）

金額皆以分計。利率手算先以已知利率反推或夾擠（bracket）求解：f(r)=pmt×(1−(1+r)^−n)/r − P，f 隨 r 遞減，f(lo)>0>f(hi) 則根在 (lo,hi)。

- `single-period-1pct`：n=1，r=10100/10000−1=0.01 精確。1.01^2=1.0201，1.01^4=1.04060401，1.01^8=1.0828567056280801，1.01^12=1.0828567056280801×1.04060401=1.1268250301319697，有效年利率 12.682503…% → 12.68%。名目 12%。
- `zero-rate`、`max-periods-zero`：付款總額 = 本金（1000×12=12000、1000×60=60000），依 SPEC 第 7 步 r=0 精確，三利率皆 0。
- `zero-rate-cash-discount`：有效本金 10800，目標年金因子 12000/1000=12 期下 10800/1000=10.8。r=1.5%：1.015^2=1.030225，^4=1.061363550625，^8≈1.1264925866，^12≈1.1956181715，因子=(1−1/1.1956181715)/0.015≈10.9075>10.8，f>0。r=1.7%：1.017^2=1.034289，^4≈1.0697537235，^8≈1.144373，^12≈1.224197，因子≈10.7733<10.8，f<0。根在 (1.5%,1.7%)，線性內插約 1.66%，名目約 19.9%，有效約 21.8%。總成本 0、costVsCash=120000 分。
- `down-payment`：融資 40000，目標因子 40000/3500≈11.428571。r=0.75%：1.0075^12≈1.093807，因子≈11.4343>11.428571，f>0。r=0.8%：1.008^12≈1.100339，因子≈11.3989<11.428571，f<0。根約 0.76%，名目約 9.1%，有效約 9.5%。totalPaid=10000+42000=52000 元=5200000 分。
- `total-fee-mode`：融資 9000，付款總額 9900，每期 1100，目標因子 9000/1100≈8.181818（n=9）。r=1.9%：1.019^9≈1.184588，因子≈8.2015>8.181818，f>0。r=2%：1.02^9=1.195092568，因子≈8.1622<8.181818，f<0。根約 1.95%，名目約 23.4%，有效約 26.1%。
- `total-fee-rounding`：付款總額 10100，每期未捨入 10100/3=3366.666…，顯示 half-up 為 336667 分。目標因子 10000/(10100/3)=300/101≈2.970297（n=3）。r=0.5%：1.005^3=1.015075125，因子=(1−1/1.015075125)/0.005≈2.9702，略小於 2.970297，f<0（差約 −16 分）；r=0.4% 因子約 2.9762，f>0。根略低於 0.5%，名目約 5.99%，有效約 6.16%。
- `negative-rate`：付款總額 9000<10000，目標因子 10000/900≈11.111111（n=10）。r=−1.9%：0.981^10≈0.825443，因子=(1−1/0.825443)/(−0.019)≈11.1296>11.111111，f>0。r=−1.8%：0.982^10≈0.833909，因子≈11.0659<11.111111，f<0。根約 −1.87%，名目約 −22.45%，有效約 −20.28%。
- `exact-rate-125`：n=1，r=8100/8000−1=0.0125 精確。精確十進平方：1.0125^2=1.02515625，^4=1.0509453369140625，^8=1.1044861011814123…，^12=1.1607545177229987…，有效年利率 16.07545177…%，高於 16.075 捨入界線 0.00045 個百分點 → 16.08%（精確十進證明，非浮點誤差）。
- `high-rate-10pct`：以 r=10% 反推每期金額：10000×0.1/(1−1.1^−2)=1000/0.173553719≈5761.904761，輸入 5761.90 略小，故根略低於 10%。r=10% 時 PV=576190×1.73553719≈999999.17 分 <1000000 分，f≈−0.83 分；r=9.99% 時 f>0。名目 119.999…% → 120%，有效 1.1^12=3.138428376721 → 213.8428…% → 213.84%，月利率 9.9999%。
- 錯誤案例皆依 SPEC 驗證順序逐欄手核：periods 61 → RANGE；price 三位小數 → DECIMAL_FORMAT；downPayment=price → DOWN_PAYMENT_TOO_LARGE；cashPrice>price → CASH_PRICE_EXCEEDS_PRICE；cashPrice−downPayment=−1000 元 → PRINCIPAL_NOT_POSITIVE；perPeriod 模式每期金額空 → EMPTY；totalFee 模式帶 perPeriodAmount → SCHEMA。
- 負利率 bracket 有限性：S<P 時 lo 由 −0.5 逐次改為 −1+(1+lo)/2。跨越根之前 f(lo)≤0 表示年金因子 ≤P/pmt≤10^9；下一步 (1+lo) 減半，因子至多放大 2^n≤2^60≈1.2×10^18，仍 ≤10^27，有限。S>P 時 hi 逐次乘 2，S/P≤10^9 保證 30 次內 f(hi)≤0。200 次二分後區間寬度遠小於輸出捨入粒度。
- 捨入穩定性：最接近捨入界線者為 exact-rate-125 的有效年利率（距界線 0.00045 個百分點，精確十進證明在界線之上）與 high-rate-10pct 的月利率（9.999938…%，距 9.99995 界線 0.000012 個百分點，求解誤差 <10^−12 個百分點）。其餘案例距界線皆 ≥0.07 個百分點（以 0.01 單位計 ≥0.07×0.01）。

## 測資推導（獨立重算）

以 Python script 依 SPEC 第 6–8 步從零實作求解器（二分 200 次、Decimal half-up 經 toFixed(20) 等價字串）獨立重算，未使用任何產品程式：9 個成功核心案例的 monthlyRatePercent/nominalAnnualPercent/effectiveAnnualPercent 與手算夾擠及上列預期逐一相符（single 1/12/12.68；cash-discount 1.6594/19.91/21.83；down-payment 0.7587/9.1/9.49；total-fee 1.9498/23.4/26.08；total-fee-rounding 0.4992/5.99/6.16；negative −1.8712/−22.45/−20.28；exact-125 1.25/15/16.08；high-rate 9.9999/120/213.84），夾擠端點 f 符號與手算一致（cash f(1.5%)>0>f(1.7%)、fee f(1.9%)>0>f(2%)、negative f(−1.9%)>0>f(−1.8%)、high f(9.99%)>0>f(10%)≈−0.83 分）。金額欄以整數分手核：totalPaid=down+paymentsTotal、totalCost=totalPaid−price、costVsCash=totalPaid−cashPrice 逐案相符。fixtures.json 已以 json.tool 驗證為合法 JSON，共 20 個案例（17 core + 3 controller）。

- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，分數 null。未固定候選或未獨評前不計 ready。
