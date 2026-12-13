# 資遣費試算 — 作者檢查

作者為 run-7 規格作者（subagent），來源工作為家長指派的 run-7 規格寫作（概念第 3 條）。作者文件核對，待非作者 readiness；作者不稱本文件為獨審。

- 八節涵蓋 goal、scope、userFlow、inputsOutputs、implementation、acceptance、tests、handoff。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。
- 已讀 `docs/SPECIFICATION-STOCK.md` 與 `docs/specs/retry-budget/`（SPEC.md），格式與之對齊：同樣的狀態表、錯誤碼（EMPTY／INPUT_LIMIT／INTEGER_FORMAT／RANGE／SCHEMA）、下載 canonical JSON 規則、九面向 acceptance 表、三個 controller 案例。
- 已比對 run-7 去重紀錄（build7/RUN-STATUS.md）：最相近的 annual-leave-calculator（特別休假天數）、overtime-pay-calculator（加班費）、salary-converter（薪資單位換算）、nhi-premium-calculator（健保費）、retirement-withdrawal-calculator（退休提領）、labor-pension-contribution-calculator（勞退提繳，同輪）的實質差異寫進 scope 節。overtime-pay-calculator 存在於本次 checkout 的 `docs/specs/`，以相對路徑連結；annual-leave-calculator 未出現在本次 checkout 的 `docs/specs/`，故只以 slug 指名並以功能區分，未偽造連結。
- Run-6 errata 修正已落實：implementation 節的實作路徑全在 `public/js/`（core／controller／app），未出現舊版 src 路徑；BRIEF 與 SPEC 內的規格路徑皆為實際路徑 `docs/specs/severance-pay-calculator/`；免責聲明逐字釘版於 inputsOutputs，結果物件的 `disclaimerZh`／`disclaimerEn` 與報告皆用同一文字，FAQ 引用的基數（新制二分之一個月、上限六個月；舊制一個月、未滿一個月以一個月計；30 日內發給）與 scope 釘版條文一致，無互相矛盾。

## 數字推導：手算與第二種方法

主公式（SPEC inputsOutputs §3–§5）：月平均工資直接輸入，或由工資總額推算（日平均＝總額÷總日數；按日／時／件計薪者取百分之六十下限；月平均＝有效日平均×總日數÷月數）。新制基數＝min(6, (年＋(月＋日÷30)÷12)÷2)；舊制基數＝(年×12＋月＋(日>0 ? 1 : 0))÷12。金額＝月平均工資×基數，精確有理數運算，輸出時 ROUND_HALF_UP 至整元；總額由未捨入總和捨入。

手算（每案逐項計算，第一種推導）：

- new-mol-example：年資 3＋(6＋15÷30)÷12＝3＋6.5÷12＝85÷24 年；基數 85÷48≈1.7708；30,000×85÷48＝53,125。
- old-mol-example：月數 3×12＋6＋1＝43；基數 43÷12≈3.5833；30,000×43÷12＝107,500。
- new-one-year：基數 1÷2；40,000×1÷2＝20,000。
- new-fifteen-days：年資 (0＋15÷30)÷12＝1÷24；基數 1÷48≈0.0208；30,000÷48＝625。
- old-fifteen-days：月數 0＋0＋1＝1；基數 1÷12≈0.0833；30,000÷12＝2,500。
- new-cap-exceeded：未封頂基數 15÷2＝7.5>6，封頂 6，capped=true；50,000×6＝300,000。
- new-cap-boundary：基數 12÷2＝6，恰好等於上限，capped=false；50,000×6＝300,000。
- mixed-old-new：舊制基數 5，30,000×5＝150,000；新制同 new-mol-example 53,125；合計 203,125。
- period-total-standard：月平均 180,000÷6＝30,000；其餘同 new-mol-example，53,125。
- period-total-floor-binds：日平均 90,000÷90＝1,000；下限 90,000×3÷(5×30)＝1,800；月平均 1,800×90÷3＝54,000；基數 1÷2，金額 27,000。
- period-total-floor-not-binding：日平均 180,000÷180＝1,000；下限 180,000×3÷(5×170)≈635.29<1,000；月平均 1,000×180÷6＝30,000；舊制基數 1，金額 30,000。
- rounding-half-up：舊制基數 1÷12；30,006÷12＝2,500.5，ROUND_HALF_UP 得 2,501（banker's rounding 會得 2,500，此案區分兩者）。
- old-exact-years：日數 0 不進位，月數 24，基數 2；36,000×2＝72,000。
- new-max-service：未封頂基數 (60＋(11＋1)÷12)÷2＝30.5>6，封頂 6；100,000×6＝600,000。
- period-total-fractional-wage：月平均 100,000÷6＝50,000÷3≈16,666.67，顯示 16,667；金額以未捨入值計 50,000÷3×1÷2＝25,000÷3≈8,333.33，捨入 8,333。
- 錯誤案例手算：months-out-of-range（月數 12>11 → RANGE）、days-out-of-range（日數 31>30 → RANGE）、empty-monthly-wage（空白 → EMPTY）、wage-too-long（8 位數超容量 7 → INPUT_LIMIT，容量先於範圍）、decimal-wage（"30000.5" 7 字元過容量、犯文法 → INTEGER_FORMAT）、inapplicable-wage-field（直接輸入模式下 wageTotalTwd 非空 → SCHEMA）、zero-service（新制年資總量 0 → RANGE newYears）、actual-workdays-exceeds（91>90 → RANGE actualWorkDays）、invalid-regime（"both" 不在列舉集合 → SCHEMA）、nonzero-unused-regime（純新制下 oldYears 為 "1" → SCHEMA oldYears）。

第二種推導：獨立 Python script（`/tmp/recalc-severance.py`，未進版本庫）依 SPEC 釘版規則重新實作 `run(input)`（欄位順序與條件適用、容量→EMPTY→文法／列舉→範圍→跨欄、Fraction 精確分數、ROUND_HALF_UP），讀 `fixtures.json` 逐案比對 25 個核心案例：0 處不符，JSON 亦通過解析。手算與第二種推導一致，無修正。

## 出處核對與概念修正紀錄

- 新制：勞工退休金條例第 12 條第 1 項「每滿一年發給二分之一個月之平均工資，未滿一年者，以比例計給；最高以發給六個月平均工資為限」，第 2 項 30 日內發給。已查核全國法規資料庫原文（2026-11-30），URL 釘版於 SPEC scope 節。
- 舊制：勞動基準法第 17 條第 1 項「每滿一年發給相當於一個月平均工資」「未滿一個月者以一個月計」，第 2 項 30 日內發給。已查核全國法規資料庫原文，URL 釘版於 SPEC scope 節。
- 平均工資：勞動基準法第 2 條第 4 款（六個月總額÷總日數、未滿六個月者以工作期間計、按日／時／件計薪者百分之六十下限）。已查核原文。月平均換算（日平均×每月平均日數，六個月即總額÷6）依勞動部引述之行政院勞工委員會 83 年函，已查核勞動部頁面。
- 未滿一年比例換算的制度差異（舊制先進位為月、新制以日數÷30 換算）依勞動部說明頁，已查核；勞動部範例（30,000 元、3 年 6 個月 15 天：舊制約 107,500、新制約 53,125）與本規格手算一致。
- 概念修正：家長任務書概念寫「未滿一個月以一個月計」為年資計算通則；查核後確認該進位只適用舊制，新制依勞動部說明以實際日數分月、日換算（日數÷30），不進位。本規格依來源分開釘版（new-fifteen-days 與 old-fifteen-days 兩案即此區別），修正記錄於此。勞動部範例文字寫「≒107,499.9／53,124.9」為其顯示近似；精確分數運算得 107,500／53,125，與其「約」值一致，本規格以精確運算為準。
- 年資輸入方式：勞動部試算系統以日期輸入；本工具 v1 以年月日直接輸入（與勞動部範例的年資表示法一致），日期推算列為非目標並於 FAQ 說明，屬刻意範圍釘版，非來源衝突。

## 案例數與未驗項

- 28 筆字面案例：25 筆核心（15 筆正常／邊界、10 筆錯誤）＋ 3 筆 controller（state-dirty-error、state-cancel-late、state-replace-late，沿用 retry-budget 的 checkpoint 形狀，輸入改為本工具欄位與預設值）。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，分數 null。未固定候選或未獨評前不計 ready。
