# Image capacity instruction checks

Based on e6a96baabc5738341a8913e94e8dbfc4fd467917. Checked on Windows with Node 24.14.0 and npm 11.9.0 on 2026-12-20.

## IMG-01 revision

Read the independent review at ad6f4514e6c80f9dc49beaa9a0f4682f419ee51b, docs/reviews/tw-image-limit-copy-1220.md. Resumed the same task and claim at registry revision 2192 and read back working. Shortened the same three text fragments. The JPEG 200 kB path leads with the attempt button and allows download only after success. Supported WebP follows the JPEG steps. PNG gets one check. Unlimited mode uses its own action. Each action label appears once per page where practical. New instructions have no semicolons or explanatory colons. Existing dimensions, byte examples, transparency advice and links remain.

Verified the fixed source app.mjs render branch and zh-Hant locale. Tool verification imports the built locale and checks the actual app branch against all three labels. Regression assertions reject the old capped-flow instruction, duplicated attempt labels and semicolons in the new instructions. Existing image tests cover target search and blocked downloads. Maker browser testing remains NOT_RUN. The primary supplies production observations and performs independent review and release.

## Final verification

All final commands exited 0.

- npm test passed 88 of 88 tests.
- npm run check passed source, static, SEO and hosting checks.
- npm run build:preview and npm run check:generated:preview matched all 20 files.
- npm run build:production and npm run check:generated:production matched all 21 files.
- node scripts/tool-pages/build.mjs in a fresh revision-final-tools output passed 58 date tests and 38 image tests, the release verifier and label assertions. Fixed legacy files were reconstructed from Git blobs.
- git diff --check passed.

An initial new punctuation assertion checked the entire tool page and caught existing unchanged semicolons. Restricted it to the changed instruction paragraph and reran the complete tool build in a separate fresh output.

SHA-256 comparisons against base show only guides/resize-image.html changes in both site modes. All 12 date tool files match. Only index.html changes among the 17 image tool files. Guide heads in both modes and the image tool head match byte for byte. UI, assets, English, date and other guides match. Generated tool manifest evidence records the new image index hash outside deployed output.

The image index hash changed from 596efa38f3eb0dd1eb9fb39569da695b98b2e1891661628a12de11cd521f678c to bc829db8baf8713a8559dea89d168fa2f222d51dae9e7a80441bf864b1fc4c9a.

## Handoff

The primary independently reviews the fixed candidate, merges and rebuilds both hosts through existing release gates. Rollback rebuilds the fixed base. After release, check the JPEG and supported WebP capacity action, PNG single-check action, unlimited action and success-only download on the exact deployed pages. This maker performed no deployment or self review.
