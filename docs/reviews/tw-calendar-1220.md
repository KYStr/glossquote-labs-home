# Independent review of calendar intervals

[PR 534](https://github.com/KYStr/glossquote-labs-home/pull/534) at `7c3a3dcada01d0d8b072a6e0eb3b006de5c1a883` on 20 December 2026. The reviewer did not implement the candidate. Node 24.14.0 on Windows.

## Scope · 99/100

I compared all seven files with 392dbf8e981dd374e87c59beb1689c75b0b74ef7 and rebuilt the GitHub candidate in a fresh directory. Only index.html, en/index.html and js/app.mjs changed in the date release. The only homepage difference in preview and production was guides/date-calculator-days.html. All 17 image files and both immutable source trees matched.

## Calendar arithmetic · 99/100

My independent Python reference searched for the last calendar anniversary using datetime dates, monthrange and a binary search. It covered 80,114 input pairs, including 400 consecutive years of month ends, 20,000 random pairs, equal dates and years 0001 to 9999. Both language versions passed in both directions, 320,456 comparisons per time zone in Asia/Taipei, America/New_York and UTC. The exercise ran the delivered app through a DOM fixture. Signed and inclusive counts matched throughout.

## Clarity · 97/100

In Chrome the interval from 31 January 2026 reached one month on 28 February, one month and 30 days on 30 March and two months on 31 March. The 15 January 2025 to 17 March 2026 example displayed 426 days, 427 inclusive and 1 year, 2 months and 2 days, also expressed as 14 months and 2 days. Both pages describe returning to the original day. The Chinese guide covers February and the cross-year example in three visible steps.

## Lifecycle · 96/100

Chrome showed −59 and 60 when the two-month case was reversed. Changing language or clearing an input removed the old span. The English leap-year case showed 365, 366 and 12 full months. Subtracting seven days from 1 March 2028 returned Wednesday, 23 February. A first click while scrolling Clear into view left the inputs intact. Enter and a subsequent click with the button fully visible both reset the form and restored focus. The interaction tests also exercise live announcements on confirmation, invalid dates, mode changes and page hide/show.

## Integrity · 99/100

Head bytes, form contents, controls, IDs, links, labels, language alternatives, core modules and static release controls matched the respective prior builds. Removing the reviewed calendar additions from the emitted script restored the previous script exactly. The additions use validated ordinal values without a clock, persistence, network calls or new dependencies. I checked 30 currently served resources, the three redirects per host, both missing-page controls and both deployment targets.

## Checks · 98/100

Site, date and image suites passed 88, 62 and 38 tests respectively. Source, both generated modes, release checks and both dry runs passed. Five separate mutations of the clamp, anniversary boundary, order, whole-year calculation and live announcement each failed the intended interaction assertions. The unmodified control passed. I could not reproduce the intermediate syntax-check failure noted by the author. Its cause remains unknown.

## Coverage and limitations

I used a local read-only copy of the fixed build in Chrome. The 390 CSS pixel Chinese result and the 320 CSS pixel English result for the entire date range both fit their containers. The Chinese guide fit widths of 320, 390, 768, 1024 and 1846 CSS pixels. I checked the live status text and keyboard operation. I did not test a physical phone or run a screen reader. The fixture and responsive checks cover different parts of the behavior.

All six implementation criteria pass at this commit. The release still requires an identical merge rebuild, deployment readback and public checks. Search ranking and crawl results are separate observations.
