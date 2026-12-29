// Additional decisions appear before the original cases. Each link stays in the reader’s language.
export const decisions = {
  startup: {
    next: ["business-consulting", "practice"],
    zh: {
      label: "創業諮詢",
      title: "第一次開班人數不足，下次怎麼試？",
      intro: "週六的手工裝訂課有 11 人說想來，8 人付款，沒達到 12 人的開班門檻。依約退款後，可以先用新創圓夢網的地圖查所在地有哪些創業支援，再向服務單位確認適用對象和預約方式。",
      tools: [
        ["新創圓夢網｜預約一對一創業諮詢", "https://startup.sme.gov.tw/home/modules/talk/"],
        ["創業資源地圖｜按地區找支援", "https://startup.sme.gov.tw/home/modules/rMap/"]
      ],
      steps: [
        ["帶著報名紀錄問", "準備原始招生文案、場地保留期限和去除個資的付款與退款統計。問顧問「有 3 人想來卻沒付款，我要怎麼分辨是時段不合，還是報名流程卡住了？」"],
        ["找出中斷的那一步", "請這 3 人回想上次報名時停在哪一步。若有兩人都找不到付款說明，先把付款步驟移到報名頁，再請人試走一次。這一輪先保留原價和時段。"]
      ],
      follow: "需要請人協助檢查流程嗎？",
      link: "看錯單案例怎麼約定顧問要交付的成果"
    },
    en: {
      label: "Startup advice",
      title: "What should you test after canceling a class?",
      intro: "Eleven people wanted to join your Saturday bookbinding workshop. Eight paid and you needed 12. Once you’ve issued refunds as agreed, use Taiwan’s startup resource map to find local support. Check who can apply and how to book with the provider.",
      tools: [
        ["Request one-on-one startup advice in Taiwan (in Chinese)", "https://startup.sme.gov.tw/home/modules/talk/"],
        ["Find startup resources by region (in Chinese)", "https://startup.sme.gov.tw/home/modules/rMap/"]
      ],
      steps: [
        ["Bring your booking records", "Take the original invitation, the venue’s hold deadline and anonymous payment and refund totals. Ask the adviser, “Three people wanted to come but didn’t pay. How can I tell if the time didn’t suit them or they got stuck signing up?”"],
        ["Find where people stopped", "Ask those three people where they stopped during signup. If two couldn’t find the payment instructions, move them to the signup page and have someone try again. Keep the price and time the same for this test."]
      ],
      follow: "Need help checking a process?",
      link: "See how to agree on consulting deliverables for shipping errors"
    }
  },
  "business-consulting": {
    next: ["startup", "example"],
    zh: {
      label: "經營諮詢",
      title: "交班時常出錯，找誰問？",
      intro: "創業者或符合中小企業認定標準的企業，可以向經濟部中小及新創企業署的馬上辦服務中心詢問經營管理問題。先準備一張去除個資的改單紀錄，標出兩班各自看到的版本和時間。",
      tools: [
        ["馬上辦服務中心｜查申請條件和聯絡方式", "https://www.sme.gov.tw/article-tw-2893-13195"],
        ["產業發展署｜技術服務能量登錄合格機構名單", "https://data.gov.tw/dataset/29791"]
      ],
      steps: [
        ["向服務中心說明問題", "「四週內有 30 筆錯單，其中 18 筆發生在換班改單時。想找人陪兩班走一次流程，查明哪一步漏了更新，可以洽詢哪種輔導？」"],
        ["核對廠商的登錄資料", "若廠商聲稱已登錄，下載名單核對廠商名稱、登錄服務項目和登錄期限。名單未涵蓋所有顧問，列名也不代表政府推薦或保證成效。"],
        ["請顧問示範怎麼驗收", "問對方「臨時改單時，誰收回舊揀貨單？接班的人怎麼確認拿到新版？」請兩班照顧問交付的流程圖模擬出貨一次。若仍有人拿舊單出貨，就請顧問補上負責人和確認步驟再測。"]
      ],
      follow: "租場地前，想先確認有多少人願意付款嗎？",
      link: "看裝訂課怎麼用付款人數決定是否租教室"
    },
    en: {
      label: "Business advice",
      title: "Who can help with shipping errors at shift changes?",
      intro: "Founders and businesses that meet Taiwan’s SME criteria can ask the government’s SME service center about operations. Bring an anonymized order change log showing which version each shift saw and when.",
      tools: [
        ["Check SME service center eligibility and contacts (in Chinese)", "https://www.sme.gov.tw/article-tw-2893-13195"],
        ["Industrial Development Administration register of qualified technical service providers (in Chinese)", "https://data.gov.tw/dataset/29791"]
      ],
      steps: [
        ["Ask the service center", "“Of 30 shipping errors in four weeks, 18 involved orders changed at shift handover. What kind of support could help us walk through the process with both shifts and find where updates get lost?”"],
        ["Check a registration claim", "Download the list and match the provider’s name, registered services and registration expiry date. The list doesn’t cover all consultants. Registration doesn’t mean the government recommends the provider or guarantees results."],
        ["Ask the consultant for a demonstration", "“Who withdraws the old pick list when an order changes? How does the next shift know it has the latest version?” Have both shifts follow the consultant’s flowchart for one mock order. If anyone ships from the old list, ask the consultant to specify who checks the version and how, then retest."]
      ],
      follow: "Wondering how to gauge demand before committing to a venue?",
      link: "See how paid bookings guide a workshop rental decision"
    }
  },
  "web-design": {
    next: ["seo", "decision"],
    zh: {
      label: "改版練習",
      title: "網頁設計練習，讓車友用手機預約換內胎",
      intro: "假設週六要騎車上班。你想先知道換內胎要多少錢、要等多久，還有上午幾點能去。比較兩個版本，再展開時段試試看。這是虛構單車行的示範頁，不會送出預約。",
      study: {
        shop: "河堤單車",
        before: "改版前",
        after: "改版後",
        greeting: "歡迎光臨河堤單車",
        notices: [
          ["最新消息", "週六照常營業，歡迎來店。"],
          ["門市服務", "販售配件、換內胎、調整煞車。"],
          ["預約須知", "費用和可預約時間請來電洽詢。"]
        ],
        service: "通勤車換內胎",
        price: "NT$350",
        duration: "約 30 分鐘",
        included: "含一條內胎與工資。外胎另估價。",
        action: "查看週六時段",
        full: "額滿",
        available: "可預約"
      },
      steps: [
        ["自己畫一次", "在紙上畫出手機版。把費用和包含項目放近，讓人一眼看懂工資是否另計。本例在預設字級下，兩者相隔 8 像素，往下留 24 像素再放「查看週六時段」。用 Tab 移到這行，按 Enter 展開。10:00 已額滿，最早可約 11:00。"],
        ["驗收預約成功", "在測試站選週六 11:00，送出後應顯示服務、時間與編號，例如 R-17。店員用編號只查得到一筆相符的預約，才算完成。"],
        ["驗收臨時額滿", "請另一位測試者先訂走 11:00。畫面應提示「週六剛額滿，已保留你選的換內胎服務，請改選日期」。確認鍵盤焦點能回到日期選單，且沒有發出成功編號。"]
      ],
      follow: "想知道顧客會用什麼詞找這項服務？",
      link: "從搜尋報表找出顧客實際問的問題",
      sources: [
        ["W3C 無障礙表單指南，說明如何回報成功與錯誤（英文）", "https://www.w3.org/WAI/tutorials/forms/notifications/"]
      ]
    },
    en: {
      label: "Design exercise",
      title: "A mobile redesign for a bike repair shop",
      intro: "You need a new inner tube before your Saturday commute. How much will it cost, how long will it take and how early can you get in? Compare the two pages and open the schedule. The shop is fictional and the demo takes no bookings.",
      study: {
        shop: "Towpath Cycles",
        before: "Before",
        after: "After",
        greeting: "Welcome to Towpath Cycles",
        notices: [
          ["News", "We’re open as usual this Saturday."],
          ["In the shop", "Accessories, inner tubes and brake adjustments."],
          ["Appointments", "Call for prices and appointment times."]
        ],
        service: "Commuter bike tube replacement",
        price: "NT$350",
        duration: "About 30 minutes",
        included: "Includes one tube and fitting. A new tire costs extra.",
        action: "See Saturday times",
        full: "Full",
        available: "Available"
      },
      steps: [
        ["Sketch your own version", "Sketch a phone screen. Keep the price and what it covers close so riders can tell if labor costs extra. At the default text size this example leaves 8 pixels between them, then 24 pixels before “See Saturday times”. Tab to that line and press Enter. With 10:00 full, the first opening is 11:00."],
        ["Check a successful booking", "On a test site, book Saturday at 11:00. The confirmation should show the service, time and a reference such as R-17. Have the mechanic look it up and check that exactly one matching booking exists."],
        ["Test a last-minute conflict", "Have another tester take 11:00 first. Expect a message like “Saturday just filled up. Tube replacement is still selected. Please pick another day.” Check that keyboard focus can return to the date picker and no confirmation number appears."]
      ],
      follow: "How would riders search for this repair?",
      link: "Find real customer queries in Search Console",
      sources: [
        ["W3C WAI guidance on success and error messages", "https://www.w3.org/WAI/tutorials/forms/notifications/"]
      ]
    }
  },
  "domain-registration": {
    next: ["ssl", "decision"],
    zh: {
      fees: {
        "title": "台灣 .tw 網址申請費用，三年怎麼算？",
        "intro": "以下是 2026-12-29 查閱的兩個普通 .tw 公開方案，不代表全市場價格。金額為新台幣。逐年試算假設後續價格與合購資格不變，付款前仍須核對最新結帳金額、稅費及到期日。",
        "items": [
          [
            "中華電信年繳或一次買三年，差多少？",
            "一年新申請、續用各 NT$800。若逐年付費且價格不變，800 × 3 = NT$2,400。一次三年新申請或續用為 NT$2,160，差 2,400 − 2,160 = NT$240。",
            [
              "中華電信官方基本費率",
              "https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165"
            ]
          ],
          [
            "智邦 URL.com.tw 合購一定比較省嗎？",
            "單買 NT$820／年，同價三年為 820 × 3 = NT$2,460。與網站或企業信箱合購，首年 NT$720、續約 NT$700／年，網域部分三年為 720 ＋ 700 × 2 = NT$2,120，少 NT$340。搭配服務費另計。若本來不需要這些服務，三年額外服務費超過 NT$340，合購總額就比單買網址高。",
            [
              "智邦 URL.com.tw 官方網址價目與注意事項",
              "https://hosting.url.com.tw/buyurl.html"
            ]
          ]
        ],
        "follow": "智邦由網路中文提供域名註冊。上述合購價的續約須與網站或信箱合併結帳。搭配服務不續約時，DNS 代管與後續網域續約改由網路中文處理。到期未續用可能中斷網站與信箱，請提前核對各方案期限與續用條件。下方甲、乙與 NT$112 差額仍是假設練習，不是這兩家的報價。"
      },
      label: "查網址與申請",
      title: "想註冊 .tw 或 .com.tw，先去哪裡查？",
      intro: "先到台灣網路資訊中心（TWNIC）分別查兩種結尾。輸入想用的名稱，省略 https://、www 和網頁路徑。顯示可申請時，名稱還沒保留給你。",
      tools: [
        ["到 TWNIC 查詢 .tw 網域", "https://twnic.tw/dnservice/register/?lang=zh-tw"],
        ["查 TWNIC 受理註冊機構名單", "https://twnic.tw/dnservice/register/registrar.php?lang=zh-tw"]
      ],
      steps: [
        ["先核對申請資格", "個人作品集可先看泛用型 .tw，申請人不限身分，名稱仍有格式和保留字限制。台灣的公司、行號、有限合夥、其他營利組織或執行業務專業人士，依法登記並完成稅籍登記後，可申請 .com.tw。外國公司、有限合夥或其他組織依其本國法設立登記也可申請。"],
        ["選註冊商，再送件", "從 TWNIC 名單挑出受理該類別的機構，核對續約價、轉出條件及帳號取回方式。若改選 .com，可查 ICANN 的通用頂級網域註冊商名錄。向註冊商填寫實際註冊人資料，依通知驗證信箱、配合資格查核並付款。"],
        ["確認到期日，再接網站", "在管理後台核對拼字、註冊狀態和到期日。指定續約負責人，另設到期提醒。依主機商指示在目前管理 DNS 的地方設定網站記錄，再測試根網域、www 和收發信。"]
      ],
      follow: "如果只有其中一個網址跳出安全警告，先停止操作。",
      link: "逐一核對憑證涵蓋的主機名稱",
      sources: [
        ["TWNIC 網域申請資格與註冊流程", "https://twnic.tw/dnservice/qa.php?lang=zh-tw"],
        ["ICANN 認證的通用頂級網域註冊商名錄（英文）", "https://www.icann.org/en/contracted-parties/accredited-registrars/list-of-accredited-registrars"]
      ]
    },
    en: {
      fees: {
        "title": "What does an ordinary .tw domain cost in Taiwan?",
        "intro": "Two public offers checked on 2026-12-29, not market-wide prices. Amounts are in NT$. Year-by-year calculations assume unchanged rates and bundle eligibility. Confirm current checkout totals, tax treatment and expiry dates before paying.",
        "items": [
          [
            "How much does a three-year Chunghwa Telecom payment save?",
            "Registration and renewal each cost NT$800 for one year. At unchanged annual rates, 800 × 3 = NT$2,400. Three-year registration or renewal costs NT$2,160. The difference is 2,400 − 2,160 = NT$240.",
            [
              "Chunghwa Telecom official rates (in Chinese)",
              "https://www.cht.com.tw/home/enterprise/products-services/enterprise-value-added/business-app/165"
            ]
          ],
          [
            "Does a URL.com.tw bundle always cost less?",
            "A standalone domain costs NT$820/year. At unchanged rates, 820 × 3 = NT$2,460. Bundling with website or business email service gives NT$720 initially and NT$700/year for renewal. Domain fees are 720 + 700 × 2 = NT$2,120, saving NT$340. Companion services cost extra. If unneeded services add more than NT$340 over three years, the bundle costs more than the standalone domain.",
            [
              "URL.com.tw official domain prices and terms (in Chinese)",
              "https://hosting.url.com.tw/buyurl.html"
            ]
          ]
        ],
        "follow": "URL.com.tw resells registration provided by Net-Chinese. Renewal at the quoted bundle rate requires checkout with website or email service. If that service is not renewed, Net-Chinese handles DNS and later domain renewals. Renew before expiry to avoid site/mail interruption. Check each offer’s terms. The A/B example and NT$112 difference below remain hypothetical, not these providers’ quotes."
      },
      label: "Check a Taiwan domain",
      title: "Can I register a .tw or .com.tw name?",
      intro: "Check each ending separately at the Taiwan Network Information Center (TWNIC). Leave out https://, www and the page path. A name shown as available can still be taken before you finish registering it.",
      tools: [
        ["Check a .tw name at TWNIC", "https://twnic.tw/dnservice/register/?lang=en"],
        ["Find a TWNIC-accredited registrar", "https://twnic.tw/dnservice/register/registrar.php?lang=en"]
      ],
      steps: [
        ["Check eligibility", "For a personal portfolio, consider a generic .tw name. Anyone can apply, subject to naming rules and reserved words. In Taiwan, legally registered companies, businesses, limited partnerships, other for-profit organizations and professional practitioners can apply for .com.tw after completing tax registration. Foreign companies, limited partnerships and other organizations qualify through registration under their home country’s laws."],
        ["Choose a registrar and apply", "Use TWNIC’s list to find a registrar that offers the ending you need. Compare renewal fees, transfer terms and account recovery. For .com, use ICANN’s list of accredited registrars for generic top-level domains. Enter the actual registrant’s details with the registrar, confirm the email address, complete any eligibility checks and pay."],
        ["Record the expiry date and connect the site", "Check the spelling, registration status and expiry date in the control panel. Assign someone to handle renewal and set a separate reminder. Add the host’s records at your current DNS provider, then test the bare domain, www and mail in both directions."]
      ],
      follow: "If only one address triggers a security warning, stop there.",
      link: "Check which hostnames the certificate covers",
      sources: [
        ["TWNIC registration process and eligibility rules", "https://twnic.tw/dnservice/qa.php?lang=en"],
        ["ICANN list of accredited registrars for generic top-level domains", "https://www.icann.org/en/contracted-parties/accredited-registrars/list-of-accredited-registrars"]
      ]
    }
  },
  seo: {
    next: ["web-design", "decision"],
    zh: {
      label: "搜尋問題診斷",
      title: "Google 搜不到這一頁，該先改哪裡？",
      intro: "在 Google Search Console（GSC）用「網址檢查」查完整的公開網址。先看 Google 保存的索引狀態。建立索引代表這頁有機會顯示，再到「成效」看實際曝光與點擊。從符合現況的第一項開始，一次只做一個改動。",
      steps: [
        ["Google 還不知道這個網址", "從已收錄的相關頁面加一條能直接點到這頁的連結，並核對網站地圖中的網址。"],
        ["已發現，尚未檢索", "先用即時測試確認 Google 能擷取網頁。若無法擷取，依原因檢查主機回應或檢索限制。若順利通過，稍後再看是否出現檢索日期。"],
        ["已檢索，還沒建立索引", "查看未收錄原因。檢查是否誤設 noindex，或和另一頁內容重複。若 Google 選了其他標準網址，先確認哪一頁應該保留。即時測試通過後，仍要回來確認索引狀態。"],
        ["已收錄，但曝光少或排名靠後", "在「成效」選台灣和網頁搜尋，固定裝置與日期。沒有曝光時，先確認篩選條件和標準網址。選一個有曝光的查詢，切到「網頁」看實際出現哪一頁。例如查「換內胎多少錢」卻出現門市介紹，先檢查服務頁有沒有寫清楚含工資的價格。"],
        ["排名接近，點閱率卻下降", "點閱率（CTR）是點擊次數除以曝光次數。比較同一查詢、頁面和裝置在兩段完整期間的結果。若標題沒說明費用包含什麼，試著補上這項資訊。先記錄原樣，等 Google 重新檢索後再比較。"]
      ],
      follow: "顧客點進來，卻找不到預約入口嗎？",
      link: "用單車行範例重排服務頁",
      sources: [
        ["Google Search Console 網址檢查工具", "https://support.google.com/webmasters/answer/9012289?hl=zh-Hant"],
        ["Google Search Console 網頁索引報表與未建立索引的原因", "https://support.google.com/webmasters/answer/7440203?hl=zh-Hant"]
      ]
    },
    en: {
      label: "Diagnose search issues",
      title: "Where should I start if a page is hard to find?",
      intro: "Inspect the full public URL in Google Search Console (GSC). Check the index status Google has on file. Indexing makes a page eligible to appear. Open Performance to see actual impressions and clicks. Pick the first situation that fits and make one change at a time.",
      steps: [
        ["Google hasn’t seen the URL", "Add a direct link from a relevant indexed page and check the URL in your sitemap."],
        ["Discovered but still waiting for a crawl", "Run a live test to see if Google can fetch the page. If it fails, check the server response or crawl restrictions indicated in the report. If it passes, check back later for a crawl date."],
        ["Crawled but still outside the index", "Read the exclusion reason. Check for an accidental noindex directive or a duplicate page. If Google chose another canonical URL, decide which version you want to keep. A successful live test checks the current page. Return later to confirm its index status."],
        ["Indexed with few impressions or a low position", "In Performance, choose Taiwan and Web search. Keep the device and dates consistent. If impressions are missing, check your filters and the canonical URL. Select a query with impressions and open Pages. If “cost to replace a bike tube” brings up the shop profile, check whether the service page gives a price including labor."],
        ["Similar position, fewer clicks per impression", "Click-through rate (CTR) is clicks divided by impressions. Compare the same query, page and device over two complete periods. If the title leaves out what the price covers, try adding that detail. Save the original and compare again after Google recrawls the page."]
      ],
      follow: "Can riders find the appointment option after they click?",
      link: "Rework a bike shop’s service page",
      sources: [
        ["Google Search Console URL Inspection tool", "https://support.google.com/webmasters/answer/9012289?hl=en"],
        ["Google Search Console Page indexing report and reasons for exclusion", "https://support.google.com/webmasters/answer/7440203?hl=en"]
      ]
    }
  },
  ssl: {
    next: ["domain-registration", "practice"],
    zh: {
      label: "選擇憑證",
      title: "官網和付款頁要用哪一種 SSL 憑證？",
      intro: "HTTPS 透過 TLS 保護瀏覽器和網站間的傳輸。向主機商詢價時，先列出每個入口的主機名稱和管理人，再分開確認憑證要涵蓋哪些名稱、要驗證誰。",
      steps: [
        ["三個固定入口", "若同一平台管理 example.com、www.example.com 和 pay.shop.example.com，可以申請一張多網域憑證，讓主體別名（SAN）逐一列出這三個名稱。若付款站由另一家業者管理，請對方為它提供合適的憑證並負責續期。私鑰留在各自管理的環境。"],
        ["經常新增同一層的子網域", "若常開設 taipei.example.com、tainan.example.com 這類分店站，可評估 *.example.com。根網域 example.com 要另列。更深一層的 pay.shop.example.com 需列出完整名稱，或由 *.shop.example.com 涵蓋。"],
        ["確認採購要求", "網域驗證（DV）核對申請人對網域的控制權或使用授權。若合約要求驗證組織身分，核對組織驗證（OV）或延伸驗證（EV）的條件。即使採用 OV 或 EV，仍要逐一核對 SAN。"]
      ],
      follow: "若瀏覽器收到另一個網站的憑證，先請維運人員確認連線到了哪一台主機。",
      link: "核對 DNS 記錄與網站入口",
      sources: [
        ["RFC 9525 第 6.3 節，網域名稱與萬用字元的比對方式（英文）", "https://www.rfc-editor.org/rfc/rfc9525.html"],
        ["CA/Browser Forum 公開信任的 TLS 憑證基準要求（英文）", "https://cabforum.org/working-groups/server/baseline-requirements/requirements/"]
      ]
    },
    en: {
      label: "Choose a certificate",
      title: "Which SSL certificate covers the site and checkout?",
      intro: "HTTPS uses TLS to protect traffic between the browser and the site. List each hostname and its operator. Ask the provider which names the certificate will cover and whose identity must be verified.",
      steps: [
        ["Three fixed addresses", "If one platform runs example.com, www.example.com and pay.shop.example.com, a multi-domain certificate can list all three in its Subject Alternative Name (SAN) extension. If a separate provider runs checkout, have it provision and renew a suitable certificate there. Keep each private key with its operator."],
        ["Frequent additions at the same level", "For new branches like taipei.example.com and tainan.example.com, consider *.example.com. List the apex example.com separately. For the deeper pay.shop.example.com, use its exact name or cover it with *.shop.example.com."],
        ["Purchasing requirements", "Domain validation (DV) checks control of a domain or authorization to use it. If a contract requires the organization’s identity to be verified, check the requirements for organization validation (OV) or extended validation (EV). You still need to check the SAN entries for every hostname."]
      ],
      follow: "If a browser receives a certificate for another site, ask the operator which server handled the request.",
      link: "Check DNS records for each address",
      sources: [
        ["RFC 9525 section 6.3 on matching DNS names and wildcards", "https://www.rfc-editor.org/rfc/rfc9525.html"],
        ["CA/Browser Forum baseline requirements for publicly trusted TLS certificates", "https://cabforum.org/working-groups/server/baseline-requirements/requirements/"]
      ]
    }
  },
  vps: {
    next: ["website-maintenance", "example"],
    zh: {
      label: "主機年費試算",
      title: "共享主機、VPS 和代管雲端，一年要花多少？",
      intro: "同一間小店每月對外傳輸 100 GB，每天備份一份，保留 7 天。假設用量固定，維運每小時折合新台幣 600 元。以下為虛構試算。各方案的年費為含人力的 12 個月總成本，未含稅金、搬站與建置費。",
      plans: [
        ["共享主機", "NT$8,160", "每月主機 300 元、備份 80 元，傳輸在額度內。每月維運 0.5 小時。", "(380 + 0.5 × 600) × 12", "先確認方案允許執行排程報表。"],
        ["自行管理的 VPS", "NT$21,600", "每月主機 450 元、備份 100 元、超額傳輸 50 元。", "(600 + 2 × 600) × 12", "店家每月留 2 小時更新系統、監控與測試還原。"],
        ["代管雲端主機", "NT$18,000", "每月主機與代管 950 元、備份 150 元、超額傳輸 100 元。每月維運 0.5 小時。", "(1,200 + 0.5 × 600) × 12", "假設業者處理系統更新，店家仍須驗證還原結果。"]
      ],
      calculation: "先把每月工時折成費用，加到月付帳單，再乘以 12。各方案內含的傳輸額度不同。",
      steps: [
        ["用工時找出分界", "代管每月比 VPS 多付 600 元，剛好等於 1 小時人力。本例每月省下 1.5 小時，全年合計少花 3,600 元。若團隊實際每月只省半小時，就要重算。"],
        ["先測試，再按年付費", "在隔離的測試環境使用同一份範例資料，停用正式扣款和通知。暖機後模擬 10 位顧客同時結帳。有匯出報表和沒有匯出各跑 15 分鐘，記錄失敗筆數、回應時間與報表完成時間。排除無法準時交報表的方案，再比較年費。"]
      ],
      quotes: {"title": "台灣 VPS 牌價與免費試用，怎麼核對？", "intro": "以下公開資料核對於 2026-12-28（台北），未做效能實測，也不代表推薦。牌價只列主機費，與上方含工時的總成本分開。業者規格保留原頁的 GB，記憶體案例則使用 GiB。", "items": [["遠振 TW - VPS - XS", "1 核心、2 GB 記憶體、25 GB SSD，每月流量 2,000 GB，頻寬上限 50 Mbps。月繳 NT$840，年繳 NT$9,240。按月付 12 次為 840 × 12 ＝ 10,080 元，比年繳多 840 元。每週 VM 備份需加購，仍要另確認如何達成上方每天備份的要求。", ["遠振台灣 VPS 方案原頁", "https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F"]], ["六度 TWHICLOUDL2-12", "方案介紹列 1 vCPU、2 GB 記憶體、30 GB SSD，網路最高 1 Gbps，每月流量 100 GB，NT$2,900／月。先記下這份頁面的方案名稱與額度。", ["六度 HiCloud 方案介紹", "https://6do.com.tw/tw-hicloud.php"]], ["六度 Linux 1C / 2G / 30G", "公開方案列表列 1 vCPU、2 GB RAM、30 GB NVMe SSD，網路最高 1 Gbps，每月流量 200 GB，NT$3,690／月起，超量另計。兩頁資料分開保留，請業者確認各自適用的方案與合約，不把它們當成同一份報價。", ["六度 HiCloud 公開方案列表", "https://my.6do.com.tw/index.php/store/tw-hicloud"]], ["陣列科技首月試用", "原頁提供企業實名申請的首月免費試用。預算只將這一個月列為試用，後續使用費用須另確認。申請前問清到期處理、正式月費與資料取回方式，條件依申請當日為準。", ["陣列科技試用與合約說明", "https://www.mtsc.com.tw/cloud-hosting/"]]], "follow": "若業者確認每月 150 GB 全屬計費流量，100 GB 額度會超出 50 GB，200 GB 額度則剩 50 GB。詢價時一併確認超量單價、上傳或下載的計量方向、備份頻率與保留天數、含稅口徑和合約期限，再估自己的全年總成本。"},
      follow: "即使主機費含備份，也要確認故障時會損失多少筆訂單。",
      link: "用還原演練估算資料缺口",
      sources: [
        ["AWS 定期測試備份還原的實務建議", "https://docs.aws.amazon.com/zh_tw/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"]
      ]
    },
    en: {
      label: "Annual hosting costs",
      title: "What does a year of hosting cost?",
      intro: "Compare three plans for one shop with 100 GB of outbound traffic per month and daily backups kept for 7 days. Assume steady usage and value staff time at NT$600 an hour. Each plan shows a fictional 12-month total including staff time. Budget separately for tax, setup and migration.",
      plans: [
        ["Shared hosting", "NT$8,160", "Monthly fees are NT$300 for hosting and NT$80 for backups. Traffic stays within the allowance. Allow 0.5 hours of staff time monthly.", "(380 + 0.5 × 600) × 12", "Check that scheduled reports can run on the plan."],
        ["Self-managed VPS", "NT$21,600", "Each month costs NT$450 for hosting, NT$100 for backups and NT$50 for excess traffic.", "(600 + 2 × 600) × 12", "The shop sets aside 2 hours each month for updates, monitoring and restore tests."],
        ["Managed cloud hosting", "NT$18,000", "Monthly fees are NT$950 for managed hosting, NT$150 for backups and NT$100 for excess traffic. Allow 0.5 hours of staff time monthly.", "(1,200 + 0.5 × 600) × 12", "Assume the host handles system updates. The shop still checks restored data."]
      ],
      calculation: "Add monthly staff hours times the hourly rate to the monthly fees, then multiply by 12. Each plan includes a different traffic allowance.",
      steps: [
        ["Find the labor break-even point", "Managed hosting costs NT$600 more per month in fees than the VPS. That buys 1 hour of staff time. In this example it saves 1.5 hours per month, cutting annual costs by NT$3,600. Recalculate if your team saves only half an hour."],
        ["Test before paying for a year", "Use the same sample data in your own isolated test environment with live payments and notifications disabled. After warming up, simulate 10 simultaneous shoppers checking out. Run for 15 minutes each with and without a report export. Record failed orders, response times and when the report finishes. Rule out plans that miss the report deadline before comparing costs."]
      ],
      quotes: {"title": "Check Taiwan VPS quotes and trial terms", "intro": "These public listings were checked on 2026-12-28, Taipei time, without performance tests or endorsements. Hosting fees below are separate from the staff-inclusive totals above. Keep providers’ GB labels separate from the GiB used in the memory example.", "items": [["Host.com.tw TW - VPS - XS", "The listing gives 1 CPU core, 2 GB memory, 25 GB SSD, 2,000 GB monthly transfer and a 50 Mbps bandwidth cap. Pay NT$840 monthly or NT$9,240 annually. Twelve monthly payments total 840 × 12 = NT$10,080, or NT$840 more than annual payment. Weekly VM backups cost extra. Confirm a daily-backup arrangement separately for the example above.", ["Host.com.tw Taiwan VPS plans (in Chinese)", "https://host.com.tw/%E5%8F%B0%E7%81%A3VPS%E4%B8%BB%E6%A9%9F"]], ["6DO TWHICLOUDL2-12", "The brochure lists 1 vCPU, 2 GB memory, 30 GB SSD, up to 1 Gbps, 100 GB monthly transfer and NT$2,900 per month. Keep this page’s plan name and allowance with the quote.", ["6DO HiCloud brochure (in Chinese)", "https://6do.com.tw/tw-hicloud.php"]], ["6DO Linux 1C / 2G / 30G", "The public plan list gives 1 vCPU, 2 GB RAM, 30 GB NVMe SSD, up to 1 Gbps and 200 GB monthly transfer, starting at NT$3,690 per month. Excess transfer is billed separately. Keep the two listings distinct and ask which plan and contract each covers before treating them as one quote.", ["6DO HiCloud public plan list (in Chinese)", "https://my.6do.com.tw/index.php/store/tw-hicloud"]], ["MTSC first-month trial", "The page offers a free first-month trial for verified business applicants. Budget for that one trial month and confirm the cost of continued use. Before applying, ask what happens at expiry, the regular monthly charge and how to retrieve your data. Check the terms in effect on the application date.", ["MTSC trial and contract terms (in Chinese)", "https://www.mtsc.com.tw/cloud-hosting/"]]], "follow": "If the provider confirms that all 150 GB per month is billable transfer, a 100 GB allowance leaves 50 GB over quota. A 200 GB allowance leaves 50 GB unused. Ask about excess rates, whether uploads or downloads count, backup frequency and retention, tax treatment and contract length before estimating your annual total."},
      follow: "If backups are included, how many orders could a failure still cost you?",
      link: "Measure the data gap with a restore drill",
      sources: [
        ["AWS guidance on testing backup recovery", "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html"]
      ]
    }
  }
};
