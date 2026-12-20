# Independent review of the 4×6 photo printing guide

[PR 535](https://github.com/KYStr/glossquote-labs-home/pull/535) at `d6ce229adf7bdf71f1e5bbb26aa928bb13526db2` on 20 December 2026. I reviewed this candidate independently of its author. The six criteria are from the [fixed maintenance brief](https://github.com/KYStr/glossquote-labs-home/blob/3bb9096e5321519f135bcd5ffaf2dd984c13c707/docs/photo-prints-1220.md).

## Scope · 99/100

I read the entire five-file diff, including the tests, against 53193a7cd09cf6e95d33b004dc2e730f000fb395. The brief is fixed at 3bb9096e5321519f135bcd5ffaf2dd984c13c707. The only product edits are the existing photo guide data, a single exact URL mapping and the relevant root tests. Independent builds of both commits changed only guides/photo-print-ppi.html in each mode. Title, navigation and styling were preserved.

## Dimensions · 98/100

I checked the lead against exact rational inches. Four and six inches yield 10.16 and 15.24 cm. At 300 PPI these are 1200 and 1800 pixels. The lead swaps axes for landscape and explicitly allows actual lab trims to vary. The first section explains the 3 to 2 ratio.

## Practical examples · 98/100

For a 4032 by 3024 photo, matching the long edge to a 6 by 4 print retains 2688 rows, removing 336 in total or 168 per edge when centered. Keeping the whole frame leaves two thirds of an inch of total horizontal space. I verified the original-file advice, 1200 / 6 = 200 PPI and the three 3000-pixel examples at 500, 300 and 254 PPI. The 300 mm threshold rounds upward to 3544 pixels. A 30 by 24 frame leaves 2 cm above and below the 30 by 20 image.

## Links · 99/100

I fetched all three relevant public pages. The calculator has pixel width, height, width in mm and target PPI inputs. The resize guide links back. The exact poster link resolves to one gq-note section containing A3 and A2 sizes and a link from its introduction. All existing destinations and both calculator entries survived. The context renderer still uses escaped copy, a fixed map and rejects unrecognized keys.

## Access · 97/100

I checked the Chinese language, a single H1, four H2s, paired definitions, unique IDs, skip target and nine links in each build. The first answer and both description fields agree. Preview denies indexing while production has one matching canonical, Open Graph URL and sitemap entry. The style, CSP, verification, redirects and dependencies stayed fixed. At 320, 375, 412, 768 and 1280 CSS pixels the article and document fit without horizontal scrolling. The first calculator link fit in each viewport.

## Checks · 99/100

I rebuilt from Git objects on Windows with Node 24.14.0. The baseline passed 88 root tests and this candidate passed all 89. The source check, preview and production builds, generated checks, release and isolated dry run passed. I compared all 20 preview files and 21 production files plus the preserved verification file. Twenty prior public responses, the three redirects, a 404 control and the current hosting configuration passed. All five changed files use LF.

## Reproduction and limits

Run the four test files listed in package.json with node --test, then run scripts/check.mjs, scripts/build.mjs and scripts/check-generated.mjs with preview and production modes where applicable. Run scripts/release.mjs and compare the complete file sets with the baseline. Inspect the single change in each mode and verify the production calculator, resize link and poster section. The release package preserves the existing verification page. The reviewed production guide has SHA-256 69d6e28cdfdd707834662f086de6845388b3262c1c27867bc2b752b0d1c13c37.

For the layout checks I served only the fixed build and its assets over loopback in an isolated in-app browser. At 320 by 640 CSS pixels the answer ended at y = 551 and the calculator action at y = 630. The skip link reached #main. Tabbing from the first calculator action reached the poster, second calculator action and resize guide in order. I did not test a physical phone, physical prints or a screen reader.

The six maintenance criteria pass for this candidate. The merge rebuild, production verification and search performance are separate checks.
