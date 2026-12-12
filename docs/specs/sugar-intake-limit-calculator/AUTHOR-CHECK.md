# 糖攝取上限 — 作者檢查

作者：第七輪規格作者（cloud-dot，接替作者），2026-11-30。本文件是作者自查，明確不是獨立審查；待非作者 reviewer 核對同一固定候選。

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。規格路徑為實際路徑 `docs/specs/sugar-intake-limit-calculator/`；實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/sugar-intake.mjs`、`public/js/controller.mjs`、`public/js/app.js`），無舊版路徑寫法。

## 來源核實（2026-11-30 查核）

- WHO《Guideline: Sugars intake for adults and children》（2015）原文：成人與兒童游離糖低於總熱量 10% 為強建議，進一步低於 5% 為條件建議；游離糖含添加糖及蜂蜜、糖漿、果汁與果汁濃縮液中的糖，不含新鮮蔬果與牛奶中的糖。概念筆記與來源一致，無修正。查核來源：WHO 指引 PDF（iris.who.int）與 WHO 新聞稿（who.int，2015-03-04）。
- 糖 4 大卡/公克為營養換算慣例，釘定於 SPEC。
- 茶匙：釘定 1 茶匙 = 4 公克（營養標示慣例，公克÷4 換算茶匙）；USDA FoodData Central 平茶匙砂糖實重約 4.2 公克，已在 SPEC scope 與 FAQ 揭露差異並明示公克為權威值。此為釘定的呈現慣例，不是把 4.2 寫成 4。

## fixtures 雙重推導

20 案（17 core：11 成功＋6 錯誤；3 controller）。成功案期望值先手算（下表），再以獨立 Python script（Fraction 精確有理數＋Decimal ROUND_HALF_UP，從 SPEC 公式重寫、非產品程式）重算 fixtures.json 全部成功核心案：core_success=11、fails=0，逐案 MATCH。錯誤案逐案對照驗證順序（容量→surrogate→欄位順序文法→範圍）手查。

手算要點（E=每日大卡，A=實際公克；10% 公克=E/40，5% 公克=E/80，茶匙=公克/4，百分比=A×400/E）：

- typical-2000：2000/40=50.0（12.5 茶匙）、2000/80=25.0（6.25→6.3，half-up 邊界）。
- below-5：20×4=80 大卡、80/2000=4.0% <5。
- between-5-and-10：40×4=160、8.0%；超 5% 建議 40−25=15.0。
- over-10：60×4=240、12.0%；超 10% 上限 60−50=10.0、超 5% 35.0。
- exact-10-boundary：50×4=200、恰 10.0%，依「低於」定義歸 at-or-above-10，超額 0.0。
- exact-5-boundary：25×4=100、恰 5.0%，歸 below-10。
- rounding-1800：1800/40=45.0（11.25→11.3）、1800/80=22.5（5.625→5.6）。
- percent-rounding：1900/40=47.5（11.875→11.9）、1900/80=23.75→23.8（5.9375→5.9）；33.3×4=133.2、133.2/1900=7.0105…→7.0；超 5%：33.3−23.75=9.55→9.6。
- classification-unrounded：49.9×4=199.6、199.6/2000=9.98% → 顯示 10.0，但未捨入 <10，判定 below-10（釘定判定用未捨入值）。
- min-energy：500/40=12.5（3.125→3.1）、500/80=6.25→6.3（1.5625→1.6）；A=0 → 0.0%。
- max-energy：10000/40=250.0（62.5）、10000/80=125.0（31.25→31.3）。

## errata 修正落實

- 實作路徑僅 `public/js/` 版面；BRIEF 與 SPEC 寫實際路徑 `docs/specs/sugar-intake-limit-calculator/`。
- 免責聲明雙語逐字釘定，SPEC 結果定義（disclaimerZh/disclaimerEn）、userFlow 結果區、FAQ 與報告形狀（`sugar-intake-limit-report.json` 含同兩欄）完全一致；文中比率引文僅 10%、5%、4 大卡/公克、1 茶匙=4 公克，與釘定公式一致，無矛盾。
- scope 以 slug 區分 `macro-split-calculator`、`protein-intake-calculator`（本 checkout 無此二規格檔，未杜撰連結）。

## 未驗項

產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，分數 null。未固定候選或未獨評前不計 ready。本作者未跑任何登記/coordination 指令，登記由父層處理。
