# 號碼檢核碼驗證 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，明確不是獨立審查（NOT an independent review）。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。

## 來源查證（2026-12-21）

釘定來源一：ISO/IEC 7812-1:2017 Annex B 的 Luhn 公式。查核路徑：Wikipedia "Luhn algorithm" 條目（述明公式定義於 ISO/IEC 7812-1）與 Stripe 的 Luhn 演算法說明，兩者對下列規則一致：

- 最右一位是檢核碼；自右起偶數位置的數字加倍，加倍值大於 9 時減 9（等價於兩位數字相加）；全部貢獻值相加，總和能被 10 整除即通過。
- 產生檢核碼：對前段以加倍位置左移一位（即前段自右起奇數位置加倍）求和 s，檢核碼 = (10 − (s mod 10)) mod 10。
- 經典範例 79927398713：加倍位置的數字為 1、8、3、2、9，加倍後為 2、7、6、4、9，總和 7+9+9+4+7+6+9+7+7+2+3 = 70，通過；前段 7992739871 的 s = 67，檢核碼 3。
- 偵測能力：所有單一位錯誤皆可偵測；相鄰對調除 09↔90 外皆可偵測。

釘定來源二：IIN 前綴表。查核路徑：Baymard Institute 的卡號格式參考表（已含 Mastercard 2 系列 222100–272099）為主，並與 Slicker 的 card-number-format 表及另一個發表的 IIN 表交叉核對，三者對下列範圍一致：Visa 前綴 4（長度 13、16、19）；Mastercard 51–55 與 2221–2720（16 位）；American Express 34、37（15 位）；Discover 6011、644–649、65、622126–622925（16–19 位）；JCB 3528–3589（16–19 位）；UnionPay 62（16–19 位）；Diners Club 300–305、36、38、39（14–19 位）。

## 來源修正（概念筆記 vs 來源）

1. 概念筆記寫「JCB 35」；來源的 JCB 範圍是前 4 位 3528–3589，35 開頭但不在此範圍者（如 3590）不是 JCB。SPEC 依來源釘定 3528–3589，並在 tests 另測 3589／3590 邊界。
2. 概念筆記並列 Discover 與 UnionPay 62；來源顯示 Discover 的 622126–622925 落在 UnionPay 62 範圍內（聯名合作範圍）。SPEC 釘定比對順序：622126–622925 開頭者為 Discover，其餘 62 開頭者為 UnionPay，並以 `discover-622126` 與 `unionpay-62` 兩案鎖定。
3. 長度表各來源略有出入（Visa 有寫 13–19 連續範圍者、Discover 有僅寫 16 者、Diners 有僅寫 14 者）。SPEC 採多數近期表的離散／範圍值（Visa [13,16,19]、Discover 16–19、Diners 14–19）；卡別與長度僅為資訊性輸出，長度不符不影響 Luhn 判定，已在 scope 與 FAQ 揭露。
4. 概念筆記未定輸入文法與報告內容。SPEC 釘定：只接受 ASCII 數字與單一空格／連字號分組（全形數字回 NUMBER_FORMAT）；下載報告刻意只含遮罩號碼、不含完整 digits 與 digitSteps，避免把完整號碼寫入檔案。

## 手算推導（先手算，後重算）

加倍映射：0→0、1→2、2→4、3→6、4→8、5→1、6→3、7→5、8→7、9→9。自右起偶數位置加倍。以下逐案列貢獻值（由左至右）與總和；payloadSum 為前段以產生方式（自右奇數位置加倍）求得的和，檢核碼 = (10 − payloadSum mod 10) mod 10，且恆有總和 = payloadSum + 檢核碼。

- `classic-validate` 79927398713：貢獻 7,9,9,4,7,6,9,7,7,2,3，總和 70，通過。payloadSum：前段 7992739871 自右加倍 1,8,3,2,9 → 2,7,6,4,9，加未加倍的 7,9,7,9,7 = 67，檢核碼 3。
- `classic-invalid` 79927398710：貢獻同上惟末位 0，總和 67，mod 7，未通過；期望檢核碼 3、實際 0。
- `visa-test` 4242424242424242：偶數位置的 4 加倍為 8（8 個）、奇數位置的 2 不變（8 個），總和 64+16 = 80，通過。payloadSum：前段 15 位自右奇數位置的 4 加倍（7 個 8）加 2×7 = 78，檢核碼 2。卡別 Visa（前綴 4）、長度 16 符合。
- `visa-grouped-input`：空格移除後與 `visa-test` 相同，結果相同。
- `mastercard-2series` 2221000000000009：貢獻 4,2,4,1,0×11,9，總和 20，通過。payloadSum = 4+2+4+1 = 11，檢核碼 9。前 4 位 2221 落在 2221–2720 → Mastercard。
- `amex-15` 378282246310005：貢獻 3,5,8,4,8,4,2,8,6,6,1,0,0,0,5，總和 60，通過。payloadSum：前段自右奇數位置加倍得 0,0,6,8,4,4,5 加未加倍 1,6,2,8,8,3 = 55，檢核碼 5。前 2 位 37 → Amex，15 位以 4-6-5 分組。
- `discover-622126` 6221260000000000：貢獻 3,2,4,1,4,6,0×10，總和 20，通過；payloadSum = 20，檢核碼 0。前 6 位 622126 在 Discover 範圍內，依順序優先於 UnionPay。
- `unionpay-62` 6200000000000005：貢獻 3,2,0×13,5，總和 10，通過；payloadSum = 5，檢核碼 5。前 6 位 620000 不在 622126–622925 內 → UnionPay。
- `jcb-3528` 3528000000000007：貢獻 6,5,4,8,0×11,7，總和 30，通過；payloadSum = 23，檢核碼 7。前 4 位 3528 為 JCB 下限。
- `diners-14` 30000000000004：貢獻 6,0×12,4，總和 10，通過；payloadSum = 6，檢核碼 4。前 3 位 300 → Diners，14 位以 4-6-4 分組。
- `generate-classic` 前段 7992739871：payloadSum 67（同 classic 手算），檢核碼 3，完整號碼 79927398713，總和 70。
- `generate-odd-payload` 前段 12345：自右加倍 5→1、3→6、1→2，未加倍 4、2，payloadSum = 1+4+6+2+2 = 15，檢核碼 5，完整號碼 123455（貢獻 2,2,6,4,1,5，總和 20）。
- `generate-even-payload` 前段 1234：自右加倍 4→8、2→4，未加倍 3、1，payloadSum = 16，檢核碼 4，完整號碼 12344（貢獻 1,4,3,8,4，總和 20）。
- `generate-zero` 前段 0：加倍 0→0，payloadSum 0，檢核碼 0，完整號碼 00，總和 0。
- `visa-19` 4000000000000000006：首位 4 在位置 19（奇數）不加倍、末位 6，總和 10，通過；payloadSum = 4，檢核碼 6。19 位為 Visa 預期長度。
- `brand-length-mismatch` 42424242424242：貢獻 8,2 交替各 7 個，總和 70，通過；payloadSum = 68，檢核碼 2。前綴 4 → Visa，但 14 不在 [13,16,19]，lengthMatchesBrand false。
- `transposition-09-90` 901：貢獻 9,0,1，總和 10，通過。對照 091：貢獻 0,9,1，總和亦 10；09 與 90 的貢獻同為 9，故對調不可偵測。payloadSum（前段 90）= 9，檢核碼 1。
- 錯誤案例依 SPEC 驗證順序逐項手推：`4242a4242` 含字母 → NUMBER_FORMAT/number；驗證 `4` 僅 1 位 → RANGE/number；38 個 `1` raw 超過 37 → INPUT_LIMIT/number（容量先於位數範圍）；空字串 → EMPTY/number；模式 `check` → ENUM/mode；全形數字 `４２４２` 非 ASCII → NUMBER_FORMAT/number。
- 遮罩手算：11 位取前 6＋•×1＋後 4（799273•8713）；16 位前 6＋•×6＋後 4；15 位 •×5；14 位 •×4；19 位 •×9；6 位 •×2＋後 4（••3455）；5 位 •×1＋後 4（•2344）；3 位與 2 位全遮（•••、••）。

## 獨立重算

以 Python 從零實作 SPEC 的驗證順序、文法、Luhn 貢獻與檢核碼產生、卡別順序比對、遮罩與分組（整數運算），逐案深比對 fixtures 的 expected：core=23、fails=0（腳本 `luhn-validator.py`，存於規格目錄外）。手算與重算全數吻合，無手算錯誤需修正。另做性質檢查（不產生 expected）：所有成功案例滿足總和 = payloadSum + 檢核碼；通過案例逐位改成任一其他數字後皆未通過（單一位錯誤全偵測）；generate 產生的完整號碼再以 validate 驗證皆通過；遮罩報告物件序列化後不含完整 digits。性質檢查失敗數 0。3 個 controller 案例為狀態案例，依 SPEC userFlow 狀態表核對（dirty 撤銷下載、cancel 後晚到結果不復活、replace 後保留新錯誤），未由核心重算覆蓋。

## 其他核對

- 八節齊全：goal、scope、userFlow、inputsOutputs、implementation、acceptance（九面向預宣告）、tests、handoff。
- 實作路徑全為 `public/js/` 版面（core/controller/DOM 分層），無舊版路徑；BRIEF 路徑為實際 `docs/specs/luhn-validator/`。
- disclaimerZh / disclaimerEn 在 SPEC 結果形狀、userFlow 結果區、FAQ 與 fixtures 逐字一致（SPEC 內各出現 3 處、已程式驗證）；正文所有數字（總和 70、加倍映射、IIN 範圍與長度、位數界線 2–19／1–18、raw 上限 37）與釘定規則逐項相同，無互相矛盾的數字。
- fixtures 僅用公開測試號碼（4242424242424242、378282246310005）與合成數字（79927398713 經典範例、2221000000000009 等），無真實卡號。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，九面向分數皆 null。未固定候選或未獨評前不計 ready。
