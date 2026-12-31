# 文字大小寫轉換 — 作者檢查 / Author Check

本文件為作者自查，**不是獨立審查**。產品九面向皆 NOT_RUN。

## 規則查核（2026-12-21）

- 大小寫映射的權威定義為 Unicode 預設大小寫轉換（Unicode Default Case Conversion）：與地區無關、含上下文規則（Final_Sigma：Σ 在詞尾轉 ς）與完整映射（ß→SS、İ→i 加 U+0307）。SPEC 釘定 ECMAScript 不帶 locale 的 `toUpperCase()`／`toLowerCase()` 語義，並明文禁止 `toLocaleUpperCase`／`toLocaleLowerCase`，土耳其語 i 規則列為非目標。
- 概念修正一（詞首大寫用大寫映射而非 titlecase 映射）：Unicode 另有 titlecase 映射（ǆ→ǅ、ß→Ss），但 ECMAScript 只有大寫／小寫 API。SPEC 釘定 `capWord` 使用大寫映射（ǆ→Ǆ、ß→SS），並以 `title-digraph` 案例鎖定，避免 builder 依其他語言的 titlecase 慣例實作。
- 概念修正二（整詞先小寫再詞首大寫）：若逐字小寫後再大寫首字，`ΟΔΟΣ` 會得到 `Οδοσ`（Σ 單獨小寫為 σ）；整詞小寫先行可保留 Final_Sigma 上下文得到 `Οδος`。SPEC 釘定整詞小寫先行，`title-sigma-word` 鎖定此行為。
- 概念筆記未定小詞清單與句子邊界，SPEC 釘定為產品慣例：小詞 27 個（a、an、and、as、at、but、by、for、from、in、into、nor、of、off、on、onto、or、over、per、so、the、to、up、upon、via、with、yet），首尾詞豁免；句子邊界為句末標點（. ! ? 。 ！ ？）加收尾字元後接空白，`e.g.` 第一句點不構成邊界、`3.14` 小數點不構成邊界，皆在 SPEC 與 FAQ 明示，AP／Chicago 等風格差異以免責聲明揭露。
- 分詞決策（作者釘定）：詞內撇號僅在前為字母／結合標記、後為字母時成立（`don't` 一詞、`dogs'` 尾撇號為分隔符、`'tis` 首撇號為分隔符）；字母與數字間不切分，但數字後接大寫字母切分（`2Fast`→`2`／`Fast`）；縮寫邊界採「大寫前接大寫且後接小寫則切分」（`XMLHttp`→`XML`／`Http`、`ABc`→`A`／`Bc`）；Lo（含 CJK）不觸發切分（`hello世界Test` 一詞）；CJK 連續字元視為一詞，不做字典斷詞。
- 交替大小寫（aLtErNaTiNg）與反轉大小寫列為非目標：起始字母慣例各工具不一且用途低，SPEC 明示排除，`toggle` 以 FORMAT 拒絕並有案例鎖定。

## Python／JS 大小寫分歧查核

重算 script 以 Python 實作，查核與 SPEC（ECMAScript 語義）的分歧如下：

- Python `str.upper()`／`str.lower()` 實作 Unicode 預設大小寫轉換，含 Final_Sigma、ß→SS、İ→i̇，與 JS `toUpperCase()`／`toLowerCase()` 在全部 fixtures 輸入上一致（作者以 Node 與 Python 對 `ΟΔΟΣ`、`ΟΣ`、`Σ`、`straße`、`ß`、`İSTANBUL`、`ǆenana`、`ǅ`、`Ǆ` 逐一比對，upper／lower 全數相同）。
- Python `str.title()`／`str.capitalize()` 使用 Unicode titlecase 映射（ǆ→ǅ、ß→Ss），且 `title()` 另以撇號為詞界（`they're`→`They'Re`），與 SPEC 釘定的大寫映射及詞內撇號規則皆分歧。重算 script 因此不使用 `title()`／`capitalize()`：`cap_word` 先整詞 `lower()`，再對第一個有大小寫的 code point 單獨 `upper()`，與 SPEC 一致；`title-digraph` 案例（ǆ→Ǆ）即為此分歧的鎖定案例。
- Unicode 版本差異：本機 Python 的 unicodedata 為 15.0.0、Node 為 17.0。fixtures 使用的映射（希臘文 sigma、ß、İ、拉丁 digraph）皆為長期穩定映射，兩版本結果相同；SPEC 明示 fixtures 只使用跨版本穩定映射，實作以執行環境的 Unicode 預設映射為準。
- 字元分類：重算以 `unicodedata.category` 實作 SPEC 的類別定義；JS 實作須用 Unicode property escapes（`\p{Lu}` 等），SPEC 已明示不得用 ASCII 範圍冒充。重算的 UTF-16 單位數以 code point 是否大於 U+FFFF 計算（星平面計 2），不成對 surrogate 以 U+0000–U+FFFF 範圍內的 D800–DFFF code point 偵測（Python json 將成對 surrogate 合併為單一 code point、不成對者保留，與 JS 的 UTF-16 檢視等價）。

## 手算推導（先於重算）

記號：words 依分詞演算法（詞首字母／數字、撇號規則、駝峰邊界）；cap＝整詞小寫後大寫第一個有大小寫字母；字元數以 code point 計。

- `basic-title`：words＝the,quick,brown,fox,jumps,over,the,lazy,dog（9）；over、the 為中間小詞→小寫，其餘 cap→`The Quick Brown Fox Jumps over the Lazy Dog`；字元數 3+1+5+1+5+1+3+1+5+1+4+1+3+1+4+1+3＝43。
- `title-first-last-minor`：words＝of,mice,and,men；of 為首詞→Of、and 中間小詞→and、men 尾詞→Men→`Of Mice and Men`；字元數 15。
- `title-hyphen-minor`：連字號為分隔符，words＝mother,in,law,of,the,bride（6）；in、of、the 為中間小詞→`Mother-in-Law of the Bride`；字元數 6+1+2+1+3+1+2+1+3+1+5＝26（初稿誤算 27，重算抓出後更正為 26）。
- `title-sigma-word`：lower(`ΟΔΟΣ`)＝`οδος`（Σ 在詞尾→ς），cap 首字 ο→Ο→`Οδος`。
- `title-digraph`：lower(`ǆenana`)＝`ǆenana`，首字 ǆ 大寫映射→Ǆ→`Ǆenana`（非 titlecase 的 ǅ）。
- `title-apostrophe`：words＝don't,look,back（撇號前 n 後 t 皆字母→詞內）；cap→`Don't Look Back`；字元數 15。
- `title-cjk`：words＝你好，world，世界；CJK 無有大小寫字母→原樣，world→World→`你好 World 世界`；字元數 11。
- `uppercase-basic`：整段大寫→`HELLO, WORLD!`；words＝Hello,World；字元數 13。
- `uppercase-eszett`：ß→SS，`straße`（6）→`STRASSE`（7）。
- `uppercase-separators`：words＝a,b,c,d；整段大寫保留底線與連字號→`A_B-C D`；字元數 7。
- `lowercase-sigma`：整段小寫，Σ 詞尾→ς→`οδος`。
- `lowercase-dotted-i`：İ→i+U+0307（2 個 code point），`İSTANBUL`（8）→`i̇stanbul`（9）。
- `sentence-basic`：整段小寫後掃描：首字 h→H；`.` 後空白→邊界，h→H；`?` 後空白→邊界，f→F→`Hello world. How are you? Fine!`；words 6；字元數 31。
- `sentence-cjk-terminal`：`你好。hello world`：你、好為 Lo 不消耗句首大寫；`。` 為句末標點，其後 h 為其他字元→pending 清除但 expectCap 仍為 true→H→`你好。Hello world`；words＝你好，hello,world；字元數 14。
- `camel-acronym`：`XMLHttpRequest`：H 前 p＝M（Lu）後 n＝t（Ll）→切分；R 前 p＝p（Ll）→切分→words＝XML,Http,Request→xml+Http+Request＝`xmlHttpRequest`；字元數 14。
- `camel-apostrophe`：words＝don't,stop；去撇號→dont+Stop＝`dontStop`；字元數 10→8。
- `camel-digit-word`：words＝version,2,final→version+2+Final＝`version2Final`；字元數 15→13。
- `camel-api-version`：words＝API,v2,docs→api+V2（v 為第一個有大小寫字母）+Docs＝`apiV2Docs`；字元數 11→9。
- `camel-cjk`：words＝hello，世界，test→hello+世界（無有大小寫字母原樣）+Test＝`hello世界Test`；字元數 13→11。
- `pascal-snake-input`：words＝snake,case,name→`SnakeCaseName`；字元數 15→13。
- `pascal-digit-prefix`：words＝2fast,4u；cap：2fast 第一個有大小寫字母 f→F→2Fast；4u→4U→`2Fast4U`；字元數 8→7。
- `snake-camel-input`：words＝camel,Case,Name→小寫底線連接→`camel_case_name`；字元數 13→15。
- `screaming-kebab-input`：words＝kebab,case,name→`KEBAB_CASE_NAME`；字元數 15。
- `kebab-title-input`：words＝Hello,World→`hello-world`；字元數 11。
- `whitespace-only`：三個空格皆分隔符→words＝[]、snake 結果為空字串；字元數 3→0。
- `max-text-uppercase`：`a`×10,000 恰等於上限合法→`A`×10,000，words＝[`a`×10,000]（長字面量以機械方式展開寫入 fixtures，預期結果為手算：單詞、全大寫、字元數 10,000）。
- 錯誤案例：`empty-text`→EMPTY/text；`invalid-transformation`「toggle」→FORMAT/transformation；`first-error-order` transformation 先錯→FORMAT/transformation（text 空白未及檢查）；`text-input-limit` 10,001＞10,000→INPUT_LIMIT/text（長字面量同上機械展開）；`unicode-surrogate` 不成對 surrogate→UNICODE/text。

## 獨立重算

以獨立 Python script（`build7/api-work/recalc/text-case-converter.py`，依 SPEC 規則從零實作：Unicode 類別分詞與駝峰邊界、整詞小寫後詞首大寫、小詞清單、句子狀態機、UTF-16 單位與 surrogate 檢查）讀 fixtures.json 逐案深比對：core=31、controller=3（狀態案例依 SPEC userFlow 表核對）、total=34、fails=0。另以同一 script 驗證 SPEC「另測」列出的邊界：`ABc` 的 camel 為 `aBc`、`dogs'` 的 title 為 `Dogs'`、`'tis` 的 title 為 `'Tis`、`e.g. this works` 的 sentence 為 `E.g. This works`、`3 dogs. 4 cats` 的 sentence 為 `3 Dogs. 4 Cats`、`a😀b` 的 snake 為 `a_b`、`hello世界Test` 為一詞，皆與 SPEC 文字一致。重算首跑抓出一處手算字元數錯誤（`title-hyphen-minor` 初稿 27、正確 26），已更正 fixtures 並重跑全數通過。fixtures.json JSON 有效。

## 範圍與格式檢查

- Scope 已區分 word-frequency（詞頻統計）、placeholder-text（佔位文字產生）與 slug／URL 產生類工具（音譯與非 ASCII 移除），皆以 slug 區分、未杜撰連結。
- 第六輪 errata 修正：實作路徑全為 handbook 的 `public/js/` 版面（`public/js/core/text-case.mjs`、`public/js/controller.mjs`、`public/js/app.js`、`public/js/worker-handler.mjs`），未使用舊版路徑；BRIEF 路徑為實際路徑 `docs/specs/text-case-converter/`；disclaimerZh/disclaimerEn 在 SPEC inputsOutputs、FAQ 與報告形狀逐字相同（程式驗證 SPEC 內各出現 2 處、fixtures 全數一致），文中數字（小詞 27 個、text 上限 10,000、transformation 上限 32、九種轉換）與 fixtures 的邊界案例一致。
- 未跑任何登記／coordination 指令，未使用 git，未合併；本規格包由父代理以 GitHub API 發布並登記。
