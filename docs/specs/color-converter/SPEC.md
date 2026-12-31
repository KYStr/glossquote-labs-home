# 顏色格式轉換 / Color Converter

**DRAFT_FOR_INDEPENDENT_DOCUMENT_REVIEW** · `spec-color-converter-20261130` · 2026-11-30 · v1

[個別任務簡報](BRIEF.md) · [字面案例](fixtures.json) · [作者檢查](AUTHOR-CHECK.md)

## goal

使用者在桌面或手機上把一個 sRGB 顏色在 HEX、RGB、HSL、HSV 與 CSS 命名色之間轉換：貼上設計稿給的 `#3366cc`，拿到可直接貼進 CSS 的 `hsl(220 60% 50%)`；或把調色盤的 HSL 值換回 HEX 給工程師。轉換必須可手算複核、捨入規則固定，且把輸出再貼回本工具換算時 RGB 值不漂移（往返保證見 inputsOutputs）。

- 桌面。整理設計 token 時，把一組 HEX 批次核對成 HSL，確認色相與明度分級。
- 行動。收到「用 rebeccapurple」的需求時，立刻查出它的 HEX 與 RGB。

成功結果是同一顏色的全部格式表示（HEX、RGB、HSL、HSV、命名色比對）與色票預覽，全部可由使用者依本文釘定的公式手算複核。資料只保留在目前頁面草稿。

## scope

固定模型：sRGB 色彩空間內的格式轉換。換算公式依 W3C CSS Color Module Level 4（2025-04-24 Candidate Recommendation Draft，2026-12-21 查核原文）的 sRGB 與 HSL 定義：§5.1 rgb()/rgba()、§5.2 HEX 記法、§6.1 命名色表、§6.3 transparent、§7 hsl()/hsla()、§7.1 HSL→sRGB、§7.2 sRGB→HSL、§4.2 alpha、§4.3 hue。HSV 不在 CSS Color 4 內，採用標準 HSV 圓柱模型公式（C = V×S、X = C×(1−|H′ mod 2 − 1|)、m = V−C，H′ = H/60，六扇區對應與 HSL 相同），hsv() 函式寫法為本工具自訂、仿 hsl() 文法（見 inputsOutputs）。

內部正準顏色固定為 8 位元 RGBA：red、green、blue 為 0–255 整數，alpha 量化為 0–255 位元組（alphaByte）。所有輸入先轉成正準顏色，再由正準顏色產生全部輸出；因此輸出 HSL/HSV 一律由量化後的 RGB 重算，可能與輸入的 HSL/HSV 小數有量化差異（例如輸入 `hsl(359.5 100% 50%)` 輸出色相 359.53）。

五種輸入格式（inputFormat）：

- `hex`：`#RGB`、`#RGBA`、`#RRGGBB`、`#RRGGBBAA`（CSS Color 4 §5.2；三位與四位為逐位複寫展開，如 #123 = #112233）。
- `rgb`：逗號式 `rgb(r, g, b)` / `rgba(r, g, b, a)` 與空白式 `rgb(r g b)` / `rgb(r g b / a)`；通道為 0–255 數字或 0–100% 百分比。
- `hsl`：逗號式與空白式 hsl()/hsla()；色相為角度數值（可帶 `deg` 後綴），飽和度與明度為百分比。
- `hsv`：本工具自訂 hsv()/hsva()，文法同 hsl；明度欄位為 value。
- `named`：CSS 命名色（148 個，表列於 inputsOutputs）與 `transparent`。

輸出：HEX（六位、八位與可縮寫時的短式）、RGB（空白式與逗號式）、HSL（空白式與逗號式）、HSV、色相與各百分比的固定小數位字串、alpha 位元組與百分比、命名色精確比對（同值多名全列）、色票預覽（alpha 以棋盤格襯底呈現，不做 alpha 合成計算）。

與 CSS 的刻意差異（皆在 FAQ 揭露，理由是轉換工具應讓使用者看見輸入錯誤而非默默改值）：

- CSS 對超出範圍的值（rgb 通道、alpha、負飽和度）在解析時 clamp；本工具回 RANGE 錯誤，不 clamp。
- CSS 色相接受 deg/grad/rad/turn 角度單位；本工具只接受度數值與 `deg` 後綴（grad/rad/turn 回 FORMAT），以維持精確有理數運算。
- CSS 空白式 rgb() 允許數字與百分比通道混用；本工具回 MIXED_COMPONENTS。
- CSS 把換算產生的無效色相（powerless hue）序列化為 `none`；本工具輸出數值 0.00 並以 hueDefined=false 標示，方便複製貼上。
- CSS 現代語法允許 alpha 超出 8 位元精度；本工具把 alpha 量化為位元組（與 HEX 八位式一致），alpha 0.5 輸出為位元組 128、百分比 50.20%。

非目標：其他色彩空間（HWB、Lab、LCH、OKLab、OKLCH、Display P3 等）、CMYK 與印刷分色、alpha 合成（把半透明色疊到指定背景算出不透明色）、漸層產生、色票擷取（圖片取色）、相對顏色語法與 calc()、`none` 缺值語法、currentcolor 與系統色。

與近似工具的差異（本 checkout 無下列規格檔，僅以 slug 區分、不杜撰連結）：

- `contrast-checker` 計算 WCAG 對比比；本工具不算對比，只做格式轉換。
- `gradient` 類工具產生漸層色票；本工具只轉換單一顏色。
- `color-palette` 類工具產生配色組合；本工具不產生新顏色，只轉換輸入的顏色。

判定規則由本文定義，無線上資料或外部服務依賴。

## userFlow

採 Gloss Tools Product App。遵守設計系統的 paper/ink、間距、焦點和斷點。寬版以輸入與結果相鄰，結果擁有最多空間。窄版依輸入、主操作、狀態、結果直排。首屏見主工作和常用設定，詳細格式用一層 disclosure。

- 欄位「輸入格式 / Input format」：選項「HEX」「RGB」「HSL」「HSV」「命名色 / Named color」。
- 欄位「顏色文字 / Color text」：單行文字欄，依所選格式輸入（範例：`#3366cc`、`rgb(51 102 204)`、`hsl(220 60% 50%)`、`hsv(220 75% 80%)`、`rebeccapurple`）。
- 「轉換顏色 / Convert color」是主要操作。「載入範例 / Load example」填入 [fixtures.json](fixtures.json) 第一個合成案例（`hex-3366cc`），明示範例並等待手動執行。
- 結果先顯示色票（alpha<255 時以棋盤格襯底）與 HEX，再列 RGB、HSL、HSV、命名色比對與各百分比數值；每個文字表示可手動選取複製。成功才顯示「下載報告 / Download report」。結果區固定顯示免責聲明：「本工具依 CSS Color Module Level 4 的 sRGB 換算規則把顏色在 HEX、RGB、HSL 與 HSV 之間轉換，僅供設計與開發參考；螢幕、印表機與色彩設定檔會影響實際呈現，正式輸出請以目標裝置的校色結果為準。」 / "This tool converts colors between HEX, RGB, HSL and HSV using the sRGB conversion rules of CSS Color Module Level 4, for design and development reference only; screens, printers and color profiles affect the actual appearance, so rely on the target device's calibrated output for final work." 文字可手動選取。

| 狀態 | 操作與結果 |
| --- | --- |
| empty | 初載／重設，無結果，提示輸入或載入範例。 |
| dirty | 任一輸入改變，立即撤銷舊結果和下載。顯示「輸入已變更，請重新執行 / Input changed. Run again.」。 |
| busy | 明確執行時處理快照，顯示「處理中 / Working」及「取消 / Cancel」。無下載。編輯終止舊工作並回 dirty。 |
| success | 報告對應目前快照，含色票與全部格式表示。 |
| error | 保留草稿，沒有結果。顯示本地化錯誤與欄位。只有提交失敗才移焦首錯欄。 |
| cancelled | 保留草稿，終止並告知「已取消，可重新執行 / Cancelled. You can run again.」。舊結果仍無效。 |

「重設 / Reset」停止工作，復原預設 `{"inputFormat":"hex","colorText":"#3366cc"}` 並聚焦首欄。標籤不可只用 placeholder。用 aria-busy 和 polite 回報狀態，以 aria-describedby/aria-errormessage 連結錯誤。語言連結旁揭露切語或離頁會失去草稿。沒有登入或權限要求。頁面載入後可離線計算，Worker 失敗保留草稿供重試。

## inputsOutputs

核心 `run(input)` 為同步純資料轉換。參數含下列確切欄位的普通物件，只讀 own data。未知、缺欄、錯型別、accessor 皆 SCHEMA，field,row=null。JSON fixture 即介面。

- `inputFormat`：列舉字串，僅 `"hex"`、`"rgb"`、`"hsl"`、`"hsv"`、`"named"`，raw 最多 16 單元。預設 `"hex"`。
- `colorText`：顏色文字字串，raw 最多 64 單元。預設 `"#3366cc"`。

欄位順序：`inputFormat` → `colorText`。整份失敗回 `{ok:false,error:{code,field,row}}`，field 為欄位名或 null，row 恆為 null。成功僅為 `{ok:true,result}`。資源或 Worker 失敗用固定 INTERNAL/WORKER_ERROR，不回傳堆疊。

空白規則：colorText 先去除頭尾的 U+0020 空格（僅此字元）；去除後為空字串回 EMPTY。函式內部的空白分隔僅認 U+0020；其他空白或控制字元視為一般字元，會使對應文法失敗。函式名與 `deg` 後綴、HEX 字母、命名色皆 ASCII 大小寫不敏感。

數字文法（所有數字元件共用，逐字釘定）：`^[+-]?([0-9]{1,6}(\.[0-9]{1,6})?|\.[0-9]{1,6})$`。不接受指數記法、`5.`、千分位逗號或底線；不符回 FORMAT。

驗證順序：

1. 容量：`inputFormat` raw 長度超過 16 → INPUT_LIMIT（field=inputFormat）；`colorText` 超過 64 → INPUT_LIMIT（field=colorText）。
2. surrogate：任一欄含不成對 surrogate → UNICODE（依欄位順序）。
3. `inputFormat`：空字串 EMPTY；不在列舉內 ENUM。
4. `colorText` 去除頭尾空格後為空 → EMPTY。
5. 依格式解析（錯誤 field 皆為 colorText）：
   - hex：須符合 `^#[0-9a-fA-F]+$` 且總長為 4、5、7 或 9（即 3、4、6、8 位數）；否則 HEX_FORMAT。
   - named：須符合 `^[A-Za-z]+$`，否則 NAME_FORMAT；轉小寫後查表，`transparent` 為特例（0,0,0,0），不在 148 表內回 UNKNOWN_NAME。
   - rgb/hsl/hsv：先查函式結構，失敗回 SYNTAX；再逐元件查數字文法，失敗回 FORMAT；rgb 三通道數字/百分比混用回 MIXED_COMPONENTS；數值超出範圍回 RANGE（檢查順序：結構 → 全部元件文法 → 混用 → 逐元件範圍）。

函式結構（rgb/hsl/hsv 共用，逐字釘定）：文字須為 `名稱(主體)`，名稱依格式：rgb 接受 `rgb`/`rgba`，hsl 接受 `hsl`/`hsla`，hsv 接受 `hsv`/`hsva`（大小寫不敏感）；名稱不符或缺少括號回 SYNTAX。主體同時含逗號與斜線回 SYNTAX。

- 逗號式：主體以逗號切為 3 或 4 段，每段去除頭尾空格後不可為空；段數不符或有空段回 SYNTAX。前 3 段為元件，第 4 段（若有）為 alpha。
- 空白式：主體若含斜線，以第一個斜線分為左右；右側去除頭尾空格後為 alpha，空字串或再含斜線回 SYNTAX。左側以空格切分（連續空格視為一個分隔），非空段須恰為 3 段，否則 SYNTAX。

元件規則：

- rgb 通道：以 `%` 結尾者為百分比元件，否則為數字元件。三通道須同類，混用回 MIXED_COMPONENTS。百分比值須在 0–100，通道值 = 值×255/100；數字值須在 0–255，通道值 = 值本身。通道整數 = 通道值 half-up 進位（.5 進位，如 127.5 → 128）。範圍檢查在進位前以原始值判定（255.4 回 RANGE）。
- 色相：數字文法後可直接接 `deg`（大小寫不敏感，`120deg` 合法；`120 deg` 因多一段回 SYNTAX）。絕對值超過 360000 回 RANGE。其餘角度正規化至 [0, 360)：h = 值 mod 360（負值加 360 的倍數，如 −120 → 240；360 → 0）。
- 百分比元件（hsl 的 S、L 與 hsv 的 S、V）：數字文法後可有可無 `%`，數值皆以百分比點計；須在 0–100，否則 RANGE。不 clamp（CSS 對負飽和度 clamp 至 0，本工具回 RANGE）。
- alpha：數字（0–1）或百分比（0–100%），超出回 RANGE；alphaByte = half-up(alpha×255)。未提供 alpha 時 alphaByte = 255。

換算（全程精確有理數運算；捨入僅在下述輸出點以 half-up 套用）：

1. HEX：每位數字 d 展開為 d×17（三/四位式）；每兩位為一位元組（六/八位式）。第四位元組（若有）為 alphaByte。
2. HSL→RGB（CSS Color 4 §7.1 的等價扇區式）：C = (1 − |2L − 1|) × S；H′ = H/60；X = C × (1 − |H′ mod 2 − 1|)；m = L − C/2。依 H′ 扇區取 (R′,G′,B′)：[0,1)→(C,X,0)；[1,2)→(X,C,0)；[2,3)→(0,C,X)；[3,4)→(0,X,C)；[4,5)→(X,0,C)；[5,6)→(C,0,X)。通道 = half-up((分量 + m) × 255)。
3. HSV→RGB：C = V × S；X、扇區同上；m = V − C；通道同上。
4. RGB→HSL（CSS Color 4 §7.2）：令 M = max(R,G,B)、m0 = min(R,G,B)、Δ = M − m0（皆為 0–255 整數）。L = (M + m0)/510。Δ = 0 時 S = 0 且色相未定義；否則 S = Δ/(255 − |M + m0 − 255|)，色相依最大值通道（同值時依 R、G、B 順序判定，邊界值相同）：M=R 時 H = 60×(((G−B)/Δ) mod 6)；M=G 時 H = 60×((B−R)/Δ + 2)；M=B 時 H = 60×((R−G)/Δ + 4)。
5. RGB→HSV：V = M/255；S = Δ/M（M = 0 時 S = 0）；色相同上。

輸出捨入（half-up，僅輸出時套用，中間值不捨入）：

- `hueDeg`：色相小數 2 位字串，範圍 [0.00, 359.99]；捨入結果為 360.00 時寫 0.00。色相未定義（Δ = 0）時寫 "0.00" 且 hueDefined=false。
- `hslSaturationPercent`、`hslLightnessPercent`、`hsvSaturationPercent`、`hsvValuePercent`：百分比小數 4 位字串（如 "50.1961"）。
- `alphaPercent`：alphaByte×100/255，小數 2 位字串。
- 文字表示中的小數：先以固定位數（色相 2 位、百分比 4 位、alpha 小數 4 位）half-up，再去除尾隨 0 與尾隨小數點（如 60.0000 → "60"、0.5020 → "0.502"）。alpha 小數 = alphaByte/255。

往返保證：由任一 8 位元 RGB 出發，取本工具輸出的 hueDeg（2 位）與 HSL/HSV 百分比（4 位）重新輸入換算，必得原 RGB。證明概要：色相誤差 ≤0.005 度、百分比誤差 ≤0.00005%（即分數 5×10⁻⁷）；重建通道誤差 ≤ |Δm| + max(|ΔC|, |ΔX|) ≤ 8.6×10⁻⁵（分數），乘 255 約 0.022 < 0.5，故 half-up 必還原原整數。HSV 同理。alpha 以位元組為正準，往返恆等。此保證不涵蓋 HSL/HSV 輸入的量化（輸入先量化為 RGB，輸出由 RGB 重算）。

結果 `{inputFormat, inputText, red, green, blue, alphaByte, alphaPercent, hex, hexAlpha, hexShort, hexShortAlpha, rgbText, rgbLegacyText, hslText, hslLegacyText, hsvText, hueDeg, hueDefined, hslSaturationPercent, hslLightnessPercent, hsvSaturationPercent, hsvValuePercent, namedColor, namedMatches, isAchromatic, disclaimerZh, disclaimerEn}`：

- `inputText`：去除頭尾空格後的輸入文字（保留原大小寫）。
- `hex`：`#rrggbb` 小寫。`hexAlpha`：`#rrggbbaa` 小寫（恆輸出）。
- `hexShort`：三位元組皆為重複數字位元組（高低半位元組相同，如 0x33、0x00、0xff）時輸出 `#rgb`，否則 null。`hexShortAlpha`：四位元組（含 alpha）皆重複數字時輸出 `#rgba`，否則 null。注意 0x80 的高低半位元組為 8 與 0，不可縮寫（#888 是 136,136,136，不是 128,128,128）。
- `rgbText`：`rgb(R G B)`；alphaByte<255 時 `rgb(R G B / A)`，A 為 alpha 小數。`rgbLegacyText`：不透明時 `rgb(R, G, B)`，否則 `rgba(R, G, B, A)`。
- `hslText`：`hsl(H S% L%)`（alpha<255 時加 ` / A`）；`hslLegacyText`：不透明時 `hsl(H, S%, L%)`，否則 `hsla(H, S%, L%, A)`。`hsvText`：`hsv(H S% V%)`（alpha<255 時加 ` / A`），為本工具自訂寫法，非 CSS 函式。
- `namedMatches`：精確比對的命名色清單（字母序）。RGBA 恰為 (0,0,0,0) 時為 ["transparent"]；alphaByte=255 且 RGB 與表中某色相同時列出全部同值名稱（如 #808080 → ["gray","grey"]、#00ffff → ["aqua","cyan"]）；其餘為 []。`namedColor` 為清單第一個或 null。
- `isAchromatic`：R=G=B 時 true。

disclaimerZh 與 disclaimerEn 逐字如下，結果區、FAQ 與報告三處完全一致：

- disclaimerZh：「本工具依 CSS Color Module Level 4 的 sRGB 換算規則把顏色在 HEX、RGB、HSL 與 HSV 之間轉換，僅供設計與開發參考；螢幕、印表機與色彩設定檔會影響實際呈現，正式輸出請以目標裝置的校色結果為準。」
- disclaimerEn："This tool converts colors between HEX, RGB, HSL and HSV using the sRGB conversion rules of CSS Color Module Level 4, for design and development reference only; screens, printers and color profiles affect the actual appearance, so rely on the target device's calibrated output for final work."

命名色表（CSS Color 4 §6.1，2026-12-21 查核原文；共 148 名、139 個相異顏色，九組同值別名：aqua/cyan、fuchsia/magenta 與七組 gray/grey 拼法）。格式為 `名稱:#rrggbb`，字母序：

```text
aliceblue:#f0f8ff antiquewhite:#faebd7 aqua:#00ffff aquamarine:#7fffd4 azure:#f0ffff beige:#f5f5dc bisque:#ffe4c4 black:#000000 blanchedalmond:#ffebcd blue:#0000ff blueviolet:#8a2be2 brown:#a52a2a burlywood:#deb887 cadetblue:#5f9ea0 chartreuse:#7fff00 chocolate:#d2691e coral:#ff7f50 cornflowerblue:#6495ed cornsilk:#fff8dc crimson:#dc143c cyan:#00ffff darkblue:#00008b darkcyan:#008b8b darkgoldenrod:#b8860b darkgray:#a9a9a9 darkgreen:#006400 darkgrey:#a9a9a9 darkkhaki:#bdb76b darkmagenta:#8b008b darkolivegreen:#556b2f darkorange:#ff8c00 darkorchid:#9932cc darkred:#8b0000 darksalmon:#e9967a darkseagreen:#8fbc8f darkslateblue:#483d8b darkslategray:#2f4f4f darkslategrey:#2f4f4f darkturquoise:#00ced1 darkviolet:#9400d3 deeppink:#ff1493 deepskyblue:#00bfff dimgray:#696969 dimgrey:#696969 dodgerblue:#1e90ff firebrick:#b22222 floralwhite:#fffaf0 forestgreen:#228b22 fuchsia:#ff00ff gainsboro:#dcdcdc ghostwhite:#f8f8ff gold:#ffd700 goldenrod:#daa520 gray:#808080 green:#008000 greenyellow:#adff2f grey:#808080 honeydew:#f0fff0 hotpink:#ff69b4 indianred:#cd5c5c indigo:#4b0082 ivory:#fffff0 khaki:#f0e68c lavender:#e6e6fa lavenderblush:#fff0f5 lawngreen:#7cfc00 lemonchiffon:#fffacd lightblue:#add8e6 lightcoral:#f08080 lightcyan:#e0ffff lightgoldenrodyellow:#fafad2 lightgray:#d3d3d3 lightgreen:#90ee90 lightgrey:#d3d3d3 lightpink:#ffb6c1 lightsalmon:#ffa07a lightseagreen:#20b2aa lightskyblue:#87cefa lightslategray:#778899 lightslategrey:#778899 lightsteelblue:#b0c4de lightyellow:#ffffe0 lime:#00ff00 limegreen:#32cd32 linen:#faf0e6 magenta:#ff00ff maroon:#800000 mediumaquamarine:#66cdaa mediumblue:#0000cd mediumorchid:#ba55d3 mediumpurple:#9370db mediumseagreen:#3cb371 mediumslateblue:#7b68ee mediumspringgreen:#00fa9a mediumturquoise:#48d1cc mediumvioletred:#c71585 midnightblue:#191970 mintcream:#f5fffa mistyrose:#ffe4e1 moccasin:#ffe4b5 navajowhite:#ffdead navy:#000080 oldlace:#fdf5e6 olive:#808000 olivedrab:#6b8e23 orange:#ffa500 orangered:#ff4500 orchid:#da70d6 palegoldenrod:#eee8aa palegreen:#98fb98 paleturquoise:#afeeee palevioletred:#db7093 papayawhip:#ffefd5 peachpuff:#ffdab9 peru:#cd853f pink:#ffc0cb plum:#dda0dd powderblue:#b0e0e6 purple:#800080 rebeccapurple:#663399 red:#ff0000 rosybrown:#bc8f8f royalblue:#4169e1 saddlebrown:#8b4513 salmon:#fa8072 sandybrown:#f4a460 seagreen:#2e8b57 seashell:#fff5ee sienna:#a0522d silver:#c0c0c0 skyblue:#87ceeb slateblue:#6a5acd slategray:#708090 slategrey:#708090 snow:#fffafa springgreen:#00ff7f steelblue:#4682b4 tan:#d2b48c teal:#008080 thistle:#d8bfd8 tomato:#ff6347 turquoise:#40e0d0 violet:#ee82ee wheat:#f5deb3 white:#ffffff whitesmoke:#f5f5f5 yellow:#ffff00 yellowgreen:#9acd32
```

另：`transparent` = rgba(0,0,0,0)（CSS Color 4 §6.3，屬 named-color 型別但不在 148 表內）；`currentcolor` 與系統色不支援（named 格式輸入回 UNKNOWN_NAME）。

固定下載 `color-converter-report.json`。內容為 result 的 compact JSON、object own keys 按 UTF-16 code units 升序遞迴排列，array 順序不改，末尾一個 LF、UTF-8 無 BOM。字串用 JSON 字面轉義，不呼叫輸入的 toJSON。報告上限 2,097,152 bytes，超過 OUTPUT_LIMIT 並停用所有產物。機器值不隨 locale 改。

錯誤文案（code → 雙語訊息，逐字釘定）：

- EMPTY：「請填寫必填欄位。 / Fill in the required field.」
- ENUM：「請選擇有效選項。 / Choose a valid option.」
- HEX_FORMAT：「HEX 請用 #RGB、#RGBA、#RRGGBB 或 #RRGGBBAA 格式。 / Enter HEX as #RGB, #RGBA, #RRGGBB or #RRGGBBAA.」
- NAME_FORMAT：「顏色名稱只能包含英文字母。 / A color name may contain letters only.」
- UNKNOWN_NAME：「找不到這個顏色名稱，請檢查拼字。 / Unknown color name; check the spelling.」
- SYNTAX：「函式格式不正確，請檢查括號與分隔符。 / The function syntax is invalid; check parentheses and separators.」
- FORMAT：「數值格式不正確。 / A numeric value is malformed.」
- MIXED_COMPONENTS：「RGB 通道不可混用數字與百分比。 / RGB channels must not mix numbers and percentages.」
- RANGE：「數值超出允許範圍。 / Value is outside the allowed range.」
- INPUT_LIMIT：「輸入太長。 / Input is too long.」
- UNICODE：「輸入含無法處理的字元。 / Input contains characters that cannot be processed.」
- SCHEMA：「輸入格式不正確。 / Input format is invalid.」

## implementation

使用原生 HTML/CSS/ESM 與 Node 24 built-ins，零 runtime／建置依賴。候選目標 `tools/color-converter/`。`public/js/core/color-converter.mjs` 放純驗證、換算、格式化與命名色表。`public/js/controller.mjs` 管草稿、工作世代及資源。`public/js/app.js` 用安全 DOM API 綁表單與色票預覽（色票背景以 CSS 變數或 inline style 設定已驗證的 hex 值，輸入文字不直接進入 style）。`public/index.html` 和 `public/en/index.html` 為兩個靜態入口。Node scripts 只建置工具 allowlist，不取線上檔、不發布。

核心運算固定如下（精確有理數；實作可用 BigInt 分子分母或等價整數運算，不得用浮點近似決定捨入）：

- 數字解析：依釘定文法把字串轉為精確分數（整數部與小數部組成分子、分母為 10 的冪）。
- half-up：對非負分數 x，rhu(x) = floor((2·分子 + 分母) / (2·分母))；本工具所有進位對象皆非負。
- 固定小數位格式化：先乘 10^位數、rhu、再插入小數點；文字表示再去除尾隨 0 與小數點。
- 色相正規化：h mod 360 取 [0, 360) 的非負餘數。
- 扇區判定：H′ = H/60，扇區 = floor(H′)（H′ ∈ [0,6)）；X = C × (1 − |H′ mod 2 − 1|)。
- 命名色表以釘定的 148 筆 `名稱:#rrggbb` 資料建置，建置檢查須驗證筆數 148、相異值 139、字母序。
- 驗證錨點：`#3366cc` → RGB(51,102,204)、HSL(220, 60%, 50%)、HSV(220, 75%, 80%)；`hsl(120 75% 85%)` → RGB(188,245,188)；往返性質：對全部 16,777,216 個 RGB，以輸出 hueDeg 與百分比重建必得原值（實作測試以抽樣加邊界覆蓋，規格作者已全域驗證，見 AUTHOR-CHECK）。

- 工作開始先使舊結果失效並遞增世代號。Node 建置時從固定 source bytes 嵌入純核心及固定訊息處理器，頁面載入後從該固定字串建立 module Worker Blob URL。禁止使用者內容參與程式、eval、new Function 或動態 import。測試 import 同一份核心。
- Worker 每次只收目前快照及世代號。取消、換來源、重設、替換或 pagehide 時 terminate 並釋放結果及 URL。只收目前世代且 busy 的結果。成功後也停止 Worker。bfcache 回來重設。不能取消的 File.arrayBuffer 晚到也丟棄。明確點下載才建 Blob URL，30 秒內撤銷，結果失效即提早撤銷。
- 表格與預覽用 textContent/value。輸入不當標記、style、selector、href、src 或檔名；色票僅使用核心輸出的已驗證 hex 值。禁 fetch、XHR、WebSocket、beacon、analytics、遠端字型、上傳、帳號、剪貼簿、持久 storage、service worker。工作內容不進 URL、history、console、日誌或執行證據。離頁丟棄引用，無安全抹除承諾。
- 正式與預覽均用同源靜態資產。CSP default-src none、script-src self、style-src self、worker-src blob:、img-src self、connect-src none、object-src none、base-uri none、form-action none、frame-ancestors none。self/none 加單引號。另設 nosniff、no-referrer 並拒絕 camera/microphone/geolocation 權限。語言和首頁連結是固定導航。

## acceptance

九面向在開工前固定。由未參與製作的 reviewer 對同一開啟 PR head 驗證。每個必要面向 ≥90 且必要檢查完成。100 全合規，90 僅有證據的純外觀瑕疵，80 有影響的缺陷，60 主流程失效，0 為觀察到整面向不可用，未觀察為 null。錯結果、舊結果復活、可執行輸入、外流或主要操作不可達均擋下交驗。本文只提供文件，九項產品分數皆 null、狀態均 NOT_RUN。

| 面向 ID | 同一候選的必要證據 |
| --- | --- |
| functionality | 從真實輸入執行「轉換顏色」，畫面和完整報告符合核心 fixtures，使用者取得對應產物。 |
| boundaries | 合法端點、剛好越界、第一個錯誤和三種 controller case 的證據。 |
| privacy | 靜態載入後從使用到重設的零工作請求，並核對 storage、URL 和 log。 |
| security | 敵意輸入 inert、無動態執行、CSP、固定下載名稱、資源上限和 Worker/Blob dispose。 |
| usability | 兩語桌面與行動的主流程、空、繁忙、取消、錯誤、修改和下載可操作。 |
| accessibility | 鍵盤、焦點、labels/errors、狀態、WCAG 2.2 AA 目標、320px、實際 200% zoom、觸控及 reduced motion；色票不作為唯一資訊載體。 |
| localization-seo | 兩個獨立 HTML、全部訊息對譯、同語首頁回鏈、候選 noindex。正式 HTTPS/SEO 另驗。 |
| toolchain-provenance | Node 版本、離線命令和 exit、靜態 SHA-256、同一開啟 PR head、重建 bytes、零依賴。 |
| compatibility | 真實隔離 Chrome 與 Edge 兩語輸入、錯誤、reset、Worker、Blob 下載和 reflow。 |

## tests

驗收輸入見 [fixtures.json](fixtures.json)。22 個字面核心案例與 3 個 controller 案例。對每個 expected 深度比對，下載用獨立序列化驗 bytes 和 SHA-256。不得用產品程式產生 expected。

| 案例 ID | 驗證行為 |
| --- | --- |
| `hex-3366cc` | 六位 HEX 換算至 RGB/HSL/HSV，可縮寫為 #36c |
| `hex-short-red` | 三位 HEX 展開為 #ff0000，命名色 red |
| `hex-alpha-blue` | 八位 HEX 的 alpha 位元組 204 = 80.00% |
| `hex-gray` | 灰階色相未定義，命名色 gray/grey 雙拼，#808080 不可縮寫 |
| `hex-hue-boundary` | 色相 359.53 度，接近 360 邊界 |
| `hsl-359-5` | HSL 輸入量化為 RGB 255,0,2，輸出色相 359.53 |
| `hsl-pastel` | CSS 範例 pastel green 換算為 188,245,188 |
| `rgb-percent-alpha` | 百分比通道與 alpha 50% 量化為位元組 128 |
| `rgb-legacy-alpha` | 逗號式 rgba 與 alpha 0.5 量化為位元組 128 |
| `rgb-decimal-channel` | 小數通道 127.5 half-up 為 128，命名色 maroon |
| `hsv-220` | HSV 輸入換算為 51,102,204 |
| `named-rebeccapurple` | 命名色 rebeccapurple 為 #663399 |
| `named-transparent` | transparent 為全透明黑 0,0,0,0 |
| `rgb-tie-yellow` | R 與 G 同為最大值，色相 60 度，命名色 yellow |
| `hsl-powerless-hue` | 飽和度 0 時輸入色相無效，輸出灰階且色相未定義 |
| `hex-format` | 五位 HEX 回 HEX_FORMAT |
| `rgb-mixed` | 數字與百分比通道混用回 MIXED_COMPONENTS |
| `rgb-range` | 通道 256 超出 0–255 回 RANGE |
| `hsl-range` | 飽和度 101% 超出範圍回 RANGE |
| `named-unknown` | 未知顏色名稱回 UNKNOWN_NAME |
| `rgb-syntax` | 通道數不足回 SYNTAX |
| `hsl-turn-unit` | turn 單位不接受回 FORMAT |
| `state-dirty-error` | 先產出真結果，再改為無效輸入，舊結果及所有下載立即失效。 |
| `state-cancel-late` | 延遲成功後取消，舊回傳不能復活，重設回預設值。 |
| `state-replace-late` | 新工作失敗後收到上一份工作的成功，保留目前錯誤。 |

狀態測例使用可控制完成時間的假 Worker。state-dirty-error 先 run initial，再 edit 成 edit 並重新執行。state-cancel-late 先 run draft、在回傳前取消、注入舊世代 lateResult，最後重設。state-replace-late 先掛起 olderDraft，再以 newerDraft 啟動新工作，先令新工作出錯，再注入舊世代 olderLateResult。每個 expected checkpoint 分別檢查畫面與下載。

另測合法上限、剛好超限、錯型別、額外欄、單獨 surrogate、惡意字串、快速改值及晚到訊息。驗證：`#RGBA` 四位式展開與 alpha 位元組、色相 −120 正規化為 240、色相 360 正規化為 0、色相 359.999 捨入至 360.00 時輸出 0.00、`120deg` 合法而 `120 deg` 回 SYNTAX、`rgb(1 2 3 /)` 回 SYNTAX、逗號與斜線並存回 SYNTAX、alpha 100% 與 1 皆為位元組 255、alpha −0.1 回 RANGE、百分比通道 50% 換算為 128（127.5 half-up）、通道 255.4 回 RANGE 而 254.6 進位為 255、命名色大小寫不敏感（`RebeccaPurple` 合法）、命名色含數字回 NAME_FORMAT、`currentcolor` 回 UNKNOWN_NAME、#00ffff 命名比對為 ["aqua","cyan"]、alpha<255 時命名比對為空、黑與白的色相未定義、HSL 明度 0% 與 100% 分別為黑與白且與色相飽和度無關。性質檢查：任一 RGB 以輸出的 hueDeg 與 HSL（或 HSV）百分比重新輸入，必得原 RGB；HEX 八位式往返恆等；同一顏色的不同輸入格式（#3366cc、rgb(51 102 204)、hsl(220 60% 50%)、hsv(220 75% 80%)）輸出除 inputFormat/inputText 外完全相同。

候選 gate（均 NOT_RUN）

- 於 `tools/color-converter/` 記 Node 24.x，執行 `node --test`（core/controller/HTML/下載/建置）、`node scripts/check.mjs`（語法、外部依賴、危險 sink、allowlist）、`node scripts/build.mjs --mode preview`（重建兩次並逐檔比對排序後的 SHA-256）。測試僅合成資料及本機檔案。
- 以 `node scripts/serve.mjs --host 127.0.0.1 --port 4173 --dir dist-preview` 供隔離預覽。已用端口則換空閒端口並記錄。GET/HEAD 正確 MIME、404、拒絕 traversal／符號連結逃逸，不列目錄或記請求內容。
- 各 Chrome、Edge 在兩語頁做範例、實際鍵入或合成檔、錯誤、成功後 edit、取消、重設、Blob 下載並核對 bytes。在 1280×800 及 320 CSS px 檢查。真實 200% zoom、reduced motion、Tab/Shift+Tab、Enter/Space、focus、狀態與錯誤、正文對比≥4.5:1、控制／大字≥3:1、主要觸控≥44×44，40% 譯文增長不遺失功能。
- Network/Storage 以乾淨隔離 profile 核對初始請求、處理與重設的零工作 request、local/sessionStorage、IndexedDB、CacheStorage、cookie、service worker、URL 及 console。檢查資產載好後的離線計算。回首頁為明確使用者導航。
- 主代理須先證明隔離不碰桌面焦點、keyboard/IME/clipboard 或原生對話。禁止用 active 或 hidden IAB 試隔離。無合格機制記 NOT_RUN_USER_FOCUS_INCIDENT。原生選檔／OS 下載對話只列人工 NOT_RUN。記真實瀏覽器版本、證據和未驗項，Node／DOM 替代檢查不可冒稱 browser 通過。

兩語靜態內容與正式 gate（目前 NOT_RUN）

- 繁中 lang=zh-Hant，H1「顏色格式轉換」，title「顏色格式轉換｜Gloss Tools」，description「把 sRGB 顏色在 HEX、RGB、HSL、HSV 與 CSS 命名色之間轉換，捨入規則固定且往返不漂移。」。英文 lang=en，H1 “Color Converter”，title “Color Converter | Gloss Tools”，description “Convert sRGB colors between HEX, RGB, HSL, HSV and CSS named colors with pinned rounding and lossless round-trips.”。兩頁靜態呈現操作、限制、FAQ。全部狀態及錯誤使用對等本地化訊息。
- FAQ。為什麼輸入 hsl(359.5 100% 50%)，輸出的色相變成 359.53？本工具先把輸入量化為 8 位元 RGB（255, 0, 2），再由 RGB 重算 HSL；359.5 度落在兩個可表示顏色之間，最接近的是 359.53 度。反過來，由 RGB 輸出的 HSL 再輸入，保證還原原 RGB。 / Why does hsl(359.5 100% 50%) come back as hue 359.53? The tool first quantizes the input to 8-bit RGB (255, 0, 2), then recomputes HSL from RGB; 359.5 degrees falls between two representable colors, and the nearest is 359.53. In the other direction, HSL output fed back in always reproduces the original RGB.
- FAQ。灰色的色相為什麼顯示 0.00？灰階顏色（R=G=B）沒有色相；本工具輸出 0.00 並以 hueDefined=false 標示未定義，任何色相配上 0% 飽和度都是同一個灰。 / Why is a gray's hue shown as 0.00? Grays (R=G=B) have no hue; the tool outputs 0.00 with hueDefined=false, and any hue at 0% saturation gives the same gray.
- FAQ。alpha 0.5 為什麼變成 50.20%？本工具把 alpha 量化為 8 位元位元組（與 #RRGGBBAA 一致）：0.5×255=127.5，half-up 為 128，128/255=50.20%。 / Why does alpha 0.5 become 50.20%? Alpha is quantized to an 8-bit byte (matching #RRGGBBAA): 0.5×255=127.5 rounds half-up to 128, and 128/255=50.20%.
- FAQ。為什麼 rgb(300 0 0) 報錯而不是變成 255？CSS 會把超出範圍的值 clamp 到邊界，本工具選擇回 RANGE 錯誤，讓你看見輸入可能有誤，而不是默默改掉你的顏色。 / Why does rgb(300 0 0) error instead of becoming 255? CSS clamps out-of-range values, but this tool returns a RANGE error so a possible typo is visible instead of silently changing your color.
- FAQ。hsv() 是 CSS 函式嗎？不是；CSS 沒有 hsv()，本工具的 hsv() 寫法仿 hsl()，換算用標準 HSV 圓柱公式，輸出僅供本工具與支援 HSV 的軟體使用，不能直接貼進 CSS。 / Is hsv() a CSS function? No; CSS has no hsv(). This tool's hsv() syntax mirrors hsl() and uses the standard HSV cylinder formulas; its output is for this tool and HSV-aware software, not for direct use in CSS.
- FAQ。本工具的性質？本工具依 CSS Color Module Level 4 的 sRGB 換算規則把顏色在 HEX、RGB、HSL 與 HSV 之間轉換，僅供設計與開發參考；螢幕、印表機與色彩設定檔會影響實際呈現，正式輸出請以目標裝置的校色結果為準。 / What is this tool? This tool converts colors between HEX, RGB, HSL and HSV using the sRGB conversion rules of CSS Color Module Level 4, for design and development reference only; screens, printers and color profiles affect the actual appearance, so rely on the target device's calibrated output for final work.
- 候選 /index.html、/en/index.html 帶 robots meta 與 X-Robots-Tag noindex,nofollow。無 production canonical、hreflang 或 sitemap。語言連結只帶路徑。
- 正式以實際核對的 HTTPS origin 生成兩個 self-canonical、互惠 zh-Hant/en、zh-Hant x-default、robots.txt/sitemap、正確 MIME、安全標頭、404 及 root redirects。規劃 origin https://color-converter.glossquote.com 尚未配置。首頁回鏈為 https://glossquote.com/index.html 或 https://glossquote.com/en/index.html。比對實際上線 bytes、標頭、雙語連結後再由主代理整合目錄。

## handoff

本份交付文件。固定保存 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json) 及 [AUTHOR-CHECK.md](AUTHOR-CHECK.md)，registry document 指向實際 GitHub commit。主頁基線 [固定 README](https://github.com/KYStr/glossquote-labs-home/blob/26525d5f6380915ea95dde879dec769442db0d95/README.md)。開工與送審前重讀遠端規則、registry、基線和既有 owner，檢查新增範圍。

非作者 reviewer 核對同一固定文件候選的八節及字面案例，保存 evidence。八節皆實核才可 mark-spec-ready。產品檢查獨立。缺陷交原作者修訂，重審新 head。

製作須有另登記 task、本人 ACK、明示 allowed executor、CAS 後同 operationId/claimId/owner 讀回。遵循 40 ready、5 held、1 working。製作目標 `tools/color-converter/`，同 repo 用 `codex/<task>-<actor>` 分支與開啟 PR。先完成核心／狀態 fixtures，再交雙語候選與真瀏覽器證據。

交驗附 candidate commit、PR head、來源與建置 hash、命令與 exit、實測及九項 evidence、未驗項和原 owner checkpoint。文件 ready、產品交驗、accepted、來源發布、部署及 catalog 各自留證。上線走既有批准。發現重疊、新依賴、費用、權限、持久環境或焦點風險，留 checkpoint 停在該項。
