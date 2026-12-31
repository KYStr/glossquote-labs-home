# 顏色格式轉換 — 作者檢查

作者文件核對，待非作者 readiness。本文件是作者自己的檢查，明確不是獨立審查（NOT an independent review）。配對 [SPEC.md](SPEC.md)、[BRIEF.md](BRIEF.md)、[fixtures.json](fixtures.json)。

## 來源查證（2026-12-21）

釘定來源：W3C CSS Color Module Level 4（2025-04-24 Candidate Recommendation Draft，https://www.w3.org/TR/2025/CRD-css-color-4-20250424/），逐節查核原文：

- §5.1 rgb()/rgba()：逗號式（legacy）與空白式（modern）兩種文法；百分比參照範圍 0%=0.0、100%=255.0；超出範圍的值在解析時 clamp（本工具改回 RANGE，見下）；精度不足時「rounded towards +∞」（即 half-up，本工具採用）。
- §5.2 HEX：3、4、6、8 位數；短式逐位複寫（#123 = #112233）；八位式末兩位為 alpha。
- §6.1 命名色：表列全部不透明命名色（名稱、HEX、十進位三元組）；16 個來自 VGA 色盤，其餘多來自 X11/SVG。獨立來源交叉核對筆數為 148、相異顏色 139（九組同值別名：aqua/cyan、fuchsia/magenta、七組 gray/grey）。
- §6.3 transparent：透明黑，屬 named-color 型別。
- §7 hsl()/hsla()：色相 0deg 為 sRGB 紅、120deg 綠、240deg 藍；飽和度負值 clamp 至 0（本工具改回 RANGE）；飽和度 0% 時色相為 powerless；Powerless hue ε 為 S <= 0.001（8 位元 RGB 的最小非零飽和度約 0.00392，不觸發 ε，只有 Δ=0 時色相未定義）。
- §7.1 HSL→sRGB 範例碼：f(n) 形式（k = (n + hue/30) mod 12、a = sat × min(light, 1−light)）；本工具的扇區式（C、X、m）與其數學等價。
- §7.2 sRGB→HSL 範例碼：max/min、light = (min+max)/2、sat = (max−light)/min(light, 1−light)、色相依最大值通道（switch 順序 red、green、blue，同值邊界結果相同）、sat ≤ ε 時 hue = NaN（本工具以 hueDefined=false + 0.00 表示，見下）。
- §4.2 alpha：省略預設 100%；超出 [0,1] clamp（本工具改回 RANGE）。§4.3 hue：數值即度數、正規化至 [0,360)（−540 與 540 皆為 180，360 為 0）。

HSV 公式不在 CSS Color 4 內；查核標準 HSV 圓柱公式的兩個獨立整理來源，一致為：C = V×S、H′ = H/60、X = C×(1−|H′ mod 2 − 1|)、m = V−C、六扇區對應同 HSL；RGB→HSV 為 V = max、S = Δ/max（max=0 時 0）、色相同 HSL。

## 來源修正與刻意差異（概念筆記 vs 來源）

1. 概念筆記寫「HEX/RGB/HSL/HSV pinned rounding」未定精度。SPEC 釘定色相小數 2 位、百分比小數 4 位、half-up，並給出往返保證的誤差證明（通道誤差 ≤ 約 0.022 < 0.5）；重算腳本另以全域窮舉驗證（見下）。
2. CSS 對超出範圍的值 clamp（rgb 通道、alpha、負飽和度）。轉換工具若默默 clamp，使用者的打字錯誤會變成另一個顏色；SPEC 改回 RANGE 錯誤，並在 FAQ 揭露。
3. CSS 色相接受 deg/grad/rad/turn；rad 與 turn 涉及 π 或分數角度會破壞精確有理數運算。SPEC 只接受度數值與 deg 後綴，其餘回 FORMAT。
4. CSS 空白式 rgb() 文法允許數字與百分比通道混用（`[number|percentage]{3}`）；SPEC 要求三通道同類，混用回 MIXED_COMPONENTS，避免同一顏色有兩種讀法。
5. CSS 把換算產生的 powerless 色相序列化為 `none`（§4.4.1）。SPEC 輸出數值 0.00 加 hueDefined=false，讓複製貼上的文字仍是合法數值，FAQ 揭露。
6. hsv() 不是 CSS 函式（CSS 只有 hwb()）。SPEC 明示 hsv()/hsva() 為本工具自訂文法、輸出不可直接貼進 CSS。
7. alpha 量化為 8 位元位元組（CSS 現代語法允許更高精度；legacy 語法精度下限為每元件 8 位元）。SPEC 採位元組正準，使 HEX 八位式、alphaPercent 與文字 alpha 三者一致；0.5 → 位元組 128 → 50.20%，FAQ 揭露。

## 手算推導（先手算，後重算）

共用手算規則：Δ = M − m0（0–255 整數）；L% = (M+m0)×100/510；HSL S% = Δ×100/(255 − |M+m0−255|)；HSV V% = M×100/255；HSV S% = Δ×100/M；色相依最大值通道公式；HSL/HSV→RGB 用 C、X、m 扇區式，通道 half-up。

- `hex-3366cc`：(51,102,204)；M=204、m0=51、Δ=153；L=255×100/510=50.0000；S=153×100/255=60.0000；H=60×((51−102)/153+4)=60×(11/3)=220.00；V=204×100/255=80.0000；Sv=153×100/204=75.0000；三位元組 33/66/cc 皆重複數字 → #36c、#36cf。
- `hex-short-red`：#f00 逐位 ×17 → (255,0,0)；Δ=255；L=50；S=255×100/255=100；H=60×((0−0)/255)=0；命名表 red=#ff0000。
- `hex-alpha-blue`：cc=204；alphaPercent=204×100/255=80.00；alpha 小數 204/255=0.8；藍色 H=240；短式 #00f、#00fc（cc 重複數字）；alpha<255 故命名比對為空。
- `hex-gray`：Δ=0 → 色相未定義、S=0；L=256×100/510=50.196078→50.1961；V=128×100/255=50.1961；命名表 gray 與 grey 皆 #808080 → ["gray","grey"]；0x80 高低半位元組 8≠0，不可縮寫（#888 是 136,136,136）。
- `hex-hue-boundary`：(255,0,2)；H=60×((0−2)/255+6)=60×1528/255=359.5294→359.53；02 非重複數字 → 無短式。
- `hsl-359-5`：C=(1−0)×1=1；H′=359.5/60=5.991667；X=1×(1−|1.991667−1|)=1/120≈0.0083333；m=0；扇區 5 → (1,0,1/120)×255=(255,0,2.125)→(255,0,2)；輸出同 `hex-hue-boundary`（色相重算 359.53，非輸入 359.5）。
- `hsl-pastel`：C=(1−|2×0.85−1|)×0.75=0.3×0.75=0.225；H′=2 → X=0；m=0.85−0.1125=0.7375；扇區 2 → (0.7375,0.9625,0.7375)×255=(188.0625,245.4375,188.0625)→(188,245,188)；L=433×100/510=84.90196→84.9020；S=57×100/77=74.02597→74.0260；Sv=57×100/245=23.26531→23.2653；V=245×100/255=96.07843→96.0784。
- `rgb-percent-alpha`：100%→255；alpha 50% → 0.5×255=127.5 → half-up 128；128×100/255=50.196→50.20；128/255=0.50196→0.502；alpha 位元組 0x80 非重複數字 → 無四位短式。
- `rgb-legacy-alpha`：逗號式解析 (51,102,204)，alpha 0.5 同上量化 128；其餘同 `hex-3366cc`。
- `rgb-decimal-channel`：127.5 half-up → 128；(128,0,0)；L=128×100/510=25.09804→25.0980；S=128×100/(255−127)=100；V=50.1961；命名表 maroon=#800000；0x80 不可縮寫。
- `hsv-220`：C=0.8×0.75=0.6；H′=11/3；X=0.6×(1−|5/3−1|)=0.6×(1/3)=0.2；m=0.2；扇區 3 → (0,0.2,0.6)+0.2=(0.2,0.4,0.8)×255=(51,102,204)。
- `named-rebeccapurple`：表值 #663399=(102,51,153)；Δ=102；L=204×100/510=40.0000；S=102×100/204=50.0000；H=60×((102−51)/102+4)=270.00；Sv=102×100/153=66.66667→66.6667；V=60.0000。
- `named-transparent`：§6.3 定義 (0,0,0,0)；Δ=0 色相未定義；命名比對 ["transparent"]。
- `rgb-tie-yellow`：M=R=G=255 同值；R 式 H=60×((255−0)/255)=60，G 式 H=60×((0−255)/255+2)=60，相同；命名表 yellow=#ffff00。
- `hsl-powerless-hue`：C=(1−0)×0=0；m=0.5；0.5×255=127.5→128 → (128,128,128)；輸入色相 200 因 S=0 無效，輸出同 `hex-gray`。
- 錯誤案例依 SPEC 驗證順序逐項手推：`#12345` 位數 5 不在 {3,4,6,8} → HEX_FORMAT；`rgb(255 0% 0)` 通道類別混雜 → MIXED_COMPONENTS；`rgb(256 0 0)` 數字通道 >255 → RANGE；`hsl(0 101% 50%)` 飽和度 >100 → RANGE；`notacolor` 不在 148 表 → UNKNOWN_NAME；`rgb(1, 2)` 逗號段數 2 → SYNTAX；`hsl(1turn 100% 50%)` 色相 token `1turn` 不符數字文法（非 deg 後綴）→ FORMAT。

## 獨立重算

以 Python 從零實作 SPEC 的驗證順序、文法、CSS Color 4 換算與輸出格式化（Fraction 精確有理數、命名色表獨立謄錄自 W3C 表並以 assert 驗證 148 筆/139 相異值），逐案深比對 fixtures 的 expected：core=22、fails=0（腳本 `color-converter.py`，存於規格目錄外）。

重算首跑抓到一處手算錯誤並已修正：`hex-gray`、`rgb-decimal-channel`、`hsl-powerless-hue` 初稿把 #808080 與 #800000 寫成可縮寫（#888、#800），但 0x80 的高低半位元組為 8 與 0、並非重複數字（#888 展開是 136,136,136）。fixtures 已改為 hexShort/hexShortAlpha = null，SPEC 亦明示此例，重跑全數通過。

第三重交叉核對（僅核對、不產生 expected）：以 Python `colorsys`（浮點）核對全部成功案例的 HSL/HSV 數值，容差內 mismatches: 0。

往返保證窮舉驗證（腳本內以整數運算對全部 16,777,216 個 RGB 執行）：RGB→(hueDeg 2 位、百分比 4 位)→RGB，HSL mismatches: 0；HSV mismatches: 0。與 SPEC 的解析誤差界（通道誤差 ≤ 約 0.022 < 0.5）一致。

3 個 controller 案例為狀態案例，依 SPEC userFlow 狀態表核對（dirty 撤銷下載、cancel 後晚到結果不復活、replace 後保留新錯誤），未由核心重算覆蓋。

## 其他核對

- 八節齊全：goal、scope、userFlow、inputsOutputs、implementation、acceptance（九面向預宣告）、tests、handoff。
- 實作路徑全為 `public/js/` 版面（core/controller/DOM 分層），無舊版路徑；BRIEF 路徑為實際 `docs/specs/color-converter/`。
- disclaimerZh / disclaimerEn 在 SPEC 結果形狀、userFlow 結果區、FAQ 與 fixtures 四處逐字一致；正文所有數字（色相 2 位、百分比 4 位、alpha 量化、148/139 命名色、往返誤差界）與釘定規則逐項相同，無互相矛盾的數字。
- 產品交驗、Chrome/Edge、正式 HTTPS/SEO、Network/Storage、原生對話及部署皆 NOT_RUN，九面向分數皆 null。未固定候選或未獨評前不計 ready。
