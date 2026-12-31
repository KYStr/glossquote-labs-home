# 分貝計算 / Decibel Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-decibel-calculator-20261130`

使用者手上有聲音的聲強（W/m²）、聲壓（Pa）或分貝位準，想互相換算、把多個音源的位準合成、或理解「相差幾 dB」代表多少倍（例如現場量到聲壓 1 Pa 要換算為約 94 dB、兩台 80 dB 與 70 dB 的機器同時運轉要確認合成位準、看到「+3 dB」要知道那是能量加倍而非響度加倍）。本工具在空氣中以 ISO 1683 參考值（聲壓 20 µPa、聲強 1 pW/m²）換算未加權位準，合成互不相關音源，並把位準差換算為聲強、聲壓與約略響度倍率，附常見聲音對照與聽力安全方向提示；不做水中聲學、頻率加權、噪音劑量或麥克風量測。

MVP 範圍。五種模式（由聲強、由聲壓、由位準、合成音源、位準差倍率，欄位分配固定，見 SPEC）；輸出位準、等值聲強與聲壓、合成增量、三種倍率、常見聲音對照與安全分級。非目標為水中參考值（1 µPa）、同相音源合成、A／C 加權與 TWA 劑量、距離衰減、聲功率位準與頻譜分析。

首個可觀察案例。聲強 1e-6 W/m² 換算為 60.00 dB 與等值聲壓 0.02 Pa（`intensity-60db`）。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/decibel-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/decibel-calculator/`，固定分支與 PR 交驗。
