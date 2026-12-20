# 4×6 照片指南驗證

Source 53193a7cd09cf6e95d33b004dc2e730f000fb395. Brief 3bb9096e5321519f135bcd5ffaf2dd984c13c707. Maintenance only.

- Both trees were built locally from frozen source and candidate files on Node 24.14.0. Identical path sets. Only guides/photo-print-ppi.html differs in preview (20 files) and production (21). Unchanged title, tool buttons, navigation, styles, sitemap and verification files. The lead supplies both description tags. Preview remains noindex and production retains canonical.
- The updated root suite includes the print examples, both modes, placement of the four fixed links and rejection of arbitrary destinations. Node root test list in package.json passed 89/89. scripts/check.mjs, scripts/build.mjs --mode preview, scripts/release.mjs and scripts/check-generated.mjs --mode preview and --mode production all exited 0. No dependency changes.
- At 2.54 cm per inch the sides are 10.16 and 15.24 cm. At 300 PPI they are 1200 and 1800 pixels. For a 4032 px width the matching height is 2688, leaving 336 px to crop from 3024 or 168 per side centered. Six inches with 1200 pixels yields 200 PPI. A 30 cm width at 300 PPI requires rounding up to 3544. Preview the lab crop.
- Checked the live printsize calculator fields and the live afterimage-press gq-note A3/A2 table by HTTP. Verified internal paths and fragment targets in generated HTML, including the resize guide. Static HTML checks only. No browser, physical print or production deployment performed by author.
- LF content and Git config fingerprints checked. Selected persistent Windows path and temp variables checked before and after work. Independent review pending. Restore the prior reviewed site build if release checks fail.
