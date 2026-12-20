# Independent maintenance review of [PR 532](https://github.com/KYStr/glossquote-labs-home/pull/532)

Taipei, 20 December 2026. Accepted for the three-site maintenance scope. This record covers the candidate before production deployment.

- Task `labs-sitemap-access-20261220`
- [Candidate](https://github.com/KYStr/glossquote-labs-home/tree/f373155cdc9df121e51fe5bbc586ac41a9c042c7) and [fixed brief](https://github.com/KYStr/glossquote-labs-home/blob/1cc0dc3cf9f87e531f2d425f247b29e754a5e9b8/docs/sitemap-access.md)
- [Entry build baseline](https://github.com/KYStr/glossquote-labs-home/blob/d845a586f3e229508c362e6014d3ffb177f70f8e/scripts/entry-repair/build.mjs)
- Reviewer `local-codex:01a283db-9348-73c2-99fa-29ef025e1b20`, separate from the implementation actor and claim recorded in the work registry.
- Independently rebuilt manifest SHA-256 `ef8609bb086fc24ef9723dcacff9ad23163055163e281c6845cdca17fe13581c`.

## Scope · 98/100

Inspected all five additions and the reused entry-repair source. Rebuilt from raw Git blobs using Node 24.14.0 on Windows and the original tool projects. Exactly three output roots and 39 file digests match the independently checked baseline except for three expected robots files.

## Routing · 98/100

Compared 243 path decisions on the three hosts for Googlebot, Google-InspectionTool and Bingbot against the prior rules. The sole new accessible path is the exact /sitemap.xml. Suffixes, case variants, query strings and descendants stay blocked. All other decisions agree with production rules.

## Integrity · 98/100

Each robots file is its input plus exactly one Allow: /sitemap.xml$ line before Disallow: /. The other 36 files are byte-identical, including the XML, headers and redirect rules. Verified all 33 public asset responses against their current input bytes and checked the deployed headers and redirects with read-only version inspection.

## Tests · 96/100

Reran the four candidate tests with a fresh output directory. Separately compared a second build and the submitted manifest, rejected reused output and tried an altered redirects file on each site. All three drift cases failed before creating output. A trailing blank line in the test file triggers a non-blocking git diff --check warning.

## Release · 96/100

Three isolated Wrangler 4.147.0 versions upload dry runs passed. Verified the three current domain bindings and 100% versions, six canonical pages and GET/HEAD, query and missing-path controls. Keep the prior versions for rollback. Public HTTP checks and Google live fetches must follow deployment.

## Verification inputs

I used `git cat-file blob` to extract the fixed candidate scripts and both pin lists. I ran the three commands from [the reproduction steps](../sitemap-access-checks.md) against the original production trees and the three verified releases. I compared SHA-256 values and exact line insertions in a separate Python check, including the nine routes at `/`, `/en/` and `/en` with and without query parameters. The tests for disallowed paths used local rules only.

| Host | Files | Served files | Expected edit |
| --- | ---: | ---: | --- |
| agenda.glossquote.com | 14 | 12 | robots.txt |
| labels.glossquote.com | 12 | 10 | robots.txt |
| reading.glossquote.com | 13 | 11 | robots.txt |

Verify the new versions individually and compare the public response hashes with the rebuilt manifest. Restore only the corresponding prior version if its release fails verification. Google may take time to refresh rules. Indexing and ranking require separate evidence.
