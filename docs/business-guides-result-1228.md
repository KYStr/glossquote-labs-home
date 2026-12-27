# Three bilingual business guides and their companion articles

The [scope](business-guides-1228.md) was recorded at `a4659fc9b385302c9c53cb20e781cf3cf41a79c4`. The comparison starts from `87b5c243e5c9371ac9761cfce11ebe17b1f9703c`.

## Reader checks

- **Ecommerce** follows one order through a failed payment, one successful retry, shipment and a partial refund. Three bags at NT$420 plus NT$60 shipping cost NT$1,320. One return leaves NT$900 paid and an illustrative NT$870 payout after fees. From eight bags on hand, six can be sold again if the return passes inspection and five if it fails. The guide references the OECD definition and Shopify’s status examples.
- **Online marketing** compares the same bike service and two weeks of booking sessions. Nine attended bookings from 120 search sessions give 7.5%. Eight from 200 social sessions give 4%. The pooled rate is 17 out of 320, about 5.31%. A separate opt-in example uses six returning customers out of 76 recipients. The guide explains the limits of attributing outcomes to channels and links to Google’s definitions of channels and campaign labels.
- **Management courses** uses National Taiwan University and National Chengchi University curriculum pages to explain entry years and course names. MIT OpenCourseWare’s spring 2013 course 15.761 provides a real grading example. Individual work makes up 55%, including 20 percentage points for participation. Team work accounts for 45%. The separate practice task allows 1,800 seconds for 48 checks. At 45 seconds each, 40 fit. The target requires an average of at most 37.5 seconds.
- **Companion articles** separate store fees and shipping, advertising limits and consulting scope. The original comparison items, calculations, practice instructions, references and worksheets remain. Each pair links both ways in the language of the current page.

## Reproduction

Run these commands in order at each site root with Node 24 or newer.

```sh
npm test
npm run check
npm run build:preview
npm run check:generated:preview
npm run prepare:production
npm run check:generated:production
```

All six commands passed on the baseline and the revised site inputs on Windows with Node 24.14.0. Root tests passed 95 of 95 and 98 of 98 respectively. New checks cover separate titles, reciprocal links, table values and calculations in each language, escaped labels and rejected link targets. The build retains static tables, checkboxes, print styles and per-page approved references.

SHA-256 comparison found six new article files, no removals and ten updated HTML files in each build. The ten are both directories, the three companion pairs and the two startup pages. Only the store link text changes on each startup page. Both homepages, the other guides, the catalog, assets, headers, redirects and robots files match the baseline. Preview contains 49 files. Production contains 50 including a sitemap covering all 41 HTML pages exactly once. Git and persistent environment fingerprints matched.

Browser interaction, print rendering, independent acceptance and release remain separate checks.
