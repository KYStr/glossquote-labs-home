# Image capacity instruction checks

Source: e6a96baabc5738341a8913e94e8dbfc4fd467917. Node 24.14.0 / npm 11.9.0, Windows, 2026-12-20.

The JPEG 200 kB path now says to choose JPEG, enable capacity, enter 200 kB, press 「嘗試壓到容量上限」, and inspect dimensions/capacity before downloading. Both pages distinguish supported WebP (same attempt button), PNG (「產生並核對容量」, one check), and disabled capacity (「產生圖片」). Existing examples and failure advice remain.

Verified the actual fixed source app.mjs render branch and zh-Hant locale. Tool verifier imports the built locale and checks the real app branch against all three labels. Site regression checks exact instructions and rejects the old capped-flow wording. Existing image tests cover target search and blocked downloads. Browser testing by this maker: NOT_RUN; independent primary supplied production observation and owns independent review/release. No self review or deployment.

Commands (all final runs exit 0):

- npm test: 88/88. An initial site test correctly failed because its old expectation required the incorrect label; updated that assertion and reran the full suite.
- npm run check: source/static/SEO/hosting pass.
- npm run build:preview; npm run check:generated:preview: 20 files exact.
- npm run build:production; npm run check:generated:production: 21 files exact.
- node scripts/tool-pages/build.mjs <fresh baseline output> and <separate fresh candidate output>: date 58/58, images 38/38, release verifier and added label assertions pass. Both build fixed legacy sources from raw Git blobs.
- git diff --check: clean.

Exact SHA-256 comparisons against base output: preview and production change only guides/resize-image.html. Date tool: all 12 files identical. Image tool: only index.html changes among 17 files. Both guide heads and image head are byte-identical; titles, descriptions, canonical and SEO metadata stay unchanged. UI, JS/CSS, English and other guides are unchanged. Generated tool manifest JSON necessarily records the new image index hash; it is build evidence only, not a deployed product file. No manifest/hash differences within public output.

Image index SHA-256: before 596efa38f3eb0dd1eb9fb39569da695b98b2e1891661628a12de11cd521f678c; after 9e6bdd3ea511f56009bf1b9cbd1675b27c05f310099e57533aa89020d0a9cf74.

Release handoff: primary independently reviews this fixed candidate, merges and rebuilds the two hosts through existing release gates. Rollback: rebuild the fixed base. Post-release: confirm JPEG enabled-cap button, PNG one-check button, supported WebP state, no-limit state and success-only download on the exact deployed pages.
