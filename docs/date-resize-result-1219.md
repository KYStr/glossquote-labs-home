# Date and image guide checks

The [review criteria](date-resize-1219.md) apply to implementation `67170d643404d15e2c0f53ad85d3d0e7b7681eed` against `28faed8148b71c7b4bb4068e907ecc3b1f2c512f`. This report accompanies the code for independent review.

## What readers can do

- Choose date difference or date offset. See how three nights span four dates, why reversing inputs changes only the signed result and how to calculate a reminder seven days before March 1 in two different years. The examples include the same day, counting from day one and the effect of a leap day.
- Compare the width and longest-edge controls on landscape and portrait photos. A 201,000-byte example distinguishes a 200 kB limit from 200 KiB. The guide identifies the input limits, local processing, transparency, download eligibility, and what to try if the file stays too large.
- Follow the two links from the Chinese homepage to the new guide. Read the numbered instructions, then try the corresponding tool. The resizing and print guides link to one another. A room photo example links to the existing FORMA visual demo. Print advice uses the original dimensions.

## Verification

Node 24.14.0 ran the package test suite on the working tree and the exact Git blobs. The fixed baseline passed 81 tests. The implementation passed 84 tests. Source checks, preview build and generated checks, production preparation and generated checks succeeded. A separate comparison confirmed all 19 preview and 20 production baseline files matched the prior release before its additional verification file. The new builds contain 20 and 21 generated files respectively.

Only the following five production paths changed, including one new page. The date and print titles and URLs are preserved. The length page, English homepage, other existing guides, static assets, headers, robots file and redirects are byte-identical.

| Production path | SHA-256 |
| --- | --- |
| `guides/date-calculator-days.html` | `40254c4e99bc1429ab98f0909f55f0fd2af73c6b2fde7b4691d2d781c7f10e94` |
| `guides/photo-print-ppi.html` | `8ea59d628faff83dca530f9c24b80d30227eacbf82c65172d7433a9acd8a4560` |
| `guides/resize-image.html` | `af8d0953df6b9e9fe24f16cc048cb1847dbd7a06ba86e9211479b7e9107ce163` |
| `index.html` | `35252e470b67e10781ca0fcdcf92de59938a5cfd8de713a8414783484b6ad2e2` |
| `sitemap.xml` | `e09f395b8031b4c925c12c670a83ef259d08119d27f2f4cf63d171a7a41b7653` |

The XML sitemap covers all 13 public HTML files once. Preview remains noindex and has no sitemap. The published date and image controls were cross-checked against their public HTML. An HTTPS read confirmed the FORMA page describes room photo preview. The guide loads no remote resources from that demo. Browser rendering and real-device interaction were not tested by the author. No deployment or search gains are claimed.

## Release handoff

After independent acceptance, use a fresh build from the reviewed Git blobs. Keep the separately provisioned verification file and approved route inventory. Record the current production version immediately before release. After publishing, compare HTTPS bytes, redirects, headers, icons, verification paths, canonical URLs, sitemap and tool links. If a regression is confirmed and this release is still the sole active version, restore the prior verified version and repeat the checks. Never overwrite a newer release.
