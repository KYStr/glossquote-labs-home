export const web = [
  {
    slug: "web-design",
    related: ["domain-registration","website-maintenance"],
    zh: {
      topic: "設計與驗收",
      title: "網頁設計費用怎麼比？網站設計需求書與手機驗收範例",
      summary: "用預約網站比較套版、自建和客製。看兩份網頁設計報價補齊手機版、上稿與交接後差多少，附網站設計需求與驗收清單。",
      choice: {
        label: "製作方式",
        title: "網站設計要套版、自建還是委外客製？",
        intro: "拿一堂只剩最後一席的課，請負責網頁設計的人畫出從選課、預約到取得編號的畫面。先找出哪一步需要自己寫程式，再決定預算花在哪裡。",
        options: [
          ["套版接現成預約服務", "如果現成服務能鎖住最後一席、發出編號，工作室只要更新課表，可以先試套版。在手機上走完跨站預約，確認學員能回到課程頁查詢。"],
          ["由內部團隊自建", "若每週都要從內部系統同步課表，先請工程人員試接一堂課。記下每次人工更新能省幾小時，也排出誰負責處理同步失敗。"],
          ["委外客製", "若同一席位能用會員點數或現金購買，現成服務又無法處理，就請廠商先示範付款失敗怎麼歸還席位與點數。驗收後讓店員親自新增一堂課，確認權限和操作文件都已交接。"]
        ]
      },
      lead: "先把網頁設計費用換算成「完成同一項任務的總價」。單頁要說清楚內容和互動，整個網站設計還要交代頁面之間如何連接、誰維護內容，以及出錯時使用者怎麼繼續。",
      metric: "3,000",
      caption: "補齊相同交付範圍後，本例方案乙少花的新台幣金額。",
      caseTitle: "兩份預約網站報價，哪份比較低？",
      scenario: "假設工作室需要首頁、課程列表、課程詳情、預約、成功通知五種版型，首批上架 12 堂課。預約接現成服務，包含手機版、兩輪修改與操作交接。下表是虛構的未稅新台幣報價，兩案都另付主機、網域與預約服務費。",
      columns: [
        "相同交付範圍",
        "方案甲",
        "方案乙"
      ],
      rows: [
        ["五種版型與預約串接","36,000","45,000"],
        ["手機版調整及測試","6,000","已含"],
        ["12 堂課上稿","3,600","已含"],
        ["第二輪修改與交接","2,400","已含"],
        ["可交付總額","48,000","45,000"]
      ],
      decision: "甲的第一行少 9,000 元，補上 12,000 元後，乙反而少 3,000 元。若工作室能自行上稿，甲改為 44,400 元，比乙低 600 元。把內部上稿和校對時間也算進去，再選擇誰做。",
      howTitle: "把「好看、好用」寫成可驗收的需求",
      steps: [
        ["先寫一條真實任務","可直接改寫這句話。「第一次來的學員用手機查看週六仍有名額的課，確認費用並完成預約，最後取得一組可查詢的預約編號。」指定哪個系統產生編號，避免雙方都以為對方負責。"],
        ["分開計算版型、內容與狀態","12 堂課共用一種詳情版型，仍要上稿 12 次。列出照片比例、最長課名、額滿、送出中、失敗和成功畫面。約定文案與照片授權由誰提供，改版型和換文字如何計費。"],
        ["把同一份測試資料交給雙方","準備一堂只剩一席的課、一堂額滿的課和一個超長課名。在測試環境以寬 320、390、1,440 CSS 像素走完整流程。確認價格和按鈕可見、正文不用橫向捲動，鍵盤可操作日期與送出。"]
      ],
      cautionTitle: "成功畫面出現，預約真的成立了嗎？",
      caution: "用測試資料模擬最後一席在送出前被訂走。畫面應說明原因並保留可重用的輸入，讓學員換時段。再測一次連按兩下送出，後台只應有一筆預約，編號要和畫面一致。把重現步驟、裝置與截圖交給負責修正的人。",
      worksheet: "帶著這份需求書比價",
      tasks: [
        "寫明主要使用者、要完成的任務與成功畫面。",
        "分開列出版型數、初次上稿量、手機版和例外狀態。",
        "確認第三方費用、修改輪數、原始檔和維護權限。",
        "用相同資料測試額滿、重複送出和鍵盤操作，約定修正期限。"
      ],
      fields: [
        "交付項目與排除項目",
        "驗收負責人和複測日期"
      ],
      sources: [
        ["web.dev 的回應式網頁設計基本概念","https://web.dev/articles/responsive-web-design-basics?hl=zh-tw"]
      ]
    },
    en: {
      topic: "Design and sign-off",
      title: "How much does web design cost? Compare two website quotes",
      summary: "Choose a template, in-house build or custom web design. Compare two booking site quotes with mobile testing, content entry and handover included.",
      choice: {
        label: "Build options",
        title: "Should you use a template, build in-house or hire a developer?",
        intro: "Take a class with one seat left. Ask the designer to sketch each screen from class selection to a confirmed booking number. Find the step that needs custom code before you commit a budget.",
        options: [
          ["Try a template with a booking service", "If the service holds the last seat and issues a number, staff may only need to edit a timetable. Test the trip to the booking service on a phone and check that students can return to the course page to look up the booking."],
          ["Build in-house", "If the timetable must sync with an internal system every week, connect one class first. Record the hours saved on each manual update and name the person who will fix failed syncs."],
          ["Commission custom work", "Suppose members can pay in points or cash and the service cannot handle both. Ask the developer to demonstrate how a failed payment restores the seat and points. At handover, have a staff member add a class using the supplied permissions and instructions."]
        ]
      },
      lead: "Price the complete customer task. At page level, specify the content and interactions. Across the website, spell out how people move between pages, who maintains the content and how customers recover from errors.",
      metric: "3,000",
      caption: "New Taiwan dollars saved with proposal B once both quotes cover the same work.",
      caseTitle: "Which booking website quote actually costs less?",
      scenario: "A studio needs five templates for the homepage, course list, course detail, booking and confirmation. It needs 12 initial listings, an existing booking service connected, mobile layouts, two revision rounds and handover. These fictional quotes are in NT$ before tax. Hosting, domain and booking service fees are separate in both.",
      columns: [
        "Deliverable",
        "Proposal A",
        "Proposal B"
      ],
      rows: [
        ["Five templates and booking integration","36,000","45,000"],
        ["Mobile adjustments and testing","6,000","Included"],
        ["Enter 12 listings","3,600","Included"],
        ["Second revision and handover","2,400","Included"],
        ["Comparable total","48,000","45,000"]
      ],
      decision: "A starts NT$9,000 lower. Adding NT$12,000 in missing work makes B cheaper by NT$3,000. If the studio enters its own listings, A drops to NT$44,400, just NT$600 below B. Price the staff time needed for entry and proofreading before deciding who should do it.",
      howTitle: "Write a brief both sides can test",
      steps: [
        ["Describe a real customer task","Try this wording. “A first-time visitor on a phone can find an available Saturday class, check the price, book a place and receive a reference they can look up.” Name the system responsible for issuing the reference."],
        ["Count templates, content and states separately","Twelve classes can share one detail template and still require twelve entries. Document image proportions, the longest title and the full, pending, failed and successful states. Agree who supplies licensed photos and copy and how template changes and text revisions are priced."],
        ["Give both teams the same test data","Prepare a class with one seat left, a full class and an unusually long title. Complete the flow in a test environment at widths of 320, 390 and 1,440 CSS pixels. Check that pricing and buttons are visible, body text needs no sideways scrolling and a keyboard can choose a date and submit."]
      ],
      cautionTitle: "Does a confirmation screen mean a booking exists?",
      caution: "Use test data to simulate the last seat selling just before submission. Explain what happened, preserve reusable input and offer another time. Then double-tap submit on an available class. Expect one booking in the back office with the same reference as the customer sees. Record steps, device and screenshots for the person making the fix.",
      worksheet: "Bring this scope checklist to the quote review",
      tasks: [
        "Identify the user, task and visible proof of success.",
        "List template count, initial entries, mobile work and error states separately.",
        "Confirm third-party fees, revision rounds, source files and maintenance access.",
        "Test a full session, double submission and keyboard use with the same data. Agree on repair deadlines."
      ],
      fields: [
        "Deliverables and exclusions",
        "Sign-off owner and retest date"
      ],
      sources: [
        ["Responsive web design basics on web.dev","https://web.dev/articles/responsive-web-design-basics"]
      ]
    }
  },
  {
    slug: "domain-registration",
    related: ["ssl","website-maintenance"],
    zh: {
      topic: "網域與續約",
      title: "網址註冊怎麼選？比較三年續約費用、DNS 設定與轉移流程",
      summary: "買網址前核對註冊人、續約費與管理權。用兩個首年價格不同的網域方案算三年總價，再逐項確認 DNS、收信與轉移交接。",
      lead: "一般說的「網址註冊」是向註冊商取得一段期間的網域使用權。以 https://www.example.com/menu 為例，註冊的是 example.com，www 由 DNS 設定，/menu 由網站處理。主機、信箱與憑證是否包含，要看方案。",
      metric: "112",
      caption: "同一個網域連用三年，首年較貴的乙方案在本例反而省下 112 元。",
      caseTitle: "首年只要 129 元，第三年呢？",
      scenario: "假設同一個一般網域在兩家註冊商都能申請。比較一次註冊與兩次續約，以下為新台幣示例，假設續約單價不變，未含稅、選購服務及轉移費。若是特殊定價網域，要查該名稱自己的續約價。",
      columns: [
        "使用期間",
        "方案甲",
        "方案乙"
      ],
      rows: [
        ["第 1 年註冊","129 元","459 元"],
        ["第 2、3 年續約","680 × 2 ＝ 1,360 元","459 × 2 ＝ 918 元"],
        ["三年合計","1,489 元","1,377 元"]
      ],
      decision: "甲首年省下 330 元，後兩年每年多花 221 元。先看打算持有多久，再比較到期提醒、付款失敗的處理方式、恢復費用與轉出限制。把下一次扣款日及管理人寫進公司行事曆。",
      howTitle: "DNS 設定要改哪一筆？",
      steps: [
        ["先確認管理權在哪裡","用組織能持續管理的帳號，核對登記資料、備援聯絡方式和雙重驗證。查明目前名稱伺服器由誰提供，DNS 可能在另一家公司管理。變更前匯出記錄，保存原值與 TTL 快取時間。"],
        ["只改主機商指定的網站記錄","例如主機商可能要求根網域的 A 記錄指向 IPv4 位址，www 的 CNAME 指向指定主機名稱。IPv6 則核對 AAAA。逐筆比對主機商給的實際數值，不要把 https 或網頁路徑貼進主機名稱欄位。"],
        ["網站與郵件分開驗收","保留收信用的 MX 和郵件驗證用的 TXT 等記錄。分別打開有 www 與沒有 www 的 HTTPS 網址，從外部信箱測試寄送與回信。若結果不一致，先查名稱伺服器與快取，再決定是否還原。"]
      ],
      cautionTitle: "轉移註冊商時，需要同時搬 DNS 嗎？",
      caution: "先問原註冊商，網域轉出後是否繼續提供 DNS。若會停用，先在新服務建立並核對完整記錄，再安排切換。確認網域後綴的轉移資格、鎖定狀態和到期日。需要授權碼時，只透過兩家註冊商的正式流程處理。完成後重查名稱伺服器、到期日與自動續約。",
      worksheet: "網域交接時逐項確認",
      tasks: [
        "組織能取回帳號，備援聯絡方式不依賴這個網域。",
        "已記下註冊、續約、轉移與逾期恢復的價格和日期。",
        "保留原 DNS 記錄、快取時間、切換順序和還原方式。",
        "接手者能驗證兩種網址、寄收信與下次續約。"
      ],
      fields: [
        "網域、註冊商與 DNS 管理單位",
        "續約負責人和提醒日期"
      ],
      sources: [
        ["Cloudflare 的網域名稱註冊商說明","https://www.cloudflare.com/zh-tw/learning/dns/glossary/what-is-a-domain-name-registrar/"],
        ["Cloudflare 的 DNS 記錄類型與用途","https://www.cloudflare.com/zh-tw/learning/dns/dns-records/"]
      ]
    },
    en: {
      topic: "Domains and renewals",
      title: "Domain registration costs, DNS setup and transfers explained",
      summary: "Compare three years of registration and renewal costs, identify who controls the domain and check DNS, email and transfer arrangements before handover.",
      lead: "Registering a domain gives you the right to use a name for a set period. In https://www.example.com/menu, you register example.com, configure www in DNS and handle /menu on the website. Check the plan separately for hosting, email and certificates.",
      metric: "112",
      caption: "New Taiwan dollars saved over three years by the option with the higher first-year fee.",
      caseTitle: "A first year for NT$129. What about year three?",
      scenario: "Imagine the same standard domain is available through two registrars. Compare one registration and two renewals. These sample NT$ amounts assume unchanged renewal prices and exclude tax, optional services and transfer fees. Look up the specific renewal fee for a premium name.",
      columns: [
        "Period",
        "Plan A",
        "Plan B"
      ],
      rows: [
        ["Year 1 registration","NT$129","NT$459"],
        ["Years 2 and 3","680 × 2 = NT$1,360","459 × 2 = NT$918"],
        ["Three-year total","NT$1,489","NT$1,377"]
      ],
      decision: "A saves NT$330 up front and costs an extra NT$221 in each later year. Decide how long you need the name. Compare expiry notices, failed-payment procedures, restoration fees and transfer restrictions. Put the next billing date and owner on a shared calendar.",
      howTitle: "Which DNS records need to change?",
      steps: [
        ["Locate the controls","Use an account the organization can retain. Verify registration details, a backup contact and two-factor authentication. Check who supplies the active nameservers. A different company may host DNS. Export the records, including their original values and cache lifetimes (TTL)."],
        ["Change only the web records the host specifies","A provider might request an A record pointing the root domain to an IPv4 address and a www CNAME pointing to a hostname. Check AAAA for IPv6. Follow the actual values supplied. Keep the protocol and page path out of hostname fields."],
        ["Test web and email separately","Preserve MX records for mail delivery and TXT records used in mail verification. Open both the www and bare HTTPS addresses. Test incoming and outgoing mail with an outside mailbox. If results differ, check the active nameservers and caches before reverting."]
      ],
      cautionTitle: "Do you have to move DNS when you transfer a domain?",
      caution: "Ask the outgoing registrar whether DNS hosting continues after transfer. If it ends, recreate and verify the records at the new provider before switching. Check eligibility for the domain extension, transfer locks and expiry. Handle any authorization code only through the registrars’ official process. Recheck nameservers, expiry and automatic renewal afterward.",
      worksheet: "Hand over the domain safely",
      tasks: [
        "The organization can recover the account through a contact independent of this domain.",
        "Registration, renewal, transfer and restoration costs and dates are recorded.",
        "Original DNS records, cache lifetimes, cutover sequence and rollback steps are available.",
        "The new owner can verify both web addresses, incoming and outgoing mail and the next renewal."
      ],
      fields: [
        "Domain, registrar and DNS provider",
        "Renewal owner and reminder date"
      ],
      sources: [
        ["Cloudflare on domain name registrars","https://www.cloudflare.com/learning/dns/glossary/what-is-a-domain-name-registrar/"],
        ["Cloudflare guide to DNS record types and uses","https://www.cloudflare.com/learning/dns/dns-records/"]
      ]
    }
  },
  {
    slug: "ssl",
    related: ["domain-registration","website-maintenance"],
    zh: {
      topic: "HTTPS 憑證",
      title: "SSL 憑證是什麼？檢查 HTTPS 網域名稱、有效期與續期",
      summary: "用三個網址看懂萬用字元憑證涵蓋哪些主機。從瀏覽器核對 TLS 憑證的名稱、時間與信任狀態，分辨續期和部署問題。",
      lead: "網站常說的 SSL 憑證，現在通常用在 TLS 連線。開啟 HTTPS 時，瀏覽器會核對伺服器提供的憑證是否適用於這個主機名稱、仍在有效期內，且能建立可信任的憑證鏈。三項都值得分開檢查。",
      metric: "1 / 3",
      caption: "如果憑證只列出 *.example.com，下列三個名稱只有一個符合。",
      caseTitle: "同一個網站，為什麼只有部分網址能開？",
      scenario: "假設憑證的主體別名欄位（SAN）只有一項 *.example.com。萬用字元在最左側只匹配一層名稱。下面只檢查名稱是否相符，還沒判定時間或信任鏈是否有效。",
      columns: [
        "開啟的主機",
        "名稱符合嗎？",
        "原因"
      ],
      rows: [
        ["www.example.com","符合","www 是一層"],
        ["example.com","不符合","根網域少一層"],
        ["pay.shop.example.com","不符合","pay.shop 多了一層"]
      ],
      decision: "若顧客從根網域進入，再轉到 www，第一個 HTTPS 連線就要有涵蓋根網域的有效憑證。可請託管方一併涵蓋 example.com 與 www.example.com。付款子網域則另核對實際名稱是否列在適用憑證裡。",
      howTitle: "不用貼出任何私鑰就能做的三項檢查",
      steps: [
        ["從發生錯誤的網址開始","記下完整主機名稱和瀏覽器錯誤代碼。透過瀏覽器的網站資訊查看公開憑證，核對 SAN。若出現警告，先停止輸入資料，不要略過警告登入。"],
        ["把時間換成同一時區","例如憑證顯示有效至 3 月 18 日 02:00 UTC，即台灣當天 10:00。若裝置時間正確，台灣 10:05 再看到同一張憑證就已逾期。也要查開始生效時間與裝置時鐘。"],
        ["核對使用者實際收到的憑證","若控制台顯示續期成功，逐一比對網站入口看到的序號與有效期。網站前方若有 CDN，瀏覽器看到的是邊緣節點提供的憑證，來源站的連線需由維運人員另外確認。"]
      ],
      cautionTitle: "時間與名稱都正確，下一步查什麼？",
      caution: "若錯誤是發行者不受信任，請託管方確認中繼憑證是否完整、用戶端是否支援該信任鏈。回報時附主機名稱、時區、錯誤代碼和瀏覽器版本即可。私鑰與帳號密碼都應留在原本的安全環境。即使 HTTPS 正常，也要另外核對商家身分。",
      worksheet: "在下一次憑證續期前核對",
      tasks: [
        "列出根網域、www、登入、付款和所有轉址入口。",
        "對每個入口記下 SAN 比對結果、有效期和時區。",
        "已確認自動續期、部署負責人和到期前提醒。",
        "續期後從實際入口複查，保留錯誤代碼和驗證日期。"
      ],
      fields: [
        "待修正的主機名稱",
        "到期時間與續期負責人"
      ],
      sources: [
        ["Cloudflare 的 SSL 憑證與 TLS 說明","https://www.cloudflare.com/zh-tw/learning/ssl/what-is-an-ssl-certificate/"],
        ["Cloudflare 的單一網域與萬用字元憑證比較","https://www.cloudflare.com/zh-tw/learning/ssl/types-of-ssl-certificates/"]
      ]
    },
    en: {
      topic: "HTTPS certificates",
      title: "What is an SSL certificate? Check names, dates and TLS renewal",
      summary: "See which of three hostnames a wildcard certificate covers. Inspect the public certificate, check validity and trust and distinguish renewal from deployment.",
      lead: "What websites call an SSL certificate is typically used with TLS today. When you open an HTTPS address, the browser checks that the certificate matches the hostname, is valid at that time and chains to a trusted authority. Check these conditions separately.",
      metric: "1 / 3",
      caption: "Only one of the three hostnames below matches a certificate listing only *.example.com.",
      caseTitle: "Why does one address work while another fails?",
      scenario: "Suppose the Subject Alternative Name (SAN) field has just one entry, *.example.com. The leftmost wildcard matches a single name component. The table checks the name alone. Dates and trust still need verification.",
      columns: [
        "Hostname",
        "Match?",
        "Reason"
      ],
      rows: [
        ["www.example.com","Yes","www adds one level"],
        ["example.com","No","The root has no extra level"],
        ["pay.shop.example.com","No","pay.shop adds two levels"]
      ],
      decision: "Even if the bare domain redirects to www, the first HTTPS connection needs a valid certificate for that bare domain. Ask the host to cover both example.com and www.example.com. Check the exact payment hostname separately against its certificate.",
      howTitle: "Three checks that need no private key",
      steps: [
        ["Start at the failing address","Record the full hostname and browser error code. Inspect the public certificate through the browser’s site information and compare its SAN entries. If a warning appears, stop entering data and leave the warning in place."],
        ["Put the dates in the same time zone","An expiry time of March 18 at 02:00 UTC is 10:00 that morning in Taiwan. With a correct clock, the same certificate at 10:05 in Taiwan is expired. Check the valid-from time and device clock too."],
        ["Check the certificate visitors actually receive","If the dashboard shows a successful renewal, compare serial numbers and dates at every entry point. With a CDN in front, the browser sees the edge certificate. Operations staff need to verify the separate connection to the origin."]
      ],
      cautionTitle: "What if the name and dates look right?",
      caution: "For an untrusted issuer error, ask the host to check the intermediate certificates and whether the client supports the chain. Report the hostname, time zone, error code and browser version. Keep passwords and private keys in their secure locations. A working HTTPS connection still leaves the merchant’s identity for you to check separately.",
      worksheet: "Prepare for the next renewal",
      tasks: [
        "List the bare domain, www, sign-in, payment and redirect entry points.",
        "Record the SAN match, validity dates and time zone for each.",
        "Check automatic renewal, deployment ownership and advance reminders.",
        "After renewal, revisit each entry point and record dates and error codes."
      ],
      fields: [
        "Hostname that needs attention",
        "Expiry time and renewal owner"
      ],
      sources: [
        ["Cloudflare on SSL certificates and TLS","https://www.cloudflare.com/learning/ssl/what-is-an-ssl-certificate/"],
        ["Cloudflare comparison of single-domain and wildcard certificates","https://www.cloudflare.com/learning/ssl/types-of-ssl-certificates/"]
      ]
    }
  },
  {
    slug: "vps",
    related: ["website-maintenance","ssl"],
    zh: {
      topic: "主機容量",
      title: "VPS 是什麼？比較共享主機、雲端主機與記憶體需求",
      summary: "從管理責任與尖峰負載選擇主機。用 2 GiB VPS 試算程式、資料庫與背景工作可用的記憶體，找出需要升級或調整的地方。",
      lead: "VPS 是虛擬私人伺服器。供應商把實體主機分成多個隔離的虛擬環境，你可以依方案管理自己的作業系統與程式。選購前先問誰負責更新與復原，再用尖峰時段的實測值估容量。",
      metric: "216 MiB",
      caption: "保留四分之一記憶體後，本例還能安排的工作容量。",
      caseTitle: "2 GiB 足夠同時接單與匯出報表嗎？",
      scenario: "假設小店的訂單程式和資料庫放在同一台 VPS。下列用量是假設的同時尖峰值，各項已排除重複計算的共用記憶體。2 GiB 等於 2,048 MiB。團隊自訂預留 25%，實際比例要依流量波動調整。",
      columns: [
        "項目",
        "試算",
        "記憶體"
      ],
      rows: [
        ["工作預算","2,048 × 75%","1,536 MiB"],
        ["系統與監控","同時使用","400 MiB"],
        ["資料庫","同時使用","400 MiB"],
        ["4 個處理程序","4 × 130","520 MiB"],
        ["可再安排","1,536 − 400 − 400 − 520","216 MiB"]
      ],
      decision: "若報表匯出另需 320 MiB，同時執行就會超出工作預算 104 MiB，吃掉原先的預留空間。先把匯出改到離峰或測試分批處理。若每天都要在尖峰交報表，再比較升級與拆開背景工作的成本。",
      howTitle: "先釐清三種主機的管理責任",
      steps: [
        ["共享主機適合哪些工作？","若只需要標準網站環境、後台與既有功能，先比供應商支援的版本、資源限制和還原服務。若必須安裝特殊服務或長時間執行背景工作，先確認方案允許。"],
        ["VPS 由誰維護？","自行管理的方案通常要自己安排作業系統更新、備份、監控與故障復原。代管服務涵蓋哪些項目要逐條詢問。把值班與測試還原的時間一併計價。"],
        ["雲端主機能解決什麼？","VPS 也可能架在雲端。比較能否調整規格、擴容是否停機、磁碟和對外流量如何計價。若想增加第二台主機，還需先處理共用檔案與登入狀態。"]
      ],
      cautionTitle: "還有記憶體，為什麼結帳仍然慢？",
      caution: "在隔離的測試環境用範例訂單重演同一段工作，分別記錄有無匯出時的 CPU、磁碟等待、資料庫查詢時間和第 95 百分位回應時間。若只有查詢等待變長，先找出慢的那一步。增加記憶體能否改善，仍需用相同工作量複測。",
      worksheet: "把主機需求交給下一位維運人員",
      tasks: [
        "記下同一尖峰時段的系統、資料庫與程式用量。",
        "說明預留比例、背景工作的額外用量和安排時段。",
        "問清備份還原、作業系統更新和夜間告警由誰負責。",
        "把磁碟、傳輸、備份與人力一起列入每月成本。"
      ],
      fields: [
        "尖峰負載與預留容量",
        "調整項目及複測時間"
      ],
      sources: [
        ["AWS 對 VPS、共享主機與雲端託管的說明","https://aws.amazon.com/tw/what-is/vps/"]
      ]
    },
    en: {
      topic: "Hosting capacity",
      title: "What is a VPS? Compare shared hosting, cloud servers and memory needs",
      summary: "Choose hosting by operational responsibility and peak load. Work through the memory budget for an application, database and report export on a 2 GiB VPS.",
      lead: "A virtual private server (VPS) is an isolated virtual environment on a physical host. Depending on the plan, you can manage your own operating system and applications. Identify who handles updates and recovery, then size the server using measured peak demand.",
      metric: "216 MiB",
      caption: "Room for additional work after reserving a quarter of memory in this example.",
      caseTitle: "Can a 2 GiB server take orders and export a report at once?",
      scenario: "A small shop runs its order application and database on one VPS. These illustrative figures represent simultaneous peak usage with shared memory counted once. The server has 2 GiB, or 2,048 MiB. The team sets aside 25% for variability. Adjust that reserve to your workload.",
      columns: [
        "Item",
        "Calculation",
        "Memory"
      ],
      rows: [
        ["Working budget","2,048 × 75%","1,536 MiB"],
        ["System and monitoring","Peak use","400 MiB"],
        ["Database","Peak use","400 MiB"],
        ["Four workers","4 × 130","520 MiB"],
        ["Available for extra work","1,536 − 400 − 400 − 520","216 MiB"]
      ],
      decision: "An export that needs another 320 MiB exceeds the working budget by 104 MiB and uses part of the reserve. Try scheduling exports off-peak or processing them in batches. If a report must run at peak time every day, compare upgrading with moving background work to a separate host.",
      howTitle: "Compare three hosting arrangements",
      steps: [
        ["When does shared hosting fit?","For a standard site with an existing control panel, compare supported versions, resource limits and restore services. Verify that the plan permits any special services or long-running jobs you need."],
        ["Who looks after the VPS?","A self-managed plan usually leaves operating system updates, backups, monitoring and recovery to your team. Ask exactly what a managed plan covers. Price on-call hours and restore testing alongside the server."],
        ["What would cloud hosting change?","A VPS can itself run in the cloud. Check resizing options, downtime during changes, disk charges and outbound traffic fees. Adding another server also requires a plan for shared files and sign-in sessions."]
      ],
      cautionTitle: "Why might checkout still be slow with memory to spare?",
      caution: "Replay the same sample orders in an isolated test environment with and without the export. Compare CPU, disk waits, database query times and 95th percentile response time. If only query waits grow, locate the slow step first. Test any memory increase under the same load to see whether it helped.",
      worksheet: "Hand a capacity plan to the next operator",
      tasks: [
        "Record system, database and application use over the same peak window.",
        "Specify reserve, additional job memory and scheduling.",
        "Name the owners for restores, operating system updates and overnight alerts.",
        "Include disk, bandwidth, backup and staff time in the monthly cost."
      ],
      fields: [
        "Peak workload and reserve",
        "Change and retest time"
      ],
      sources: [
        ["AWS explanation of VPS, shared and cloud hosting","https://aws.amazon.com/what-is/vps/"]
      ]
    }
  }
];
