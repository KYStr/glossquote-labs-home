# 視力度數換算 / Vision Diopter Converter — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-vision-diopter-converter-20261130`

使用者拿到驗光單或健檢報告時，常在「近視 250 度」「-2.50 D」「裸視 0.5」三種寫法之間對不起來：不知道度數和屈光度怎麼換算，也誤以為視力 0.5 能精確換算成某個度數。本工具把三種輸入（屈光度、度數、裸視小數視力）放在同一頁：度數與屈光度做精確換算，小數視力換算成 Snellen 與 logMAR 表示法，並對近視給出裸視的粗略對照區間，明確標示那是近似參考、不是換算結果。

MVP 範圍。單眼球面屈光的換算與對照：屈光度（D，近視負、遠視正）↔ 度數（100 度 = 1.00 D）的精確換算、焦距與近視遠點、小數視力 ↔ Snellen 20/x、6/x 與 logMAR 的精確表示法換算、近視度數與裸視視力之間的釘定近似區間對照。非目標為驗光、散光（柱面）與軸度、雙眼或矯正視力評估、眼鏡或隱形眼鏡處方建議、駕照或就業視力門檻判定。

首個可觀察案例。近視 -2.50 D 換算為 250 度並給出裸視對照區間（`myopia-diopter`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/vision-diopter-converter/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/vision-diopter-converter/`，固定分支與 PR 交驗。
