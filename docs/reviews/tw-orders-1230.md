# Bilingual ecommerce classification exercise

[PR 575](https://github.com/KYStr/glossquote-labs-home/pull/575) · [Acceptance criteria](https://github.com/KYStr/glossquote-labs-home/blob/8a040d49267f4d855e51a1517b44f54b692631e1/docs/ecommerce-orders-1230.md) · 30 December 2026

I reviewed `39ef507a0962971e4dd58bf87fecf1396facb0f3` against `25a77b6b39a3bbe828e7274847c634291218dce3`. The registry at revision 2301 records the original owner, claim and resubmission. I requested a revision to clarify who buys each bag and how to count orders. The maker supplied the revised files. I reviewed the diff and independently built and tested the revised commit.

| Criterion | Score out of 100 | Evidence |
| --- | ---: | --- |
| scope | 100 | Five files changed. The diff contains two task documents, product content, its static renderer and the root tests. The release changes only two existing pages and omits their two stale sitemap dates. |
| intent | 97 | One shop serves four consumers. Comparing manual chat with the same app’s catalogue isolates how orders are placed. The reader can classify each transaction before checking the answer. |
| usefulness | 98 | Each bag costs NT$420. A and C represent 2 of 4 orders, or 50%. Their four bags cost NT$1,680 out of NT$4,200, or 40%. All four sales are B2C. A17 remains separate. |
| accuracy | 98 | The OECD text supports remote cart and in-app ordering, the manual chat exclusion and the on-premise kiosk exclusion. The fictional scenario treats payment and delivery separately and makes no tax claim. |
| parity | 95 | The revision clarifies shoppers and seller in both languages. The four quantities, locations, human and automated processing, B2C explanation, formulas and source pages agree across languages. |
| discovery | 99 | Removing just the exercise restores each original HTML file byte for byte. Existing headings, language links, canonical URLs, metadata and external links survive. Both builds pass 448 internal link checks. |
| usability | 93 | Edge showed no clipping at 320, 390, 768 or 1280 CSS pixels. Both A4 PDFs retain the four answers and calculations. Keyboard navigation works in both languages. The narrow answer block is dense. |
| privacy | 100 | The section is static. No third-party requests, forms, scripts, tracking, cookies, user information or new settings are involved. All destinations match the existing allowlist. |
| checks | 99 | The fixed revision passed 123 tests, source checks, preview and production checks and release verification. Both clean builds agree. Existing production returned the 49 expected assets with matching headers. |

I checked the [OECD 2025 interpretation guidelines](https://www.oecd.org/en/publications/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_2254f1de-en.html), including the [ordering rules and tables on printed pages 15–17 and 19–20](https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/10/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_3e7e5a61/2254f1de-en.pdf#page=16). The shop, tote bags and percentages are original teaching examples. They describe only the four transactions in this exercise.

The two builds each contain 41 HTML pages, 72 distinct approved external destinations and 104 native checklist controls. I checked the answers, reference anchors, checklist and language switches with 50 keyboard actions in an offline Edge session. The test saved ten screen and print-style captures and two A4 PDFs. The older A17 payment example kept its text, dimensions and internal layout at 390 CSS pixels.

I accept this candidate for the agreed scope. Deployment, indexing and search performance require separate checks.
