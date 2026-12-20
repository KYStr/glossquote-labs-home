# Sitemap access overlay checks

Source: `d845a586f3e229508c362e6014d3ffb177f70f8e`, `scripts/entry-repair/build.mjs`. Scope: agenda, labels, reading. `scripts/sitemap-access/pins.json` pins the complete current entry-repaired production trees, including updated redirects. Private production inputs and generated outputs are not committed.

Run with Node.js 24 or later, without installing dependencies:

```sh
node scripts/entry-repair/build.mjs <original-tool-projects> <fresh-entry-output>
node scripts/sitemap-access/build.mjs <fresh-entry-output> <fresh-sitemap-output>
node scripts/sitemap-access/test.mjs <release-root> <fresh-test-output>
```

The test release-root layout is `<site>/release/dist-production/`. The overlay CLI input layout is `<site>/dist-production/`, matching the entry-repair output. Only the three selected sites are emitted. Each output tree includes unchanged sitemap, headers, redirects, HTML and assets; the manifest contains SHA-256 values for every emitted file. Inputs are read only. All three trees are validated before any output directory is created, and an existing output is rejected. The build performs no network requests.

Validation on Windows, Node.js v24.14.0: four tests passed, exit 0. Each host checks all input file hashes, reconstructs the pinned pre-entry baseline and verifies entry-repair composition, checks every unchanged file byte, verifies exactly one new robots line, tests exact sitemap access and blocked suffix/descendant/private paths, and compares existing page/asset crawl decisions. Every file is individually mutated to verify rejection. Extra files and applying the overlay twice are rejected. A separate test builds twice, compares every resulting byte, confirms inputs are unchanged, and proves drift fails before output creation. Initial test expectation issues (object prototype comparison and an assumed labels styles allowance) were corrected; preservation now compares original crawl decisions.

Independent review, acceptance, merge and deployment remain pending. After approved deployment, the publisher must check HTTPS robots and sitemap behavior, preserve sitemap `noindex, nofollow`, verify both language pages and links, and repeat Google live Inspection/Sitemap submission. This candidate does not claim production or Google validation. Root homepage/catalog behavior is unchanged; no root build is required for this standalone overlay.
