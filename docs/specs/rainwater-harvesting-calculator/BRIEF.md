# 雨水回收估算 / Rainwater Harvesting Calculator — BRIEF

**文件草案，產品檢查 NOT_RUN** · `spec-rainwater-harvesting-calculator-20261130`

屋主或園藝使用者手上有屋頂面積、屋頂材質與一段期間的降雨量（例如氣象站月雨量、年雨量或單場降雨紀錄），想估算能回收多少雨水、夠不夠澆灌或沖廁等非飲用用途。本工具輸入屋頂水平投影面積（或斜面面積加坡度）、屋頂材質、降雨量與期間，輸出總降雨體積、依徑流係數折減後的可回收量、扣除初期沖刷（first-flush）後的淨回收量，並可選填水箱容量與每日需求，得到注滿比例與可用天數。不連接氣象資料、不做水質判斷。

MVP 範圍。屋頂面積 0.01–100,000.00 平方公尺（水平投影，或斜面面積以整數坡度 0–60 度查釘定餘弦表換算）；降雨 0.00–20,000.00 毫米，期間為單場／月／年；徑流係數釘定自 New Mexico Office of the State Engineer《Roof-Reliant Landscaping》第 7 章 Table 7-1（Metal 0.95、Asphalt 0.90、Concrete 0.90、Tar and gravel 0.80–0.85，規劃值取下限 0.80 並同時輸出上限估算）；選填初期沖刷深度與水箱／每日需求。非目標為降雨資料查詢或預報、管線與水泵設計、水質與飲用安全判斷、法規許可判斷、水箱尺寸最佳化與多屋頂彙總。

首個可觀察案例。100 平方公尺金屬屋頂、年雨量 1,000 毫米（`basic-metal-year`），淨回收 95,000.00 公升。字面資料與預期見 [fixtures.json](fixtures.json)，契約以 [SPEC.md](SPEC.md) 為準。本規格位於 repo 路徑 `docs/specs/rainwater-harvesting-calculator/`（BRIEF.md、SPEC.md、fixtures.json、AUTHOR-CHECK.md）。

先完成核心／狀態測試，再交雙語靜態頁、匯出、build/check、同一候選的九面向證據。目標 `tools/rainwater-harvesting-calculator/`，固定分支與 PR 交驗。
