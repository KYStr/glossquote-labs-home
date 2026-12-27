export const operations = [
  {
    slug: "startup",
    related: ["online-store","advertising"],
    zh: {
      topic: "創業驗證",
      title: "創業第一步，怎麼知道有人願意付錢？",
      summary: "用一場 16 人的手作課測試創業構想。算出最低開班人數，分清口頭意願與付費預約，事先寫好停損和退款條件。",
      lead: "先把構想縮成一次能交付、能取消的交易。寫清楚賣給誰、何時交付、要收多少錢，再用實際付款人數決定要不要辦第二次。",
      metric: "12",
      caption: "本例每堂課至少要有 12 人付費，才能打平。",
      caseTitle: "朋友說想來，能先租教室嗎？",
      scenario: "假設你打算在週六教初學者裝訂一本筆記本，最多收 16 人。場地可保留到週三，再決定是否承租。以下金額為新台幣試算，單堂成本含自己的工時，未計稅。",
      columns: [
        "每堂課",
        "試算方式",
        "結果"
      ],
      rows: [
        ["固定成本","場地 2,400 ＋ 備課與授課 2,400","4,800 元"],
        ["每位學員","學費 600 − 材料與收款費 200","留下 400 元"],
        ["損益兩平","4,800 ÷ 400","12 人"],
        ["只有 8 人","8 × 400 − 4,800","虧 1,600 元"],
        ["16 人滿班","16 × 400 − 4,800","剩 1,600 元"]
      ],
      decision: "邀請 30 位符合條件的人，11 位說想來，其中 8 位完成付款。開班門檻還差 4 位。依照預先公布的約定取消並退款，再訪談那 3 位沒付款的人。若是時間不合，下一輪只改時段，保留原價。",
      howTitle: "用一週換到一個能判斷的結果",
      steps: [
        ["第一天，找最近做過類似選擇的人","問上一次買材料、找課程、放棄報名的經過。記下他最後選了什麼、花了多少時間與錢。把親友的支持和目標客群分開記錄。"],
        ["第二天，給每個人同一份邀請","列出成品、地點、費用、名額、截止日和取消退款辦法。表單只調查意願，付款另走合適的收款管道。先確認場地何時開始收費。"],
        ["截止日，用同一個分母算兩次","30 人中有 11 人表達意願，約 36.7%。付費率是 8 ÷ 30，約 26.7%。保留未回覆的人，這樣下一場才能比較同一種邀請的效果。"]
      ],
      cautionTitle: "降價就能開班嗎？",
      caution: "學費若降到 480 元，每人只留下 280 元。4,800 ÷ 280 要無條件進位到 18 人，超過場地上限。這時應先換場地或調整成本。即使辦成第一場，也要等到下一場試過新客來源，才能估計每月能賣幾次。",
      worksheet: "寫下下一輪小規模試賣的條件",
      tasks: [
        "邀請寫明客群、成品、價格與交付日期。",
        "固定成本包含自己的時間，每筆成本也包含收款費。",
        "最低成交數不超過產能，取消和退款辦法已確認。",
        "分開記錄受邀、表達意願、付款、退款與到場人數。"
      ],
      fields: [
        "下一輪只改哪一項",
        "最少成交數與決定日期"
      ],
      sources: [
        ["Google 表單說明，建立意願調查","https://support.google.com/docs/answer/6281888?hl=zh-Hant"]
      ]
    },
    en: {
      topic: "Testing demand",
      title: "Starting a business? Test willingness to pay before you commit",
      summary: "Set a minimum enrollment for a 16-seat workshop. Separate interest from paid bookings, calculate break-even and decide when to cancel and refund.",
      lead: "Offer one specific thing you can deliver or cancel. Name the customer, price and delivery date. Then decide whether to run a second trial using the number of people who actually paid.",
      metric: "12",
      caption: "Paid seats needed to cover the cost of one workshop in this example.",
      caseTitle: "Should you book the room yet?",
      scenario: "You want to teach beginners to bind a notebook on Saturday. The room holds 16 and the venue offers a free hold until Wednesday. These illustrative amounts in New Taiwan dollars include your own time and exclude tax.",
      columns: [
        "Per class",
        "Calculation",
        "Result"
      ],
      rows: [
        ["Fixed costs","Room 2,400 + preparation and teaching 2,400","NT$4,800"],
        ["Per student","Fee 600 − supplies and processing 200","NT$400 left"],
        ["Break-even","4,800 ÷ 400","12 students"],
        ["8 paid seats","8 × 400 − 4,800","NT$1,600 loss"],
        ["16 paid seats","16 × 400 − 4,800","NT$1,600 surplus"]
      ],
      decision: "Of 30 people in your target group, 11 expressed interest and 8 paid. You are four seats short. Cancel and refund according to the published terms. Ask the three interested people who did not book what stopped them. If the time was awkward, try a new slot at the same price.",
      howTitle: "Run a one-week demand test",
      steps: [
        ["Day one, ask about a recent decision","Find people who recently looked for a class or bought supplies. Ask how they chose, what they spent and when they nearly gave up. Record support from friends separately from responses in your target market."],
        ["Day two, send one consistent offer","Describe the finished notebook, venue, fee, seats, deadline and refund terms. A survey can collect expressions of interest. Use an appropriate payment channel for bookings and check when the venue starts charging."],
        ["At the deadline, keep the denominator fixed","Eleven of 30 expressed interest, about 36.7%. Paid bookings were 8 out of 30, about 26.7%. Include people who never replied so you can compare the same invitation method next time."]
      ],
      cautionTitle: "Would a discount fill the class?",
      caution: "At NT$480, each seat contributes NT$280. Divide 4,800 by 280 and round up to 18 seats. The room only holds 16. Revisit the venue or costs before offering a discount. Even if one class fills, test whether you can reach new customers before projecting monthly demand.",
      worksheet: "Set the terms of your next trial",
      tasks: [
        "The offer states who it is for, what they get, the price and the date.",
        "Fixed costs include my time and per-sale costs include payment fees.",
        "The minimum sales target fits capacity and the cancellation and refund terms are clear.",
        "Invitations, expressions of interest, payments, refunds and attendance have separate counts."
      ],
      fields: [
        "One change for the next trial",
        "Minimum sales and decision date"
      ],
      sources: [
        ["Google Forms Help on setting up a survey","https://support.google.com/docs/answer/6281888?hl=en"]
      ]
    }
  },
  {
    slug: "seo",
    related: ["web-design","advertising"],
    zh: {
      topic: "搜尋成效",
      title: "SEO 是什麼？從有曝光卻沒點擊的搜尋詞開始優化",
      summary: "用 GlossQuote 長度換算頁的 Search Console 資料，辨認有曝光卻沒有點擊的問題，設計一次能比較前後成效的 SEO 修改。",
      lead: "SEO（搜尋引擎最佳化）是讓搜尋引擎看懂網頁，也讓讀者從搜尋結果判斷這頁能幫什麼忙。先選一個已有曝光的問題，確認讀者要的答案，再改一處內容並記下日期。",
      metric: "1.18%",
      caption: "這五天整頁的點閱率，5 次點擊除以 425 次曝光。",
      caseTitle: "同一頁，為什麼有流量也有零點擊？",
      scenario: "2026 年 12 月 16 日至 20 日，GlossQuote 在 Google Search Console 選取台灣、網頁搜尋與長度換算指南的完整網址。再從這一頁另取固定的 10 個非品牌查詢，觀察讀者用不同方式問換算的情形。",
      columns: [
        "範圍",
        "曝光與點擊",
        "平均排名"
      ],
      rows: [
        ["整個頁面","425 次曝光，5 次點擊","9.5"],
        ["其中 10 個查詢","140 次曝光，0 次點擊","9.2"]
      ],
      decision: "第二列包含在第一列裡，不能把曝光加在一起。這 140 次是網站出現在那些搜尋結果的次數，無法推算全台每月搜尋量。零點擊也可能是因為結果頁已給出答案，先找出讀者還會遇到的下一個問題。",
      howTitle: "把一筆查詢變成可追蹤的 SEO 優化實驗",
      steps: [
        ["先對齊報表","在「成效」固定搜尋類型、國家、頁面與日期，匯出查詢和裝置。把品牌詞另列，保留完整查詢文字和篩選條件。Google 會隱藏部分低頻查詢，逐列相加可能對不上圖表總數。"],
        ["用讀者的語言回答","以「1 米等於幾公尺」為例，首句就寫「1 米就是 1 公尺」。接著補上布料標為 1.8 米，量尺應讀到 180 公分的例子。只在需要輸入其他長度時才引導讀者換算。"],
        ["保留對照，再看完整日期","記下修改日期和原標題，先保留網址與其他條件。排除資料尚未完整的日期，比較修改前後各 14 天的同一組查詢，逐日列出曝光、點擊與平均排名。沒有資料的日子另標缺值。"]
      ],
      cautionTitle: "平均排名 9.2 就算穩定在第一頁嗎？",
      caution: "12 月 22 日更新文章前，另做一次不套用個人化的桌機查詢，這 10 個詞看到同一網址落在第 5 至 8 名。這只記錄當時的畫面。要觀察連續 14 天，需逐詞保留每天可比較的證據。某天沒曝光時，報表無法告訴你那天的位置。",
      worksheet: "留一份可重做的 SEO 實驗紀錄",
      tasks: [
        "使用同一個網址、國家、裝置與搜尋類型。",
        "在修改前保存查詢清單、標題和基準期間。",
        "只改一項主要內容，記下假設和實際上線日。",
        "分開保存每日排名、點擊、缺值與單次搜尋畫面。"
      ],
      fields: [
        "這次要回答的搜尋問題",
        "比較期間與下次檢查日"
      ],
      sources: [
        ["Google 搜尋中心 SEO 入門指南","https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=zh-tw"],
        ["Google Search Console 成效報表","https://support.google.com/webmasters/answer/7576553?hl=zh-Hant"],
        ["Google 如何計算曝光、排名與點擊","https://support.google.com/webmasters/answer/7042828?hl=zh-Hant"]
      ]
    },
    en: {
      topic: "Search performance",
      title: "What is SEO? Start with searches that get impressions but no clicks",
      summary: "Use a real GlossQuote page to read Search Console data, spot questions that earn no clicks and design an SEO change you can measure over time.",
      lead: "Search engine optimization helps search engines understand a page and readers decide whether to open it. Choose a question your page already appears for, check what the reader needs and record one change with its date.",
      metric: "1.18%",
      caption: "Click-through rate for the whole page over five days, from 5 clicks and 425 impressions.",
      caseTitle: "How can one page get clicks and still have a gap?",
      scenario: "For December 16–20, 2026, GlossQuote filtered Google Search Console to Taiwan, web search and the exact URL of its length conversion guide. We also examined a fixed set of ten nonbrand queries for different ways readers asked about conversions.",
      columns: [
        "Scope",
        "Impressions and clicks",
        "Average position"
      ],
      rows: [
        ["Entire page","425 impressions, 5 clicks","9.5"],
        ["Ten queries on that page","140 impressions, 0 clicks","9.2"]
      ],
      decision: "The second row is part of the first. Adding the rows would double-count impressions. Those 140 impressions tell us how often this site appeared for these queries. They cannot tell us Taiwan’s monthly search volume. Some search results already answer the question, so look for the next decision a reader faces.",
      howTitle: "Turn a query into a measurable edit",
      steps: [
        ["Match your report filters","In Performance, fix search type, country, page and date range. Export queries and device data. Separate brand searches and keep the exact query text and filters. Google hides some rare queries, so table rows may add up to less than the chart total."],
        ["Answer in the reader’s terms","One Taiwanese query asks whether the words mǐ and gōngchǐ describe different lengths. Start with the answer that both mean one metre. Show how 1.8 metres of fabric reads as 180 centimetres on a tape. Offer a converter for readers measuring a different length."],
        ["Keep a baseline and use complete dates","Record the edit date and old title. Keep the URL and other conditions fixed. Exclude incomplete days and compare 14 days before and after the edit for the same queries. Record daily impressions, clicks and average position. Leave missing days marked as unknown."]
      ],
      cautionTitle: "Does position 9.2 mean a steady first-page result?",
      caution: "A separate desktop check with personalization disabled on December 22, before that day’s edit, found this same URL at positions 5 through 8 for the ten queries. That is one snapshot. A 14-day consistency claim needs comparable evidence for each query on each day. A day without impressions supplies no position for that day.",
      worksheet: "Keep a reproducible SEO experiment log",
      tasks: [
        "Match the URL, country, device and search type across the comparison.",
        "Save the query list, page title and baseline dates before editing.",
        "Make one main change and record the hypothesis and publication date.",
        "Keep daily positions, clicks, missing observations and screenshots separate."
      ],
      fields: [
        "The exact question to answer",
        "Comparison window and next check"
      ],
      sources: [
        ["Google Search Central SEO Starter Guide","https://developers.google.com/search/docs/fundamentals/seo-starter-guide"],
        ["Google Search Console performance report","https://support.google.com/webmasters/answer/7576553?hl=en"],
        ["How Google counts impressions, positions and clicks","https://support.google.com/webmasters/answer/7042828?hl=en"]
      ]
    }
  },
  {
    slug: "advertising",
    companion: "online-marketing",
    related: ["online-store","seo"],
    zh: {
      topic: "廣告預算",
      title: "廣告投放怎麼抓預算？算出 CPA 上限和損益兩平 ROAS",
      summary: "廣告投放要花多少錢？從每筆訂單的貢獻算出 CPA 上限和損益兩平 ROAS。用 6,000 元預算核對退款、重複訂單和代操費。",
      choice: {
        label: "投放前檢查",
        title: "第一筆廣告費要投在哪裡？先試走一次購買流程",
        intro: "假設你賣替換濾芯。選定要測試的廣告，先找出顧客從看到訊息到下單最容易中斷的地方，再決定要修商品頁，還是開始投放。",
        next: "還沒選定管道？先看網路行銷的四週計畫。",
        options: [
          ["有人在找型號", "搜尋報表已有「濾芯尺寸」的曝光，商品頁卻缺少量法，就先補尺寸圖和對照表。確認買家能順利結帳，再小額測試型號搜尋廣告，核對過了退貨期的新客訂單。"],
          ["顧客還不認識產品", "在社群用短片示範如何拆換。給影片一條可辨認來源的商品連結，從到站訪客中算出有多少人完成首購。若只有觀看次數，先查連結和結帳流程再花錢。"],
          ["老客人找不到補貨入口", "讓顧客從上次訂單再次購買，向同意收信的人測試補貨提醒。將同批顧客隨機分成寄信與未寄信兩組，比較 30 天內各組回購人數占比。若訂單來源還分不清，暫緩加碼。"],
          ["把 6,000 元試投換成平台設定", "截至 2026-12-28（台北），Google Ads 多數採平均每日預算的廣告活動，單日計費上限為該預算的 2 倍；整個曆月預算固定時，每月為 30.4 倍。若把 6,000 元除以 10 天，設成每天 600 元，單日可能付到 1,200 元，五天就可能用完試投額度；600 元不是每日硬上限。這些是計費上限，實際支出仍須查報表。"],
          ["整月與短期試投分開算", "若同一活動以固定每日 200 元跑完整曆月，每月上限是 200 × 30.4 ＝ 6,080 元，已比 6,000 元多 80 元。若全數 6,000 元只留給這個活動的媒體費，可向下取每日 197 元，整月上限為 5,988.80 元；這不是預測會花多少，也不保證成交。十天試投不能直接套整月平均：先確認活動類型、起迄日、帳戶時區和幣別，若適用 2 倍上限、十天都不改預算，以每日 300 元計，10 × 2 × 300 ＝ 6,000 元才是保守的計費上界試算。仍要指定負責人每天核對累計費用，在額度前預留餘裕並暫停。其他活動、素材、代操和稅費另列。"],
          ["修改預算後，重看上限", "月中開始、調整預算或結束日期，都不能沿用整月固定預算的算式。變更後剩餘期間按新平均每日預算與剩餘曆日計算；修改當日仍取當天最高預算作每日上限。按轉換付費，以及英文說明所列按潛在客戶付費的最高成效活動，沒有上述每日上限。先讀官方適用規則，再看預算報表與已計費用；放送費用可能與調整後的已計費用不同。"]
        ]
      },
      lead: "廣告投放前，先算每筆有效訂單能負擔多少廣告費。把購買當成指定行動，CPA 就是廣告費除以有效訂單數。ROAS 則是歸給這批廣告的轉換價值除以廣告費。本例用扣除退款後的實收金額計算。",
      metric: "4×",
      caption: "本例若每單想保留 60 元，目標 ROAS 至少要有 400%。",
      caseTitle: "廣告報表有 400%，就能增加預算嗎？",
      scenario: "假設每筆有效訂單實收 1,200 元，扣掉商品、金流、包裝與物流等變動成本 840 元，投放前每單貢獻 360 元。這組新台幣試算先不計固定開銷與稅，也假設訂單金額相同。",
      columns: [
        "決策",
        "算式",
        "門檻"
      ],
      rows: [
        ["只求打平","1,200 ÷ 360","ROAS 約 333.33%"],
        ["每單保留 60 元","360 − 60","CPA 至多 300 元"],
        ["目標回收","1,200 ÷ 300","ROAS 400%"],
        ["測試 20 筆訂單","20 × 300","預算上限 6,000 元"]
      ],
      decision: "花滿 6,000 元，平台報出 20 筆購買，訂單後台卻有 2 筆全額退款。若退款成本都可收回，剩下 18 筆，CPA 約 333.33 元，ROAS 為 21,600 ÷ 6,000 ＝ 360%。扣完廣告只餘 480 元，平均每單約 26.67 元，低於原訂 60 元。",
      strategyTitle: "兩個平台都認列同一筆訂單，該算幾次？",
      strategy: "假設 18 筆有效訂單中，搜尋廣告報出 12 筆，社群廣告報出 9 筆，兩份名單有 3 個相同的訂單編號。合計是 12 + 9 − 3 ＝ 18 筆。如果直接相加，6,000 元除以 21 筆，CPA 看起來只要 285.71 元，會讓原本超出上限的投放看似合格。",
      howTitle: "下次投放前，先訂三條規則",
      steps: [
        ["定義一個可核對的轉換","選定已付款並過退款觀察期的訂單，用訂單編號去重。名單、加入購物車和購買分開追蹤。若把名單也算進購買數，CPA 會被低估。"],
        ["選好比較範圍","先約定幣別、訂單歸屬期間與退款觀察日。同一張訂單若被兩個渠道認列，總表只留一次。分開看新客和回購，避免把熟客訂單全算成新客。"],
        ["把支出上限寫進測試計畫","先按 20 筆和目標 CPA 算出 6,000 元，到上限就停止新增支出。等退款資料完整再決定是否擴量。若商品組合變了，重新計算每單貢獻。"]
      ],
      cautionTitle: "ROAS 看起來不差，為什麼還會賠？",
      caution: "假設兩筆退款各有 80 元無法回收的運費，再扣 160 元，只剩 320 元支付其他開銷。若美術與代操另花 500 元，這輪就虧 180 元。報表的轉換價值也可能採用自訂分數，套用公式前要先確認它代表實收金額。",
      worksheet: "把下一輪投放的停損條件寫清楚",
      tasks: [
        "定義有效訂單和退款結算日，並用訂單編號去重。",
        "實收金額與變動成本採用相同的運費和稅額口徑。",
        "算過損益兩平 ROAS、目標 CPA 和整輪預算上限。",
        "另列素材、代操與退款損失，再決定是否增加支出。"
      ],
      fields: [
        "目標 CPA 和 ROAS",
        "預算上限與結算日"
      ],
      sources: [
        ["Google Ads 的平均 CPA 定義","https://support.google.com/google-ads/answer/6396841?hl=zh-Hant"],
        ["Google Ads 的目標廣告投資報酬率","https://support.google.com/google-ads/answer/6268637?hl=zh-Hant"],
        ["Google Ads 支出上限", "https://support.google.com/google-ads/answer/10486637?hl=zh-Hant"],
        ["Google Ads 預算變更生效方式", "https://support.google.com/google-ads/answer/10487143?hl=zh-Hant"]
      ]
    },
    en: {
      topic: "Ad budgets",
      title: "How to set an ad budget with target CPA and break-even ROAS",
      summary: "Set an ad spending cap from contribution per order, then check a NT$6,000 campaign for refunds, duplicate orders and management fees before increasing the budget.",
      choice: {
        label: "Before spending",
        title: "Where should you spend your first ad dollar?",
        intro: "Imagine you sell replacement filters. Walk through the buying process for the ad you have in mind. Find the point where a customer might get stuck and decide whether to fix the page before buying traffic.",
        next: "Still choosing a channel? Try the four-week online marketing plan.",
        options: [
          ["Buyers know the model", "If searches for filter sizes already bring impressions but the page lacks instructions, add a measuring diagram and a fit chart first. Once checkout works, test a small search campaign for model numbers. Count first orders that survive the return window."],
          ["Shoppers need a demonstration", "Show how to replace a filter in a short social video. Use a product link that identifies the source and measure the share of visitors who make a first purchase. If all you see is views, check the link and checkout before spending more."],
          ["Customers need to reorder", "Let buyers reorder from the last receipt. Randomly split one group of email subscribers into two groups and send a reminder to just one. Compare the share of each group buying again within 30 days. Hold off on more ad spend if you cannot tell where orders came from."],
          ["Translate the NT$6,000 trial into settings", "As checked on 2026-12-28, Taipei time, most Google Ads campaigns using average daily budgets have a daily billed limit of twice that budget. With an unchanged budget for a full calendar month, the monthly limit is 30.4 times the budget. Dividing NT$6,000 by ten days gives NT$600 a day, but a day could cost NT$1,200 and five days could use the trial allowance. NT$600 is not a daily hard cap. These are billing limits; check reports for actual spend."],
          ["Calculate full-month and short trials separately", "At a fixed NT$200 daily budget for a full calendar month, the monthly limit is 200 × 30.4 = NT$6,080, exceeding NT$6,000 by NT$80. If all NT$6,000 is reserved for this campaign’s media spend, rounding down to NT$197 daily gives a monthly limit of NT$5,988.80. This neither predicts spend nor promises orders. For a ten-day trial, check campaign type, dates, account time zone and currency. For ten days with no budget edits and the 2× limit applicable, NT$300 daily gives a conservative billed upper-bound calculation: 10 × 2 × 300 = NT$6,000. Still assign someone to check cumulative costs daily, leave headroom and pause. Budget separately for other campaigns, creative, management and tax."],
          ["Recheck limits after edits", "A mid-month start, budget edit or end-date change needs a fresh calculation. After a budget change, the remaining period uses the new daily budget and remaining calendar days; the edit day’s daily limit still uses that day’s highest budget. Pay for Conversions and Performance Max with pay-per-lead goals have no such daily limit; the latter exception is specified in the English help page. Read the applicable rules and check the budget report and billed costs. Served costs can differ from billed costs after adjustments."]
        ]
      },
      lead: "How much of a sale can pay for advertising? With a purchase as the action, cost per action (CPA) is ad spend divided by valid orders. Return on ad spend (ROAS) is the conversion value attributed to those ads divided by ad spend. Here we use receipts after refunds.",
      metric: "4×",
      caption: "Target ROAS of 400% to keep NT$60 per order in this example.",
      caseTitle: "If the dashboard shows 400%, should you spend more?",
      scenario: "Suppose each valid order brings in NT$1,200. Goods, payment fees, packing and shipping cost NT$840, leaving NT$360 before advertising. This example assumes equal order values and excludes overhead and tax.",
      columns: [
        "Decision",
        "Calculation",
        "Threshold"
      ],
      rows: [
        ["Break even","1,200 ÷ 360","ROAS ≈ 333.33%"],
        ["Keep NT$60 per order","360 − 60","CPA up to NT$300"],
        ["Target return","1,200 ÷ 300","ROAS of 400%"],
        ["Test 20 orders","20 × 300","Cap of NT$6,000"]
      ],
      decision: "You spend NT$6,000. The platform reports 20 purchases, but the order system shows two full refunds. Assuming all costs on those two orders were recovered, 18 orders remain. CPA is about NT$333.33 and ROAS is 21,600 ÷ 6,000, or 360%. After ads you have NT$480 left, about NT$26.67 per order, short of the NT$60 target.",
      strategyTitle: "What if two online marketing channels claim the same sale?",
      strategy: "Suppose search ads claim 12 orders and social ads claim nine. Three order IDs appear on both lists, so the total is 12 + 9 − 3 = 18 valid orders. Dividing NT$6,000 by 21 instead would give a CPA of NT$285.71, making the campaign look as though it met the cap.",
      howTitle: "Agree on three rules before buying more ads",
      steps: [
        ["Choose a conversion you can verify","Count paid orders after the refund window and deduplicate by order ID. Track leads, carts and purchases separately. Counting leads as purchases makes the cost per purchase look artificially low."],
        ["Make channel reports comparable","Fix the currency, attribution window and refund cutoff. When two channels claim one order, count it once in the combined ledger. Split first-time and returning buyers before drawing conclusions about acquisition."],
        ["Put a spending limit in the plan","Twenty orders at the target CPA give you a cap of NT$6,000. Stop new spending at the cap. Wait for refunds to settle before expanding. Recalculate contribution per order if the product mix changes."]
      ],
      cautionTitle: "How can a healthy ROAS still leave a loss?",
      caution: "Suppose each refund costs NT$80 in unrecoverable shipping. That leaves NT$320 after another NT$160 deduction. An additional NT$500 in creative and management fees brings the result to a loss of NT$180. A platform can also assign a custom score to conversions. Verify that its value field represents actual receipts before using this calculation.",
      worksheet: "Set a stopping rule for the next campaign",
      tasks: [
        "Define a valid order, set a refund cutoff and deduplicate by order ID.",
        "Treat shipping and tax consistently across receipts and variable costs.",
        "Calculate break-even ROAS, target CPA and a total spending cap.",
        "Include creative, management and refund losses before increasing spend."
      ],
      fields: [
        "Target CPA and ROAS",
        "Spending cap and reconciliation date"
      ],
      sources: [
        ["Google Ads definition of average CPA","https://support.google.com/google-ads/answer/6396841?hl=en"],
        ["Google Ads guide to target return on ad spend","https://support.google.com/google-ads/answer/6268637?hl=en"],
        ["Google Ads spending limits", "https://support.google.com/google-ads/answer/10486637?hl=en"],
        ["Google Ads budget change rules", "https://support.google.com/google-ads/answer/10487143?hl=en"]
      ]
    }
  },
  {
    slug: "online-store",
    companion: "ecommerce",
    related: ["advertising","business-consulting"],
    zh: {
      topic: "開店成本",
      title: "網路開店費用怎麼算？比較平台抽成、月租和免運成本",
      summary: "試算網路開店的平台費，找出抽成和月租一樣貴的銷售額。再用 100 筆出貨、10 筆退貨，計算免運後要多接幾單才能打平。",
      choice: {
        label: "開店平台",
        title: "網路開店怎麼選平台？先找出抽成和月租的交會點",
        intro: "烘豆店賣給家庭（B2C）要讓新客容易找到商品，供貨給咖啡館（B2B）則得測試大量補貨。個人轉賣二手磨豆機（C2C），還要確認平台是否接受個人賣家與二手品。先排除無法接單的平台，再比費用。",
        next: "想看買賣雙方與訂單如何對應？從電子商務流程開始。",
        options: [
          ["先試一筆訂單", "還在找第一批散客，可以先在有買家搜尋的市集上架。已有固定客群，想讓咖啡館依約定價格補貨，就用自己的商品試跑租用式網店，確認能否分客戶定價和匯出訂單。"],
          ["比較同一筆月銷售額", "假設市集只抽 5%，租用式網店月租 1,200 元另抽 2%。都按退款後、不含運費的商品實收金額計費。月實收 1,200 ÷ (5% − 2%) ＝ 40,000 元時，選哪邊都付 2,000 元。這組新台幣試算只比較平台費。"],
          ["確認省下的錢夠不夠", "月實收 60,000 元時，市集收 3,000 元，網店收 2,400 元。若自己找客人每月要多花 800 元，省下的 600 元還差 200 元。金流費和物流也要另算，接著單獨看免運的影響。"],
          ["核對實際報價與年繳承諾", "以下依 2026-12-28（台北）官方頁面核對，和前面月租 1,200 元的假設分開。ShopStore 新手開店無月租、訂單費 5%，商品上限 24 件；小資開店標示每月 390 元、限年繳，年方案費為 390 × 12 ＝ 4,680 元，另收 2% 訂單費。390 元是月均價，不能當成可逐月付款。"],
          ["逐筆計費，再比較全年", "ShopStore 對已成立或已完成的訂單，以商品合計扣折扣與購物金後計費，不含運費與金流費；已取消、已退款或未完成結帳不計；帳單產生後才退款，需向客服提供證明申請審核豁免。每筆費用的小數無條件進位，再加總。假設每筆計費金額 399 元，每單分別收 20 元與 8 元。全年 1,200 筆時，新手方案 1,200 × 20 ＝ 24,000 元；小資方案 4,680 ＋ 1,200 × 8 ＝ 14,280 元。這是平台費估算，實際依訂單與帳單核對。"],
          ["只賣一季，也要算全年承諾", "若只在一季賣 300 筆、其餘月份零單，新手方案估 6,000 元，小資方案仍是 4,680 ＋ 300 × 8 ＝ 7,080 元，不能只計三個月的 390 元。這組每單 399 元的假設，每筆差 12 元，4,680 ÷ 12 ＝ 390 筆時兩方案費用相同。全年 1,200 筆若直接把 478,800 元乘 5%，只得 23,940 元，會比逐筆進位的 24,000 元少算 60 元。換客單價或退款狀態就逐筆重算。"],
          ["先查商品上限，再查收款費", "WACA 入門創業版標示方案費 0 元、商品上限 30 件；商務成長版每月 3,099 元、限年繳，全年 37,188 元、商品上限 2,000 件。平台不抽成不等於收款免費，金流商手續費仍另收。用同一份商品清單和訂單金額確認能否使用，再比較全年平台費；另列金流、物流、網域、加購、稅金、建置與找客成本。功能和計費基礎不同，這些數字不代表哪一家較適合。"]
        ]
      },
      lead: "網路開店先比兩筆費用。平台抽成和月租用同一個月的商品實收金額試算。運費和退貨則用同一批出貨紀錄結算。先找出哪個平台省錢，再看免運需要多接幾單才能補回運費收入。",
      metric: "126",
      caption: "在本例成本與退貨率下，全館免運約要出貨 126 單，才能追上原來 100 單的總貢獻。",
      caseTitle: "一件賣 800 元，為什麼免運少了 54 元？",
      scenario: "假設小店一單一件，出貨 100 單，10 單全額退款且退回商品可原價再售。留貨的 90 人各付 800 元，原方案另收 60 元運費。退貨者連運費一起退。以下為新台幣試算，金流費假設每筆固定且不退。",
      columns: [
        "100 筆出貨",
        "每單收運費",
        "全館免運"
      ],
      rows: [
        ["商品實收，90 × 800","72,000","72,000"],
        ["運費實收，90 × 60","5,400","0"],
        ["留貨成本，90 × 430","−38,700","−38,700"],
        ["寄出運費，100 × 75","−7,500","−7,500"],
        ["包材與金流，100 × 35","−3,500","−3,500"],
        ["退回運費，10 × 90","−900","−900"],
        ["整批貢獻","26,800","21,400"],
        ["每筆出貨貢獻","268","214"]
      ],
      decision: "退掉的 10 單原本就沒留下運費收入，所以平均每筆出貨少 5,400 ÷ 100 ＝ 54 元。假設商品組合、單位成本和退貨率不變，26,800 ÷ 214 約為 125.23，向上取整要 126 單。這是預估值，還沒扣廣告、人力、租金和稅。",
      howTitle: "用自己的出貨紀錄重算",
      steps: [
        ["先選已結清退貨的一批訂單","以出貨日分批，保留原訂單編號和退款關聯。出貨前取消的訂單另列，把部分退款按實際金額扣除。跨月退貨要回到原批次，才不會讓兩個月的成績一起失真。"],
        ["把收進來與付出去的運費拆開","平台補貼、顧客付的運費和物流商請款分開記錄。若退貨商品無法再售，要補列商品損失。假設其中 2 件報廢，兩個方案都要再扣 2 × 430 ＝ 860 元。"],
        ["試一次有上限的免運活動","保留相同商品、流量來源和觀察期間，記錄訪客、訂單、退貨及加班成本。等兩批退款都結束後，比較每位訪客的貢獻，才能同時看見轉換率和每單收入的變化。"]
      ],
      cautionTitle: "改成滿額免運會比較好嗎？",
      caution: "若加購一件只多留下 45 元，卻讓原本會收的 60 元運費歸零，這筆交易先少了 15 元。再看加購是否需要更大的箱子或更高運費。先挑一起買也不會增加包裹尺寸的組合試算。",
      worksheet: "列出免運測試前後要核對的數字",
      tasks: [
        "訂單與退款能對回原批次，分母採相同的出貨筆數定義。",
        "運費收入、物流費、平台補貼和退貨費分開記。",
        "報廢商品、包材、金流費與額外工時已列入。",
        "比較總貢獻、每單貢獻與每位訪客貢獻，再決定是否延長。"
      ],
      fields: [
        "原方案每單貢獻",
        "新方案最低出貨量"
      ],
      sources: [
        ["Google Analytics 電子商務購買與退款事件說明","https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?hl=zh-tw"],
        ["ShopStore 開店費用與商品上限", "https://shopstore.tw/price/"],
        ["ShopStore 訂單手續費計算規則", "https://shopstore.tw/article/67"],
        ["WACA 開店費用、商品上限與金流費說明", "https://www.waca.net/pricing/online-store"]
      ]
    },
    en: {
      topic: "Store economics",
      title: "Online store costs, from platform fees to free shipping",
      summary: "Compare a sales commission with a monthly store fee on the same receipts. Use 100 shipments and ten returns to estimate how many more orders free shipping needs.",
      choice: {
        label: "Selling platforms",
        title: "Which platform costs less at your sales volume?",
        intro: "A roaster selling to households (B2C) needs shoppers to find the beans. Supplying cafés (B2B) calls for a bulk reorder test. A person reselling a used grinder (C2C) needs a platform that accepts private sellers and secondhand goods. Check these requirements before comparing prices.",
        next: "See how ecommerce orders move between buyers and sellers.",
        options: [
          ["Try a real buying task", "For your first retail customers, try a marketplace where shoppers already search. If regular cafés need their agreed prices on repeat orders, test a hosted store with your own products. Check customer pricing and order exports."],
          ["Compare the same monthly sales", "Suppose the marketplace charges only 5% and the store costs NT$1,200 a month plus 2%. Both charge on product receipts after refunds, excluding shipping. At 1,200 ÷ (5% − 2%) = NT$40,000 a month, each costs NT$2,000. This example covers platform fees alone."],
          ["Check the savings", "At NT$60,000 a month, fees are NT$3,000 and NT$2,400 respectively. Spending an extra NT$800 to attract customers to the store would exceed the NT$600 saving by NT$200. Price payment processing and shipping separately. The next example isolates free delivery."],
          ["Check the annual commitment", "Official pages checked on 2026-12-28, Taipei time, give a separate comparison from the hypothetical NT$1,200 monthly store above. ShopStore’s entry plan has no subscription, a 5% order fee and a 24-product limit. Its small-business plan lists NT$390 per month, paid annually: 390 × 12 = NT$4,680, plus a 2% order fee. NT$390 is a monthly equivalent, not a monthly payment option."],
          ["Round each order, then total the year", "ShopStore charges established or completed orders on goods less discounts and store credit, excluding shipping and payment fees. Canceled, refunded and unfinished checkouts are excluded; refunds after billing require proof and a reviewed exemption request to support. Round each order fee up to the next whole NT dollar before adding. Assume each eligible order is NT$399: fees are NT$20 and NT$8. For 1,200 orders a year, estimate NT$24,000 for the entry plan and 4,680 + 1,200 × 8 = NT$14,280 for the annual plan. Reconcile these platform fee estimates with actual orders and bills."],
          ["A selling season still carries the annual fee", "For 300 orders in one season and none for the rest of the year, estimate NT$6,000 versus 4,680 + 300 × 8 = NT$7,080. Counting only three payments of NT$390 understates the annual commitment. With these NT$399 orders, fees differ by NT$12 per order, so 4,680 ÷ 12 = 390 orders makes the two costs equal. Multiplying annual sales of NT$478,800 by 5% gives NT$23,940, understating the per-order total of NT$24,000 by NT$60. Recalculate order by order if values or refund status change."],
          ["Check the catalog limit and collection costs", "WACA lists a zero-fee entry plan capped at 30 products. Its growth plan lists NT$3,099 per month, paid annually: NT$37,188 for a year and up to 2,000 products. No platform commission does not mean free payment collection: processors charge separately. Check the same catalog and order values for eligibility before comparing annual platform fees. Add payment processing, shipping, domains, extras, tax, setup and customer acquisition separately. Different features and fee bases prevent these figures alone from deciding which platform fits."]
        ]
      },
      lead: "Compare platform commissions and subscriptions using the same month of product receipts. Then settle shipping and returns for one batch of orders. That gives you two decisions. Which platform costs less, and how many extra orders would cover free shipping?",
      metric: "126",
      caption: "Estimated shipments needed with free shipping to match the contribution from 100 orders under the original policy.",
      caseTitle: "Why does removing a NT$60 fee cost NT$54 per shipment?",
      scenario: "Suppose a shop ships 100 one-item orders. Ten buyers receive a full refund including shipping, and their returned items can be resold at full price. The 90 customers who keep the item pay NT$800 each plus NT$60 shipping under the original policy. Amounts are illustrative NT$. Payment fees are fixed and nonrefundable.",
      columns: [
        "100 shipments",
        "Paid shipping",
        "Free shipping"
      ],
      rows: [
        ["Product receipts, 90 × 800","72,000","72,000"],
        ["Shipping receipts, 90 × 60","5,400","0"],
        ["Goods kept, 90 × 430","−38,700","−38,700"],
        ["Outbound cost, 100 × 75","−7,500","−7,500"],
        ["Packing and fees, 100 × 35","−3,500","−3,500"],
        ["Returns, 10 × 90","−900","−900"],
        ["Total contribution","26,800","21,400"],
        ["Per shipment","268","214"]
      ],
      decision: "The ten returned orders already contributed no shipping revenue. Each shipment therefore loses 5,400 ÷ 100 = NT$54 on average. Holding product mix, unit costs and return rate constant, 26,800 ÷ 214 is about 125.23. Round up to 126 shipments. This estimate comes before advertising, staff, rent and tax.",
      howTitle: "Repeat the calculation with your order history",
      steps: [
        ["Choose orders past their return window","Group by shipment date and match refunds to the original order ID. Separate cancellations before dispatch and use the actual amount for partial refunds. Match late returns to their original group to avoid distorting two months at once."],
        ["Separate shipping income and costs","Track platform subsidies, customer delivery charges and carrier bills independently. Add losses for stock that cannot be resold. If two items are written off, subtract a further 2 × 430 = NT$860 from each scenario."],
        ["Run a limited shipping test","Keep the product, traffic source and observation window comparable. Record visitors, purchases, returns and overtime. After both refund windows close, compare contribution per visitor to capture changes in conversion and order economics together."]
      ],
      cautionTitle: "Would a minimum order value work better?",
      caution: "An extra item contributing NT$45 that removes a NT$60 shipping fee leaves the store NT$15 worse off on that sale. Check whether the extra item also requires a larger box or a higher shipping rate. Start with combinations that fit in the existing parcel.",
      worksheet: "Reconcile the shipping experiment",
      tasks: [
        "Match refunds to the original group and use the same definition of a shipment.",
        "Separate shipping receipts, carrier costs, subsidies and return fees.",
        "Include stock write-offs, packaging, processing fees and extra work.",
        "Compare total contribution, contribution per shipment and contribution per visitor before extending the offer."
      ],
      fields: [
        "Original contribution per shipment",
        "Minimum shipments under the new policy"
      ],
      sources: [
        ["Google Analytics guide to ecommerce purchases and refunds","https://developers.google.com/analytics/devguides/collection/ga4/ecommerce"],
        ["ShopStore pricing and product limits (in Chinese)", "https://shopstore.tw/price/"],
        ["ShopStore per-order fee rules (in Chinese)", "https://shopstore.tw/article/67"],
        ["WACA pricing, product limits and payment fees (in Chinese)", "https://www.waca.net/pricing/online-store"]
      ]
    }
  },
  {
    slug: "website-maintenance",
    related: ["vps","ssl"],
    zh: {
      topic: "網站維運",
      title: "網站維護要做什麼？用一次備份還原演練排出維護清單",
      summary: "把例行工作、超時費和緊急支援算進網站維護年費。按天、週、月排好任務，再用測試訂單驗證還原結果。",
      choice: {
        label: "維護年費",
        title: "網站維護費用怎麼算？先問月費包到哪裡",
        intro: "假設商店收到每月 2,000 元的報價，包含監測、備份、例行更新和每月 2 小時的內容修改。先問主機、網域和備份空間由誰付。以下用假設的新台幣金額試算，這三項另計。",
        options: [
          ["算一整年", "月費合計 24,000 元。假設時數不能遞延，只有 3 月要改 5 小時，其餘月份都沒超時。每小時加收 900 元，3 月多付 (5 − 2) × 900 ＝ 2,700 元。"],
          ["加一次夜間故障", "若全年有一次夜間緊急處理，另收每次 3,000 元，已含當晚工時，這年共付 29,700 元。請對方列出夜間時段、何時開始計費，以及誰能同意加價。"],
          ["問清楚何時算修好", "假設 10:00 通報、10:15 有人接手，回應花了 15 分鐘。要知道何時能接單，請對方示範還原，拿一筆成功的測試訂單作為終點。"]
        ]
      },
      lead: "網站維護要能回答兩件事。網站壞了，多久能重新接單？重新開站時，最後幾筆訂單還在嗎？前者用復原時間目標（RTO）管理，後者用復原點目標（RPO）限制可接受的資料損失。",
      metric: "24 分鐘",
      caption: "演練中可能缺少的資料區間，比事先約定的 15 分鐘多了 9 分鐘。",
      caseTitle: "52 分鐘恢復服務，為什麼演練還沒過？",
      scenario: "假設小店容許停機 60 分鐘，最多接受 15 分鐘的資料缺口。用隔離環境和測試訂單演練，將商店時鐘統一為台灣時間。10:00 模擬服務中斷，記錄第一筆能再次完成的測試訂單。",
      columns: [
        "時間",
        "演練紀錄",
        "核對重點"
      ],
      rows: [
        ["09:36","最後可還原的訂單","記下訂單編號"],
        ["10:00","模擬中斷","開始計時"],
        ["10:38","資料還原完成","還沒驗收交易"],
        ["10:52","測試訂單完成","服務恢復"]
      ],
      decision: "10:00 到 10:52 共 52 分鐘，符合 RTO。09:36 到 10:00 相差 24 分鐘，超過 RPO。這段時間是可能丟失資料的範圍，實際缺幾筆還要核對訂單及付款紀錄。下一輪把備份間隔縮短或增加可回放的交易紀錄，再重做同一場演練。",
      howTitle: "從風險反推網站維護頻率",
      steps: [
        ["每天查會影響交易的異常","核對可用性、錯誤率、結帳流程和最近成功備份的時間。把異常交給具名值班人。若資料缺口只能有 15 分鐘，備份與告警就需要更密集地執行，每日查看只是複核。"],
        ["每週排一次變更窗口","整理待更新元件、相依版本與已知問題。先在測試站驗證登入、購物車和訂單，再約定取消變更的條件。遇到需要立即處理的重大風險，另走緊急流程。"],
        ["每月抽一份備份實際還原","在隔離環境停用外寄郵件、正式扣款及第三方通知。用去識別化測試資料核對筆數、最後訂單、圖片與權限。順便檢查網域、憑證到期提醒和離職帳號。"]
      ],
      cautionTitle: "備份顯示成功，還需要做什麼？",
      caution: "記下能還原的資料時間點、程式版本與環境需求。若資料庫已還原，圖片卻在另一個儲存空間，商品頁仍可能不完整。把每個缺口指派給負責人，約好複測日期。還原演練全程使用隔離副本，保留正式站原狀。",
      worksheet: "交接還原演練紀錄",
      tasks: [
        "事先約定 RTO、RPO、開始時間與恢復服務的判準。",
        "演練環境不對外發信、不扣款，也不覆蓋正式資料。",
        "核對最後一筆可還原訂單、圖片、權限與新訂單。",
        "分開記下停機時間、資料缺口、改善負責人與複測日。"
      ],
      fields: [
        "復原時間目標與實測",
        "復原點目標與實測"
      ],
      sources: [
        ["AWS 可靠性支柱，定期執行資料復原以驗證備份","https://docs.aws.amazon.com/zh_tw/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"]
      ]
    },
    en: {
      topic: "Site operations",
      title: "Website maintenance checklist and a timed backup restore drill",
      summary: "Estimate the annual cost of website maintenance, including extra work and emergency support. Test your backup with a timed restore and a sample order.",
      choice: {
        label: "Annual costs",
        title: "What does the monthly maintenance fee cover?",
        intro: "Suppose a plan costs NT$2,000 a month for monitoring, backups, routine updates and two hours of content edits. Ask who pays for hosting, the domain and backup storage. The following hypothetical quote excludes all three.",
        options: [
          ["Price a full year", "The base fee comes to NT$24,000. Unused hours expire each month. Only March runs over, with five hours of edits. At NT$900 per extra hour, March adds (5 − 2) × 900 = NT$2,700."],
          ["Include one night call", "One emergency call during the year costs another NT$3,000 including labor that night. That brings the year to NT$29,700. Ask which hours count as overnight, when billing starts and who can approve the charge."],
          ["Define recovery", "If you report an outage at 10:00 and someone takes the case at 10:15, the response took 15 minutes. To measure recovery, ask for a restore drill and stop the clock when a test order succeeds."]
        ]
      },
      lead: "How soon could your site take orders after a failure? Would the latest orders still be there? A recovery time objective (RTO) sets the downtime target. A recovery point objective (RPO) sets the acceptable data loss window.",
      metric: "24 min",
      caption: "Potential data gap in the drill, nine minutes beyond the agreed 15-minute limit.",
      caseTitle: "Why did a 52-minute recovery still fail the drill?",
      scenario: "Suppose a shop can tolerate 60 minutes offline and at most a 15-minute data gap. Use an isolated environment, test orders and a common clock set to Taiwan time. Simulate an outage at 10:00 and record when an order can next be completed.",
      columns: [
        "Time",
        "Drill event",
        "What to verify"
      ],
      rows: [
        ["09:36","Last restorable order","Record its ID"],
        ["10:00","Simulated outage","Start the clock"],
        ["10:38","Data restored","Checkout still untested"],
        ["10:52","Test order completed","Service recovered"]
      ],
      decision: "The 52 minutes from 10:00 to 10:52 meet the RTO. The 24 minutes between 09:36 and 10:00 exceed the RPO. Reconcile order and payment records to count how many orders actually went missing in that window. Shorten the backup interval or add replayable transaction logs, then repeat the drill.",
      howTitle: "Choose a maintenance schedule based on risk",
      steps: [
        ["Every day, look for threats to orders","Review uptime, error rates, checkout and the last successful backup time. Route anomalies to a named operator. A 15-minute data loss limit calls for more frequent protection and alerts. Daily review is an additional check."],
        ["Every week, reserve a change window","List component updates, related versions and known issues. Test sign-in, cart and ordering in staging and agree on rollback conditions. Handle urgent risks through a separate emergency process."],
        ["Every month, restore a sample backup","Disable outgoing mail, live payments and external notifications in an isolated environment. Use de-identified test records to check counts, the latest order, images and permissions. Check domain and certificate reminders and former staff access too."]
      ],
      cautionTitle: "What else matters after a successful backup?",
      caution: "Record the restorable point in time, software version and environment requirements. A restored database can still leave empty product photos if the images live elsewhere. Assign each gap to an owner and set a retest date. Run the entire drill on an isolated copy and leave production intact.",
      worksheet: "Hand over the recovery drill",
      tasks: [
        "Agree on RTO, RPO, start time and the definition of recovered service.",
        "Prevent live mail, payments and production writes in the drill.",
        "Check the latest restored order, images, access controls and a new order.",
        "Record downtime, data gap, repair owners and retest dates separately."
      ],
      fields: [
        "Recovery time target and result",
        "Recovery point target and result"
      ],
      sources: [
        ["AWS Reliability Pillar on testing backups through periodic recovery","https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"]
      ]
    }
  },
  {
    slug: "business-consulting",
    companion: "management-courses",
    related: ["online-store","startup"],
    zh: {
      topic: "顧問委託",
      title: "企管顧問費用怎麼比？用錯單率寫一份企業顧問委託書",
      summary: "把訪談、試行、文件和複查列入同一份企業顧問委託書，再比較兩份企管顧問報價。用 500 筆出貨示範如何訂改善目標和驗收。",
      choice: {
        label: "範圍與顧問費",
        title: "企業顧問報價少了複查，補回去還比較便宜嗎？",
        intro: "先想像一個月後要看到的成果。新人需要練習辨識品號，可以安排內訓。兩班人員看到的訂單版本不同，則要有人到現場找出更新在哪裡中斷。",
        next: "若要培養分析能力，先比較企管課程的作業和回饋方式。",
        options: [
          ["選課看作業", "想學營運管理，先讀課綱裡的流程分析和品質管理單元。找一份作業範例，看看能否拿到錯單資料、畫出流程，並依講師回饋修正。團隊內訓還可請講師試教同一道題。"],
          ["找顧問看交付", "看到「企管顧問」或「企業顧問」，請雙方各交一份工作範圍。這次要訪談兩班、交付流程圖、試行一次，再開一次複查會。問清楚每一步由誰做、何時交件。"],
          ["把報價補到同一範圍", "假設甲收 24,000 元，複查另收 4,000 元。乙收 27,000 元，已含複查。其餘條件相同，甲共 28,000 元，乙省 1,000 元。這是新台幣假設報價，簽約前還要寫下如何判斷改善。"]
        ]
      },
      lead: "請企管顧問前，先寫下誰遇到什麼問題、允許調整哪些流程、最後交付什麼。若資深員工也在交班時出錯，委託範圍就要涵蓋現場觀察、試行和交接。先對齊工作範圍，兩份報價才有得比。",
      metric: "20 筆",
      caption: "同樣出貨 500 筆，從 6% 降到 2% 至少要減少 20 筆錯單。",
      caseTitle: "先教揀貨，還是先改交班？",
      scenario: "假設倉庫四週出貨 500 筆，其中 30 筆有品項或數量錯誤。每單最多計一次，按第一個出錯環節分類。原始錯單率是 30 ÷ 500 ＝ 6%。以下是示例資料，用來決定第一個要查的環節。",
      columns: [
        "第一個出錯環節",
        "錯單數",
        "要查的證據"
      ],
      rows: [
        ["換班時訂單被修改","18","兩班看到的版本與時間"],
        ["新手看錯相似品號","8","品號標籤與實作紀錄"],
        ["包裝數量不符","4","覆核紀錄和箱內件數"],
        ["合計","30","30 ÷ 500 ＝ 6%"]
      ],
      decision: "先跟兩個班別走一次訂單修改流程。若揀貨單沒有同步更新，單靠課程很難補上資訊落差。即使 18 筆交班錯誤全部消失，仍有 12 ÷ 500 ＝ 2.4%。要達到 2% 的目標，還要從其他環節再減少至少 2 筆。",
      howTitle: "用同一批錯單比較兩種方案",
      steps: [
        ["請講師示範如何練習","課程需求可以寫成「給新人 10 張去識別化揀貨單，包含相似品號與臨時改單，學員需獨立找出最新版並正確完成 9 張」。兩週後由班長用新題目複測，記下常錯步驟。"],
        ["請企業顧問說明如何交付","委託書可寫成「訪談兩班，抽查改單時間，交付現況流程圖、責任分工表與一套版本確認程序。在一條出貨線試行，交接可更新的錯單追蹤表」。先約定誰能調整流程、資料如何去識別化與刪除。"],
        ["請現場主管驗收","試行後連看四週，沿用相同錯單定義，目標是錯單率不超過 2%，且出貨時間中位數不超過原來的 24 小時。按班別與訂單難度分組，另列每組出貨數，避免只看整體平均。"]
      ],
      cautionTitle: "如果出貨量只剩 300 筆呢？",
      caution: "同樣 2% 的上限就只容許 6 筆錯單。若錯單從 30 筆降到 9 筆，實際是 9 ÷ 300 ＝ 3%，還沒達標。若試行期間剛好少了複雜訂單，也要在結案報告列出差異，再決定要不要擴到其他班別。",
      worksheet: "帶去詢價的課程或顧問委託摘要",
      tasks: [
        "用同一期間的錯單數、總單數和實際案例描述問題。",
        "列出需要的試教、流程觀察、試行、文件與接手人。",
        "寫明可用資料、去識別方式、權限和合作結束的清理方式。",
        "約定驗收期間、目標比率、時效限制及未達標的修正安排。"
      ],
      fields: [
        "問題負責人與可改動範圍",
        "驗收指標和追蹤日期"
      ],
      sources: [
        ["Google 試算表說明，依班別建立資料透視表","https://support.google.com/docs/answer/1272900?hl=zh-Hant"]
      ]
    },
    en: {
      topic: "Hiring a consultant",
      title: "Business consulting fees and scope, from quotes to sign-off",
      summary: "Compare consulting fees for interviews, a pilot, documentation and a follow-up. Turn 500 shipments and 30 errors into a project brief with measurable targets.",
      choice: {
        label: "Scope and fees",
        title: "Is the lower quote still cheaper once you add the follow-up?",
        intro: "Picture the result you need in a month. New hires may need practice reading product codes. If two shifts see different versions of an order, someone needs to find where updates get lost.",
        next: "For help developing analytical skills, compare management courses by assignments and feedback.",
        options: [
          ["Read a sample assignment", "For an operations management course, look for process analysis and quality management in the syllabus. Can you work with order errors, map the process and revise it with instructor feedback? For team training, ask for a sample lesson on the same problem."],
          ["Specify the work", "Whether the provider calls it management consulting or business consulting, ask for a scope of work. Here you need interviews with both shifts, a process map, one pilot and one follow-up meeting. Ask who delivers each item and when."],
          ["Match the quotes", "Suppose A charges NT$24,000 plus NT$4,000 for the follow-up. B includes it in NT$27,000. With all other terms equal, A totals NT$28,000 and B saves NT$1,000. These are hypothetical quotes. Put a test for improvement in the brief before signing."]
        ]
      },
      lead: "Before hiring a consultant, write down who has a problem, which processes can change and what the team should receive. If experienced workers also make mistakes across shifts, include observation, a pilot and handover. Ask each consultant to quote for that scope.",
      metric: "20",
      caption: "Fewer errors needed to move from 6% to 2% at the same volume of 500 shipments.",
      caseTitle: "Teach picking skills or fix the shift handoff?",
      scenario: "Suppose a warehouse ships 500 orders in four weeks. Thirty contain the wrong item or quantity. Count each order once and classify it by the first error. The baseline is 30 ÷ 500 = 6%. Use these sample figures to decide what to investigate first.",
      columns: [
        "First point of failure",
        "Errors",
        "Evidence to inspect"
      ],
      rows: [
        ["Order changed at shift handoff","18","Version and timestamp seen by each shift"],
        ["New picker confused similar codes","8","Labels and practice records"],
        ["Packing quantity mismatch","4","Final check and physical count"],
        ["Total","30","30 ÷ 500 = 6%"]
      ],
      decision: "Walk through an amended order with both shifts. If the picking list never updates, a class alone cannot close that information gap. Even eliminating all 18 handoff errors leaves 12 ÷ 500 = 2.4%. To hit 2%, prevent at least two more errors elsewhere.",
      howTitle: "Compare both proposals against the same failures",
      steps: [
        ["Ask the trainer for a practical exercise","Give each new hire ten de-identified picking lists with similar product codes and last-minute changes. Require the learner to identify the latest version and complete nine correctly without help. Two weeks later, have a shift lead retest with fresh cases and log recurring mistakes."],
        ["Specify what a consultant must deliver","Ask for interviews on both shifts, a sample of change timestamps, a current process map, an ownership table and one version check. Pilot it on one shipping line and hand over an editable error log. Agree who can change the process and how records will be de-identified and deleted."],
        ["Put the supervisor in charge of sign-off","Track four weeks after the pilot using the same error definition. Target an error rate no higher than 2% and a median dispatch time no longer than the original 24 hours. Group results by shift and order complexity and include shipment counts for each group."]
      ],
      cautionTitle: "What if volume drops to 300 orders?",
      caution: "At 2%, the limit becomes six incorrect orders. A fall from 30 to nine errors gives 9 ÷ 300 = 3%, still above target. If the pilot also had fewer complex orders, document the shift in workload before deciding to roll the change out to other teams.",
      worksheet: "Draft the training or consulting brief",
      tasks: [
        "Describe the issue with errors, total volume and examples from the same period.",
        "Specify the sample lesson, process observation, pilot, documents and handover owner.",
        "Agree on permitted data, de-identification, access and end-of-project cleanup.",
        "Set the evaluation period, rate target, delivery limit and follow-up if results fall short."
      ],
      fields: [
        "Problem owner and scope of changes",
        "Acceptance measures and follow-up date"
      ],
      sources: [
        ["Google Sheets Help on grouping shift results with pivot tables","https://support.google.com/docs/answer/1272900?hl=en"]
      ]
    }
  }
];
