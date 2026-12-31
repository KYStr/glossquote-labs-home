# 成績計算機 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 來源查核（2026-12-21）

- 字母量表：概念筆記寫「common US 90/80/70/60 scale」。查核結果：美國無全國統一量表，各州／各校自訂；Florida Statutes §1003.437 訂有全字母十分量表（A 90–100、B 80–89、C 70–79、D 60–69、F 低於 60），SPEC 釘定此表並註明來源。常見的加減號拆分（A− 90–92、B+ 87–89 等）為慣例而非統一規定，SPEC 明示非目標，不提供加減號與自訂量表。
- 台灣差異：台灣大學常見及格線 60（學士）／70（碩士），多採加減號與 4.3 制級分，與釘定量表不同；SPEC scope 與免責聲明揭露此差異，使用者以百分比對照自己課程量表。
- 捨入爭議：各校對「89.5 是否進位為 A」規定不一（有州政策規定 .5 以上進位至整數、亦有學校要求課綱明示捨入規則）。SPEC 釘定字母等級依未捨入分數判定，顯示捨入跨越切點時以 `LETTER_BOUNDARY_ROUNDING` 警告揭露，避免 builder 自行決定。
- 概念修正一（所需分數雙輸出）：概念筆記只要求「反解所需分數」。僅輸出小數兩位精確顯示會誤導（93.3333… 顯示 93.33，考 93.33 實際不達標）。SPEC 同時輸出進位至 0.01 的最低達標分數，兩者皆以未捨入值判定結論。
- 概念修正二（期末上限）：概念筆記未定所需分數超過 100 的處理。SPEC 釘定以期末滿分 100 判定 impossible，不假設期末額外加分；已完成項目的額外加分（至多 200）則允許並警告。
- 概念修正三（剔除平手）：概念筆記未定 drop-lowest 平手規則。SPEC 釘定同分時先剔除權重較大者、再相同時列號較小者，並以 `drop-tie` 案例鎖定。
- 權重正規化：權重總和不必為 100，SPEC 釘定一律除以實際總和並警告，不把總和≠100 視為錯誤。

## 手算推導（先於重算）

記號：p＝項目百分比（精確值）、w＝權重（百分之一整數的比例計算以原權重值計，比例相同）；overall＝Σ(p×w)÷Σw；貢獻＝p×w÷Σw。期末模式：S＝Σ(p×w)（已完成）、Wc＝已完成權重總和、Wf＝期末權重、T＝Wc＋Wf、needed＝(target×T－S)÷Wf。

- `basic-weighted`：(90×20＋80×30＋70×50)÷100＝(1800＋2400＋3500)÷100＝77.00，C。貢獻 18／24／35。
- `points-style`：17÷20×100＝85.00；(85×40＋75×60)÷100＝79.00，C。貢獻 34／45。
- `points-repeating`：1÷3×100＝33.3333…，顯示 33.33、貢獻 33.3333，F。
- `weights-not-100`：(90×30＋60×30)÷60＝4500÷60＝75.00，C，警告 WEIGHTS_NOT_100。貢獻 2700÷60＝45、1800÷60＝30。
- `drop-lowest`：剔除 50 後 (80×25＋90×25＋100×25)÷75＝6750÷75＝90.00，A，保留權重總和 75 故警告。貢獻 2000÷75＝26.6667、2250÷75＝30、2500÷75＝33.3333。
- `drop-tie`：兩列同為 80，先剔除權重 30 的第 2 列。(80×10＋100×60)÷70＝6800÷70＝97.142857→97.14，A。貢獻 800÷70＝11.4286、6000÷70＝85.7143。
- `letter-boundary-89995`：17999÷20000×100＝89.995，未捨入＜90 故 B；顯示 half-up 為 90.00，跨越切點警告。貢獻 89.9950。
- `letter-boundary-8995`：89.95 顯示 89.95、B，不跨切點。
- `extra-credit`：(110×50＋90×50)÷100＝100.00，A，警告 EXTRA_CREDIT。貢獻 55／45。
- `single-f`：59.99＜60，F。
- `final-100-boundary`：S＝80×40＋90×20＝5000，Wc＝60，current＝83.3333→83.33（B）。needed＝(90×100－5000)÷40＝100.00，恰為 100 仍 achievable。max＝(5000＋4000)÷100＝90.00，min＝50.00。貢獻 3200÷60＝53.3333、1800÷60＝30。
- `final-mid`：S＝4200，needed＝(80×100－4200)÷40＝95.00，achievable、A。max＝82.00，min＝42.00。
- `final-impossible`：S＝3000，needed＝(90×100－3000)÷40＝150.00＞100，impossible。max＝70.00，min＝30.00。
- `final-secured`：S＝8000，needed＝(75×100－8000)÷20＝−25.00，already-secured，最低達標 0.00。max＝100.00，min＝80.00。
- `final-secured-zero`：S＝4000，needed＝(40×100－4000)÷50＝0，already-secured。max＝90.00，min＝40.00。
- `final-ceiling`：p＝200÷300×100＝66.6667，S＝10000÷3。needed＝(80×100－10000÷3)÷50＝280÷3＝93.3333…，精確顯示 93.33、最低達標 93.34（驗算：93.33 時總分 79.9983＜80，93.34 時 80.0033≥80）。current 66.67（D），max＝83.33，min＝33.33。貢獻 66.6667。
- `final-weights-not-100`：S＝2700，T＝50，needed＝(85×50－2700)÷20＝77.50，achievable、C，警告 WEIGHTS_NOT_100。max＝4700÷50＝94.00，min＝2700÷50＝54.00。
- 錯誤案例：`score-range` 200.01＞200→RANGE/percentScore/1；`earned-too-high` 201＞2×100→RANGE/pointsEarned/1；`zero-weight` 權重 0→RANGE/weightPercent/1；`drop-too-many` 剔除 2 等於項目總數 2→RANGE/dropLowest；`target-range` 100.01＞100→RANGE/targetPercent；`style-not-applicable` 百分比方式得分欄非空→NOT_APPLICABLE/pointsEarned/1；`first-error-order` mode「bogus」先錯→FORMAT/mode；`empty-components` 列數 0→EMPTY/components；`name-input-limit` 名稱 41 字元＞40→INPUT_LIMIT/name/1（容量先於文法）。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/grade-calculator.py`，依 SPEC 規則從零實作：欄位順序與容量檢查、百分之一整數解析、Fraction 精確運算、剔除排序（百分比升序、權重降序、列號升序）、字母切點交叉比較、half-up 以餘數兩倍比較、最低達標以整數向上取整）讀 fixtures.json 逐案深比對：core=26、controller=3（狀態案例依 SPEC userFlow 表核對其內嵌錯誤與核心結果一致）、total=29、fails=0。另以同一 script 驗證 SPEC「另測」列出的邊界：未捨入 90.00 恰為 A；89.999（得分 89999/100000）顯示 90.00 但為 B 且邊界警告；得分恰為滿分兩倍合法（200.00、EXTRA_CREDIT）；剔除同分同權重先剔除列號較小者；所需分數恰為 100.005（已完成 15999/20000、權重 50、期末 50、目標 90）精確顯示 100.01 且結論 impossible；`final-ceiling` 的 93.33／93.34 達標性驗算；51 列 ROW_LIMIT。皆與 SPEC 文字一致。手算值與重算全數一致，無手算錯誤需修正。fixtures.json JSON 有效。

## 範圍與格式檢查

- Scope 已區分 gpa-calculator（學分加權級分）與 percentage 類工具（單一百分比換算），以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/grade.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/grade-calculator/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同，文中量表切點（90／80／70／60）與 fixtures 的邊界案例（89.995、89.95、59.99）一致。
- 未跑任何登記／coordination 指令，未使用 git，未合併；本規格包由父代理以 GitHub API 發布並登記。
