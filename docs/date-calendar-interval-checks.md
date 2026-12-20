# Calendar interval checks

The [maintenance brief](date-calendar-interval.md) fixes the scope and baseline at `392dbf8e981dd374e87c59beb1689c75b0b74ef7`. The date release still comes from Git tree `e266742f11a89da43898bd7c1d7dcec0f62405ba`. All changes to the calculator are applied to its isolated copy.

## Reproduction

Run from the repository root on Node 24 with a new destination for each tool build. These commands exited successfully on Windows with Node 24.14.0.

```sh
node scripts/tool-pages/build.mjs ../interval-tools
node --test test/site-build.test.mjs
npm test
node scripts/check.mjs
node scripts/build.mjs --mode preview
node scripts/check-generated.mjs --mode preview
node scripts/build.mjs --mode production
node scripts/check-generated.mjs --mode production
```

The date suite passed its original 58 tests and four added tests. The image suite passed all 38 tests and its release check. The site suite passed all 18 tests, included in the 88 passing root tests. Both generated site trees matched their expected bytes.

One intermediate rebuild reported a syntax check failure for the unchanged `js/core/dates.mjs` in the subdirectory release fixture. Its hash matched the original. Direct `node --check`, the isolated fixture and another full build in a fresh directory all passed without code changes. The checker does not report the underlying child process error, so the cause remains unknown.

## Results and lifecycle

The existing result note shows the chronological span alongside the direction. The live region adds the span on confirmation and state changes when whole months or a negative difference add information. Short forward spans retain the existing day announcement. The visible result updates during typing. Both language fixtures cover Enter, swap, invalid or missing input, clear, page hide and restore, and switching to a day offset.

| Start | End | Signed days | Inclusive days | Whole months | Remaining days |
| --- | --- | --- | --- | --- | --- |
| 2026-01-31 | 2026-02-28 | 28 | 29 | 1 | 0 |
| 2026-01-31 | 2026-03-30 | 58 | 59 | 1 | 30 |
| 2026-03-31 | 2026-01-31 | −59 | 60 | 2 | 0 |
| 2024-02-29 | 2025-02-28 | 365 | 366 | 12 | 0 |
| 2025-01-15 | 2026-03-17 | 426 | 427 | 14 | 2 |
| 0001-01-01 | 9999-12-31 | 3652058 | 3652059 | 119987 | 30 |

A separate local check compared the built app in the existing synthetic DOM fixture with Python calendar month lengths and date differences. For years 1 through 400 plus ten boundary and century years, it tested valid starts on days 1 and 28 through 31. It sampled the day before, on and after the 1, 2, 12 and 13 month anniversaries where in range. All 261,932 pairs per language matched, alternating input order. This check adds no runtime or build dependency.

## Output comparison

The baseline tool build matched the 12 saved production date files. Both language pages gained two visible paragraphs describing month ends. Stripping those paragraphs restored the previous HTML byte for byte. The two core modules, locale module, CSS, navigation, metadata and release files were unchanged. All 17 image files matched. Only the date guide changed among 20 preview and 21 production site files.

| Changed output | Candidate SHA-256 |
| --- | --- |
| Date `index.html` | `29c29b2f78109cd4afaccf0f3d05404ab9fe8fa7b79b4a0f96d2bfc7e4cb9dd6` |
| Date `en/index.html` | `e909fd35b07416511bee8f9bda5545c67456ed5e66107fa67a7aa067fc10c8f7` |
| Date `js/app.mjs` | `50240f17d7c975296bf9e7c4ce091c0d4f463a849243290639c9390a818a2eac` |
| Production `guides/date-calculator-days.html` | `8c946a61c21a869c0b730302495c65698a37581033432c1fc860bb5ee794c938` |
| Preview `guides/date-calculator-days.html` | `db371482e93685b8094969beadec819fea9e2350fab6959715ea5b59ebbff24f` |

Browser rendering, live language switching, actual screen-reader speech, network and storage inspection and deployment were not run by the maker. The primary handles independent verification, review and any publication.
