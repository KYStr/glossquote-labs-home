export const foundations = [
  {
    slug: "ecommerce",
    companion: "online-store",
    related: ["online-marketing", "web-design"],
    zh: {
      orderExercise: {
        "title": "四筆訂單，哪些算進電商統計？",
        "intro": "四位消費者分別向同一家零售店各下一筆獨立訂單。帆布袋每個 NT$420，不計運費、折扣與退貨。這份自編練習先依 OECD 2025 的統計口徑分類，下方 A17 另練習付款與退貨。",
        "orders": [
          [
            "甲買 1 個",
            "在家用購物車正式下單，到店付款取貨。"
          ],
          [
            "乙買 2 個",
            "在家只用通訊軟體的聊天視窗手打文字，請真人店員接單，之後線上轉帳。"
          ],
          [
            "丙買 3 個",
            "在家用同一通訊軟體內建的商品目錄和結帳按鈕送出訂單，系統自動接單。"
          ],
          [
            "丁買 4 個",
            "在實體店內的現場自助機下單。"
          ]
        ],
        "prompt": "先記下哪些計入電商，再算它們占四筆訂單的幾成，以及占全部訂單金額的幾成。四筆都是 B2C 嗎？",
        "jump": "想好後核對答案",
        "answerTitle": "核對下單方式，再看交易雙方",
        "answers": [
          [
            "甲計入",
            "依在家透過購物車正式下單的流程計入，之後到店付款取貨。"
          ],
          [
            "乙不計入",
            "這筆由真人閱讀並接下手打訊息訂單，屬於此統計口徑排除的人工接單。"
          ],
          [
            "丙計入",
            "這筆透過與乙相同軟體內的商品目錄和結帳功能遠端送出，並由系統自動接單。"
          ],
          [
            "丁不計入",
            "這筆在店內現場機台下單，屬於此統計口徑排除的現場訂單。"
          ]
        ],
        "totals": [
          "每張訂單計一次，四位顧客共 4 筆。甲、丙占 2 ÷ 4 = 50%。",
          "計入金額為 (1 ＋ 3) × 420 = NT$1,680。四筆總額為 (1 ＋ 2 ＋ 3 ＋ 4) × 420 = NT$4,200。金額占比為 1,680 ÷ 4,200 = 40%。",
          "四筆都是 B2C，因為賣家是商店、買家是消費者。通路是在哪裡接觸與下單，B2C 是誰賣給誰，是否計入電商統計則要另看下單流程。"
        ],
        "boundary": "聊天、社群或 QR 連結可能通往不同下單流程。逐筆查清顧客如何送出訂單、由誰或哪個系統接單，以及下單時所在位置。",
        "reference": "核對 OECD 2025 原文（英文，印刷第 15–17、19–20 頁）"
      },
      topic: "電子商務入門",
      title: "電子商務是什麼？從 B2B、B2C、C2C 到訂單、金流與物流",
      summary: "用同一家帆布袋店分清電商交易模式與銷售平台。跟著一張訂單核對付款失敗、重新付款、出貨、部分退款、庫存和實際撥款。",
      lead: "電子商務（電商）是透過網路上的訂購系統買賣商品或服務。依 OECD 的統計定義，關鍵在怎麼下單。在家用購物車下單、到超商取貨付款也算。看完網頁後打電話訂貨，則屬於電話訂單。",
      metric: "900 元",
      caption: "這張訂單只有一筆成功收款。退掉一個袋子後，顧客實付 900 元，店家還要另扣手續費。",
      choice: {
        label: "電商模式",
        title: "電子商務有哪些模式？從一個帆布袋看 B2B、B2C 和 C2C",
        intro: "先看訂單上誰賣給誰，再看在哪裡下單。市集可以有許多賣家，自家官網也能同時做零售和批發。光看網站名稱，無法決定是哪一種交易。",
        next: "已經知道要賣給誰？比較網路開店的抽成和月租。",
        options: [
          ["B2C，企業賣給消費者", "帆布袋店在市集賣一個袋子給通勤族。若訂單上的賣家仍是這家店，換到自家官網接單也屬於 B2C。顧客要看得到尺寸、顏色、運費和到貨時間。"],
          ["B2B，企業賣給企業", "同一家店透過批發訂購頁，賣一批袋子給要做活動贈品的公司。試下單時，檢查最低數量、約定單價、交貨批次和公司內部採購單號能否一一對上。"],
          ["C2C，個人賣給個人", "通勤族把用過的袋子刊登在二手市集，由另一名個人買下。要能辨認實際賣家、品況和交付方式。如果市集先買下商品再自行轉售，就要分別看前後兩筆交易。"]
        ]
      },
      caseTitle: "一張訂單有兩次付款紀錄，該寄幾箱？",
      scenario: "假設店家採先付款再出貨。訂單 A17 買了 3 個同款帆布袋，每個 420 元，另付運費 60 元。原本可售 8 個，下單後先保留 3 個。顧客第一次付款確定失敗，保留期間內用原訂單重試成功。金額均為新台幣。",
      columns: ["處理進度", "收款與退款", "可售庫存"],
      rows: [
        ["建立 A17", "尚未收款", "8 − 3 ＝ 5 個"],
        ["第一次付款失敗", "收款 0 元", "仍保留，剩 5 個"],
        ["第二次付款成功", "3 × 420 ＋ 60 ＝ 1,320 元", "仍有 5 個可售"],
        ["一箱寄出 3 個", "不再收款", "出庫並解除保留，仍為 5 個"],
        ["退回 1 個，驗貨合格", "退 420 元，運費照收", "5 ＋ 1 ＝ 6 個"]
      ],
      decision: "按訂單號核對商品，再按付款交易編號核對是否收款成功。這裡只有一筆成功收款，寄一箱。退貨後顧客留下 2 個，實付 1,320 − 420 ＝ 900 元，也等於 2 × 420 ＋ 60。庫存剩 6 個，加上顧客留下的 2 個，正好是原來的 8 個。",
      strategyTitle: "顧客付了 900 元，店家怎麼只收到 870 元？",
      strategy: "假設同一結算批次只有 A17，退款已入帳，金流商另扣 30 元手續費，沒有其他調整。應撥款是 900 − 30 ＝ 870 元。這筆錢還沒扣商品成本與物流費。若退款改在下一批扣，第一批會先撥 1,290 元，下一批再扣 420 元。兩批合看仍是 870 元。",
      howTitle: "第一次接單前，拿一筆測試單走完三條流程",
      steps: [
        ["資訊流，建立一份看得懂的訂單", "在測試環境用虛構品項，記下訂單號、品號、數量、售價與運費。讓客服只靠訂單號找出兩次付款嘗試、包裹和退款。付款重試時，原單與新交易編號要能互相追溯。"],
        ["金流，分開看付款、退款和撥款", "核對金流端的成功收款紀錄、退款編號與結算日期。若顧客只看到逾時，先查是否已扣款。結果未明先暫停出貨和再次請款，以免收兩次錢。貨到付款則另記物流商代收與匯回的日期。"],
        ["物流，確認哪一刻能重新賣", "核對保留量、實際寄出量、簽收與退件。退款可能比包裹早到。收到退件後要驗貨，確認能再賣才加回可售量。訂單逾期且確認未付款時，再依店內規則解除保留。"]
      ],
      cautionTitle: "換你對帳，退款完成但退件破損怎麼算？",
      caution: "沿用 A17，只把退回的那個改成破損且不能再賣。若退款和手續費不變，顧客仍付 900 元，店家仍收到 870 元。可售量只有 5 個。把破損的 1 個列入待處理品，才能解釋為什麼倉庫有 6 個，網站卻只能接 5 個的訂單。",
      worksheet: "用一張訂單對完款項與庫存",
      tasks: [
        "寫出實際賣家、買家和下單管道，標出誰收款、誰寄貨。",
        "對上每次付款的交易編號，排除失敗或重複紀錄，另列待確認款項。",
        "把出貨、退貨和可再售數量對回原品號，確認保留量沒有重扣。",
        "從成功收款扣除退款與手續費，核對撥款批次並記下差額。"
      ],
      fields: ["訂單號、成功收款與淨撥款", "期末可售量、待處理品和待查原因"],
      sources: [
        ["OECD 2025 年電子商務定義與判讀指引（英文）", "https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html"],
        ["Shopify 說明中心的訂單、付款、出貨與退貨狀態範例", "https://help.shopify.com/zh-TW/manual/fulfillment/managing-orders/order-status"]
      ]
    },
    en: {
      orderExercise: {
        "title": "Which of these four orders count as ecommerce?",
        "intro": "Four shoppers place four independent orders at the same retail shop. Totes cost NT$420 per bag. Ignore shipping, discounts and returns. This original exercise applies the OECD 2025 statistical framework. A17 below covers payments and returns.",
        "orders": [
          [
            "A buys 1 tote",
            "Checks out using a shopping cart at home, then pays and collects in store."
          ],
          [
            "B buys 2 totes",
            "At home, only types a message in the app’s chat window for a human clerk to take the order, then pays by online transfer."
          ],
          [
            "C buys 3 totes",
            "At home, uses the same messaging app’s built-in catalogue and checkout button. The system receives the order automatically."
          ],
          [
            "D buys 4 totes",
            "Orders on a self-service kiosk inside the physical shop."
          ]
        ],
        "prompt": "Choose the orders that count. What share of the four orders do they represent? What share of the total order value? Are all four B2C?",
        "jump": "Check your answers when ready",
        "answerTitle": "Check the ordering method, then the buyer and seller",
        "answers": [
          [
            "A counts",
            "It counts because the shopper formally checks out through a shopping cart at home, then pays and collects in store."
          ],
          [
            "B does not count",
            "A human reads the typed message and takes the order. This manual process falls outside this statistical framework."
          ],
          [
            "C counts",
            "The shopper uses the same app as B, submitting remotely through its catalogue and checkout features. The system receives the order automatically."
          ],
          [
            "D does not count",
            "The shopper orders on a kiosk inside the shop. This on-premise process falls outside this statistical framework."
          ]
        ],
        "totals": [
          "Count each order once. The four shoppers place 4 orders, and A and C account for 2 ÷ 4 = 50%.",
          "Their value is (1 + 3) × 420 = NT$1,680. All four total (1 + 2 + 3 + 4) × 420 = NT$4,200. The value share is 1,680 ÷ 4,200 = 40%.",
          "All four are B2C because the shop sells to consumers. A channel describes where contact and ordering happen. B2C describes who sells to whom. Statistical inclusion depends separately on the ordering process."
        ],
        "boundary": "Chat, social media and QR links can lead to different ordering flows. For each order, check how it is submitted, who or what receives it, and where the shopper is when ordering.",
        "reference": "Check OECD 2025, printed pages 15–17 and 19–20"
      },
      topic: "Ecommerce basics",
      title: "What is ecommerce? B2B, B2C, C2C and the life of an order",
      summary: "Identify the seller and buyer on a marketplace or store. Trace one order through a failed payment, a retry, shipping, a partial refund, inventory and payout.",
      lead: "Ecommerce is the sale of goods or services through a networked ordering system. Under the OECD definition, the ordering method matters. Checking out online from home and paying at a convenience store on pickup counts. Reading a product page and then calling to order is a phone sale.",
      metric: "NT$900",
      caption: "The shop collects one payment. After a refund for one bag, the customer pays NT$900 in total. Processing fees still come out of the shop’s payout.",
      choice: {
        label: "Business models",
        title: "How can the same tote bag be sold B2B, B2C or C2C?",
        intro: "Identify the seller and buyer on the order, then check where the order was placed. A marketplace can host many sellers. A shop’s own website can take both retail and wholesale orders.",
        next: "Already know your buyers? Compare online store commissions and monthly fees.",
        options: [
          ["B2C, business to consumer", "A bag shop sells a tote to a commuter through a marketplace. It is also B2C if the customer orders on the shop’s website and the shop remains the seller. Show the size, color, shipping cost and delivery estimate."],
          ["B2B, business to business", "The shop uses a wholesale order page to sell a batch of totes to a company for an event. Test whether the minimum quantity, agreed price, delivery batches and customer’s purchase order number all match."],
          ["C2C, consumer to consumer", "The commuter lists a used tote on a resale marketplace and another individual buys it. Check who is selling, the condition of the bag and how it will change hands. If the platform buys the tote and resells it, examine each sale separately."]
        ]
      },
      caseTitle: "One order, two payment attempts. How many parcels go out?",
      scenario: "Suppose the shop ships only after payment. Order A17 is for 3 identical totes at NT$420 each plus NT$60 shipping. Of 8 available bags, the shop reserves 3. The first payment fails with no charge. The buyer successfully retries the same order while the reservation is still active.",
      columns: ["Stage", "Money in or out", "Available stock"],
      rows: [
        ["Create A17", "No payment yet", "8 − 3 = 5 bags"],
        ["First attempt fails", "NT$0 collected", "Hold stays, 5 left"],
        ["Second attempt succeeds", "3 × 420 + 60 = NT$1,320", "5 available"],
        ["Ship 3 in one box", "No new charge", "Release hold at dispatch, still 5"],
        ["1 return passes inspection", "Refund NT$420, keep shipping fee", "5 + 1 = 6 bags"]
      ],
      decision: "Use the order ID to check the items and each payment ID to check the charges. One charge succeeded. Ship one box. After the return, the buyer keeps 2 bags and pays 1,320 − 420 = NT$900. That matches 2 × 420 + 60. The 6 bags in stock plus the 2 kept by the customer account for all 8.",
      strategyTitle: "Why did the shop get NT$870 when the customer paid NT$900?",
      strategy: "Suppose A17 is the only order in the payout, the refund has posted and the processor deducts a NT$30 fee with no other adjustments. The payout is 900 − 30 = NT$870 before goods and shipping costs. If the refund falls in the next batch, the first payout is NT$1,290 and the next batch has a NT$420 deduction. Together they still net NT$870.",
      howTitle: "Run a test order through three parts of the shop",
      steps: [
        ["Order records. Can support reconstruct the sale?", "Use a fictional product in a test environment. Record the order ID, product code, quantity, price and shipping fee. Ask support to find both payment attempts, the parcel and the refund using the order ID. Each retry needs a payment reference tied to that order."],
        ["Payments. Can you reconcile the payout?", "Check the successful charge, refund ID and settlement date with the processor. If checkout timed out, verify the charge before shipping or collecting another payment. For payment on delivery, record when the carrier collects the money and when it passes the funds on."],
        ["Shipping. When can you sell a return again?", "Check the reservation, dispatch, delivery and return. A refund can arrive before the parcel. Inspect the returned item before adding it back to available stock. For an expired order, confirm it is unpaid before releasing the hold under your store policy."]
      ],
      cautionTitle: "Your turn. What if the refund clears but the bag comes back damaged?",
      caution: "Change one fact about A17. The returned bag cannot be resold. With the same refund and fee, the buyer still pays NT$900 and the shop still gets NT$870. Only 5 bags are available. Set the damaged one aside to explain why 6 are in the warehouse but the site can accept orders for only 5.",
      worksheet: "Reconcile one order from sale to stock count",
      tasks: [
        "Identify the seller, buyer and order channel. Name who collects payment and who ships.",
        "Match payment IDs, exclude failed or duplicate entries and flag pending charges.",
        "Match shipments, returns and sellable items by product code. Check that reserved units came out only once.",
        "Deduct refunds and fees from successful charges. Match the payout batches and note discrepancies."
      ],
      fields: ["Order ID, successful charges and net payout", "Available units, stock on hold and unresolved differences"],
      sources: [
        ["OECD’s 2025 definition of ecommerce and interpretation guidelines", "https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html"],
        ["Shopify examples of order, payment, fulfillment and return statuses", "https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status"]
      ]
    }
  },
  {
    slug: "online-marketing",
    companion: "advertising",
    related: ["seo", "startup"],
    zh: {
      topic: "網路行銷入門",
      title: "網路行銷怎麼做？小店選管道、算成效的四週計畫",
      summary: "自然搜尋、社群貼文、電子報和付費廣告怎麼選？跟著單車店排四週行銷計畫，用到站次數、預約和實際到店數找出下一步。",
      lead: "網路行銷是透過搜尋、社群、電子郵件或廣告，讓有需要的人找到你並採取行動。小店可以先選一個目標，例如讓更多人預約單車保養並如期到店。接著找出顧客會在哪裡問問題，把答案和預約入口放在一起。",
      metric: "17 人次",
      caption: "兩週內的 24 筆預約中，有 17 筆如期到店。下圖比較各管道的網站造訪中，有多少比例完成預約且如期到店。",
      choice: {
        label: "選行銷管道",
        title: "先看客人缺什麼，再選網路行銷管道",
        intro: "假設你經營一家單車店，只剩平日的保養時段有空。先把服務區域、保養內容、所需時間和空檔放在同一頁。再依顧客的問題挑一兩個管道測試。",
        next: "已確定要買廣告？先算廣告投放的預算上限。",
        options: [
          ["有人主動找店，先做自然搜尋", "想像顧客搜尋「台中單車保養要多久」。在服務頁直接說明檢查項目、交車時間和預約流程。若有人點進來卻找不到平日時段，先修正預約頁，再寫下一篇文章。"],
          ["顧客不清楚服務內容，先用社群示範", "把店裡常被問的問題做成短片，例如店員接車後會檢查哪些部位，哪些工作要另外預約。在允許商家分享的社團附上保養頁連結，記下留言中反覆出現、頁面卻沒回答的問題。"],
          ["舊客想再預約，寄信給已訂閱的顧客", "只寄給主動訂閱提醒的顧客，說明收信原因，提供取消訂閱的方式，並排除已退訂者。看收件人有多少再次到店。這組人已認識店家，應與陌生訪客分開看。"],
          ["想填補近期空檔，可以測試付費曝光", "先查還有多少可預約名額，確認手機能完成預約，再為服務範圍內的平日時段設一筆小額測試預算。額滿或達支出上限就停。付費搜尋和自然搜尋要分列，才能查出哪一筆有花廣告費。"]
        ]
      },
      caseTitle: "社群帶來較多到站次數，為什麼到店人次較少？",
      scenario: "以下是兩週的假設紀錄。兩個管道都連到同一張保養預約頁，服務內容與可選時段一致。本例把一次造訪記為一個工作階段，同一人分兩次來就算兩次。分母是從該管道進入預約頁的工作階段數。分子只計當次完成預約，且預約後 7 天內到店的工作階段，每次最多算一筆。",
      columns: ["同一期間", "自然搜尋", "社群貼文"],
      rows: [
        ["到站次數", "120", "200"],
        ["當次完成預約", "12", "12"],
        ["取消／未到", "2／1", "2／2"],
        ["實際到店", "12 − 2 − 1 ＝ 9", "12 − 2 − 2 ＝ 8"],
        ["預約率", "12 ÷ 120 ＝ 10%", "12 ÷ 200 ＝ 6%"],
        ["到站後到店率", "9 ÷ 120 ＝ 7.5%", "8 ÷ 200 ＝ 4%"]
      ],
      decision: "這批資料每次預約都在不同的工作階段完成。兩邊合計有 17 次到店，整體到店率是 17 ÷ 320，約 5.31%。若直接平均 7.5% 和 4%，會得到 5.75%，忽略兩邊到站次數不同。社群到站後的預約率是 6%，可以先檢查貼文承諾的時段和預約頁是否一致。",
      strategyTitle: "收過電子報的 6 位熟客回店，能列進同一張表嗎？",
      strategy: "假設另外寄給 80 位訂閱者，4 封退信，剩下 76 位各收到一封。其中 6 位在寄出後 7 天內再度到店，回店率是 6 ÷ 76，約 7.89%。這裡分母是收件人，前表分母是到站次數。有人可能收過信又從搜尋進站，合計實際服務量時要用預約編號去重。",
      howTitle: "把四週工作排進店裡的行事曆",
      steps: [
        ["第 1 週，寫下目標和記錄方式", "把「增加曝光」改寫成「填補平日保養空檔」。定好哪些服務算一次、取消怎麼記和 7 天截止日。試走手機預約流程。社群連結可以用 UTM 參數標記來源、媒介和活動名稱，例如把貼文的媒介設成 social，活動名稱設成 weekday。別把姓名、電話或信箱寫進網址。"],
        ["第 2 到 3 週，讓兩個入口通往同一頁", "保留原有搜尋入口，發布一則社群示範。每天記錄各管道到站、預約、剩餘名額、支出和工時。依完成預約的那次到站來源歸類，查不到就另列未知。這次只比較兩個能辨認的入口。"],
        ["第 4 週，等最後一筆也觀察滿 7 天", "把預約編號對回到店紀錄，排除取消和未到。若頁面真的漏寫平日時段，下一輪只改這一處，沿用相同算法。若到站次數是零，標成無法計算，先查連結和紀錄。"]
      ],
      cautionTitle: "下一輪該把時間全留給搜尋嗎？",
      caution: "兩組只差 1 次到店。搜尋者可能本來就急著保養，社群觀眾也可能隔天才搜尋店名。這張表無法證明哪個管道多帶來一位顧客。再查各時段是否額滿、每種做法用了多少工時，才能判斷下週值得先改哪一步。",
      worksheet: "排一輪可以核對的網路行銷測試",
      tasks: [
        "選一種服務、一個行動和可接單數，確認手機能完成流程。",
        "寫下到站、預約、到店的定義，區分付費、自然流量與舊客提醒。",
        "對齊服務、名額和觀察天數，核對重複、取消、未到及來源不明的預約。",
        "用各自的分母計算比率，附上實際筆數、工時與支出，再選一處修改。"
      ],
      fields: ["目標、比較管道與觀察截止日", "有效到店次數 ÷ 到站次數、下輪要改的地方"],
      sources: [
        ["Google Analytics 對自然搜尋、社群、電子郵件與付費管道的分類", "https://support.google.com/analytics/answer/9756891?hl=zh-Hant"],
        ["Google Analytics 的來源、媒介和活動標記說明", "https://support.google.com/analytics/answer/11242870?hl=zh-Hant"]
      ]
    },
    en: {
      topic: "Online marketing basics",
      title: "A four-week online marketing plan for a small business",
      summary: "Choose between organic search, social posts, opt-in email and paid ads. Follow a bike shop from visits to bookings to actual appointments over four weeks.",
      lead: "Online marketing uses search, social media, email or ads to reach people who need what you offer and help them take action. Start with one outcome, such as customers booking a bike service and showing up. Find where they ask questions and put the answers next to the booking link.",
      metric: "17 visits",
      caption: "Of 24 bookings made in two weeks, 17 led to a shop visit. The chart shows the share of website sessions that led to a booking and a visit.",
      choice: {
        label: "Choose a channel",
        title: "What do customers need from your online marketing?",
        intro: "Suppose your bike shop has weekday service slots to fill. Put the service area, work included, time required and available slots on one page. Pick one or two channels based on the questions people ask.",
        next: "Ready to pay for ads? Set an ad budget first.",
        options: [
          ["People are looking for a shop. Use organic search.", "Imagine a rider searching for how long bike servicing takes in Taichung. Describe the checks, pickup time and booking steps on the service page. If visitors cannot find weekday openings, fix the booking page before writing another article."],
          ["Riders are unsure what the service covers. Show them on social media.", "Film an answer to a common question, such as what the shop checks at drop-off and which jobs need a separate appointment. Share a service link in communities that welcome business posts. Look for recurring questions in comments that the page leaves unanswered."],
          ["Past customers want reminders. Use opt-in email.", "Write only to customers who requested reminders. Explain why they received the email, include an unsubscribe option and exclude anyone who opted out. Count how many recipients return to the shop. Keep this familiar audience separate from new visitors."],
          ["Slots will expire soon. Consider a paid placement.", "Count the openings, test booking on a phone and set a small trial budget for weekday service within your area. Stop when the slots fill or you hit the cap. Keep paid and organic search separate so you can trace the spend."]
        ]
      },
      caseTitle: "Why were there fewer shop visits despite more social traffic?",
      scenario: "In this two-week example, both channels lead to the same booking page with the same service and slots. Here each visit to the website counts as one session. The same rider can visit twice. The denominator counts sessions that start on this page from each channel. Count a session in the numerator only if the rider books during that session and attends within 7 days of booking. Count each session at most once.",
      columns: ["Same period", "Organic search", "Social post"],
      rows: [
        ["Sessions", "120", "200"],
        ["Same-session bookings", "12", "12"],
        ["Canceled / missed", "2 / 1", "2 / 2"],
        ["Attended", "12 − 2 − 1 = 9", "12 − 2 − 2 = 8"],
        ["Booking rate", "12 ÷ 120 = 10%", "12 ÷ 200 = 6%"],
        ["Attendance per session", "9 ÷ 120 = 7.5%", "8 ÷ 200 = 4%"]
      ],
      decision: "Each booking came from a separate session in this example. The combined rate is 17 shop visits divided by 320 sessions, about 5.31%. Taking the simple average of 7.5% and 4% gives 5.75% and ignores the different traffic volumes. Only 6% of social sessions ended in a booking. Check whether the slots promised in the post match the page.",
      strategyTitle: "Can you add 6 returning email subscribers to that table?",
      strategy: "Suppose you email 80 subscribers separately. Four messages bounce and 76 people each receive one. If 6 return within 7 days of sending, the return rate is 6 ÷ 76, about 7.89%. That denominator counts recipients. The table counts sessions. An email recipient might also arrive through search, so deduplicate by booking ID when counting services performed.",
      howTitle: "Put the four-week plan on the shop calendar",
      steps: [
        ["Week 1. Define success and test the records.", "Replace a goal like more visibility with filling weekday service slots. Define a service, record cancellations separately and set the 7-day cutoff. Test a mobile booking. On social links, use UTM parameters to label the source, medium and campaign. For example, set the medium to social and the campaign to weekday. Keep names, phone numbers and email addresses out of URLs."],
        ["Weeks 2 and 3. Send both audiences to the same page.", "Keep the existing search entry and publish one social demonstration. Record daily sessions and bookings by channel, open slots, spending and staff time. Use the source of the booking session. Keep unknown sources separate. This comparison covers just the two identifiable channels."],
        ["Week 4. Give the last booking its full 7 days.", "Match booking IDs to attendance and remove cancellations and no-shows. If the page omitted weekday hours, change that one detail next round and repeat the calculation. With zero sessions, mark the rate unavailable and check the link and records."]
      ],
      cautionTitle: "Should you spend all your time on search next week?",
      caution: "Only one visit separates the groups. People searching might already need urgent service. A rider who saw the post could search for your name the next day. These figures cannot tell you which channel caused an extra visit. Check whether slots sold out and compare staff time before deciding what to change.",
      worksheet: "Plan a measurable online marketing test",
      tasks: [
        "Pick one service and one action. Count available slots and test the process on a phone.",
        "Define a session, booking and shop visit. Separate paid traffic, organic visits and customer reminders.",
        "Match the service, availability and observation window. Reconcile duplicate, canceled, missed and unknown-source bookings.",
        "Use the right denominator for each rate. Include counts, labor and spending before choosing one change."
      ],
      fields: ["Goal, channels and observation cutoff", "Attended bookings ÷ sessions and one change to try next"],
      sources: [
        ["Google Analytics channel definitions for search, social, email and paid traffic", "https://support.google.com/analytics/answer/9756891?hl=en"],
        ["Google Analytics guidance on source, medium and campaign tags", "https://support.google.com/analytics/answer/11242870?hl=en"]
      ]
    }
  },
  {
    slug: "management-courses",
    companion: "business-consulting",
    related: ["startup", "online-store"],
    zh: {
      topic: "企業管理選課",
      title: "企管課程有哪些？大學選課與在職進修的課綱比較法",
      summary: "用午餐店的五個經營問題認識企管課程。查臺大與政大的修課資料，再用真實課綱拆解個人作業和小組評分。附在職進修選課檢查表。",
      lead: "企管課程教人怎麼用有限的人力、時間和經費做決定。選大學課程，先查自己入學年度和組別適用的必修表，再看這學期的課綱。在職進修，可以先寫下想獨立完成的工作，再找有練習、講評和修改機會的課。",
      metric: "45%",
      caption: "MIT 2013 年春季一門作業管理課的總成績中，小組作業占 45%。想練個人分析，還得看自己要交什麼。",
      choice: {
        label: "五類課程",
        title: "企管課程學什麼？用一間午餐店看五個方向",
        intro: "午餐店考慮開放校園預訂。下面是按工作問題整理的選課地圖。各校科目名稱、先修要求和必選修安排請以適用的課程表為準。",
        next: "若需要有人到現場改流程，先看看企管顧問的委託範圍。",
        options: [
          ["行銷管理，誰會提早訂餐？", "訪談趕著上課的學生和有固定休息時間的教職員。做出兩種取餐方案，寫下各自要解決的問題，以及哪些預訂紀錄會讓你改變判斷。"],
          ["會計與財務管理，多賣一份能剩多少？", "把餐盒、食材和每單手續費列成單位成本表，再把每月租金另列。試算不同訂單量下能留下多少錢，另外標出採購付款日和平台撥款日。"],
          ["統計與決策分析，哪一天真的比較常遲交？", "把每天遲交份數除以當天訂單總份數，連同原始筆數列出。再依時段分組，檢查差異是否集中在午休前後。"],
          ["作業與供應鏈管理，取餐隊伍卡在哪裡？", "畫出備餐、裝盒、核單與交付流程。量每站處理一份要多久，找出最慢的站，再寫一份能測試的排班方案。"],
          ["組織行為與人力資源，誰決定臨時改單？", "替櫃檯與廚房設計一次交班演練。寫明誰可修改、誰要覆核、怎麼確認兩邊看到相同版本，請另一組照表試走。"]
        ]
      },
      caseTitle: "課名一樣，個人練習和分組報告各占多少？",
      scenario: "臺大工管系把不同入學學年度與組別的修課資料分開列。政大企管系也說明「作業管理」曾改名為「營運與供應鏈管理」。先核對自己的科目代碼，再打開當期課綱。以下改用 MIT 公開的 2013 年春季研究所課程 15.761，示範怎麼讀評分表。",
      columns: ["評量項目", "個人占總分", "小組占總分"],
      rows: [
        ["課堂參與", "20%", "—"],
        ["書評與平時作業", "10% ＋ 10%", "—"],
        ["3 份短篇個案分析", "15%", "—"],
        ["2 份深入個案分析", "—", "25%"],
        ["模擬活動與報告", "—", "20%"],
        ["合計", "55%", "45%"]
      ],
      decision: "個人部分合計 55%，其中 20 個百分點來自課堂參與。個人書面作業合計 35%。再讀作業說明，會發現短篇個案要交一頁備忘錄，深入個案則由最多 3 人合作。這是歷史課例，不能用它推定臺灣各校的配分或目前開課情形。",
      strategyTitle: "有評分，也會有人幫我改嗎？",
      strategy: "課綱列出課堂發言的評量依據，例如能否回應同學的觀點。若你想練的是寫決策摘要，還要問「第一版誰看？會指出算式或假設的問題嗎？下一次作業前能否交修正版？」分組總分無法告訴你自己的分析哪一步需要重做。",
      howTitle: "學生、上班族和帶團隊的人，各查一件事",
      steps: [
        ["在校生先查能否接著修", "把入學年度、組別、課號和先修科目放在一起，核對開課學期、必選修與衝堂情形。若舊課名或跨系課程對不上，帶兩份課綱向系辦確認採計方式，再排後續課。"],
        ["在職進修把課後時間排進去", "用自編案例比一比。假設甲是 8 小時工作坊，當天跟做一次，沒有課後批改。乙連上 4 週，每週 2 小時上課、1 小時寫作業，共 12 小時，能依講評重交一次。只想熟悉方法可先選甲。要練到能獨立提案，先確認乙的回饋日期和每週空檔。"],
        ["帶團隊先分清學習與執行", "若目標是讓同事自己畫流程圖，請授課者示範一份去識別化作業怎麼講評。若還要進店觀察尖峰排隊、改排班並陪跑試行，另列現場工作、責任人和驗收方式，不把它當作一般上課就會交付的成果。"]
      ],
      cautionTitle: "選課前試做，半小時能核完 48 份午餐嗎？",
      caution: "這是自編的作業管理練習。假設餐盒已備妥，只有 1 人逐份核單，每份固定花 45 秒，沒有中斷。30 分鐘有 1,800 秒，最多核完 1,800 ÷ 45 ＝ 40 份，還差 8 份。若維持 1 人，每份平均最多只能用 37.5 秒。把答案寫成一頁提案，再請同學或同事指出一個要驗證的假設，例如改單會多花多久。",
      worksheet: "帶著一份想完成的作業去選課",
      tasks: [
        "核對入學年度、組別、先修科目與學分採計，或確認在職班的上課時段。",
        "找到一份實際作業，記下要獨立完成的成果，以及小組成績的比重。",
        "問清楚誰給回饋、何時拿到、能否修正，排入準備和小組會議時間。",
        "寫下課後要獨自重做的任務，以及如何檢查結果。"
      ],
      fields: ["想完成的作品、適用課號或班別", "每週所需時間、講評和重交日期"],
      sources: [
        ["臺大工管系大學部各入學年度修課說明", "https://management.ntu.edu.tw/BA/course/bacourse"],
        ["政大企管系學士班課程與必修科目常見問題", "https://ba.nccu.edu.tw/zh_tw/programs/CurriculumUndergraduate"],
        ["MIT 開放式課程 15.761 的個案作業說明（英文）", "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/assignments/"],
        ["MIT 開放式課程 15.761 的課綱與評分比重（英文）", "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/syllabus/"]
      ]
    },
    en: {
      topic: "Studying business administration",
      title: "How to compare management courses at university and at work",
      summary: "Explore five business subjects, check degree requirements in Taiwan and read a real syllabus for individual work, team grades and questions to ask about feedback.",
      lead: "Management courses teach you to make decisions with limited time, money and staff. At a university in Taiwan, start with the requirements for your entry year and track, then read this term’s syllabus. If you are studying while working, name a task you want to handle independently. Look for practice, feedback and a chance to revise.",
      metric: "45%",
      caption: "Group work counted for 45% of the grade in an MIT operations course in spring 2013. To judge the individual practice, look at what each person submitted.",
      choice: {
        label: "Five subject areas",
        title: "What do you study in management courses? Five questions for a lunch shop",
        intro: "A lunch shop is considering advance orders for a campus pickup. Use the questions below to find a subject to study. Check your own program for course names, prerequisites and required or elective status.",
        next: "Need someone to redesign the process on site? See how to scope a consulting project.",
        options: [
          ["Marketing. Who would order ahead?", "Interview students rushing to class and staff with fixed lunch breaks. Design two pickup options. Name the problem each solves and the order patterns that would change your mind."],
          ["Accounting and finance. What does one more lunch contribute?", "List packaging, ingredients and per-order fees on a unit cost sheet. Record monthly rent separately. Compare the amount left at different order volumes, then mark when you pay suppliers and when the platform pays you."],
          ["Statistics and decision analysis. Which day has more late meals?", "Divide late meals by total meals ordered each day and show the original counts. Group by time slot to check whether the difference is concentrated around the lunch break."],
          ["Operations and supply chains. Where does the queue form?", "Map preparation, packing, order checks and pickup. Time one meal at each station. Identify the slowest step and propose a staffing change you can test."],
          ["Organizational behavior and human resources. Who approves a late change?", "Design a shift handover exercise for the counter and kitchen. Specify who can edit, who checks and how both sides confirm the latest version. Ask another group to try the instructions."]
        ]
      },
      caseTitle: "How much of the grade comes from individual work?",
      scenario: "National Taiwan University lists business administration requirements by entry year and track. National Chengchi University explains a course name change from operations management to operations and supply chain management. Check the course code and current syllabus for your program. For a worked example, here is the grading scheme for MIT’s graduate course 15.761 in spring 2013.",
      columns: ["Assessment", "Individual share", "Team share"],
      rows: [
        ["Participation", "20%", "—"],
        ["Book review and homework", "10% + 10%", "—"],
        ["3 short case analyses", "15%", "—"],
        ["2 in-depth cases", "—", "25%"],
        ["Simulations and reports", "—", "20%"],
        ["Total", "55%", "45%"]
      ],
      decision: "Individual work accounted for 55% of the grade, including 20 percentage points for participation. Individual written work made up 35%. The assignment page specifies a one-page memo for a short case and teams of up to 3 for the deeper cases. These figures describe a historical course. Check local grading policies and current availability separately.",
      strategyTitle: "Will anyone help you revise your work?",
      strategy: "The syllabus explains how contributions to discussion are assessed, including how well they build on other students’ comments. For practice writing a decision memo, ask who reads the first draft, whether they flag faulty calculations or assumptions, and whether you can revise before the next assignment. A shared grade alone cannot identify which step of your analysis needs work.",
      howTitle: "Choose the check that fits your situation",
      steps: [
        ["Students. Can you take the next course?", "Match entry year, track, course code and prerequisites. Check the term, timetable and degree requirements. If a renamed or cross-listed course is unclear, bring both syllabi to the department and confirm how the credit will count before scheduling the next course."],
        ["Working adults. Count time outside class.", "Imagine an 8-hour workshop with a guided exercise and no later review. A second option has 4 weeks of classes at 2 hours a week plus 1 hour of homework each week, totaling 12 hours with one revision after feedback. For an introduction, the workshop may suffice. To write a proposal independently, check the feedback date and your weekly availability for the second option."],
        ["Team leads. Decide who implements the change.", "To teach process mapping, ask how the instructor would critique an anonymized submission. If you need someone to observe peak queues, revise shifts and support a pilot, agree separately on the on-site work, owner and acceptance criteria."]
      ],
      cautionTitle: "Try a sample task. Can you check 48 lunches in half an hour?",
      caution: "In this original exercise, all meals are ready. One person checks them in sequence at 45 seconds each without interruption. In 30 minutes there are 1,800 seconds, enough for 1,800 ÷ 45 = 40 meals. That leaves 8 unchecked. To finish all 48 with one checker, each check can average at most 37.5 seconds. Write a one-page proposal and ask a peer to flag an assumption to test, such as the extra time for a changed order.",
      worksheet: "Choose a course around a task you want to complete",
      tasks: [
        "Verify entry year, track, prerequisites and credit rules, or check whether sessions fit your work schedule.",
        "Find an actual assignment. Record the individual output and the share of the grade earned in teams.",
        "Ask who gives feedback, when it arrives and whether you can revise. Schedule preparation and team meetings.",
        "Choose a task to repeat independently afterward and a way to check the result."
      ],
      fields: ["Target work sample and course code or section", "Hours per week, feedback date and revision deadline"],
      sources: [
        ["National Taiwan University business administration requirements by entry year (Chinese)", "https://management.ntu.edu.tw/BA/course/bacourse"],
        ["National Chengchi University undergraduate curriculum and course FAQs (Chinese)", "https://ba.nccu.edu.tw/zh_tw/programs/CurriculumUndergraduate"],
        ["MIT OpenCourseWare 15.761 case assignments", "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/assignments/"],
        ["MIT OpenCourseWare 15.761 syllabus and grade weights", "https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/pages/syllabus/"]
      ]
    }
  }
];
