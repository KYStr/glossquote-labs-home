# Independent review of the length conversion guide

[PR 561](https://github.com/KYStr/glossquote-labs-home/pull/561) · 22 December 2026

I reviewed `0c4a82e58dfdaf284923e49fcb3d78fa24eb103c` against `49e29adbf9a75f5880d9349196e42b39202d51ff` using the five requirements in the [fixed brief](https://github.com/KYStr/glossquote-labs-home/blob/fdc5c6dd13b7c7f36be08676197bc25bd6c5b146/docs/metre-equivalence-1222.md). I was not a contributor to the submitted candidate. The author, owner, claim and submitted commit matched the active registry. The pull request was open and clean.

## Scope · 99/100

Read the four-file diff and pinned brief. The only published change is the first question, example and figure on the existing length guide. The full HTML before and after that section is byte-identical in both modes.

## Answer · 98/100

The first H2 asks 1 米等於幾公尺？ exactly once. The answer names both terms and the symbol m, then explains why the number stays fixed. The 50 m pool, half metre, 一米五, two metres, tablecloth and area examples remain.

## Practice · 99/100

Recomputed all twelve dt/dd pairs with exact rational arithmetic for both metre names, centimetres and millimetres. The actual converter returned 180 cm for 1.8 m, 20000 cm for 200 m, 1.5 m for 150 cm, and 1.65 m for 165 cm after a unit swap.

## Access · 97/100

Both builds preserve the complete head, status directives, single H1, summary, eight links, matching fragments, skip target, privacy headers and script prohibition. Checked every term and definition for overflow in Edge at five sizes and navigated into the calculator by keyboard.

## Checks · 99/100

Windows, Node 24.14.0. Each revision passed all 89 root tests, check.mjs, both builds, both generated checks and release. LF and Git configuration checks passed. Public HTML, calculator and related links returned their expected status before release.

### How to reproduce

1. In separate clean build directories run `node --test test/catalog.test.mjs test/coordination.test.mjs test/site-build.test.mjs test/workspace.test.mjs` and `node scripts/check.mjs`. For each of preview and production, run `node scripts/build.mjs --mode MODE` followed by `node scripts/check-generated.mjs --mode MODE`. Run `node scripts/release.mjs` and verify that the production output is unchanged.
2. Compare every relative path and SHA-256. Each preview has 20 files. Each production build has 21 files, and 22 after preserving the existing site verification file. The only changed asset is `guides/metres-to-centimetres.html`. The candidate production digest is `5fd4c311fb60c8d64a1cd896dacff65b38a07ce6efebab6d7449c20fd0cdc4ce`. Check the HTML before the first h2 and after the first figure byte for byte.
3. Check each term in the rendered definition list for the same value in 米 and 公尺. Multiply independently by 100 and by 1000, then compare the two integers against its definition. Check the calculator in both directions.
4. In a desktop Edge preview, requested widths of 1280, 768, 412, 375 and 320 produced client widths of 1150, 685, 361, 327 and 277 with the current browser settings. At each size the document scroll width matched the client width. None of the 24 cells overflowed. Enter on the skip link reached the main fragment. Tab from the first calculator link reached the second one, and Enter opened the units tool. Restored the viewport.

The five maintenance checks passed. These observations cover a responsive desktop browser. Deployment checks, physical-device testing, recrawling and Google rankings remain separate.
